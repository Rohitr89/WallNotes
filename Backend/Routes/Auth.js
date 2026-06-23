const express = require('express');
const User = require('../Models/User');
const bcrypt = require('bcrypt');
const {body,validationResult} = require('express-validator');
const router = express.Router();
const jwt = require('jsonwebtoken');
const fetchUser = require('../middleware/fetchUser')

// ROUTE 1::-
const jwtSecret = 'JWT_SECRET';
router.post('/createUser',
    //validation at adding user
    [
        body('name',"Not a Name").isLength({min:3}),
        body('email',"Not a Proper Gmail").isEmail(),
        body('password',"Enter a Strong password atleast 6 characters ^_^").isLength({min:6})
    ],
    
    async (req, res)=> {
        const errors = validationResult(req);

        //IF error then it returns bad requests and error
        if(!errors.isEmpty()){
            res.status(400);
            return res.send({errors : errors.array()});
        }
        
        //Check whether user exists or not
        try {
            let user = await User.findOne({email:req.body.email});
            if(user){
                return res.status(400).json({error:"Email already exist "});
            }

            // Creating salt and pepper for password 
            const salt = await bcrypt.genSalt(5);
            let hashPass = await bcrypt.hash(req.body.password,salt);

            //creating new User and adding it to database
            const newUser = await User.create({
                name: req.body.name,
                email: req.body.email,
                password: hashPass, 
            });
            //Creating signature of the particular user
            // IF you want to expire this token in 1 hour write this line of code
            // const jwtData = jwt.sign({user: {id: newUser.id}}, jwtSecret, { expiresIn: '1h' });
            const jwtData = jwt.sign({user: {id: newUser.id}}, jwtSecret);
            console.log(jwtData);
            // Send response if user added successfuly in database
            return res.json({
                "result": " User Added successfully"
            });
        }catch (err) {
            return res.status(400).json(err);
        }

        }
        
);
//ROUTE2:-

// Authenticate a user using : POST/api/auth/login
router.post('/login',[
    body('email',"Enter a valid email").isEmail(),
    body('password',"Enter password").exists()
],async(req,res) =>{

    // If errors then return bad request
    let success = false;
    const errors = validationResult(req);
    
    if(!errors.isEmpty()){
        res.status(400);
        return res.send({errors : errors.array()});
    }

    // getting data from body
    const {email,password} = req.body;

    try {
        //finds user with specified email
        let user = await User.findOne({email});
        if(!user){
            return res.status(404).json({success,error:"Enter valid credentials"})
        }

        // Matching password
        let passwordExist = await bcrypt.compare(password,user.password);
        if(!passwordExist){
            return res.status(404).json({success,error:"Enter valid credentials"});
        }

        // matching signature authentication
        
        const authtoken= jwt.sign({user: {id: user.id}}, jwtSecret, { expiresIn: '1h' });
        success = true;
        return res.json({success,authtoken});

    } catch (error) {
        console.log(error.message);
        res.status(500).send("Internal server error");
    }
})

// ROUTE 3::

router.post('/getUser',fetchUser,
async(req,res) =>{
    try {
        const userid = req.user.id;
        const user = await User.findById(userid).select("-password");
        res.send(user);

    } catch (error) {
        console.log(error.message);
        res.status(500).json("Internal server error");
    }
})
module.exports = router;

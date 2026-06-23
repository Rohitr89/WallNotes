const jwt = require('jsonwebtoken');
const jwtSecret = 'JWT_SECRET';

// Get the user from the jwt token and add id to req object
const fetchUser = (req,res,next) =>{
    const token = req.header('auth-token');
    if(!token){
        res.status(401).json({error: "Please authenticate using a valid token"});
    }
    try {
        const data = jwt.verify(token,jwtSecret);
    req.user = data.user;
    next();
    } catch (error) {
        res.status(401).json({error: "Please authenticate using a valid token"});
    }
    
}
module.exports = fetchUser;
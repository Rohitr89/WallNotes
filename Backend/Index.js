const connectToMongo = require('./Db');
const express = require('express');
const cors = require('cors');
const User = require('./Models/User');
const auth = require('./Routes/Auth');
const notes = require('./Routes/Note');

const app = express();
app.use(cors());
app.use(express.json());
connectToMongo();

// Routes Models ==>

app.use('/api/auth',auth);
app.use('/api/note',notes);

app.get('/',async (req,res) =>{
    const users = await User.find();
    res.json(users);
});
app.listen(5000,()=>{
    console.log("Running on port 3000");
})
const mongoose = require('mongoose');
const mongoUri = "mongodb://127.0.0.1:27017/wall_notes";

const connectToMongo = () =>{
    mongoose.connect(mongoUri);
    const db = mongoose.connection;
    db.on("error", console.error.bind(console, 'Mongodb Connection Error'));
    db.once('open', ()=> {
        console.log("Connected to mongodb");
        console.log("listening on port 5000");
        
    })
    
}
module.exports = connectToMongo;
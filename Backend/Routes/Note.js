const express = require('express');
const router = express.Router();
const fetchUser = require('../middleware/fetchUser');
const Note = require('../Models/Notes');
const{body,validationResult} = require('express-validator');

// Route 1: Get All the Notes using GET
router.get('/fetchAllNotes'
,fetchUser
,async(req,res) =>{
    try {
            const notes = await Note.find({user:req.user.id});
            res.json(notes);
        } catch (error) {
            console.log(error.message);
            res.status(500).json("Internal server error");
        }
})

// Route 2 Adding new Notes to User Using POST
router.post('/addNote'
,fetchUser
,[
    body('title',"Enter a valid Title").isLength({min:3}),
    body('description',"Enter a description of minimum length of 5 char ").isLength({min:1})
],async(req,res)=>{
    try {
        const {title,description,tag} = req.body;
        const error = validationResult(req);
        if(!error.isEmpty()){
            return res.status(400).json(error);
        }
        const note = new Note({
            title,description,tag,user:req.user.id
        })
        const notes = await note.save()
        return res.json(notes);
    } catch (error) {
        console.log(error.message);
            res.status(500).json(error);
    }
})

// Route: 3 => TO update a Note 
router.put('/updateNote/:id',fetchUser,
async (req,res)=>{
    try {
        const{title,description,tag} = req.body;
        // Create a new Note
        const newNote = {};
        if(title){newNote.title = title};
        if(description){newNote.description = description};
        if(tag){newNote.tag = tag};
        // Find the note to be updated
        let note = await Note.findById(req.params.id);
        if(!note){
            res.sendStatus();
        }
        //Check is this the same user as authentication id if not not allowed
        if(note.user.toString() != req.user.id){
            return res.status(401).send("Not Allowed");
        }
        note = await Note.findByIdAndUpdate(req.params.id,{$set:newNote},{new:true});
        res.json({note});

    } catch (error) {
        console.log(error.message);
            res.status(500).json(error);
    }
})

// Route: 4 To Delete a note
router.delete('/deleteNote/:id',fetchUser,
async (req,res)=>{
    try {
        // Find the note to be Deleted
        let note = await Note.findById(req.params.id);
        // if Note not found return not found error
        if(!note){
            return res.sendStatus();
        }
        //Check is this the same user as authentication id if not not allowed
        if(note.user.toString() != req.user.id){
            return res.status(401).send("Not Allowed");
        }
        // Find the id and delete the Note
        note = await Note.findByIdAndDelete(req.params.id);
        res.json("Successfully deleted Note");
    } catch (error) {
        console.log(error.message);
            res.status(500).json(error);
    }
})
module.exports = router;

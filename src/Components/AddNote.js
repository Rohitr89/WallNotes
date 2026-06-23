import {React,useContext,useState} from 'react'
import noteContext from '../context/notes/NoteContext';

const AddNote = () => {
    const context = useContext(noteContext);
    const {addNote} = context;
    const[note,setNote] = useState({title:"",description:"",tag:""});

    const handleOnChange = async(e) =>{
        const{name,value} = e.target;
            setNote({...note,[name]:value})
            
    }
    const handleClick =  (e) =>{
        e.preventDefault();
        addNote(note.title,note.description,note.tag);
        setNote({title:"",description:"",tag:""});
    }
    return (
        <div>
            <h2>Add Note here :</h2>
            <form className=' form-check'>
                <div className="mx-3 my-5">
                    <input type="text" className="form-control" name = "title" value = {note.title} placeholder="Enter Title Here:"  onChange={handleOnChange} minLength={5} required/>
                    
                </div>
                <div className="mx-3 my-5">
                    <input type="text" className="form-control" name = "description" value = {note.description} placeholder="Enter description here:" onChange={handleOnChange} minLength={5} required/>
                </div>
                <div className="mx-3 my-5">
                    <input type="text" className="form-control"  name = "tag" value = {note.tag0} placeholder="Enter tag:" onChange={handleOnChange} minLength={3} required/>
                </div>
                <button type="submit " onClick = {handleClick} className="mx-3 px-4 btn btn-primary">Add Note</button>
            </form>
        </div>
    )
}

export default AddNote;
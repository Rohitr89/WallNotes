import {React,useContext} from 'react';
import noteContext from '../context/notes/NoteContext';
import '../index.css';

const NoteItem = (props) =>{
    const {note,updateNote} = props;

    //getting deleteNote context from NoteState  
    const context = useContext(noteContext);
    const {deleteNote,getNotes} = context;

    const deleteOnClick = () =>{
        deleteNote(note._id);
        getNotes();
    }

    const updateOnClick = () =>{
        updateNote(note);
    }
    return (
    <div className = "col-md-3">
        <div className="card my-3">
            <div className="card-body">
                <div className = "d-flex bd-highlight">
                    <h5 className="card-title">{note.title}</h5>
                    <div className = "">
                        <i className="pointer_cursor fa-solid bd-highlight fa-trash mx-2 mt-1 " title = "Delete Note" onClick = {deleteOnClick} alt = "Delete Note"></i>
                        <i className="fa-solid bd-highlight fa-pen-to-square mt-1" title ="Edit Note" alt = "Edit Note" onClick={updateOnClick}></i>
                    </div>
                </div>
                
                <p className="card-text">{(note.description.length>30)? (note.description.substring(0,20) + ".....") : note.description}</p>
                

            </div>
        </div>
    </div>
    )
}
export default NoteItem;
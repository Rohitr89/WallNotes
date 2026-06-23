import { React, useContext,useState, useEffect, useRef } from 'react'
import noteContext from '../context/notes/NoteContext'
import NoteItem from './NoteItem'
import AddNote from './AddNote';

const Notes = (props) => {

  // Hooks 
  const context = useContext(noteContext);//Context hook
  const { notes, getNotes,editNote } = context;
  // UseState hook
  const[note,setNote] = useState({eId:null, eTitle:"", eDescription:"", eTag:"" });
  // useRef hook
  const ref = useRef(null);
  const refClose = useRef(null);
  // useEffect hook
  useEffect(() => {
    getNotes();
  }, [getNotes]);

  const updateNote = (newNote) => {
    if (ref.current) {
      ref.current.click();
    }
    setNote({eId:newNote._id,eTitle:newNote.title, eDescription:newNote.description, eTag:newNote.tag});
  }

  const handleOnChange = async(e) =>{
    const{name,value} = e.target;
        setNote({...note,[name]:value})
        labelAlert();
        
}

const handleClick =  (e) =>{
    refClose.current.click();
    editNote(note.eId,note.eTitle, note.eDescription, note.eTag)
    e.preventDefault();
}
  const labelAlert = () =>{
    if(note.eTitle.length < 5){
      return `Length of Title must be 5`;
    }
    else if(note.eDescription.length< 5){
      return "Length of description must be 5";
    }
    else if(note.eTag.length< 3){
      return "Length of Tag must be 3";
    }
  }

  return (
    <div className='  container row m-4'>
      <AddNote />

      <button type="button" style = {{display:"none"}} ref={ref} className="btn btn-primary" data-toggle="modal" data-target="#exampleModal">
        Launch demo modal
      </button>

      <div className="modal fade"  id="exampleModal" tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">Edit note here:</h5>
              <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                X
              </button>
            </div>
            <div className="modal-body">
              <form className=' form-check'>
                <div className=' m-3' >
                  <label name = "title">Enter Title here:</label>
                  <input  type="text" className="form-control" name="eTitle" value = {note.eTitle} onChange={handleOnChange}  minLength={5} required/>

                </div>
                <div className="m-3">
                  <label name = "">Enter description here :</label>
                  <textarea type="text" className="form-control" name="eDescription" value ={note.eDescription} placeholder="Enter description here:" onChange={handleOnChange}  minLength={5} rows={5}required />
                </div>
                <div className="m-3">
                <label name = "">Enter tag here:</label>
                  <input type="text" className="form-control" name="eTag" placeholder="Enter tag:" value = {note.eTag} onChange={handleOnChange} minLength={3} required />
                </div>
                <div>
                  
                {<p className = "h6 text-danger">{labelAlert()}</p>}
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button type="button" ref = {refClose} className="btn btn-secondary" data-dismiss="modal">Close</button>
              <button type="button" disabled = {note.eTitle.length < 5|| note.eDescription.length < 5 || note.eTag.length<3} onClick={handleClick} className="btn btn-primary">Update Note</button>
              
            </div>
          </div>
        </div>
      </div>
      <h2 className='App'>Your Notes</h2>
      {notes.length === 0 &&<p style = {{"fontFamily":"cursive","textShadow":"3px 3px 4px grey"}}className='h3 border text-dark  p-5 border-muted rounded-5 text-center '>ADD S<i  className="fa-regular fa-face-laugh-wink"></i>ME  N<i className="fa-regular fa-face-laugh-wink">tes to display </i> </p>}
      {notes.map((note) => {
        
        return <NoteItem key={note._id || note.eId} updateNote={updateNote} note={note} />
      })}
    </div>
  )
}


export default Notes
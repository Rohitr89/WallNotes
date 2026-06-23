import React, { useState } from 'react';
import noteContext from './NoteContext';

const NoteState = (props) => {
    let host = 'http://localhost:5000';
    const notesInitial = [];
    const [notes, setNotes] = useState(notesInitial);


    const getNotes = async () => {
        try {
            const res = await fetch(`${host}/api/note/fetchAllNotes`, {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json',
                    "auth-token": 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjU0MjE4MWE3MjRmNjRlZWU3NGUxNTBjIn0sImlhdCI6MTcwMDM4OTc1NSwiZXhwIjoxNzAwMzkzMzU1fQ.15F_SdID9sGnvTwehYeuV0_0wMk4ulxPRm7EVLcpSro'
                }
            });

            if (!res.ok) {
                throw new Error('Failed to fetch notes');
            }

            const json = await res.json();
            setNotes(json);
        } catch (error) {
            console.error('Error fetching notes:', error.message);
        }
    }

    const addNote = async (title, description, tag) => {
        try {
            await fetch(`${host}/api/note/addNote`, {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                    "auth-token": 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjU0MjE4MWE3MjRmNjRlZWU3NGUxNTBjIn0sImlhdCI6MTcwMDM4OTc1NSwiZXhwIjoxNzAwMzkzMzU1fQ.15F_SdID9sGnvTwehYeuV0_0wMk4ulxPRm7EVLcpSro'
                },
                body: JSON.stringify({ title, description, tag })
            });

            setNotes(prevNotes => [...prevNotes, { title, description, tag }]);
        } catch (error) {
            console.error('Error adding note:', error.message);
        }
    }

    const deleteNote = async (id) => {
        try {
            await fetch(`${host}/api/note/deleteNote/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-type': 'application/json',
                    "auth-token": 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjU0MjE4MWE3MjRmNjRlZWU3NGUxNTBjIn0sImlhdCI6MTcwMDM4OTc1NSwiZXhwIjoxNzAwMzkzMzU1fQ.15F_SdID9sGnvTwehYeuV0_0wMk4ulxPRm7EVLcpSro'
                },
            });

            setNotes(prevNotes => prevNotes.filter(note => note._id !== id));
        } catch (error) {
            console.error('Error deleting note:', error.message);
        }
    }

    const editNote = async (id, title, description, tag) => {
        try {
            await fetch(`${host}/api/note/updateNote/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-type': 'application/json',
                    "auth-token": 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjU0MjE4MWE3MjRmNjRlZWU3NGUxNTBjIn0sImlhdCI6MTcwMDM4OTc1NSwiZXhwIjoxNzAwMzkzMzU1fQ.15F_SdID9sGnvTwehYeuV0_0wMk4ulxPRm7EVLcpSro'
                },
                body: JSON.stringify({ title, description, tag })
            });

            setNotes(prevNotes => prevNotes.map(note => (note._id === id ? { ...note, title, description, tag } : note)));
        } catch (error) {
            console.error('Error editing note:', error.message);
        }

        // Logic to edit notes
        for(let element of notes){
            
            if(element._id === id){
            element.title = title;
            element.description = description;
            element.tag = tag;   
            break; 
            }
            
        }
        setNotes(notes);
    }

    return (
        <noteContext.Provider value={{ notes, addNote, deleteNote, editNote, getNotes }}>
            {props.children}

        </noteContext.Provider>
    );
}

export default NoteState;

import { useState } from "react"
import NotesGrid from "./NotesGrid"
import NoteForm from "./NoteForm"
import './App.css'

import { Modal } from '@mantine/core'


function App() {
  const [notes, setNotes] = useState([])

  function addNote(body ,title){// -מוסיף את הפתק לgrid 
      
      if (!body.trim()) return// validate
       // create new note
      let newNote = {
        id : crypto.randomUUID() ,// פונקציה של הדפדפן מצפין ונותן מספר יחודי רנדומלי -מחרוזת
        title: title,
        body: body , 
        createdAt: new Date().toLocaleTimeString() 
      }  
      setNotes([...notes, newNote])// update notes
  }

  function deleteNote(id){
      
      let validateDelete = confirm("Are you sure you want to delete your note?")// validate
      if (!validateDelete) return //לא אישר לא עושים מחיקה 
      
      let notesAfterDelet = notes.filter(note => (note.id !== id))//Update 
      setNotes(notesAfterDelet) // update notes /// [notesAfterDelet] זה כבר מערך - טעות חוזרת
  }

  //הוספת מצב עריכה 
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState("")
  const [editBody, setEditBody] = useState("")
  const [selectedNote, setSelectedNote] = useState(null)

  function openNote(note) {
    
    setSelectedNote(note)
    setEditTitle(note.title || "")
    setEditBody(note.body)
    setIsEditing(false)
  }

  function closeNote() {
    setSelectedNote(null)
    setIsEditing(false)
  }



  function updateNote(id, newTitle, newBody) {
  
      let noteAfterUpdate = notes.map(note => {

        if(note.id === id){   
          
          return {...note,
                  title: newTitle, //note.title = newTitle לא לעשות שינוי ישיר
                  body: newBody,
                  updatedAt: new Date().toLocaleTimeString()
                }
        }
        else{return note }
      })
      setNotes(noteAfterUpdate)
  }


  function saveEdit() {
    updateNote(selectedNote.id, editTitle, editBody)

    setSelectedNote({
      ...selectedNote,
      title: editTitle,
      body: editBody,
      updatedAt: new Date().toLocaleTimeString()
    })

    setIsEditing(false)
  }


  return (
    <div>
      <Modal
        opened={selectedNote !== null}
        onClose={closeNote}
        title={selectedNote?.title || "Note"}
        centered
      >
        {selectedNote && (
            <div>
              {isEditing ? (
                <div>
                  <input
                    value={editTitle}
                    onChange={(event) => setEditTitle(event.target.value)}
                  />

                  <textarea
                    value={editBody}
                    onChange={(event) => setEditBody(event.target.value)}
                  />

                  <button onClick={saveEdit}>Save</button>
                  <button onClick={() => setIsEditing(false)}>Cancel</button>
                </div>
              ) : (
                <div>
                  <small>{selectedNote.createdAt}</small>
                  <p>{selectedNote.body}</p>
                  <button onClick={() => setIsEditing(true)}>Edit</button>
                </div>
              )}
            </div>
          )}
      </Modal>
      
      <NoteForm addNote={addNote} />
      <NotesGrid notes={notes} deleteNote={deleteNote} openNote={openNote} />
    </div>
  )
}


export default App

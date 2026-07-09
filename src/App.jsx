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


  const [selectedNote, setSelectedNote] = useState(null)

  function openNote(note) {
    setSelectedNote(note)
  }

  function closeNote() {
    setSelectedNote(null)
  }










  //NotesGrid צריך לקבל גם את פונקציית המחיקה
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
              <small>{selectedNote.createdAt}</small>
              <p>{selectedNote.body}</p>
            </div>
        )}
      </Modal>
      
      <NoteForm addNote={addNote} />
      <NotesGrid notes={notes} deleteNote={deleteNote} openNote={openNote} />
    </div>
  )
}


export default App

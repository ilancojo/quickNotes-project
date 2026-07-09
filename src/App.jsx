import { useState } from "react"
import NotesGrid from "./NotesGrid"
import NoteForm from "./NoteForm"
import './App.css'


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
  //NotesGrid צריך לקבל גם את פונקציית המחיקה
  return (
    <div>
      <NoteForm addNote={addNote} />
      <NotesGrid notes={notes} deleteNote={deleteNote} />
    </div>
  )
}


export default App
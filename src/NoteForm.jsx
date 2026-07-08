import { useState } from "react"
//import addNote from './App' לא צריך לייבא כי 

function NoteForm({addNote}) {    //מקבל את addNote דרך props
  const [body, setBody] = useState("")

  function handleSubmit(event) {
    event.preventDefault()
    addNote(body)   // call addNote
    setBody("") ;     // clear body

  }

  return (
    <form onSubmit={handleSubmit}>  
      <textarea
       placeholder ="your note..." 
       value={body} 
       onChange = {(event) => setBody(event.target.value)}
       />
      <button >Add Note</button>
    </form>
  )
}

export default NoteForm
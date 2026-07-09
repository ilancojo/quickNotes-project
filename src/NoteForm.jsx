import { useEffect, useRef, useState } from "react"//import addNote from './App' לא צריך לייבא כי 

function NoteForm({addNote}) {    //מקבל את addNote דרך props
  const [body, setBody] = useState("")
  const [title, setTitle] = useState("")

  function handleSubmit(event) {
    event.preventDefault()
    addNote( body, title)   // call addNote
    setBody("") ;   // clear body
    setTitle("")   // clear header
  }

  const inputRef = useRef (null);
  
  useEffect(() => {
    const textarea = inputRef.current

    if (!textarea) return

    textarea.style.height = "auto"
    textarea.style.height = `${textarea.scrollHeight}px`// מגדיל בהתאם לגודל הטקסט -מונע גלילה 
  }, [body])



  return (
    <form onSubmit={handleSubmit}>  
      <input
       placeholder ="Optional title..." 
       value={title} 
       onChange = {(event) => setTitle(event.target.value)}
       />

      <textarea
       className="note-textarea"
       placeholder ="your note..." 
       value={body} 
       ref={inputRef}
       onChange = {(event) => setBody(event.target.value)}
       />
      <button >Add Note</button>
    </form>
  )
}

export default NoteForm
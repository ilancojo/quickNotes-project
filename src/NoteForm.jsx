
import { useEffect, useRef, useState } from "react"

function NoteForm({ addNote }) {  //מקבל את addNote דרך props
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [category, setCategory] = useState("Personal")

  const textareaRef = useRef(null)

  // Step 3.1: הגדלה אוטומטית של textarea לפי התוכן
  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    textarea.style.height = "auto"
    textarea.style.height = `${textarea.scrollHeight}px`// מגדיל בהתאם לגודל הטקסט -מונע גלילה 
  }, [body])

  function handleSubmit(event) {
    event.preventDefault()

    addNote(body, title, category)

    setTitle("")
    setBody("")
    setCategory("Personal")
  }

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input
        placeholder="Optional title..."
        value={title}
        onChange={event => setTitle(event.target.value)}
      />

      <textarea
        ref={textareaRef}
        className="note-textarea"
        placeholder="Your note..."
        value={body}
        onChange={event => setBody(event.target.value)}
      />

      <select
        value={category}
        onChange={event => setCategory(event.target.value)}
      >
        <option>Personal</option>
        <option>Work</option>
        <option>Study</option>
      </select>

      <button>Add Note</button>
    </form>
  )
}

export default NoteForm
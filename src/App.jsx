import { useEffect, useState } from "react"
import { Modal } from "@mantine/core"
import NoteForm from "./NoteForm"
import NotesGrid from "./NotesGrid"
import "./App.css"

const STORAGE_KEY = "quick-notes"

function App() {
  // Step 7: טוענים notes מ-localStorage פעם אחת כשהאפליקציה עולה
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem(STORAGE_KEY)
    return savedNotes ? JSON.parse(savedNotes) : []
  })

  const [selectedNote, setSelectedNote] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState("")
  const [editBody, setEditBody] = useState("")
  const [editCategory, setEditCategory] = useState("Personal")

  // Step 9: state לחיפוש וסינון
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All")

  // Step 7: כל פעם ש-notes משתנה, שומרים אותו ב-localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  function addNote(body, title, category) {
    if (!body.trim()) return

    const newNote = {
      id: crypto.randomUUID(),
      title,
      body,
      category,
      createdAt: new Date().toLocaleString(),
      updatedAt: null,
    }

    setNotes([...notes, newNote])
  }

  function deleteNote(id) {
    const shouldDelete = confirm("Are you sure you want to delete your note?")
    if (!shouldDelete) return

    setNotes(notes.filter(note => note.id !== id))
  }

  function openNote(note) {
    setSelectedNote(note)
    setEditTitle(note.title || "")
    setEditBody(note.body)
    setEditCategory(note.category || "Personal")
    setIsEditing(false)
  }

  function closeNote() {
    setSelectedNote(null)
    setIsEditing(false)
  }

  function updateNote(id, newTitle, newBody, newCategory) {
    const updatedAt = new Date().toLocaleString()

    const updatedNotes = notes.map(note => {
      if (note.id !== id) return note

      return {
        ...note,
        title: newTitle,
        body: newBody,
        category: newCategory,
        updatedAt,
      }
    })

    setNotes(updatedNotes)

    // מעדכנים גם את הפתק שמוצג במודל
    setSelectedNote(prevNote => ({
      ...prevNote,
      title: newTitle,
      body: newBody,
      category: newCategory,
      updatedAt,
    }))

    setIsEditing(false)
  }

  // Step 9: סינון לפי חיפוש וקטגוריה
  const filteredNotes = notes.filter(note => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      note.title?.toLowerCase().includes(search) ||
      note.body.toLowerCase().includes(search)

    const matchesCategory =
      categoryFilter === "All" || note.category === categoryFilter

    return matchesSearch && matchesCategory
  })

  return (
    <div>
      <h1>QuickNotes</h1>

      <NoteForm addNote={addNote} />

      <div className="filters">
        <input
          placeholder="Search notes..."
          value={searchTerm}
          onChange={event => setSearchTerm(event.target.value)}
        />

        {["All", "Personal", "Work", "Study"].map(category => (
          <button
            key={category}
            onClick={() => setCategoryFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <NotesGrid
        notes={filteredNotes}
        deleteNote={deleteNote}
        openNote={openNote}
      />

      <Modal
        opened={selectedNote !== null}
        onClose={closeNote}
        title={selectedNote?.title || "Note"}
        centered
      >
        {selectedNote && (
          <div>
            {isEditing ? (
              <div className="edit-form">
                <input
                  value={editTitle}
                  onChange={event => setEditTitle(event.target.value)}
                  placeholder="Title"
                />

                <textarea
                  value={editBody}
                  onChange={event => setEditBody(event.target.value)}
                />

                <select
                  value={editCategory}
                  onChange={event => setEditCategory(event.target.value)}
                >
                  <option>Personal</option>
                  <option>Work</option>
                  <option>Study</option>
                </select>

                <button
                  onClick={() =>
                    updateNote(
                      selectedNote.id,
                      editTitle,
                      editBody,
                      editCategory
                    )
                  }
                >
                  Save
                </button>

                <button onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            ) : (
              <div>
                <small>Created: {selectedNote.createdAt}</small>

                {selectedNote.updatedAt && (
                  <small> Updated: {selectedNote.updatedAt}</small>
                )}

                <p>{selectedNote.body}</p>

                <button onClick={() => setIsEditing(true)}>
                  Edit
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}

export default App
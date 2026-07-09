
const categoryColors = {
  Personal: "#fff7cc",
  Work: "#d8ecff",
  Study: "#e2ffd8",
}

function NoteCard({ note, deleteNote, openNote }) {
 
  return (  //נותן אופציה שיהיה גם ריק note.title &&
    <div
      className="note-card"
      style={{ backgroundColor: categoryColors[note.category] }}
      onClick={() => openNote(note)}
    >
      {note.title && <h3>{note.title}</h3>}

      <small>Created: {note.createdAt}</small>

      {note.updatedAt && (
        <small>Updated: {note.updatedAt}</small>
      )}

      <p>{note.body}</p>

      <button
        onClick={event => {
          event.stopPropagation()
          deleteNote(note.id)
        }}
      >
        Delete
      </button>
    </div>
  )
}

export default NoteCard
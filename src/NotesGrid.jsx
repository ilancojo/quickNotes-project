
import NoteCard from "./NoteCard";

function NotesGrid({notes, deleteNote}) {
    
    const noteCards = notes.map(note => (
    <NoteCard key={note.id} note={note} deleteNote={deleteNote} />
    ))

  return (
   <div>
        {noteCards}
   </div>
  )
}



export default NotesGrid

import NoteCard from "./NoteCard";

function NotesGrid({notes, deleteNote, openNote}) {
    
    const noteCards = notes.map(note => (
    <NoteCard 
    key={note.id} 
    note={note} 
    deleteNote={deleteNote} 
    openNote={openNote}
    />
    ))

  return (
   <div >
        {noteCards}
   </div>
  )
}



export default NotesGrid
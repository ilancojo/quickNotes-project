

function NoteCard({ note , deleteNote }) {


  return (
    <div>
        <small>{note.createdAt}   
               <button onClick={() => deleteNote(note.id)}> Delete </button> 
        </small>
        <h3>{note.body}</h3>

    </div>
  )
}

export default NoteCard
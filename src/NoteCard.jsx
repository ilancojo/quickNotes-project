

function NoteCard({ note , deleteNote }) {


  return (  //נותן אופציה שיהיה גם ריק -הכותרת
    <div>
        {note.title && <h3>{note.title}</h3>}
        <small>{note.createdAt}   
               <button onClick={() => deleteNote(note.id)}> Delete </button> 
        </small>
        <h4>{note.body}</h4>

    </div>
  )
}

export default NoteCard
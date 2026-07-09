

function NoteCard({ note , deleteNote, openNote}) {


  return (  //נותן אופציה שיהיה גם ריק note.title &&
    <div onClick={() => openNote(note)}>

        {note.title && <h3>{note.title}</h3>}
        
        <small>
          {note.createdAt}   
          
            <button onClick={(event) => {
              event.stopPropagation()
              deleteNote(note.id)
            }}
          >Delete</button>
            
        </small>
        
        <h4>{note.body}</h4>

    </div>
  )
}

export default NoteCard
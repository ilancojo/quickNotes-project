
import NoteCard from "./NoteCard";
import { useDisclosure } from '@mantine/hooks';
import { Modal, Button } from '@mantine/core';

function NotesGrid({notes, deleteNote}) {
    
  function Demo() {
    const [opened, { open, close }] = useDisclosure(false);

      return (
        <>
          <Modal opened={opened} onClose={close} title="Authentication" centered>
            {/* Modal content */}
          </Modal>

          <Button variant="default" onClick={open}>
            Open centered Modal
          </Button>
        </>
      );
  }




  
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
import React, { useState } from 'react';
import axios from 'axios';

function Notes() {
  const [newNote, setNewNote] = useState('');
  const [notes, setNotes] = useState([]);

  const handleAddNote = async () => {
    if (newNote.trim() === '') return;

    try {
      const response = await axios.post('http://localhost:8000/notes/', {
        content: newNote
      });

      setNotes((prevNotes) => [...prevNotes, response.data]);
      setNewNote('');
    } catch (error) {
      console.error('Error adding note:', error);
      alert('Failed to add note.');
    }
  };

  const handleClearNotes = () => {
    setNotes([]); // Clear the local notes list
  };

  return (
    <div className='noteContainer'>
      <h3>Notes</h3>

      <div className='inputNote' style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={newNote}
          onChange={(event) => setNewNote(event.target.value)}
          placeholder="Write a note..."
          className='input'
        />
        <button className='addBtn' onClick={handleAddNote}>Add</button>
        <button className='clearBtn' onClick={handleClearNotes} >
          Clear All
        </button>
      </div>

      <ul className='ulNote'>
        {notes.map((note, index) => (
          <li className='liNote' key={index}>
            {note.content}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notes;

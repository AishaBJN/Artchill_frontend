import React, { useEffect, useState } from 'react'
import axios from 'axios'

function NotesList() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await axios.get('http://localhost:8000/notes/')
        setNotes(response.data)
      } catch (err) {
        setError('Failed to fetch notes')
      } finally {
        setLoading(false)
      }
    };

    fetchNotes()
  }, [])

  if (loading) return <div>Loading notes...</div>
  if (error) return <div>{error}</div>

  return (
    <div className="notes-list">
      <h2>All Notes</h2>
      {notes.length === 0 ? (
        <p>No notes found.</p>
      ) : (
        <ul>
          {notes.map(note => (
            <li key={note.id}>
              <p>{note.content}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NotesList;

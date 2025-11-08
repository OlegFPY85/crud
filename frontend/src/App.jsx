import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:7071/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Загрузка заметок при монтировании компонента
  useEffect(() => {
    fetchNotes();
  }, []);

  // Функция для загрузки всех заметок
  const fetchNotes = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch notes');
      }
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError('Error loading notes: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Функция для добавления новой заметки
  const addNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: 0,
          content: newNote.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to add note');
      }

      // Очищаем поле ввода после успешного добавления
      setNewNote('');
      
      // Обновляем список заметок
      await fetchNotes();
    } catch (err) {
      setError('Error adding note: ' + err.message);
      setLoading(false);
    }
  };

  // Функция для удаления заметки
  const deleteNote = async (id) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete note');
      }

      // Обновляем список заметок
      await fetchNotes();
    } catch (err) {
      setError('Error deleting note: ' + err.message);
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Notes</h1>
        <div>
          <button 
            className="btn btn-secondary refresh-btn"
            onClick={fetchNotes}
            disabled={loading}
          >
            🔄 Обновить
          </button>
        </div>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <form onSubmit={addNote} className="add-note-form">
        <div className="form-group">
          <label htmlFor="note-content">New Note:</label>
          <textarea
            id="note-content"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Enter your note here..."
            disabled={loading}
          />
        </div>
        <div className="buttons">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading || !newNote.trim()}
          >
            Добавить
          </button>
        </div>
      </form>

      {loading && <div className="loading">Loading...</div>}

      <div className="notes-container">
        {notes.map((note) => (
          <div key={note.id} className="note-card">
            <div className="note-content">
              {note.content}
            </div>
            <div className="note-actions">
              <span className="note-id">ID: {note.id}</span>
              <button
                className="delete-btn"
                onClick={() => deleteNote(note.id)}
                disabled={loading}
                title="Delete note"
              >
                ×
              </button>
            </div>
          </div>
        ))}
        
        {!loading && notes.length === 0 && (
          <div className="loading">No notes yet. Add your first note!</div>
        )}
      </div>
    </div>
  );
}

export default App;
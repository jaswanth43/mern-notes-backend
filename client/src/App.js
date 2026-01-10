import { useEffect, useState } from "react";
import axios from "axios";
import NoteForm from "./components/NoteForm";
import "./App.css";
const API = "http://localhost:5000/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);

  const fetchNotes = async () => {
    const res = await axios.get(API);
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const deleteNote = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchNotes();
  };

  return (
    <div className="container">
      <h2>Notes App</h2>

      <NoteForm
        fetchNotes={fetchNotes}
        editNote={editNote}
        setEditNote={setEditNote}
      />

      <hr />

      {notes.map((note) => (
        <div key={note._id} className="note">
          <h4>{note.title}</h4>
          <p>{note.content}</p>
          <div className="note-actions">
          <button onClick={() => setEditNote(note)}>Edit</button>
          <button onClick={() => deleteNote(note._id)} >
            Delete
          </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;

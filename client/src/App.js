import { useEffect, useState } from "react";
import axios from "axios";
import NoteForm from "./components/NoteForm";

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
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Notes App</h2>

      <NoteForm
        fetchNotes={fetchNotes}
        editNote={editNote}
        setEditNote={setEditNote}
      />

      <hr />

      {notes.map((note) => (
        <div key={note._id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <h4>{note.title}</h4>
          <p>{note.content}</p>
          <button onClick={() => setEditNote(note)}>Edit</button>
          <button onClick={() => deleteNote(note._id)} style={{ marginLeft: "10px" }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;

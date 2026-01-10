import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/notes";

function NoteForm({ fetchNotes, editNote, setEditNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setContent(editNote.content);
    }
  }, [editNote]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (editNote) {
      await axios.put(`${API}/${editNote._id}`, { title, content });
      setEditNote(null);
    } else {
      await axios.post(API, { title, content });
    }

    setTitle("");
    setContent("");
    fetchNotes();
  };

  return (
    <form onSubmit={submitHandler}>
      <h3>{editNote ? "Edit Note" : "Add Note"}</h3>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <br /><br />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />

      <br /><br />

      <button type="submit">
        {editNote ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default NoteForm;

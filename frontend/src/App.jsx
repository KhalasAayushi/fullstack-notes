import { useEffect, useState } from "react";
export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const load = () =>
    fetch("/api/notes").then((r) => r.json()).then(setNotes);
  useEffect(() => { load(); }, []);
  const add = async () => {
    await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    setText("");
    load();
  };
  return (
    <div style={{ maxWidth: 480, margin: "auto" }}>
      <h1>Notes App v2 (React + Node + MongoDB)</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a note"
      />
      <button onClick={add}>Add</button>
      <ul>
        {notes.map((n) => <li key={n._id}>{n.text}</li>)}
      </ul>
    </div>
  );
}

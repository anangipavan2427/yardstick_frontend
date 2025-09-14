"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import NoteCard from "@/components/NoteCard";
import { api } from "@/lib/api";

export default function DashboardPage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const fetchNotes = async () => {
    try {
      const data = await api("/notes");
      setNotes(data);
    } catch (err) {
      setError("Failed to load notes");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    try {
      await api("/notes", {
        method: "POST",
        body: JSON.stringify({ title, content }),
      });
      setTitle("");
      setContent("");
      fetchNotes();
    } catch {
      setError("Limit reached or error creating note.");
    }
  };

  const deleteNote = async (id: string) => {
    await api(`/notes/${id}`, { method: "DELETE" });
    fetchNotes();
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Dashboard</h2>
        {error && <p className="text-red-500">{error}</p>}

        <div className="mb-4">
          <input
            placeholder="Title"
            className="border p-2 mr-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            placeholder="Content"
            className="border p-2 mr-2"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button onClick={addNote} className="bg-green-500 text-white px-3 py-1 rounded">
            Add Note
          </button>
        </div>

        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          {notes.map((note) => (
            <NoteCard key={note._id} note={note} onDelete={deleteNote} />
          ))}
        </div>
      </div>
    </div>
  );
}

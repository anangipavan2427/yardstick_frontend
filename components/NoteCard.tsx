"use client";

type Props = {
  note: { _id: string; title: string; content: string };
  onDelete: (id: string) => void;
};

export default function NoteCard({ note, onDelete }: Props) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="font-bold">{note.title}</h2>
      <p>{note.content}</p>
      <button
        onClick={() => onDelete(note._id)}
        className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
}

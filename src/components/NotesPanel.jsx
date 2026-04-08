import { useEffect, useState } from "react";

export default function NotesPanel({ start, end }) {
  const key =
    start && end
      ? `${start.format("YYYY-MM-DD")}_${end.format("YYYY-MM-DD")}`
      : "default-note";

  const [note, setNote] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(key);

    if (saved) setNote(saved);
    else setNote("");
  }, [key]);

  useEffect(() => {
    localStorage.setItem(key, note);
  }, [note]);

  return (
    <div className="px-6 pb-6">
      <h3 className="text-sm font-semibold mb-2 text-gray-600">
        Notes for Selected Range
      </h3>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write notes here..."
        className="w-full h-28 border rounded-xl p-3 shadow-sm focus:ring-2 focus:ring-indigo-300"
      />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Note = {
_id: string;
title: string;
content: string;
createdAt: string;
};

export default function NotesPage() {
const router = useRouter();

const [notes, setNotes] = useState<Note[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
const token =
localStorage.getItem("token");


if (!token) {
  router.push("/login");
  return;
}

fetchNotes();


}, [router]);

const fetchNotes = async () => {
try {
const user = JSON.parse(
localStorage.getItem("user") || "{}"
);


  const res = await fetch(
    `/api/notes?userId=${user._id}`
  );

  const data = await res.json();

  if (data.success) {
    setNotes(data.notes);
  }
} catch (error) {
  console.error(error);
} finally {
  setLoading(false);
}

};

if (loading) {
return ( <div className="p-6">
Loading... </div>
);
}

return ( <div className="max-w-4xl mx-auto p-6"> <div className="flex justify-between items-center mb-6"> <h1 className="text-3xl font-bold">
My Notes </h1>


    <Link
      href="/notes/new"
      className="border px-4 py-2 rounded"
    >
      Create Note
    </Link>
  </div>

  <div className="space-y-4">
    {notes.length === 0 ? (
      <div className="border rounded-lg p-4">
        No notes found
      </div>
    ) : (
      notes.map((note) => (
        <div
          key={note._id}
          className="border rounded-lg p-4"
        >
          <h2 className="text-xl font-semibold">
            {note.title}
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            {new Date(
              note.createdAt
            ).toLocaleDateString()}
          </p>

          <Link
            href={`/notes/${note._id}`}
            className="inline-block mt-4 border px-3 py-2 rounded"
          >
            View Note
          </Link>
        </div>
      ))
    )}
  </div>
</div>

);
}

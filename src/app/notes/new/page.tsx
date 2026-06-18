import NoteForm from "@/components/forms/note_form";

export default function NewNotePage() {
  return (
    <div className="max-w-2xl mx-auto mt-10 px-4">
      <h1 className="text-2xl font-bold mb-6">
        Create Note
      </h1>

      <NoteForm />
    </div>
  );
}
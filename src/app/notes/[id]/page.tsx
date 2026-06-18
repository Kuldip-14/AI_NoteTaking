"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type Note = {
  _id: string;
  title: string;
  content: string;
};

export default function NotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [note, setNote] =
    useState<Note | null>(null);

  const [shareUrl, setShareUrl] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    loadNote();
  }, []);

  const loadNote = async () => {
    try {
      const { id } = await params;

      const response = await fetch(
        `/api/notes/${id}`
      );

      const data =
        await response.json();

      if (data.success) {
        setNote(data.note);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const generateShareLink =
    async () => {
      if (!note) return;

      try {
        setLoading(true);

        const response = await fetch(
          "/api/share/create",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              noteId: note._id,
              shareType:
                "TIME_BASED",
              accessType:
                "PUBLIC",
            }),
          }
        );

        const data =
          await response.json();

        if (data.success) {
          setShareUrl(
            data.shareUrl
          );
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        shareUrl
      );

      alert(
        "Link copied successfully"
      );
    } catch (error) {
      console.error(error);

      alert(
        "Failed to copy link"
      );
    }
  };

  if (!note) {
    return (
      <div className="p-6">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold">
        {note.title}
      </h1>

      <div className="mt-6 border rounded-lg p-6">
        <p>{note.content}</p>
      </div>

      <Button
        onClick={
          generateShareLink
        }
        className="mt-6"
        disabled={loading}
      >
        {loading
          ? "Generating..."
          : "Generate Share Link"}
      </Button>

      {shareUrl && (
        <div className="mt-6 border rounded-lg p-4">
          <p className="font-medium mb-2">
            Share URL
          </p>

          <p className="break-all text-blue-600 mb-4">
            {shareUrl}
          </p>

          <Button
            onClick={copyLink}
          >
            Copy Link
          </Button>
        </div>
      )}
    </div>
  );
}
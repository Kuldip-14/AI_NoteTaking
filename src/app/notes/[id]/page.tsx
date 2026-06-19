"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
  const router = useRouter();

  const [note, setNote] =
    useState<Note | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [shareUrl, setShareUrl] =
    useState("");

  // NEW
  const [shareId, setShareId] =
    useState("");

  const [shareType, setShareType] =
    useState("TIME_BASED");

  const [accessType, setAccessType] =
    useState("PUBLIC");

  const [password, setPassword] =
    useState("");

  const [expiryDate, setExpiryDate] =
    useState("");

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    loadNote();
  }, [router]);

  const loadNote = async () => {
    try {
      const { id } =
        await params;

      const response =
        await fetch(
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

        const response =
          await fetch(
            "/api/share/create",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                noteId: note._id,
                shareType,
                accessType,
                password,
                expiryDate,
              }),
            }
          );

        const data =
          await response.json();

        if (data.success) {
          setShareUrl(
            data.shareUrl
          );

          // NEW
          setShareId(
            data.share._id
          );
        } else {
          alert(
            data.message ||
              "Failed to create share link"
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

  // NEW
  const revokeLink =
    async () => {
      try {
        const response =
          await fetch(
            "/api/share/revoke",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                shareId,
              }),
            }
          );

        const data =
          await response.json();

        if (data.success) {
          alert(
            "Link revoked successfully"
          );

          setShareUrl("");
          setShareId("");
        } else {
          alert(
            data.message ||
              "Failed to revoke link"
          );
        }
      } catch (error) {
        console.error(error);

        alert(
          "Failed to revoke link"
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

      <div className="mt-6 border rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold">
          Share Settings
        </h2>

        <div>
          <label className="block mb-2">
            Share Type
          </label>

          <select
            value={shareType}
            onChange={(e) =>
              setShareType(
                e.target.value
              )
            }
            className="w-full border rounded p-2"
          >
            <option value="ONE_TIME">
              One Time
            </option>

            <option value="TIME_BASED">
              Time Based
            </option>
          </select>
        </div>

        <div>
          <label className="block mb-2">
            Access Type
          </label>

          <select
            value={accessType}
            onChange={(e) =>
              setAccessType(
                e.target.value
              )
            }
            className="w-full border rounded p-2"
          >
            <option value="PUBLIC">
              Public
            </option>

            <option value="PASSWORD">
              Password Protected
            </option>
          </select>
        </div>

        {accessType ===
          "PASSWORD" && (
          <div>
            <label className="block mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              placeholder="Enter password"
              className="w-full border rounded p-2"
            />
          </div>
        )}

        {shareType ===
          "TIME_BASED" && (
          <div>
            <label className="block mb-2">
              Expiry Date
            </label>

            <input
              type="datetime-local"
              value={expiryDate}
              onChange={(e) =>
                setExpiryDate(
                  e.target.value
                )
              }
              className="w-full border rounded p-2"
            />
          </div>
        )}

        <Button
          onClick={
            generateShareLink
          }
          disabled={loading}
        >
          {loading
            ? "Generating..."
            : "Generate Share Link"}
        </Button>
      </div>

      {shareUrl && (
        <div className="mt-6 border rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-3">
            Share URL
          </h2>

          <p className="break-all text-blue-600 mb-4">
            {shareUrl}
          </p>

          <div className="flex gap-3">
            <Button
              onClick={copyLink}
            >
              Copy Link
            </Button>

            <Button
              variant="destructive"
              onClick={
                revokeLink
              }
            >
              Revoke Link
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
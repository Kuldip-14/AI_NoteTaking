"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function NoteForm() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    shareType: "ONE_TIME",
    accessType: "PUBLIC",
    expiryDate: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const user = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      const response = await fetch(
        "/api/notes/create",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            title: formData.title,
            content: formData.content,
            userId: user._id,
          }),
        }
      );

      const data =
        await response.json();

      if (data.success) {
        alert("Note Created Successfully");

        setFormData({
          title: "",
          content: "",
          shareType: "ONE_TIME",
          accessType: "PUBLIC",
          expiryDate: "",
        });
      } else {
        alert(
          data.message ||
            "Failed to create note"
        );
      }
    } catch (error) {
      console.error(error);

      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div>
        <label className="font-medium block mb-2">
          Title
        </label>

        <Input
          name="title"
          placeholder="Enter title"
          value={formData.title}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="font-medium block mb-2">
          Content
        </label>

        <Textarea
          name="content"
          placeholder="Write your note..."
          value={formData.content}
          onChange={handleChange}
          rows={8}
        />
      </div>

      <div>
        <label className="font-medium block mb-2">
          Share Type
        </label>

        <select
          name="shareType"
          value={formData.shareType}
          onChange={handleChange}
          className="w-full border rounded-md p-2"
        >
          <option value="ONE_TIME">
            One Time Access
          </option>

          <option value="TIME_BASED">
            Time Based Access
          </option>
        </select>
      </div>

      <div>
        <label className="font-medium block mb-2">
          Access Type
        </label>

        <select
          name="accessType"
          value={formData.accessType}
          onChange={handleChange}
          className="w-full border rounded-md p-2"
        >
          <option value="PUBLIC">
            Public
          </option>

          <option value="PASSWORD">
            Password Protected
          </option>
        </select>
      </div>

      <div>
        <label className="font-medium block mb-2">
          Expiry Date
        </label>

        <Input
          type="datetime-local"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
        />
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={loading}
      >
        {loading
          ? "Creating..."
          : "Create Note"}
      </Button>
    </form>
  );
}
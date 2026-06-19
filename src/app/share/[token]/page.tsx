"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Note = {
title: string;
content: string;
};

export default function SharePage({
params,
}: {
params: Promise<{ token: string }>;
}) {
const [note, setNote] =
useState<Note | null>(null);

const [loading, setLoading] =
useState(true);

const [password, setPassword] =
useState("");

const [
requiresPassword,
setRequiresPassword,
] = useState(false);

const [message, setMessage] =
useState("");

const [viewCount, setViewCount] =
useState(0);

const loadShare =
async () => {
try {
const { token } =
await params;


    const response =
      await fetch(
        `/api/share/${token}`
      );

    const data =
      await response.json();

    if (data.success) {
      setNote(data.note);

      setViewCount(
        data.shareInfo
          ?.viewCount || 0
      );
    } else {
      if (
        data.shareInfo
          ?.accessType ===
        "PASSWORD"
      ) {
        setRequiresPassword(
          true
        );
      }

      setMessage(
        data.message
      );
    }
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};


useEffect(() => {
loadShare();
}, []);

const unlockNote =
async () => {
try {
const { token } =
await params;


    const response =
      await fetch(
        "/api/share/verify-password",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            token,
            password,
          }),
        }
      );

    const data =
      await response.json();

    if (data.success) {
      setNote(
        data.note
      );

      setViewCount(
        data.shareInfo
          ?.viewCount || 0
      );

      setRequiresPassword(
        false
      );

      setMessage("");
    } else {
      setMessage(
        data.message
      );
    }
  } catch (error) {
    console.error(error);
  }
};


if (loading) {
return ( <div className="min-h-screen flex items-center justify-center">
Loading... </div>
);
}

if (requiresPassword) {
return ( <div className="max-w-md mx-auto mt-20 p-6"> <div className="border rounded-xl p-6 shadow-sm"> <h1 className="text-2xl font-bold mb-2">
Protected Note </h1>


      <p className="text-gray-500 mb-6">
        Enter the password
        to access this note.
      </p>

      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />

      <Button
        className="w-full mt-4"
        onClick={
          unlockNote
        }
      >
        Unlock Note
      </Button>

      {message && (
        <p className="text-red-500 mt-4">
          {message}
        </p>
      )}
    </div>
  </div>
);


}

if (!note) {
return ( <div className="max-w-xl mx-auto mt-20 p-6"> <div className="border rounded-xl p-6"> <h1 className="text-xl font-semibold text-red-500">
{message} </h1> </div> </div>
);
}

return ( <div className="max-w-3xl mx-auto mt-10 p-6"> <div className="border rounded-xl shadow-sm overflow-hidden"> <div className="border-b p-6"> <h1 className="text-3xl font-bold">
{note.title} </h1> </div>


    <div className="p-6 whitespace-pre-wrap">
      {note.content}
    </div>

    <div className="border-t p-4 text-sm text-gray-500">
      Views: {viewCount}
    </div>
  </div>
</div>


);
}

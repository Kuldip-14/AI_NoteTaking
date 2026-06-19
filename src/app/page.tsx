"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
const [isLoggedIn,
setIsLoggedIn] =
useState(false);

useEffect(() => {
const token =
localStorage.getItem("token");


setIsLoggedIn(
  !!token
);


}, []);

return ( <main className="max-w-4xl mx-auto px-6 py-20"> <div className="text-center"> <h1 className="text-5xl font-bold mb-6">
AI_NoteTaking </h1>


    <p className="text-lg text-gray-600 mb-10">
      Secure note sharing with
      public links, password
      protection, one-time access,
      and time-based expiry.
    </p>

    <div className="flex justify-center gap-4 mb-12">
      {!isLoggedIn ? (
        <>
          <Link
            href="/login"
            className="border px-6 py-3 rounded-lg"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="border px-6 py-3 rounded-lg"
          >
            Register
          </Link>
        </>
      ) : (
        <>
          <Link
            href="/notes"
            className="border px-6 py-3 rounded-lg"
          >
            My Notes
          </Link>

          <Link
            href="/notes/new"
            className="border px-6 py-3 rounded-lg"
          >
            Create Note
          </Link>
        </>
      )}
    </div>
  </div>

  <div className="grid md:grid-cols-2 gap-6 mt-10">
    <div className="border rounded-lg p-6">
      <h2 className="font-semibold text-lg mb-2">
        Public Sharing
      </h2>

      <p>
        Share notes instantly using
        a secure public link.
      </p>
    </div>

    <div className="border rounded-lg p-6">
      <h2 className="font-semibold text-lg mb-2">
        Password Protection
      </h2>

      <p>
        Protect sensitive notes with
        a password before viewing.
      </p>
    </div>

    <div className="border rounded-lg p-6">
      <h2 className="font-semibold text-lg mb-2">
        One-Time Access
      </h2>

      <p>
        Allow a note to be viewed
        only once and then expire.
      </p>
    </div>

    <div className="border rounded-lg p-6">
      <h2 className="font-semibold text-lg mb-2">
        Time-Based Expiry
      </h2>

      <p>
        Automatically disable access
        after a chosen date and time.
      </p>
    </div>
  </div>
</main>


);
}

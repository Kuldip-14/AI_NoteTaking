"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
const [isLoggedIn, setIsLoggedIn] =
useState(false);

useEffect(() => {
const token =
localStorage.getItem("token");

setIsLoggedIn(!!token);

}, []);

const handleLogout = () => {
localStorage.removeItem("token");
localStorage.removeItem("user");

window.location.href = "/";

};

return ( <nav className="border-b"> <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between"> <Link
       href="/"
       className="text-xl font-bold"
     >
AI_NoteTaking </Link>


    <div className="flex gap-4">
      {!isLoggedIn ? (
        <>
          <Link href="/login">
            Login
          </Link>

          <Link href="/register">
            Register
          </Link>
        </>
      ) : (
        <>
          <Link href="/notes/new">
            Create Note
          </Link>

          <button
            onClick={handleLogout}
          >
            Logout
          </button>
        </>
      )}
    </div>
  </div>
</nav>


);
}

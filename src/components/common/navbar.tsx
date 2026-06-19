"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
const pathname =
usePathname();

const [isLoggedIn,
setIsLoggedIn] =
useState(false);

useEffect(() => {
const token =
localStorage.getItem("token");


setIsLoggedIn(
  !!token
);


}, [pathname]);

const handleLogout = () => {
localStorage.removeItem(
"token"
);


localStorage.removeItem(
  "user"
);

window.location.href = "/";


};

return ( <nav className="border-b"> <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center"> <Link
       href="/"
       className="text-xl font-bold"
     >
AI_NoteTaking </Link>


    <div className="flex gap-4">
      {!isLoggedIn ? (
        <>
          <Link href="/">
            Home
          </Link>

          <Link href="/login">
            Login
          </Link>

          <Link href="/register">
            Register
          </Link>
        </>
      ) : (
        <>
          <Link href="/">
            Home
          </Link>

          <Link href="/notes">
            Notes
          </Link>

          <Link href="/notes/new">
            Create Note
          </Link>

          <button
            onClick={
              handleLogout
            }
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

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import LoginForm from "@/components/forms/login_form";

export default function LoginPage() {
const router = useRouter();

useEffect(() => {
const token =
localStorage.getItem("token");


if (token) {
  router.push("/notes");
}


}, [router]);

return ( <div className="max-w-md mx-auto mt-20"> <h1 className="text-2xl font-bold mb-6">
Login </h1>


  <LoginForm />
</div>


);
}

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import RegisterForm from "@/components/forms/register_form";

export default function RegisterPage() {
const router = useRouter();

useEffect(() => {
const token =
localStorage.getItem("token");


if (token) {
  router.push("/notes");
}


}, [router]);

return ( <div className="max-w-md mx-auto mt-20"> <h1 className="text-2xl font-bold mb-6">
Register </h1>


  <RegisterForm />
</div>


);
}

import LoginForm from "@/components/forms/login_form";

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-6">
        Login
      </h1>

      <LoginForm />
    </div>
  );
}
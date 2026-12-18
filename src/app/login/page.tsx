import type { Metadata } from "next";
import LoginForm from "@/app/components/login/LoginForm";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <div className="mx-auto mt-16 w-full max-w-sm px-4">
      <h1 className="mb-4 text-xl font-semibold">Login</h1>
      <LoginForm />
    </div>
  );
}

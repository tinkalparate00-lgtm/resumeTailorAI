import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In — ResumeTailor AI",
  description: "Sign in to your ResumeTailor AI account to access your resume dashboard.",
};

export default function LoginPage() {
  return <LoginForm />;
}

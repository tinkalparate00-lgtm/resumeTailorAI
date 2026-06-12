import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create Account — ResumeTailor AI",
  description: "Sign up for ResumeTailor AI and start optimizing your resume with AI-powered analysis.",
};

export default function SignupPage() {
  return <SignupForm />;
}

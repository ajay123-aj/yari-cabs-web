import type { Metadata } from "next";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Sign up",
  description: `Create your ${site.name} account with email and mobile verification.`,
};

export default function SignUpPage() {
  return (
    <AuthPageShell
      variant="sign-up"
      title="Create your account"
      subtitle="Tell us who you are, then confirm your mobile with a short code."
    >
      <SignUpForm />
    </AuthPageShell>
  );
}

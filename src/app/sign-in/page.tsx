import type { Metadata } from "next";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { SignInForm } from "@/components/auth/sign-in-form";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Sign in",
  description: `Sign in to ${site.name} with your mobile number.`,
};

export default function SignInPage() {
  return (
    <AuthPageShell
      variant="sign-in"
      title="Sign in"
      subtitle="Enter your mobile number. We will send you a one-time code to verify it is you."
    >
      <SignInForm />
    </AuthPageShell>
  );
}

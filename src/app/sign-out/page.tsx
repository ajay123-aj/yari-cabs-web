import type { Metadata } from "next";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { SignOutClient } from "@/components/auth/sign-out-client";

export const metadata: Metadata = {
  title: "Sign out",
  description: "You are being signed out.",
};

export default function SignOutPage() {
  return (
    <AuthPageShell
      variant="sign-out"
      title="Sign out"
      subtitle="Thanks for riding with us. See you on the next trip."
    >
      <SignOutClient />
    </AuthPageShell>
  );
}

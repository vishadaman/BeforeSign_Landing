import type { Metadata } from "next";
import { SignInExperience } from "@/components/auth/signin-experience";

export const metadata: Metadata = {
  title: "Sign in — BeforeSign",
  description:
    "Sign in to BeforeSign. This is a preview build — BeforeSign is currently in private pilot.",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return <SignInExperience />;
}

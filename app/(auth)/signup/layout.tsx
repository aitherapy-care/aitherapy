import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign up to aitherapy!",
  description: "Create your account to get started!",
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

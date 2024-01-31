import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Welcome to aitherapy!",
  description: "Get mental health to feel better!",
};

export default function SigninLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

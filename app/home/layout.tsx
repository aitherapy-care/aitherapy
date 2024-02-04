import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "aitherapy",
  description: "Welcome home!",
};

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

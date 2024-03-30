import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Set a New Password',
  description: 'Reset your password and continue with aitherapy!',
};

export default function SetNewPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

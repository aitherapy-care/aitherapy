import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reset Your Aitherapy Password Securely',
  description:
    'Reset your Aitherapy password safely. Follow a simple, secure process to regain access to your private AI therapy conversations.',
};

export default function ResetPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

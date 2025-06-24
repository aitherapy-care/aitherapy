import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aitherapy Privacy Policy | Your Data Stays Private',
  description:
    'Your privacy matters. Learn how Aitherapy protects your data with HIPAA-aligned safeguards, secure storage, and zero third-party sharing.',
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

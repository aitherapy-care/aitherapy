import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Faye Privacy Policy | Your Data Stays Private',
  description:
    'Your privacy matters. Learn how Faye protects your data with HIPAA-aligned safeguards, secure storage, and zero third-party sharing.',
  alternates: {
    canonical: 'https://www.talktofayeai.com/privacy-policy',
  },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

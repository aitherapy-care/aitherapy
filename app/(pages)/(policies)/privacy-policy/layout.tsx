import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Your Data, Your Privacy',
  description:
    'Learn how we protect your privacy and keep your AI therapy sessions secure. Read our Privacy Policy to understand our commitment to your data.',
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

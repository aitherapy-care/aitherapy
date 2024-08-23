import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Discover the benefits of AI Therapy with your free AI therapist. Talk with your AI therapist anytime, anywhere. Start Today for Free!',
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

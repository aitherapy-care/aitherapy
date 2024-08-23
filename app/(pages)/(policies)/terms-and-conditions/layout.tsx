import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'Discover the benefits of AI Therapy with your free AI therapist. Talk with your AI therapist anytime, anywhere. Start Today for Free!',
};

export default function TermsAndConditionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

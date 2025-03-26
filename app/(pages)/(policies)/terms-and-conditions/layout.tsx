import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | AI Therapy Usage Guidelines',
  description:
    'Review the terms and conditions for using our AI therapy platform. Understand your rights and responsibilities before getting started.',
};

export default function TermsAndConditionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

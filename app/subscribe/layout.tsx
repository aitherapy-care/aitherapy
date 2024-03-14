import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Subscribe to aitherapy!',
  description: 'Get your personal mental health companion',
};

export default function SubscribeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { ReactNode } from 'react';

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI CBT Coach - Free 24/7 Chat | Aitherapy',
  description:
    'Talk to an AI CBT Coach anytime. Private, secure and free to start. Get instant support 24/7.',
  alternates: {
    canonical: 'https://www.aitherapy.care/free',
  },
};

export default function FreeLayout({ children }: { children: ReactNode }) {
  return children;
}

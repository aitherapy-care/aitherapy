import type { ReactNode } from 'react';

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free AI Therapy Chat | Start Talking in Minutes',
  description:
    'Explore Aitherapy for free. No sign-up needed to try, just instant mental health support when you need it.',
  alternates: {
    canonical: 'https://www.aitherapy.care/free',
  },
};

export default function FreeLayout({ children }: { children: ReactNode }) {
  return children;
}

import type { ReactNode } from 'react';

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free AI Therapist | AI Therapy Helps You Feel Better',
  description:
    'Get free daily support from Aitherapy, your CBT based and HIPAA aligned AI therapist. Manage anxiety, talk anytime, and feel better with private and compassionate support.',
  alternates: {
    canonical: 'https://www.aitherapy.care/free',
  },
};

export default function FreeLayout({ children }: { children: ReactNode }) {
  return children;
}

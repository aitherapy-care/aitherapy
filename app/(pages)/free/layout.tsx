import type { ReactNode } from 'react';

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Try Free AI Therapy | Experience Your AI Therapist Now',
  description:
    'Discover AI Therapy for free! Chat with your AI therapist and explore how AI can support your mental wellness. No signup required.',
};

export default function FreeLayout({ children }: { children: ReactNode }) {
  return children;
}

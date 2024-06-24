import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Therapy with aitherapy | Affordable and Accessible AI Therapist',
  description:
    'Discover the benefits of AI therapy with aitherapy. Our AI-powered therapist offers affordable, accessible, and personalized mental health support. Try free AI therapy today.',
};

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

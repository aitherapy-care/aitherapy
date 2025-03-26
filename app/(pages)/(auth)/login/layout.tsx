import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login | Access Your AI Therapist Anytime',
  description:
    'Log in to your AI therapy account and continue your journey towards better mental wellness. Secure, private, and available 24/7.',
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

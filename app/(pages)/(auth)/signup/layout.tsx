import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign Up | Start AI Therapy for Free Today',
  description:
    'Join now and start talking to your free AI therapist. Experience AI-powered mental wellness anytime, anywhere. Sign up in seconds!',
  alternates: {
    canonical: 'https://www.talktofayeai.com/signup',
  },
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

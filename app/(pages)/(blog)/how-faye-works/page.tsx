import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How Faye Works | AI-Powered Emotional Regulation Support',
  description:
    'See how Faye uses AI to deliver personalized and private conversation. Safe, private, and available 24/7.',
  alternates: {
    canonical: 'https://www.talktofayeai.com/how-faye-works',
  },
  openGraph: {
    title: 'How Faye Works | AI-Powered Emotional Regulation Support',
    description:
      'See how Faye uses AI to deliver personalized and private conversation. Safe, private, and available 24/7.',
  },
};

export default function HowFayeWorksPage() {
  return (
    <>
      <h1 className="text-center">How Faye Works: Your Personal AI Friend</h1>
      <p>
        Faye isn&apos;t just another AI chatbot. It&apos;s a carefully designed
        AI friend that helps you have private and thoughtful conversations.
      </p>
      <p>
        Our mission is simple:{' '}
        <strong>
          to make intimate and private conversations accessible, private, and
          available whenever you need them.
        </strong>
      </p>


      {/* What Makes Faye Different */}
      <section>
        <h2>What Makes Faye Different?</h2>
        <ul className="list-disc">
          <li>
            <h3>Personalized to Your Patterns:</h3> Faye learns your emotional
            triggers and adapts techniques to what works best for you.
          </li>
          <li>
            <h3>Private and Secure:</h3> Your messages are encrypted and secure.
          </li>
          <li>
            <h3>Accessible for Everyone:</h3> No appointments, waitlists, or
            high costs &mdash; just immediate support.
          </li>
          <li>
            <h3>Smart and Compassionate:</h3> Uses adaptive AI to guide you with
            empathy and evidence-based techniques.
          </li>
        </ul>
      </section>
    </>
  );
}

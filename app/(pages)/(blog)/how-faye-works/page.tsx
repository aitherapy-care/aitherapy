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

<<<<<<< HEAD
      {/* Why Emotional Regulation? */}
      <section>
        <h2>Why Emotional Regulation?</h2>
        <p>
          Emotional regulation is the ability to understand, manage, and respond
          to your emotions in healthy ways. It&apos;s not about suppressing
          feelings &mdash; it&apos;s about recognizing them, understanding what
          triggers them, and choosing how to respond rather than react.
        </p>
        <p>Strong emotional regulation skills help you:</p>
        <ul className="list-check">
          <li>Navigate stress without becoming overwhelmed</li>
          <li>Respond thoughtfully instead of impulsively</li>
          <li>Maintain stable relationships and communication</li>
          <li>Build resilience through daily challenges</li>
          <li>Feel more in control of your emotional life</li>
        </ul>
      </section>

      {/* How It Works in Practice */}
      <section>
        <h2>How It Works in Practice</h2>
        <p>Every Faye session follows a deep conversation structure:</p>
        <ol>
          <li>
            <strong>Identify:</strong> Name the emotion you&apos;re experiencing
            and rate its intensity.
          </li>
          <li>
            <strong>Explore:</strong> Understand what triggered this emotion and
            how you&apos;re responding.
          </li>
          <li>
            <strong>Reframe:</strong> Challenge unhelpful thought patterns that
            amplify difficult emotions.
          </li>
          <li>
            <strong>Regulate:</strong> Have deep, intimate and private
            conversations with your AI friend to manage what&apos;s going on.
          </li>
          <li>
            <strong>Reflect:</strong> Track your emotional patterns and
            celebrate progress.
          </li>
        </ol>
      </section>
=======
>>>>>>> 01ddb8e (remove CBT language)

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

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Aitherapy | Meet Your AI Therapist',
  description:
    'Discover Aitherapy, an evidence-based AI therapist built with CBT techniques, emotional intelligence, and human-like support.',
  openGraph: {
    title: 'About Aitherapy | Meet Your AI Therapist',
    description:
      'Discover Aitherapy, an evidence-based AI therapist built with CBT techniques, emotional intelligence, and human-like support.',
  },
};

export default function AboutAITPage() {
  return (
    <>
      <h1>Aitherapy: Your 24/7 AI CBT Coach for Emotional Growth</h1>

      <p>
        At Aitherapy, we believe that emotional support shouldn&apos;t be
        limited by schedules, geography, cost, fear of judgment, or the courage
        it takes to speak first. Everyone deserves a private, warm, intelligent
        space to reflect on their thoughts, explore their emotions, and build
        healthier patterns—anytime they&apos;re ready.
      </p>

      <h2>Our Purpose</h2>

      <p>
        We built Aitherapy to make{' '}
        <strong>
          mental health care accessible, continuous, and skill-building
        </strong>
        . Using CBT-inspired guidance and supportive conversation, Aitherapy
        helps users:
      </p>

      <ul>
        <li>notice thought patterns</li>
        <li>
          understand the connection between thoughts, feelings, and actions
        </li>
        <li>develop coping strategies</li>
        <li>practice emotional regulation</li>
        <li>build long-term mindset skills</li>
      </ul>

      <p>
        Aitherapy is <strong>not a replacement for professional therapy</strong>
        , but a{' '}
        <strong>
          powerful companion for everyday emotional clarity, self-reflection,
          and growth
        </strong>
        .
      </p>

      <h2>How We Started</h2>

      <p>
        Aitherapy was created after recognizing how many people need support
        right now, yet face barriers such as waitlists, limited availability,
        stigma, fear of judgment, or the feeling of not knowing where to begin.
      </p>

      <p>We asked:</p>

      <blockquote>
        &quot;What if emotional support could be available anytime, without
        pressure, without labels, and without needing the perfect words?&quot;
      </blockquote>

      <p>That question became Aitherapy.</p>

      <h2>What Makes Aitherapy Different</h2>

      <ul>
        <li>
          <strong>24/7 real-time support</strong> — whenever you need to talk
        </li>
        <li>
          <strong>CBT-based skill building</strong> — for practical, actionable
          mindset growth
        </li>
        <li>
          <strong>Non-judgmental &amp; private space</strong> — no expectations
          or labels
        </li>
        <li>
          <strong>Conversation that adapts to you</strong> — not generic, not
          scripted
        </li>
        <li>
          <strong>Designed for progress, not perfection</strong>
        </li>
      </ul>

      <p>
        Aitherapy meets you where you are—whether you&apos;re processing,
        healing, growing, or simply needing someone who listens.
      </p>

      <h2>Our Philosophy</h2>

      <p>
        We grow through <strong>awareness</strong>, <strong>practice</strong>,
        and <strong>gentle consistency</strong>. Aitherapy exists to help people
        take small, meaningful steps at their own pace, with compassion,
        curiosity, and care.
      </p>

      <h2>Your Safety &amp; Privacy</h2>

      <p>
        Aitherapy is designed with strong data protection, ethical safeguards,
        and transparent technology use. It is built with{' '}
        <strong>HIPAA-inspired privacy standards and full transparency</strong>,
        ensuring your reflections remain confidential and respected.
      </p>
    </>
  );
}

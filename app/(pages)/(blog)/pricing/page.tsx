import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aitherapy Pricing | Affordable AI Therapy Plans',
  description:
    'When 10 free messages a day aren&apos;t enough, upgrade to Aitherapy Premium. Get unlimited 24/7 AI therapy powered by CBT.',
  alternates: {
    canonical: 'https://www.aitherapy.care/pricing',
  },
  openGraph: {
    title: 'Aitherapy Pricing | Affordable AI Therapy Plans',
    description:
      'When 10 free messages a day aren&apos;t enough, upgrade to Aitherapy Premium. Get unlimited 24/7 AI therapy powered by CBT.',
  },
};

export default function PricingAITPage() {
  return (
    <>
      <h1>Choose the Space That Supports Your Growth</h1>

      <p>
        Whether you&apos;re here to reflect occasionally or build a consistent
        emotional growth practice, Aitherapy offers plans that remain{' '}
        <strong>affordable, flexible, and judgment-free</strong>.
      </p>

      <h2>Free Plan — Start With Awareness</h2>

      <p>
        Perfect if you&apos;re beginning your journey or exploring how Aitherapy
        supports your thought process.
      </p>

      <ul>
        <li>10 free messages per day</li>
        <li>Instant supportive responses</li>
        <li>Private, secure space, no credit card needed</li>
        <li>CBT-based reflections and gentle guidance</li>
        <li>Delete your account and your data anytime</li>
        <li>
          <strong>Price:</strong> FREE
        </li>
        <li>
          <strong>Start anytime, no pressure</strong>
        </li>
      </ul>

      <h2>Premium — Consistency for Real Progress</h2>

      <p>
        Best for users who want deeper reflection, daily check-ins, and
        uninterrupted support.
      </p>

      <ul>
        <li>Unlimited messages, anytime</li>
        <li>Full chat history</li>
        <li>Personalized, adaptive responses</li>
        <li>Better continuity → stronger insight</li>
        <li>Build emotional skills with ongoing support</li>
        <li>Delete your account and your data anytime</li>
        <li>
          <ul>
            <strong>Price:</strong>
            <li>$14.99/month</li>
            <li>
              <span className="line-through">$149.99/year</span> $74.95/year (
              <em>50% off for a limited time only!</em>)
            </li>
          </ul>
        </li>
      </ul>

      <p>
        <strong>You&apos;re not buying &quot;more messages.&quot;</strong>
      </p>
      <p>
        <strong>You&apos;re investing in emotional clarity.</strong>
      </p>

      <h2>Why Our Pricing Matters</h2>

      <p>We believe support should be accessible, not exclusive.</p>
      <p>
        Aitherapy&apos;s pricing remains a fraction of traditional options so{' '}
        <strong>
          more people have a safe place to talk, learn, regulate, and grow
        </strong>{' '}
        without financial stress becoming another emotional burden.
      </p>
    </>
  );
}

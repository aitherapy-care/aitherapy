import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Faye Pricing | Affordable Emotional Regulation Support',
  description: `When 10 free messages a day aren't enough, upgrade to Faye Premium. Get unlimited 24/7 emotional regulation support powered by CBT.`,
  alternates: {
    canonical: 'https://www.talktofayeai.com/pricing',
  },
  openGraph: {
    title: 'Faye Pricing | Affordable Emotional Regulation Support',
    description: `When 10 free messages a day aren't enough, upgrade to Faye Premium. Get unlimited 24/7 emotional regulation support powered by CBT.`,
  },
};

export default function PricingAITPage() {
  return (
    <>
      <h1>Choose the Plan That Fits Your Emotional Regulation Journey</h1>

      <p>
        Whether you&apos;re exploring emotional regulation tools for the first
        time or building a consistent practice, Faye offers plans that remain{' '}
        <strong>affordable, flexible, and judgment-free</strong>.
      </p>

      <h2>Free Plan — Start Building Awareness</h2>

      <p>
        Perfect if you&apos;re beginning your emotional regulation journey or
        exploring how Faye helps you manage your emotions.
      </p>

      <ul>
        <li>10 free messages per day</li>
        <li>Instant emotional support and guidance</li>
        <li>Private, secure space, no credit card needed</li>
        <li>CBT-based emotional regulation techniques</li>
        <li>Delete your account and your data anytime</li>
        <li>
          <strong>Price:</strong> FREE
        </li>
        <li>
          <strong>Start anytime, no pressure</strong>
        </li>
      </ul>

      <h2>Premium — Build Lasting Regulation Skills</h2>

      <p>
        Best for users who want to develop strong emotional regulation habits
        through daily practice and continuous support.
      </p>

      <ul>
        <li>Unlimited messages, anytime</li>
        <li>Full conversation history to track emotional patterns</li>
        <li>Personalized, adaptive regulation techniques</li>
        <li>Better continuity &rarr; deeper emotional awareness</li>
        <li>Build regulation skills with consistent practice</li>
        <li>Delete your account and your data anytime</li>
        <li>
          <ul>
            <strong>Price:</strong>
            <li>
              <span className="line-through">$14.99/month</span> $11.24/month
            </li>
            <li>
              <span className="line-through">$149.90/year</span> $112.42/year
            </li>
          </ul>
        </li>
      </ul>

      <p>
        <strong>You&apos;re not buying &quot;more messages.&quot;</strong>
      </p>
      <p>
        <strong>
          You&apos;re investing in emotional regulation skills that last.
        </strong>
      </p>

      <h2>Why Our Pricing Matters</h2>

      <p>
        We believe mental wellness tools should be accessible, not exclusive.
      </p>
      <p>
        Faye&apos;s pricing is a fraction of traditional therapy costs, so{' '}
        <strong>more people can build essential emotional skills</strong>{' '}
        without financial stress becoming another emotional burden.
      </p>
    </>
  );
}

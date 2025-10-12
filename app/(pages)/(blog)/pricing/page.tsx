import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aitherapy Pricing | Affordable AI Therapy Plans',
  description:
    'When 20 free messages a day aren’t enough, upgrade to Aitherapy Premium. Get unlimited 24/7 AI therapy powered by CBT.',
  alternates: {
    canonical: 'https://www.aitherapy.care/pricing',
  },
  openGraph: {
    title: 'Aitherapy Pricing | Affordable AI Therapy Plans',
    description:
      'When 20 free messages a day aren’t enough, upgrade to Aitherapy Premium. Get unlimited 24/7 AI therapy powered by CBT.',
  },
};

export default function PricingAITPage() {
  return (
    <>
      <h1 className="text-center">Affordable AI-Powered Coaching</h1>
      <h2>Find the Right Aitherapy Plan for You</h2>
      Experience AI-powered CBT coaching with Aitherapy’s flexible pricing
      plans. Whether you&apos;re exploring AI therapy for the first time or need
      unlimited support, we have a plan that fits your needs. Get started today
      with our Freemium plan or upgrade to Premium for unlimited messaging.
      <h3>Freemium Plan - Try AI Therapy for Free</h3>
      <ul className="list-disc">
        <li>10 free messages per day</li>
        <li>No credit card required</li>
        <li>Instant AI-generated responses</li>
        <li>Secure & confidential conversations</li>
        <li>
          <strong>Price: Free</strong>
        </li>
      </ul>
      <h3>Premium Plan - Unlimited AI Coaching</h3>
      <ul className="list-disc">
        <li>Unlimited messages - Chat without restrictions</li>
        <li>24/7 access to your AI CBT Coach</li>
        <li>Personalized AI-driven insights and reflections</li>
        <li>Secure & confidential conversations</li>
        <li>Full chat history - Revisit every past conversation anytime</li>
        <li>
          <strong>Price:</strong>
        </li>
        <ul className="list-disc">
          <li>$14.99/month (billed monthly)</li>
          <li>$149.99/year (save 15% with annual billing)</li>
        </ul>
      </ul>
      <h3>Why Choose Aitherapy?</h3>
      <ul className="list-check">
        <li>
          AI-Powered Emotional Support - Get personalized responses and tools
          tailored to your goals and mindset.
        </li>
        <li>
          Affordable & Accessible - No expensive therapy bills—get unlimited
          support at a fraction of the cost.
        </li>
        <li>Private & Secure - Your conversations are 100% confidential.</li>
      </ul>
    </>
  );
}

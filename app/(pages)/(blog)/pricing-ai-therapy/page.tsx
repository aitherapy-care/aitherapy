import { Metadata } from 'next';

export const metadata: Metadata = {
  title:
    'Aitherapy Pricing | Free & Premium AI Therapy Plans – Get Started Today',
  description:
    'Explore Aitherapy’s pricing plans and start AI therapy for free! Get 30 daily messages with the Freemium plan or unlimited chat for $14.99/month. Try AI-powered mental health support today!',
  openGraph: {
    title:
      'Aitherapy Pricing | Free & Premium AI Therapy Plans – Get Started Today',
    description:
      'Explore Aitherapy’s pricing plans and start AI therapy for free! Get 30 daily messages with the Freemium plan or unlimited chat for $14.99/month. Try AI-powered mental health support today!',
  },
};

export default function PricingAITPage() {
  return (
    <>
      <h1 className="text-center">Affordable AI-Powered Therapy</h1>
      <h2>Find the Right Aitherapy Plan for You</h2>
      Experience AI-powered therapy with Aitherapy’s flexible pricing plans.
      Whether you&apos;re exploring AI therapy for the first time or need
      unlimited support, we have a plan that fits your needs. Get started today
      with our Freemium plan or upgrade to Premium for unlimited messaging.
      <h3>Freemium Plan - Try AI Therapy for Free</h3>
      <ul className="list-disc">
        <li>30 free messages per day</li>
        <li>No credit card required</li>
        <li>Instant AI-generated responses</li>
        <li>Secure & confidential conversations</li>
        <li>
          <strong>Price: Free</strong>
        </li>
      </ul>
      <h3>Premium Plan - Unlimited AI Therapy</h3>
      <ul className="list-disc">
        <li>Unlimited messages - Chat without restrictions</li>
        <li>24/7 access to your AI therapist</li>
        <li>Personalized AI-driven insights</li>
        <li>Secure & confidential conversations</li>
        <li>
          <strong>Price:</strong>
        </li>
        <ul className="list-disc">
          <li>
            <span className="line-through">$14.99/month</span>&nbsp;$3.75/month
            (billed monthly)
          </li>
          <li>
            <span className="line-through">$149.99/year</span>&nbsp;$37.47/year
            (save 15% with annual billing)
          </li>
        </ul>
      </ul>
      <h3>Why Choose Aitherapy?</h3>
      <ul className="list-check">
        <li>
          AI-Powered Mental Health Support - Get customized responses tailored
          to your emotions and needs.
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

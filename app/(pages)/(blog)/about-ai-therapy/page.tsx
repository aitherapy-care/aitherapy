import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Aitherapy | AI Therapy Chatbot for Mental Health Support',
  description:
    'Discover Aitherapy, an AI-powered therapy chatbot providing 24/7 mental health support. Get personalized AI therapy for anxiety, stress, and emotional well-being.',
  openGraph: {
    title: 'About Aitherapy | AI Therapy Chatbot for Mental Health Support',
    description:
      'Discover Aitherapy, an AI-powered therapy chatbot providing 24/7 mental health support. Get personalized AI therapy for anxiety, stress, and emotional well-being.',
  },
};

export default function AboutAITPage() {
  return (
    <>
      <h1 className="text-center">AI Therapy, Anytime, Anywhere</h1>
      <p>
        At Aitherapy, we believe that mental health support should be
        accessible, affordable, and always available. Powered by AI therapy, our
        chatbot provides instant emotional support, making it easier for people
        to manage their mental well-being without barriers. Whether you&apos;re
        seeking guidance from an AI therapist or simply need someone to talk to,
        Aitherapy is here to help—anytime, anywhere.
      </p>
      <h2>Our Mission: Breaking Barriers in Mental Health</h2>
      <p>
        Aitherapy was born out of a personal journey. I (Ali) needed mental
        health support but faced the same challenges many do—high costs, long
        wait times, and insurance restrictions. Traditional therapy wasn’t
        always an option, and I wondered:
      </p>
      <strong>
        What if anyone, anywhere, could access emotional support instantly?
      </strong>
      <p>
        This question led to the creation of Aitherapy. Together with my
        co-founder, Berkay, we built a platform that combines the power of AI
        therapy with compassionate, intelligent support, ensuring no one has to
        struggle alone.
      </p>

      <h2>How Aitherapy Works</h2>
      <p>
        Aitherapy is an AI-powered therapy chatbot designed to provide on-demand
        mental health support 24/7. Unlike traditional therapy, there’s no need
        for appointments, insurance, or high fees. Our AI therapist listens,
        reflects, and helps users manage stress, anxiety, loneliness, and other
        emotional challenges.
      </p>

      <h3>Key Features of Aitherapy:</h3>
      <ul className="list-check">
        <li>
          Personalized AI Therapy - Learns from your interactions for a more
          tailored experience.
        </li>
        <li>
          24/7 Availability - No waiting, no scheduling—support is instant.
        </li>
        <li>
          Confidential & Secure - Your privacy matters, and our AI ensures a
          safe space.
        </li>
        <li>
          Science-Backed Techniques - Uses CBT-based methods and mindfulness
          practices.
        </li>
      </ul>
      <h3>Trusted by Users Worldwide</h3>
      <p>
        Aitherapy has helped thousands of users across the globe. But don’t just
        take our word for it—check out our&nbsp;
        <a href="https://www.trustpilot.com/review/aitherapy.care">
          Trustpilot reviews
        </a>
        &nbsp; and hear real stories of people who have improved their mental
        health with the help of our AI therapy chatbot.
      </p>

      <h2>Recognized & Vetted by Trusted Platforms</h2>
      <p>
        Aitherapy has been recognized by leading platforms in mental health and
        AI technology, ensuring ethical AI therapy and high standards of care.
      </p>
      <section className="my-12 grid auto-rows-fr grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
        <a
          href="https://www.producthunt.com/products/aitherapy?utm_source=badge-follow&utm_medium=badge&utm_souce=badge-aitherapy"
          target="_blank"
          className="h-full w-full"
        >
          <Image
            src="https://api.producthunt.com/widgets/embed-image/v1/follow.svg?product_id=858498&theme=light"
            alt="Aitherapy - AI&#0045;Powered&#0032;Therapy&#0032;Chatbot | Product Hunt"
            className="h-full w-full"
            width={150}
            height={100}
          />
        </a>
        <a
          href="https://aitools.inc/tools/aitherapy?toolVerificationChallenge=5febe42e-05f7-4c78-b7a5-6e02af3f1f0d&utm_source=embed-badge-aitherapy&utm_medium=embed&utm_campaign=embed-badge-featured"
          target="_blank"
        >
          <Image
            src="https://aitools.inc/tools/aitherapy/embeds/v1/featured-badge.svg?theme=light"
            alt="Aitherapy | AI Tools"
            className="h-full w-full"
            width={150}
            height={100}
          />
        </a>
        <a
          href="https://scoutforge.net/reviews/aitherapy/"
          title="Trusted and reviewed by Scout Forge"
        >
          <Image
            src="https://scoutforge.net/wp-content/themes/wp-theme/assets/img/badges/badge-light.webp"
            alt="Trusted and Reviewed by Scout Forge"
            className="h-full w-full"
            width={150}
            height={100}
          />
        </a>
      </section>
    </>
  );
}

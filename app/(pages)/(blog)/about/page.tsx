import { Metadata } from 'next';
import Image from 'next/image';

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
      <h1 className="text-center">AI CBT Coaching, Anytime, Anywhere</h1>
      <p>
        At Aitherapy, we believe that mental wellness support should be
        accessible, affordable, and always available. Powered by AI-driven CBT
        coaching, our chatbot provides instant emotional support, making it
        easier for people to practice healthy coping strategies and manage their
        well-being without barriers. Whether you&apos;re seeking guidance from
        an AI CBT coach or simply need a safe space to talk, Aitherapy is here
        to support you - anytime, anywhere.
      </p>
      <h2>Our Mission: Breaking Barriers in Mental Wellness</h2>
      <p>
        Aitherapy was born out of a personal journey. I (Ali) needed mental
        wellness support but faced the same challenges many do—high costs, long
        wait times, and insurance restrictions. Traditional therapy wasn’t
        always an option, and I wondered:
      </p>
      <strong>
        What if anyone, anywhere, could access emotional support instantly?
      </strong>
      <p>
        This question led to the creation of Aitherapy. Together with my
        co-founder, Berkay, we built a platform that combines the power of AI
        coaching with compassionate, intelligent support, ensuring no one has to
        struggle alone.
      </p>

      <h2>How Aitherapy Works</h2>
      <p>
        Aitherapy is an AI-powered CBT coach designed to provide on-demand
        mental health support 24/7. Unlike traditional therapy, there’s no need
        for appointments, insurance, or high fees. Our AI therapist listens,
        reflects, and helps users manage everyday stress, overthinking, and
        emotional challenges.
      </p>

      <h3>Key Features of Aitherapy:</h3>
      <ul className="list-check">
        <li>
          Personalized CBT Coaching - Learns from your interactions for a more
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
          Science-Inspired Methods - Uses CBT principles and mindfulness-based
          strategies.
        </li>
      </ul>
      <h3>Trusted by Users Worldwide</h3>
      <p>
        Aitherapy has supported thousands of users across the globe. But
        don&apos;t just take our word for it—check out our&nbsp;
        <a href="https://www.trustpilot.com/review/aitherapy.care">
          Trustpilot reviews
        </a>
        &nbsp; and hear real stories of people who have found comfort, clarity,
        and growth with Aitherapy.
      </p>

      <h2>Recognized & Vetted by Trusted Platforms</h2>
      <p>
        Aitherapy has been recognized by leading platforms in digital wellness
        and AI technology, ensuring ethical AI design and high standards of user
        care and safety.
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
          href="https://startupfa.me/s/aitherapy?utm_source=www.aitherapy.care"
          target="_blank"
        >
          <Image
            src="https://startupfa.me/badges/featured-badge.webp"
            alt="Featured on Startup Fame"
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

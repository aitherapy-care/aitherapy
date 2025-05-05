import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'How Aitherapy Works: Built on Research, Backed by Experts',
  description:
    'Discover how Aitherapy provides research-backed, AI-driven mental health support. Developed with therapists and grounded in proven methods, Aitherapy ensures safe, accessible, and effective care for everyone.',
  openGraph: {
    title: 'How Aitherapy Works: Built on Research, Backed by Experts',
    description:
      'Discover how Aitherapy provides research-backed, AI-driven mental health support. Developed with therapists and grounded in proven methods, Aitherapy ensures safe, accessible, and effective care for everyone.',
  },
};

export default function HowAITWorksPage() {
  return (
    <>
      <h1 className="text-center">
        How Aitherapy Works: Built on Research, Backed by Experts
      </h1>
      <p>
        Aitherapy isn&apos;t just another AI chatbot. It&apos;s a carefully
        crafted mental wellness platform developed in close collaboration with
        licensed therapists, researchers, and engineers who deeply understand
        both technology and human psychology. Our mission is simple: to provide
        safe, reliable, and research-backed mental health support that you can
        trust.
      </p>
      <h2>Grounded in Proven Methods</h2>
      <p>
        Aitherapy integrates evidence-based techniques like Cognitive Behavioral
        Therapy (CBT), mindfulness, and guided emotional regulation strategies.
        We&apos;ve used findings from respected organizations and peer-reviewed
        studies to ensure Aitherapy&apos;s responses reflect best practices in
        digital mental health care.
      </p>
      <h2>Co-Created with Therapists</h2>
      <p>
        From day one, we&apos;ve involved licensed therapists in designing and
        reviewing our platform. Their insights have helped us:
      </p>
      <ul className="list-disc">
        <li>
          Create emotionally intelligent conversations that help users feel
          heard, valued, and understood during challenging moments
        </li>
        <li>
          Build safety features that foster a sense of security, providing
          immediate peace of mind whenever support is needed
        </li>
        <li>
          Design self-help tools that deliver transformative, lasting results
          and empower individuals to thrive.
        </li>
      </ul>
      <p>
        We continue working with clinical advisors to improve Aitherapy and
        align it with evolving mental health standards.
      </p>
      <h2>What Makes Aitherapy Different?</h2>
      <ul className="list-disc">
        <li>
          <h3>24/7 Support That Fits Your Life:</h3> Whether it&apos;s 2 AM or
          during a lunch break, Aitherapy is there—ready to help you reset,
          refocus, and reclaim your day.
        </li>
        <li>
          <h3>A Judgment-Free Zone:</h3> Talk through your fears, doubts, or
          frustrations with complete privacy. It&apos;s your safe space to feel
          seen and heard.
        </li>
        <li>
          <h3>Accessible for Everyone:</h3> No long waitlists, no sky-high
          costs—just real support when and where you need it.
        </li>
        <li>
          <h3>Smarter:</h3> Our AI adapts to your needs, offering emotional
          intelligence that feels natural, compassionate, and grounded in real
          therapeutic methods.
        </li>
      </ul>
      <p>
        Aitherapy isn&apos;t just convenient—it&apos;s designed to help you feel
        calmer, more in control, and supported every single day. That&apos;s
        what makes us different.
      </p>
      <h2>Real-World Use Cases</h2>
      <p>Aitherapy is already helping people:</p>
      <ul className="list-disc">
        <li>
          Wake up with less anxiety and more clarity by using daily grounding
          exercises
        </li>
        <li>
          Build emotional awareness by tracking mood patterns and reflecting
          through AI-guided journaling
        </li>
        <li>
          Feel genuinely heard and supported during tough moments without fear
          of judgment
        </li>
        <li>
          Replace racing thoughts with structured, science-backed strategies for
          calm and focus
        </li>
        <li>
          Rebuild confidence, one check-in at a time, using tools grounded in
          Cognitive Behavioral Therapy
        </li>
        <li>
          Sleep better, set boundaries, and rediscover motivation through
          personalized mental wellness plans
        </li>
      </ul>
      <h2>Who Aitherapy Is For</h2>
      <p>Aitherapy is a powerful tool for anyone who:</p>
      <ul className="list-disc">
        <li>Needs support outside of traditional therapy hours</li>
        <li>
          Wants to begin their mental health journey in a safe, private way
        </li>
        <li>Seeks affordable alternatives to traditional counseling</li>
        <p>
          While Aitherapy is not a replacement for professional therapy in
          serious or crisis situations, it is an ideal first step for building
          emotional resilience and managing everyday mental health challenges.
        </p>
      </ul>
      <h2>Built for Safety</h2>
      <p>
        We know that safety and trust are essential. That&apos;s why Aitherapy
        is:
      </p>
      <ul className="list-disc">
        <li>Continuously reviewed by mental health professionals</li>
        <li>Designed with HIPAA-inspired safeguards to protect your data</li>
        <li>
          Transparent about its limitations and when to seek professional help
        </li>
      </ul>
      <h2>The Future of AI-Powered Therapy</h2>
      <p>
        We believe AI can enhance—not replace—the human side of healing. As
        technology evolves, Aitherapy is committed to ethical innovation and
        ongoing collaboration with mental health experts.
      </p>
    </>
  );
}

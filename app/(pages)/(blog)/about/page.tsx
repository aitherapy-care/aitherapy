import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Faye | Your Everyday Emotional Regulation Partner',
  description:
    'Learn how Faye provides private, AI-powered emotional regulation support for everyday stress, anxiety, and emotional clarity - without judgment or pressure.',
  openGraph: {
    title: 'About Faye | Your Everyday Emotional Regulation Partner',
    description:
      'Learn how Faye provides private, AI-powered emotional regulation support for everyday stress, anxiety, and emotional clarity - without judgment or pressure.',
  },
};

export default function AboutAITPage() {
  return (
    <>
      <h1>Faye: Your Everyday Emotional Regulation Partner</h1>

      <p>
        Faye was started by two founders who experienced firsthand how difficult
        it can be to manage overwhelming emotions without the right tools or
        support. Traditional therapy can be expensive, intimidating, or simply
        out of reach and when emotions feel unmanageable, knowing where to start
        can feel impossible.
      </p>

      <p>
        We built Faye to bridge the gap between struggling alone and seeking
        professional help. A place where people can pause, recognize their
        emotions, and learn to regulate them without pressure, judgment, or
        appointments.
      </p>

      <p>
        Faye was created to make emotional regulation skills more accessible,
        private, and available in the moments people actually need them. Since
        launching, we&apos;ve been grateful to support thousands of people as
        they navigate stress, anxiety, relationship conflicts, and everyday
        emotional challenges.
      </p>

      <p>
        We believe in responsible growth and ethical use of AI. We&apos;re a
        small, focused team who care deeply about mental wellness and about
        building technology that supports people, not replaces human connection.
      </p>

      <h2>What Faye Is</h2>

      <p>
        Faye is an emotional regulation companion designed to help people
        recognize, understand, and manage their emotions using evidence-based
        approaches rooted in Cognitive Behavioral Therapy (CBT).
      </p>

      <p>
        It&apos;s built for everyday moments. Late nights. Stressful work days.
        Times when emotions feel overwhelming, but not urgent enough to book a
        therapy appointment or call someone for help.
      </p>

      <p>
        Faye does not diagnose, prescribe, or make medical decisions. It offers
        structured emotional regulation techniques and supportive conversation
        to help people better understand and respond to what they&apos;re
        experiencing.
      </p>

      <h2>How We Think About Emotional Health</h2>

      <p>
        Emotional regulation isn&apos;t only about preventing crises. It&apos;s
        about managing everyday emotional challenges, the stress that builds
        throughout the week, the anxiety before a difficult conversation, the
        frustration you can&apos;t quite shake, the emotions you struggle to
        name.
      </p>

      <p>
        We believe everyone deserves tools to navigate these moments, before
        emotions escalate or feel unmanageable.
      </p>

      <h2>Responsible Use of AI</h2>

      <p>
        We take the role of AI in emotional wellness seriously. That means clear
        boundaries on what Faye can and cannot do, a strong focus on safety and
        privacy, and a commitment to ethical design.
      </p>

      <p>
        Faye is not meant to replace human connection or professional care. We
        believe technology should support people in building their own emotional
        regulation skills, not override their judgment or isolate them from the
        real world.
      </p>

      <h2>Who Faye Is For</h2>

      <p>Faye is for people who want:</p>
      <ul className="list-disc">
        <li>A private space to process emotions without judgment</li>
        <li>Practical tools to regulate stress, anxiety, and overwhelm</li>
        <li>To build emotional awareness and response skills</li>
        <li>
          Support that fits into their daily life, not demands more from it
        </li>
      </ul>

      <p>
        Some users are in therapy and use Faye between sessions. Some are not in
        therapy. Some check in every day, others only when emotions feel
        difficult. There&apos;s no right way to use Faye.
      </p>
      <p>
        If you&apos;re in immediate danger or experiencing a mental health
        crisis, Faye is not the right tool. Please contact local emergency
        services or a qualified mental health professional. Faye is designed for
        everyday emotional regulation support, not emergency care.
      </p>
    </>
  );
}

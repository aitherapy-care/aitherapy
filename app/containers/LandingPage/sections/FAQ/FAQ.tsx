import Image from 'next/image';
import Link from 'next/link';

import * as Accordion from '@radix-ui/react-accordion';

import { MAX_ALLOWED_FREE_MESSAGE_COUNT } from '@config/freemium';

import faqMinus from '@public/faq-minus.svg';
import faqPlus from '@public/faq-plus.svg';

const FAQ = () => {
  return (
    <article className="py-global-y sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl px-4">
      <h2 className="text-primary text-[2.25rem] leading-16 font-bold md:text-[3rem] lg:text-[3.5rem]">
        FAQ
      </h2>
      <Accordion.Root
        type="multiple"
        className="relative mt-8 w-full lg:mt-24"
        defaultValue={[
          'aitherapy-definition',
          'aitherapy-help',
          'aitherapy-definition',
          'aitherapy-help',
          'aitherapy-reasons',
          'aitherapy-effective',
          'aitherapy-customization',
          'data-safety',
          'multilingual',
          'pricing',
          'different-than-human',
          'understand-emotions',
          'safe-for-mental-health',
          'topics-to-talk',
          'good-for-anxiety',
          'compare-to-others',
          'trustworthy',
          'helpful-for-men',
          'alongside-human-therapy',
        ]}
      >
        <Accordion.Item
          value="aitherapy-definition"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-lg font-semibold lg:text-xl"
                id="aitherapy-definition-header"
              >
                What is Aitherapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="aitherapy-definition-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Aitherapy is an AI therapist that offers mental health support
            powered by artificial intelligence. It uses CBT-inspired techniques
            to create meaningful, supportive conversations. Aitherapy doesn’t
            replace licensed therapists, instead, it provides on-demand,
            judgment-free coaching that helps you practice CBT skills like
            reframing thoughts, managing stress, or reflecting on emotions.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item value="aitherapy-help" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="scroll-mt-[120px] text-lg font-semibold lg:text-xl"
                id="how-can-aitherapy-help-me"
              >
                How Can Aitherapy Help Me?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="aitherapy-help-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Aitherapy can help you reflect on your thoughts, manage difficult
            emotions, and feel less alone, especially when speaking to a human
            isn’t possible. It offers a private, safe space to express yourself
            freely, without pressure or judgment. While it’s not a replacement
            for therapy, it can support emotional awareness, help you practice
            coping strategies, and strengthen your CBT skills.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="aitherapy-reasons"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-lg font-semibold lg:text-xl"
                id="aitherapy-reasons-header"
              >
                Why Aitherapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="aitherapy-reasons-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&_a]:text-blue-500"
          >
            People choose Aitherapy for many reasons:
            <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
              <li>
                Day-to-day support for common challenges like overthinking,
                burnout, or relationship stress.
              </li>
              <li>
                <strong>24/7 Availability:</strong> Start a session anytime —
                early morning, late at night, or during a break.
              </li>
              <li>
                <strong>Affordable and accessible:</strong> Aitherapy makes
                CBT-based guidance available to more people, regardless of
                income or location.
              </li>
              <li>
                <strong>Zero judgment, zero pressure:</strong> Aitherapy creates
                space for vulnerability, especially for those who find it hard
                to open up to others.
              </li>
            </ul>
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="aitherapy-effective"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-lg font-semibold lg:text-xl"
                id="aitherapy-effective-header"
              >
                Is Aitherapy Effective?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="aitherapy-effective-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Many users find Aitherapy helpful for managing stress, practicing
            CBT skills, and building self-reflection. While it isn’t a
            replacement for therapy, it’s designed as a supportive tool you can
            use regularly to feel more grounded, reflect on your emotions, and
            practice healthier thought patterns.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="aitherapy-customization"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="aitherapy-customization-header"
              >
                Can I Customize My Aitherapy Experience?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="aitherapy-customization-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Absolutely. Aitherapy adapts to your preferences over time. You can
            choose how you want to communicate whether you prefer short and
            to-the-point messages, deeper explanations, or a more conversational
            tone. You can even change the pace of responses depending on how
            you&apos;re feeling that day. Just let the chatbot know during your
            session, and it will adjust accordingly. These personalizations are
            saved securely and apply only to your individual experience, making
            every session feel more natural and aligned with your needs.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item value="data-safety" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="scroll-mt-[120px] text-lg font-semibold lg:text-xl"
                id="data-safe-with-aitherapy"
              >
                Is My Data Safe with Aitherapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="data-secure-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Yes. At Aitherapy, protecting your privacy is a top priority. All
            conversations are encrypted using industry-standard protocols, and
            we comply with strict data protection regulations like{' '}
            <Link href="/privacy-policy">GDPR</Link> and also align with{' '}
            <Link href="/privacy-policy">HIPAA</Link>. Your data is never sold,
            and you have full control over your account and conversation
            history. We regularly audit our systems, work with security experts,
            and have a robust incident response plan in place. Whether
            you&apos;re a casual user or a paying member, your emotional safety
            and data privacy are always respected.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item value="multilingual" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="multilingual-header"
              >
                Can Aitherapy Talk in My Language?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="multilingual-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Yes, Aitherapy supports many different languages to make mental
            health support inclusive and accessible. You can chat in English,
            Spanish, French, German, Italian, Portuguese, Dutch, Turkish,
            Arabic, Hindi, Russian, Chinese (Simplified & Traditional),
            Japanese, Korean, and more. To switch, simply type something like
            &quot;Can we talk in [your language]?&quot; or &quot;Switch to
            [language].&quot; The chatbot will immediately continue in your
            preferred language, offering the same level of compassion and
            guidance no matter where you’re from.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item value="pricing" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="pricing-header"
              >
                Is Aitherapy Free to Use?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="pricing-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Yes, Aitherapy offers a <Link href="/pricing">free plan</Link> where
            you can send up to 20 messages per day without paying, and
            there&apos;s no credit card needed to sign up. This allows you to
            try the experience and see how helpful it is before deciding whether
            to upgrade. Our <Link href="/pricing">premium plan</Link> unlocks
            unlimited message, giving you more freedom to explore your thoughts
            and emotions without limits.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="different-than-human"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="different-than-human-header"
              >
                How Is Aitherapy Different from a Human Therapist?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="different-than-human-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Aitherapy is not a replacement for licensed therapists, but it
            offers a helpful{' '}
            <a href="https://blog.aitherapy.care/ai-therapy-vs-traditional-therapy/">
              alternative
            </a>{' '}
            or companion tool. Human therapists provide diagnosis, treatment
            planning, and deep emotional insight. Aitherapy, powered by AI and
            trained with therapist input, offers immediate support,
            evidence-based strategies like CBT, and emotional regulation tools.
            It’s especially useful for day-to-day mental health maintenance,
            venting, and reflection between human therapy sessions.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="understand-emotions"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="understand-emotions-header"
              >
                Can AI Really Understand My Emotions?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="understand-emotions-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            While AI doesn&apos;t &quot;feel&quot; emotions, Aitherapy is
            designed to recognize emotional patterns in your language and
            respond with empathy, support, and relevant techniques. It’s been
            trained to understand how people express sadness,{' '}
            <Link href="/anxiety">anxiety</Link>,{' '}
            <Link href="/stress">stress</Link>, anger, and more. Users often{' '}
            <a href="https://www.trustpilot.com/review/aitherapy.care">say</a>{' '}
            that Aitherapy feels surprisingly intuitive, offering responses that
            feel validating and calming.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="safe-for-mental-health"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="safe-for-mental-health-header"
              >
                Is Aitherapy Safe for My Mental Health?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="safe-for-mental-health-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Yes. Aitherapy is built to follow ethical guidelines and avoid
            harmful advice. It never gives medical diagnoses or pushes specific
            decisions. Instead, it helps you reflect, understand your emotions,
            and use therapeutic tools safely. We&apos;ve{' '}
            <Link href="/how-aitherapy-works">worked with</Link> licensed
            professionals to ensure Aitherapy responds in a way that supports
            mental health rather than risks it.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item value="topics-to-talk" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="topics-to-talk-header"
              >
                What Topics Can I Talk About with Aitherapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="topics-to-talk-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            You can talk about anything on your mind:{' '}
            <Link href="/anxiety">anxiety</Link>,{' '}
            <Link href="/burnout">burnout</Link>, loneliness,{' '}
            <a href="https://blog.aitherapy.care/relationship-anxiety/">
              relationship problems
            </a>
            , <Link href="/stress">work stress</Link>, low self-esteem,{' '}
            <Link href="/overthinking">overthinking</Link>, addiction, grief, or
            even just feeling stuck. Aitherapy is here to listen and help you
            explore what you&apos;re feeling. There are no &quot;wrong&quot;
            topics, just a space for you to be honest and supported.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="good-for-anxiety"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="good-for-anxiety-header"
              >
                Is Aitherapy Good for Anxiety or Panic Attacks?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="good-for-anxiety-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Yes, many users turn to Aitherapy for help managing{' '}
            <Link href="/anxiety">anxiety</Link> or panic attacks. It can walk
            you through grounding exercises, breathing techniques, and calming
            cognitive reframes. It&apos;s not a substitute for emergency help or
            therapy for severe cases, but it’s a trusted source of immediate
            relief for many users experiencing stress or panic symptoms.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="compare-to-others"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="compare-to-others-header"
              >
                How Does Aitherapy Compare to Other AI Therapy Apps?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="compare-to-others-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Unlike many AI apps that offer generic replies, Aitherapy is{' '}
            <Link href="/how-aitherapy-works">designed</Link> with input from{' '}
            <Link href="/cbt">Cognitive Behavioral Therapy (CBT)</Link>{' '}
            practices and mental health professionals. It&apos;s one of the only
            platforms with both mobile app and website, 24/7 access, and strong
            data privacy protections aligned with{' '}
            <Link href="/privacy-policy">GDPR and HIPAA</Link>. While other apps
            charge after a few messages, Aitherapy offers{' '}
            {MAX_ALLOWED_FREE_MESSAGE_COUNT * 2} free daily messages messages
            plus a clear, affordable <Link href="/pricing">pricing plan</Link>.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item value="trustworthy" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="trustworthy-header"
              >
                What Makes Aitherapy Trustworthy?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="trustworthy-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            We prioritize trust through transparency and care. Aitherapy was
            built by people who believe everyone deserves better mental health
            support. We don&apos;t use dark patterns, misleading pricing, or
            sell your data. Everything is encrypted, customizable, and backed by
            therapist-reviewed training data. Our users{' '}
            <a href="https://www.trustpilot.com/review/aitherapy.care">
              describe
            </a>{' '}
            it as &quot;gentle&quot;, &quot;honest&quot;, and &quot;shockingly
            helpful&quot;.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item value="helpful-for-men" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="helpful-for-men-header"
              >
                Is Aitherapy Helpful for Anyone?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="helpful-for-men-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Yes, Aitherapy is supportive for anyone, especially for those who
            may feel stigmatized. Whether you&apos;re part of the LGBTQ+
            community and can&apos;t find a specialized expert, someone facing
            discrimination, or need support around men&apos;s mental health and
            the difficulty of opening up in traditional therapy, Aitherapy
            offers a safe and non-judgmental space to express yourself.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="alongside-human-therapy"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="alongside-human-therapy-header"
              >
                Can I Use Aitherapy Alongside Human Therapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Open FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <Image
                src={faqMinus}
                alt="Close FAQ answer icon"
                className="inline-block h-6 w-6 group-data-[state=closed]:hidden group-data-[state=open]:visible"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="alongside-human-therapy-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Absolutely. Many users{' '}
            <a href="https://www.trustpilot.com/review/aitherapy.care">use</a>{' '}
            Aitherapy between sessions with their human therapist. It&apos;s a
            great tool for reflection, processing emotions in real time, or
            practicing techniques like journaling or{' '}
            <Link href="/cbt">CBT exercises</Link>. Some therapists even{' '}
            <a href="https://www.nystromcounseling.com/ai/ai-therapy-vs-human-care-what-you-need-to-know">
              recommend
            </a>{' '}
            AI companions like Aitherapy to support continuity of care between
            appointments.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
      </Accordion.Root>
    </article>
  );
};

export default FAQ;

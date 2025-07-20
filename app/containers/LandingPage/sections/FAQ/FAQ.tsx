'use client';

import Image from 'next/image';
import Link from 'next/link';

import { faMinus } from '@fortawesome/free-solid-svg-icons/faMinus';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as Accordion from '@radix-ui/react-accordion';

import faqPlus from '@/public/faq-plus.svg';

const FAQ = () => {
  return (
    <article className="px-4 py-global-y sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl">
      <h2 className="text-[2.25rem] font-bold leading-[4rem] text-primary md:text-[3rem] lg:text-[3.5rem]">
        FAQ
      </h2>
      <Accordion.Root
        type="multiple"
        className="relative mt-8 w-full lg:mt-[6rem]"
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-lg font-semibold lg:text-xl"
                id="aitherapy-definition-header"
              >
                What is AI Therapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="aitherapy-definition-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            AI therapy is a type of mental health support powered by artificial
            intelligence. At Aitherapy, we use advanced AI models trained on
            evidence-based therapeutic approaches like{' '}
            <a href="https://blog.aitherapy.care/cognitive-behavioral-therapy-with-ai">
              Cognitive Behavioral Therapy (CBT)
            </a>{' '}
            to simulate meaningful, supportive conversations, similar to those
            you’d have with a licensed therapist. Unlike traditional therapy, AI
            therapy is available on demand, doesn’t require scheduling, and
            offers consistent, judgment-free support. Whether you&apos;re
            dealing with <Link href="/stress">stress</Link>,{' '}
            <Link href="/overthinking">overthinking</Link>,{' '}
            <Link href="/anxiety">anxiety</Link>, or simply{' '}
            <a href="https://blog.aitherapy.care/venting-to-ai">need to vent</a>
            , AI therapy provides accessible, affordable help anytime you need
            it.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item value="aitherapy-help" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-lg font-semibold lg:text-xl"
                id="aitherapy-help-header"
              >
                How Can AI Therapy Help Me?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="aitherapy-help-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            AI therapy can help you process your thoughts, manage difficult
            emotions, and feel less alone, especially during moments when
            speaking to a human isn&apos;t possible or practical. It gives you a
            private, safe space to express yourself freely, without pressure or
            fear of judgment. While it’s not a full replacement for a licensed
            therapist, it can help you build emotional awareness, learn coping
            strategies, and reduce mental health symptoms like anxiety, stress,
            or low mood. Many people find AI therapy to be a valuable tool
            alongside or before{' '}
            <a href="https://blog.aitherapy.care/ai-therapy-vs-traditional-therapy">
              traditional therapy
            </a>
            .
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="aitherapy-reasons"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-lg font-semibold lg:text-xl"
                id="aitherapy-reasons-header"
              >
                Why AI Therapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="aitherapy-reasons-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&_a]:text-blue-500"
          >
            People choose AI therapy for many reasons:
            <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
              <li>
                <b>Therapist-like support for common issues:</b>
                &nbsp;For many day-to-day mental health challenges like{' '}
                <Link href="/overthinking">overthinking</Link>,{' '}
                <Link href="/burnout">burnout</Link>,{' '}
                <a href="https://blog.aitherapy.care/ai-therapy-for-people-who-hate-talking-about-feelings">
                  loneliness
                </a>
                , or{' '}
                <a href="https://blog.aitherapy.care/relationship-anxiety">
                  relationship issues
                </a>
                , AI therapy offers guidance similar to what you&apos;d get from
                a human therapist.
              </li>
              <li>
                <b>24/7 Availability:</b> There&apos;s no need to wait for an
                appointment. You can start a session whenever you feel the need,
                early morning, late at night, or in the middle of your lunch
                break.
              </li>
              <li>
                <b>Affordable and accessible:</b> Aitherapy is a fraction of the{' '}
                <Link href="/pricing">cost of traditional therapy</Link>, making
                mental health support available to more people, regardless of
                income or location.
              </li>
              <li>
                <b>Zero judgment, zero pressure:</b> AI therapy creates space
                for vulnerability, especially for those who find it hard to open
                up to other people.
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-lg font-semibold lg:text-xl"
                id="aitherapy-effective-header"
              >
                Is AI Therapy Effective?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="aitherapy-effective-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Yes, AI therapy can be highly effective for many. While it may not
            fully replace human therapists for complex conditions,{' '}
            <a href="https://blog.aitherapy.care/can-ai-be-your-therapist">
              research
            </a>{' '}
            and{' '}
            <a href="https://www.trustpilot.com/review/aitherapy.care">
              real-world feedback
            </a>{' '}
            show that AI-powered tools help people reduce{' '}
            <Link href="/anxiety">anxiety</Link>, process difficult emotions,
            and feel heard. Aitherapy is trained using proven methods like CBT
            and regularly updated based on therapist and research input. Users{' '}
            <a href="https://www.trustpilot.com/review/aitherapy.care">
              report
            </a>{' '}
            feeling calmer, more emotionally stable, and better equipped to
            handle daily stress after using Aitherapy consistently. It’s
            especially helpful as a first step, ongoing check-in tool, or
            companion between traditional therapy sessions.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="aitherapy-customization"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="aitherapy-customization-header"
              >
                Can I Customize My AI Therapy Experience?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-lg font-semibold lg:text-xl"
                id="data-secure-header"
              >
                Is My Data Safe with Aitherapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="multilingual-header"
              >
                Can Aitherapy Talk in My Language?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="pricing-header"
              >
                Is Aitherapy Free to Use?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="different-than-human-header"
              >
                How Is Aitherapy Different from a Human Therapist?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="understand-emotions-header"
              >
                Can AI Really Understand My Emotions?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="safe-for-mental-health-header"
              >
                Is Aitherapy Safe for My Mental Health?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="topics-to-talk-header"
              >
                What Topics Can I Talk About with Aitherapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="good-for-anxiety-header"
              >
                Is Aitherapy Good for Anxiety or Panic Attacks?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="compare-to-others-header"
              >
                How Does Aitherapy Compare to Other AI Therapy Apps?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="compare-to-others-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Unlike many AI apps that offer generic replies, Aitherapy is{' '}
            <Link href="/how-aitherapy-works">trained</Link> with licensed
            therapists and follows{' '}
            <Link href="/cbt">Cognitive Behavioral Therapy (CBT)</Link>{' '}
            principles. It&apos;s also one of the only platforms with both
            mobile app and website, 24/7 access, and strong data privacy
            practices aligned with{' '}
            <Link href="/privacy-policy">GDPR and HIPAA</Link>. While others
            charge after a few messages, Aitherapy offers 20 messages every day
            for free and has a clear, affordable{' '}
            <Link href="/pricing">pricing plan</Link>.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item value="trustworthy" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="trustworthy-header"
              >
                What Makes Aitherapy Trustworthy?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="helpful-for-men-header"
              >
                Is Aitherapy Helpful for Men&apos;s Mental Health?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            id="helpful-for-men-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            Yes, Aitherapy is especially{' '}
            <a href="https://blog.aitherapy.care/mens-mental-health-month/">
              supportive for men
            </a>{' '}
            who struggle to open up or feel uncomfortable in traditional therapy
            settings. You can express yourself freely and privately, knowing
            there&apos;s no judgment or{' '}
            <Link href="/therapy-without-politics">bias</Link>. The chatbot
            offers tools for <Link href="/stress">stress</Link>,{' '}
            <Link href="/burnout">burnout</Link>,{' '}
            <a href="https://blog.aitherapy.care/relationship-anxiety/">
              relationship pressure
            </a>
            , and emotional regulation, areas many men silently carry.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="alongside-human-therapy"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="alongside-human-therapy-header"
              >
                Can I Use Aitherapy Alongside Human Therapy?
              </h3>
              <Image
                src={faqPlus}
                alt="Plus icon"
                className="inline-block group-data-[state=closed]:visible group-data-[state=open]:hidden"
                aria-hidden
              />
              <FontAwesomeIcon
                className="h-6 w-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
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

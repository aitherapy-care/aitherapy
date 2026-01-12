import Image from 'next/image';

import * as Accordion from '@radix-ui/react-accordion';

import faqMinus from '@public/faq-minus.svg';
import faqPlus from '@public/faq-plus.svg';

export default function FAQ() {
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
          'helpful-for-anyone',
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
            <p>
              Aitherapy is a private mental health companion designed to help
              you talk things through, make sense of what you&apos;re feeling,
              and move forward with more clarity.
            </p>
            <br />
            <p>
              It&apos;s built for moments when your mind feels crowded with
              stress, anxiety, overthinking, or low mood and you just need a
              safe, judgment-free space to process what&apos;s going on. No
              appointments. No pressure. Just support when you need it.
            </p>
            <br />
            <p>
              Aitherapy follows a simple, supportive flow:
              <br />
              <strong>
                Start talking &rarr; Understand your situation &rarr; Take
                small, meaningful actions
              </strong>
            </p>
            <br />
            <p>
              Instead of giving generic advice, Aitherapy helps you slow down
              your thoughts, understand patterns in your feelings, and explore
              practical steps that can improve your day-to-day life. All
              conversations are private and designed to feel calm, respectful,
              and human.
            </p>
            <br />
            <p>
              Aitherapy isn&apos;t a replacement for therapy. It&apos;s a
              companion for reflection, clarity, and personal growth, available
              whenever life feels overwhelming.
            </p>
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
                How can Aitherapy help me?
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
            <p>
              Aitherapy helps you{' '}
              <strong>
                slow down your thoughts, understand what you&apos;re feeling,
                and take small steps forward
              </strong>{' '}
              when life feels overwhelming.
            </p>
            <br />
            <p>
              If you&apos;re dealing with stress, anxiety, overthinking, or low
              mood, Aitherapy gives you a private space to talk things through
              without judgment. By talking things out, patterns become clearer
              and emotions feel more manageable.
            </p>
            <br />
            Aitherapy supports you by:
            <br />
            <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
              <li>
                Helping you organize scattered or overwhelming thoughts Gently
              </li>
              <li>
                exploring what&apos;s behind your feelings Offering structured,
                Cognitive
              </li>
              <li>
                Behavioral Therapy informed reflection instead of generic advice
              </li>
              <li>
                Guiding you toward realistic actions you can take at your own
                pace
              </li>
            </ul>
            <br />
            <p>
              The process is simple:
              <br />
              <strong>
                Start talking &rarr; Understand your situation &rarr; Take
                action to improve
              </strong>
            </p>
            <br />
            <p>
              Aitherapy doesn&apos;t rush you or tell you what to do. It helps
              you build clarity, self-awareness, and momentum so you can feel
              more grounded and in control of your day-to-day life.
            </p>
            <br />
            <p>
              Aitherapy is there whenever you need to think things through,
              whether it&apos;s late at night, between therapy sessions, or
              during moments when support feels out of reach.
            </p>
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
            <p>
              Aitherapy exists for the moments when stress, anxiety,
              overthinking, or low mood start piling up and you don&apos;t know
              where to begin. It gives you a calm, private space to slow things
              down, explore your thoughts, and gain clarity without judgment.
            </p>
            <br />
            <p>
              What makes Aitherapy different is its focus on understanding
              before action. You&apos;re not rushed into solutions. You&apos;re
              guided to first make sense of your situation, recognize patterns
              in how you think and feel, and then take small, realistic steps
              forward.
            </p>
            <br />
            People choose Aitherapy because it&apos;s:
            <br />
            <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
              <li>Always available</li>
              <li>Private and judgment-free</li>
              <li>
                Grounded in Cognitive Behavioral Therapy, not generic advice
              </li>
            </ul>
            <br />
            <p>
              Aitherapy is here to support you in moments, during hard days, and
              whenever you need clarity, grounding, and a way forward.
            </p>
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
                Is Aitherapy effective?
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
            <p>
              Aitherapy is designed to help you{' '}
              <strong>
                think more clearly, process your feelings, and take meaningful
                steps forward
              </strong>{' '}
              when stress, anxiety, overthinking, or low mood feel heavy.
            </p>
            <br />
            Effectiveness looks different for everyone, but many people find
            value in Aitherapy because it:
            <br />
            <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
              <li>
                Gives you a{' '}
                <strong>
                  private space to express what&apos;s on your mind
                </strong>
              </li>
              <li>Helps you notice patterns in your thoughts and feelings</li>
              <li>
                Encourages reflection based on proven Cognitive Behavioral
                Therapy style thinking
              </li>
              <li>
                Supports you in moving from confusion to clarity and from
                insight to action
              </li>
            </ul>
            <br />
            <p>
              Rather than offering quick fixes or generic advice, Aitherapy
              focuses on helping you <strong>understand yourself better</strong>
              , which can be a powerful first step toward feeling more grounded
              and in control of your life.
            </p>
            <br />
            <p>
              Aitherapy works best when you use it regularly and honestly, as
              part of your personal self-care or emotional maintenance routine.
            </p>
            <br />
            <p>
              It&apos;s not a clinical therapy or medical treatment, but many
              people feel genuinely helped by the clarity, structure, and
              support it provides in everyday moments.
            </p>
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
                Can I customize my Aitherapy experience?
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
            <p>Yes. Aitherapy adapts to you over time.</p>
            <br />
            <p>
              You can guide how conversations feel, whether you prefer short and
              direct responses, deeper explanations, or a more conversational
              tone. You can also adjust the pace depending on how you&apos;re
              feeling at the moment.
            </p>
            <br />
            <p>
              Simply let Aitherapy know during a session, and it will respond
              accordingly. These preferences are applied only to your
              experience, helping each conversation feel more natural,
              comfortable, and aligned with your needs.
            </p>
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
                Is my data safe with Aitherapy?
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
            <p>Yes. Protecting your privacy is a top priority at Aitherapy.</p>
            <br />
            <p>
              Your conversations are encrypted using industry-standard security
              practices, and we follow strict data protection principles,
              including GDPR. Our systems are designed to align with HIPAA-level
              privacy and security standards to responsibly handle sensitive
              mental health information.
            </p>
            <br />
            <p>
              You stay in control of your data and conversation history, and
              your information is used only to support your experience.
            </p>
            <br />
            <p>
              We regularly review our security practices and work to ensure that
              your conversations remain private, secure, and treated with care,
              because emotional safety starts with trust.
            </p>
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
                Can Aitherapy talk in my language?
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
            <p>
              Yes. Aitherapy automatically uses your browser&apos;s language to
              start conversations in the language you&apos;re most comfortable
              with.
            </p>
            <br />
            <p>
              If you ever want to switch, you can simply ask during the
              conversation, for example,{' '}
              <em>&quot;Can we talk in Spanish?&quot;</em> and Aitherapy will
              continue in that language. Aitherapy supports 50+ languages to
              help make mental health support more accessible and inclusive.
            </p>
            <br />
            <p>
              The goal is to make starting as effortless as possible, so you
              don&apos;t have to think about settings, just start talking in the
              language that feels right to you.
            </p>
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
                Is Aitherapy free to use?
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
            <p>
              Yes. Aitherapy offers a free plan that lets you send up to{' '}
              <strong>15 messages per day</strong>, with no credit card required
              to sign up.
            </p>
            <br />
            <p>
              This gives you a chance to experience how Aitherapy works and see
              if it feels helpful before deciding to upgrade.
            </p>
            <br />
            <p>
              If you choose the premium plan, you&apos;ll unlock{' '}
              <strong>unlimited messages and chat history</strong>, so you can
              explore your thoughts and feelings without daily limits.
            </p>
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
                How Is Aitherapy different from a human therapist?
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
            <p>
              Aitherapy is not a replacement for a human therapist, and
              it&apos;s not meant to be.
            </p>
            <br />
            <p>
              A human therapist offers licensed, clinical care through scheduled
              sessions. Aitherapy, on the other hand, is a{' '}
              <strong>private mental health companion</strong> designed for
              everyday moments when you need space to think, reflect, and gain
              clarity.
            </p>
            <br />
            The key differences:
            <br />
            <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
              <li>
                <strong>Availability</strong>
                <br />
                <p>
                  Aitherapy is available anytime, without appointments or
                  waiting lists.
                </p>
              </li>
              <li>
                <strong>Purpose</strong>
                <br />
                <p>
                  Aitherapy helps you talk things out, understand your thoughts
                  and feelings, and explore small, practical steps forward. It
                  does not diagnose, treat, or provide medical care.
                </p>
              </li>
              <li>
                <strong>Approach</strong>
                <br />
                <p>
                  Conversations are grounded in Cognitive Behavioral
                  Therapy-informed thinking, focusing on reflection and
                  understanding rather than clinical intervention.
                </p>
              </li>
              <li>
                <strong>Use case</strong>
                <br />
                <p>
                  Many people use Aitherapy between therapy sessions, while
                  waiting for therapy, or when therapy isn&apos;t accessible or
                  affordable.
                </p>
              </li>
            </ul>
            <br />
            <p>
              Aitherapy is best seen as a supportive companion for clarity and
              self-reflection, while human therapists provide personalized,
              professional treatment when deeper or clinical support is needed.
            </p>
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
                Can AI really understand my emotions?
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
            <p>
              AI doesn&apos;t feel emotions the way humans do, and Aitherapy
              doesn&apos;t pretend to.
            </p>
            <br />
            <p>
              What it <em>can</em> do is recognize emotional patterns in how you
              express yourself through language. Aitherapy is designed to notice
              signs of stress, anxiety, low mood, or emotional overwhelm and
              respond in a calm, supportive, and relevant way.
            </p>
            <br />
            <p>
              Instead of reacting randomly or giving generic advice, Aitherapy
              uses structured, Cognitive Behavioral Therapy-informed thinking to
              help you reflect, feel understood, and explore what might help
              next.
            </p>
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
                Is Aitherapy safe for my mental health?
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
            <p>
              Yes. Aitherapy is designed to be a supportive and responsible tool
              for self-reflection.
            </p>
            <br />
            <p>
              It does not provide medical diagnoses, replace therapy, or push
              specific decisions. Instead, it helps you explore your thoughts,
              understand your emotions, and reflect using structured,
              CBT-informed techniques in a safe and respectful way.
            </p>
            <br />
            <p>
              Aitherapy has been developed with input from mental health
              professionals and follows ethical guidelines to reduce the risk of
              harmful or inappropriate responses. If conversations surface
              serious distress or safety concerns, users are encouraged to seek
              support from qualified professionals or local emergency services.
            </p>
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
                What topics can I talk about with Aitherapy?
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
            <p>You can talk about anything that&apos;s on your mind.</p>
            <br />
            <p>
              Many people use Aitherapy to explore topics like stress, anxiety,
              overthinking, low mood, relationships, work pressure, self-doubt,
              life changes, and everyday emotional challenges.
            </p>
            <br />
            <p>
              Aitherapy is designed to help you reflect, understand what
              you&apos;re feeling, and think more clearly about your situation,
              whatever the topic may be. There&apos;s no need to know the
              &quot;right&quot; words or fit into a category, you can simply
              start where you are.
            </p>
            <br />
            <p>
              If something you share suggests that you may need professional or
              emergency support, Aitherapy will gently encourage you to seek
              help from a qualified mental health professional or local support
              services.
            </p>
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
                Is Aitherapy good for anxiety or panic attacks?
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
            <p>
              Many people use Aitherapy to help navigate moments of anxiety or
              intense stress.
            </p>
            <br />
            <p>
              Aitherapy can guide you through grounding exercises, breathing
              techniques, and CBT-informed reflections that may help you slow
              things down and feel more anchored in the moment. It&apos;s
              designed to support understanding and regulation, not to diagnose
              or treat panic disorders.
            </p>
            <br />
            <p>
              Aitherapy is not a substitute for emergency care or professional
              therapy, especially for severe or ongoing panic attacks. If you
              feel unsafe or overwhelmed, it&apos;s important to seek immediate
              support from a qualified professional or local emergency services.
            </p>
            <br />
            <p>
              Used as intended, Aitherapy can be a calming companion for
              managing anxious moments and building clarity over time.
            </p>
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
        <Accordion.Item
          value="helpful-for-anyone"
          className="group mb-8 bg-white"
        >
          <Accordion.Header className="mb-8">
            <Accordion.Trigger
              className="group flex w-full justify-between"
              aria-controls={undefined}
            >
              <h3
                className="text-left text-lg font-semibold lg:text-xl"
                id="helpful-for-anyone-header"
              >
                Is Aitherapy helpful for anyone?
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
            id="helpful-for-anyone-content"
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&>a]:text-blue-500"
          >
            <p>
              Aitherapy is designed for people who want a private, reflective
              space to think through stress, anxiety, overthinking, or low mood.
            </p>
            <br />
            <p>
              It&apos;s especially helpful if you&apos;re open to exploring your
              thoughts, and working toward clarity and small changes. Many
              people use Aitherapy as part of their self-care routine or
              alongside other forms of support.
            </p>
            <br />
            <p>
              That said, Aitherapy may not be the right fit for everyone. If
              you&apos;re experiencing severe distress, feel unsafe, or need
              immediate or clinical support, a human mental health professional
              or emergency services are the right place to turn.
            </p>
            <br />
            <p>
              Aitherapy works best for everyday emotional support, reflection,
              and personal growth, not as a replacement for professional care.
            </p>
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
                How does Aitherapy compare to other AI therapy apps?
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
            <p>
              Aitherapy is designed to be a private mental health companion that
              helps you talk things through, reflect on what you&apos;re
              feeling, and build clarity at your own pace.
            </p>
            <br />
            <p>
              Unlike other apps that deliver generic suggestions, Aitherapy
              focuses on structured, Cognitive Behavioral Therapy-informed
              reflection. This means conversations are designed to help you slow
              down your thoughts, explore emotional patterns, and think in ways
              that feel more grounded and meaningful.
            </p>
            <br />
            Aitherapy also prioritizes:
            <br />
            <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
              <li>
                <strong>Privacy and safety</strong> with responsible, ethical
                responses
              </li>
              <li>
                <strong>Accessibility</strong> through both web and mobile apps,
                with inclusive, language-aware support
              </li>
              <li>
                <strong>Ease of use</strong> with no appointments, waiting
                lists, or schedules
              </li>
              <li>
                <strong>A human-centered tone</strong> that feels calm,
                supportive, and non-judgmental
              </li>
            </ul>
            <p>
              While every AI support tool has its own strengths, many users find
              Aitherapy especially helpful as an everyday companion for stress,
              anxiety, overthinking, and low mood. It&apos;s designed to
              complement your personal wellness journey, whether you&apos;re in
              therapy, taking a break from it, or simply looking for reflection
              and support.
            </p>
            <p>
              It&apos;s not a substitute for professional mental health care,
              but a thoughtful companion that many people feel comfortable
              turning to when they need clarity and calm.
            </p>
            <br />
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
                Can I use Aitherapy alongside human therapy?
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
            <p>Yes. Many people use Aitherapy alongside human therapy.</p>
            <br />
            <p>
              Aitherapy can be helpful between sessions, when you want to
              reflect on what came up in therapy, organize your thoughts, or
              prepare topics you’d like to discuss with your therapist. It
              offers a private space to think things through at your own pace,
              anytime.
            </p>
            <br />
            <p>
              Aitherapy is not a replacement for professional care, but a
              supportive companion that can complement therapy by helping you
              build awareness, clarity, and consistency between sessions.
            </p>
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
      </Accordion.Root>
    </article>
  );
}

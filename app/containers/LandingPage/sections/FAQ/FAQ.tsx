'use client';

import Image from 'next/image';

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
        defaultValue={['aitherapy-definition', 'aitherapy-help']}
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
                alt=""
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
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8"
          >
            AI therapy is a form of mental health support that utilizes
            artificial intelligence to provide personalized therapy sessions. At
            Aitherapy, our chatbot is trained to simulate conversations with a
            licensed therapist, offering guidance, coping strategies, and
            emotional support. It&apos;s designed to provide accessible,
            affordable, and effective therapy without needing a human therapist
            present for every session.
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
                alt=""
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
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8"
          >
            AI therapy is here to offer a safe space where you can talk about
            your feelings without judgement. Think AI therapy as a listening
            ear, ready to understand and support you. While its not a
            replacement for a human therapist, AI therapy is here to offer
            guidance, help you understand your emotions, and suggest ways to
            cope.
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
                alt=""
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
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8"
          >
            There are several reasons why AI therapy might be a good choice:
            <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
              <li>
                <b>Same Experience as Traditional Therapy for Most Cases:</b>
                &nbsp; For many mental health issues, AI therapy can offer the
                same benefits as traditional therapy, providing tools,
                strategies, and emotional support in a personalized way.
              </li>
              <li>
                <b>Available 24/7:</b> You can access AI therapy at any time,
                day or night. There&apos;s no need to schedule appointments, and
                help is always available when you need it most.
              </li>
              <li>
                <b>Affordable:</b> AI therapy is designed to be cost-effective,
                making it accessible to a wider range of people. You can receive
                high-quality mental health support at a fraction of the cost of
                traditional therapy.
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
                alt=""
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
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8"
          >
            Yes, AI therapy has been shown to be effective for many users. While
            it might not replace a human therapist in all situations, AI therapy
            can provide significant support for individuals managing stress,
            anxiety, depression, and other mental health concerns. AI therapy
            offers on-demand access to tools and conversations that help users
            practice mindfulness, manage emotions, and receive guidance. Many
            users find AI therapy beneficial as part of their overall mental
            health care.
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
                alt=""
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
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8"
          >
            Yes! Aitherapy adapts to your preferences based on your feedback.
            You can adjust the pace and style of responses—for example, shorter,
            quicker replies or longer, more detailed ones. Simply tell Aitherapy
            during your session, and it will personalize your experience based
            on your input. These changes apply only to your version of
            Aitherapy.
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
                alt=""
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
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8"
          >
            At Aitherapy, we prioritize your data&apos;s security. Utilizing
            advanced encryption, adhering to strict data protection laws like
            GDPR, and maintaining a ready incident response plan, we ensure your
            information is handled with the utmost care. You have complete
            control over your data on our platform, and we&apos;re committed to
            continuously evolving our security practices to safeguard your
            privacy. For any queries, please feel free to reach out to us.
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
                alt=""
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
            className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8"
          >
            Yes! Aitherapy supports multiple languages, making mental health
            support accessible to people worldwide. Aitherapy can communicate in
            languages such as English, Spanish, French, German, Italian,
            Portuguese, Dutch, Arabic, Russian, Chinese (Simplified &amp;
            Traditional), Japanese, Korean, Hindi, Turkish, and many more. To
            chat in your preferred language, simply type: &quot;Can we talk in
            [your language]?&quot; or &quot;Switch to [your language].&quot;
            Aitherapy will then continue the conversation in that language.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
      </Accordion.Root>
    </article>
  );
};

export default FAQ;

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
        className="relative mt-16 w-full lg:mt-[13.5rem]"
        defaultValue={['data-safety', 'aitherapy-help']}
      >
        <Accordion.Item value="data-safety" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3
                className="text-lg font-semibold lg:text-xl"
                id="data-secure-header"
              >
                Is my data safe?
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
            At aitherapy, we prioritize your data&apos;s security. Utilizing
            advanced encryption, adhering to strict data protection laws like
            GDPR, and maintaining a ready incident response plan, we ensure your
            information is handled with the utmost care. You have complete
            control over your data on our platform, and we&apos;re committed to
            continuously evolving our security practices to safeguard your
            privacy. For any queries, please feel free to reach out to us.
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
                How can aitherapy help me?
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
            aitherapy is here to offer a safe space where you can talk about
            your feelings without judgement. Think aitherapy as a listening ear,
            ready to understand and support you. While its not a replacement for
            a human therapist, aitherapy is here to offer guidance, help you
            understand your emotions, and suggest ways to cope.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
      </Accordion.Root>
    </article>
  );
};

export default FAQ;

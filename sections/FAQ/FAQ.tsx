import * as Accordion from "@radix-ui/react-accordion";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus } from "@fortawesome/free-solid-svg-icons/faMinus";

import faqPlus from "@/public/faq-plus.svg";

const FAQ = () => {
  return (
    <article className="px-4 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl py-global-y">
      <h2 className="text-primary text-[2.25rem] md:text-[3rem] lg:text-[3.5rem] font-bold leading-[4rem]">
        FAQ
      </h2>
      <Accordion.Root
        type="multiple"
        className="mt-16 lg:mt-[13.5rem] w-full relative"
      >
        <Accordion.Item value="data-safety" className="group mb-8 bg-white">
          <Accordion.Header className="mb-8">
            <Accordion.Trigger className="group flex w-full justify-between">
              <h3 className="text-lg lg:text-xl font-semibold">Is my data safe?</h3>
              <Image
                src={faqPlus}
                alt=""
                className="inline-block group-data-[state=open]:hidden group-data-[state=closed]:visible"
                aria-hidden
              />
              <FontAwesomeIcon
                className="w-6 h-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="text-sm leading-6 lg:leading-8 tracking-[0.0125em] lg:text-base data-[state=open]:animate-[slideDown_0.3s_ease] data-[state=closed]:animate-[slideUp_0.3s_ease]">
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
              <h3 className="text-lg lg:text-xl font-semibold">
                How can aitherapy help me?
              </h3>
              <Image
                src={faqPlus}
                alt=""
                className="inline-block group-data-[state=open]:hidden group-data-[state=closed]:visible"
                aria-hidden
              />
              <FontAwesomeIcon
                className="w-6 h-6 pt-2 text-primary group-data-[state=open]:visible group-data-[state=closed]:hidden"
                icon={faMinus}
              ></FontAwesomeIcon>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="text-sm leading-6 lg:leading-8 tracking-[0.0125em] lg:text-base data-[state=open]:animate-[slideDown_0.3s_ease] data-[state=closed]:animate-[slideUp_0.3s_ease]">
            AI Therapy is here to offer a safe space where you can talk about
            your feelings without judgment. Think of me as a listening ear,
            ready to understand and support you. While I&apos;m not a
            replacement for a human therapist, I&apos;m here to offer guidance,
            help you understand your emotions, and suggest ways to cope.
            Remember, it&apos;s a conversation between us, and I&apos;m here to
            help in any way I can. AI Therapy is here to offer a safe space
            where you can talk about your feelings without judgment. Think of me
            as a listening ear, ready to understand and support you. While
            I&apos;m not a replacement for a human therapist, I&apos;m here to
            offer guidance, help you understand your emotions, and suggest ways
            to cope. Remember, it&apos;s a conversation between us, and I&apos;m
            here to help in any way I can.
          </Accordion.Content>
          <hr className="group-data-[state=open]:mt-8" />
        </Accordion.Item>
      </Accordion.Root>
    </article>
  );
};

export default FAQ;

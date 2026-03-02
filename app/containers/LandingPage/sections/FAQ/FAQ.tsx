import Image from 'next/image';

import * as Accordion from '@radix-ui/react-accordion';

import faqMinus from '@public/faq-minus.svg';
import faqPlus from '@public/faq-plus.svg';

import { type FAQItemData, faqItems } from './faqData';

function FAQItem({ id, title, content }: FAQItemData) {
  return (
    <Accordion.Item value={id} className="group mb-8 bg-white">
      <Accordion.Header className="mb-8">
        <Accordion.Trigger
          className="group flex w-full justify-between"
          aria-controls={undefined}
        >
          <h3
            className="text-left text-lg font-semibold lg:text-xl"
            id={`${id}-header`}
          >
            {title}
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
        id={`${id}-content`}
        className="text-sm leading-6 tracking-[0.0125em] data-[state=closed]:animate-[slideUp_0.3s_ease] data-[state=open]:animate-[slideDown_0.3s_ease] lg:text-base lg:leading-8 [&_a]:text-blue-500 [&>a]:text-blue-500"
      >
        {content}
      </Accordion.Content>
      <hr className="group-data-[state=open]:mt-8" />
    </Accordion.Item>
  );
}

export default function FAQ() {
  return (
    <article className="py-global-y sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl px-4">
      <h2 className="text-primary text-[2.25rem] leading-16 font-bold md:text-[3rem] lg:text-[3.5rem]">
        FAQ
      </h2>
      <Accordion.Root
        type="multiple"
        className="relative mt-8 w-full lg:mt-24"
        defaultValue={faqItems.map(item => item.id)}
      >
        {faqItems.map(item => (
          <FAQItem key={item.id} {...item} />
        ))}
      </Accordion.Root>
    </article>
  );
}

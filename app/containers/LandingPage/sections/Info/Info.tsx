'use client';

import { useState } from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import bgImage from '@/public/aitherapy-bg.svg';
import phoneImage from '@/public/info-phone.png';

const problems = [
  {
    slug: 'anxiety',
    title: 'Anxiety',
  },
  {
    slug: 'depression',
    title: 'Depression',
  },
  {
    slug: 'burnout',
    title: 'Burnout',
  },
  {
    slug: 'relationship-problems',
    title: 'Relationship Problems',
  },
  {
    slug: 'stress',
    title: 'Stress',
  },
  {
    slug: 'low-self-esteem',
    title: 'Low Self Esteem',
  },
  {
    slug: 'addiction-struggles',
    title: 'Addiction Struggles',
  },
  {
    slug: 'grief-and-loss',
    title: 'Grief & Loss',
  },
] as const;

// type IssueType = (typeof problems)[number]['slug'];

const Info = () => {
  // const [selectedItem, setSelectedItem] = useState<IssueType | ''>('');
  const router = useRouter();

  return (
    <>
      <section className="relative mb-[2rem] flex flex-col items-center bg-primary px-4 sm:mb-[5rem] sm:h-[calc(20rem+600px)] sm:px-global-x-sm md:mb-0 lg:h-[28rem] lg:flex-row lg:gap-[5rem] xl:h-[30rem] 2xl:px-global-x-xl">
        <div className="flex max-w-full flex-col gap-6 lg:ml-[5%] lg:max-w-[40%] lg:items-start">
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <span className="text-lg text-light-base sm:text-xl xl:text-2xl">
              No amount of
            </span>
            {problems.map(({ slug, title }) => (
              <button
                className={`z-10 mr-1 rounded-2xl border-[1px] border-white bg-primary px-4 py-[6px] text-base text-white transition-all hover:bg-white hover:text-black sm:text-lg xl:m-1 xl:text-xl`}
                key={slug}
                onClick={() => {}}
              >
                {title}
              </button>
            ))}
            <span className="text-lg text-light-base sm:text-xl xl:text-2xl">
              can hurt your feelings
            </span>
          </div>
          <p className="text-balance border-t-[1px] border-gray-link py-6 text-center text-sm text-gray-link lg:text-wrap lg:text-left xl:text-base">
            We continuously study global therapy research and proven techniques,
            avoiding anything harmful to build the safest most effective model.
            We&apos;re here to support you with care and compassion.
          </p>
        </div>
        <Image
          src={phoneImage}
          alt="AI therapy session with a virtual therapist"
          className="absolute bottom-0 hidden sm:block lg:left-[55vw] lg:top-auto"
          sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 55vw, (min-width: 1281px) 100vw"
          quality={100}
        />
        <Image
          src={bgImage}
          alt="Aitherapy logo in the background"
          className="absolute -right-[30%] bottom-4 sm:-right-[6%] sm:top-16 lg:top-[8rem]"
        />
      </section>
      <video
        className="my-8 sm:hidden"
        autoPlay
        playsInline
        loop
        muted
        onClick={() => router.push('/free')}
      >
        <source
          src="https://assets.aitherapy.care/ait-demo-phone.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
    </>
  );
};

export default Info;

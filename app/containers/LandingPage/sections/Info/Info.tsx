'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import useScreenSize from '@hooks/useScreenSize';

import bgImage from '@public/aitherapy-bg.svg';
import phoneImage from '@public/info-phone.png';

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
  const [startLoadingVideo, setStartLoadingVideo] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  const screenSize = useScreenSize();
  const isSmallScreen = screenSize.width < 640;

  useEffect(() => {
    setIsMounted(true);

    const handleScroll = () => {
      setStartLoadingVideo(true);
      window.removeEventListener('scroll', handleScroll);
    };

    window.addEventListener('scroll', handleScroll, { once: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <section className="bg-primary sm:px-global-x-sm 2xl:px-global-x-xl relative mb-8 flex flex-col items-center px-4 sm:mb-20 sm:h-[calc(20rem+600px)] md:mb-0 lg:h-112 lg:flex-row lg:gap-20 xl:h-120">
        <div className="flex max-w-full flex-col gap-6 lg:ml-[5%] lg:max-w-[40%] lg:items-start">
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <span className="text-light-base text-lg sm:text-xl xl:text-2xl">
              No amount of
            </span>
            {problems.map(({ slug, title }) => (
              <button
                className={`bg-primary z-10 mr-1 rounded-2xl border border-white px-4 py-[6px] text-base text-white transition-all hover:bg-white hover:text-black sm:text-lg xl:m-1 xl:text-xl`}
                key={slug}
                onClick={() => {}}
              >
                {title}
              </button>
            ))}
            <span className="text-light-base text-lg sm:text-xl xl:text-2xl">
              can hold you back
            </span>
          </div>
          <p className="border-gray-link text-gray-link border-t py-6 text-center text-sm text-balance lg:text-left lg:text-wrap xl:text-base">
            We continuously learn from global CBT research and proven
            techniques, avoiding anything harmful to build the safest most
            effective model. We&apos;re here to support you with care and
            compassion.
          </p>
        </div>
        <Image
          src={phoneImage}
          alt="AI therapy session with a virtual therapist"
          className="absolute bottom-0 hidden sm:block lg:top-auto lg:left-[55vw]"
          sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 55vw, (min-width: 1281px) 100vw"
          quality={100}
        />
        <Image
          src={bgImage}
          alt="Aitherapy logo in the background"
          className="absolute -right-[30%] bottom-4 sm:top-16 sm:-right-[6%] lg:top-32"
        />
      </section>
      {isSmallScreen && isMounted ? (
        <video
          className="my-8"
          autoPlay
          playsInline
          loop
          muted
          onClick={() => router.push('/free')}
          src={
            startLoadingVideo
              ? 'https://assets.aitherapy.care/ait-demo-phone.mp4'
              : undefined
          }
        >
          Your browser does not support the video tag.
        </video>
      ) : null}
    </>
  );
};

export default Info;

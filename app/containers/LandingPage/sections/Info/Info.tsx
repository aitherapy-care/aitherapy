'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import bgImage from '@/public/aitherapy-bg.svg';
import phoneImage from '@/public/info-phone.png';

const Info = () => {
  const router = useRouter();

  return (
    <>
      <section className="relative mb-[2rem] flex flex-col items-center bg-primary px-4 sm:mb-[5rem] sm:h-[calc(20rem+600px)] sm:px-global-x-sm lg:h-[28rem] lg:flex-row lg:gap-[5rem] xl:h-[30rem] 2xl:px-global-x-xl">
        <div className="flex flex-col items-center gap-12 pt-8 md:py-16 lg:items-start">
          <ul className="timeline timeline-vertical px-8 text-white lg:px-0 [&>li]:mb-1 [&>li]:flex">
            <li>
              <div className="timeline-middle mr-5">
                <span className="inline-block h-4 w-4 rounded-lg border-2 border-white"></span>
              </div>
              <div className="timeline-end">
                <p className="mb-0 text-sm md:text-[18px] md:leading-5">
                  Start your mental health journey with <b>aitherapy</b> today.
                </p>
              </div>
            </li>
            <li>
              <hr className="ml-[7px] mr-7 !h-[3rem] !w-[2px] bg-white" />
            </li>
            <li>
              <div className="timeline-middle mr-5">
                <span className="inline-block h-4 w-4 rounded-lg border-2 border-white"></span>
              </div>
              <div className="timeline-end">
                <p className="mb-1 text-sm md:text-[18px] md:leading-5">
                  Get help anywhere, anytime on any device
                </p>
              </div>
            </li>
          </ul>
          <Link
            href="/signup"
            className="btn btn-lg mb-12 bg-white text-lg font-semibold text-primary hover:-translate-y-1 hover:bg-white lg:ml-11"
          >
            Start AI Therapy for Free!
          </Link>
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
          alt=""
          className="absolute -right-[30%] bottom-40 sm:-right-[6%] sm:top-16 lg:top-[8rem]"
        />
      </section>
      <video
        className="my-8 sm:hidden"
        autoPlay
        playsInline
        loop
        muted
        onClick={() => router.push('/signup')}
      >
        <source
          src="https://assets.aitherapy.care/ait-demo-phone.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <p className="px-global-x-sm text-2xl font-bold lg:px-global-x-lg 2xl:px-global-x-xl">
        Trusted by 10K+ users
      </p>
    </>
  );
};

export default Info;

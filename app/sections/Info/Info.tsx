import Image from 'next/image';
import Link from 'next/link';

import bgImage from '@/public/aitherapy-bg.svg';
import phoneImage from '@/public/info-phone.png';

const Info = () => {
  return (
    <section className="relative flex h-[calc(12rem+600px)] flex-col items-center bg-primary px-4 min-[380px]:h-[calc(18rem+600px)] min-[450px]:h-[calc(20rem+600px)] md:h-[calc(24rem+600px)] sm:px-global-x-sm lg:my-[5rem] lg:h-[28rem] lg:flex-row lg:gap-[5rem] xl:h-[30rem] 2xl:px-global-x-xl">
      <div className="flex flex-col items-center gap-12 pt-8 md:py-24 lg:items-start">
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
        alt="aitherapy communicating with a user on their phone"
        className="absolute bottom-0 lg:left-[55vw] lg:top-auto"
        sizes='(max-width: 1024px) 100vw, (max-width: 1280px) 55vw, (min-width: 1281px) 100vw'
        quality={100}
      />
      <Image
        src={bgImage}
        alt=""
        className="absolute -right-[30%] bottom-40 sm:-right-[6%] sm:top-16 lg:top-[8rem]"
      />
    </section>
  );
};

export default Info;

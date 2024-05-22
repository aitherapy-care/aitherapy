import Image from 'next/image';

import bgImage from '@/public/aitherapy-bg.svg';
import phoneImage from '@/public/info-phone.svg';

const Info = () => {
  return (
    <section className="relative flex h-full flex-col-reverse items-center gap-8 bg-primary px-4 py-2 pt-[640px] sm:px-global-x-sm md:py-16 md:pt-[640px] lg:my-[5rem] lg:h-[30rem] lg:flex-row lg:gap-[5rem] lg:px-global-x-lg lg:py-8 2xl:px-global-x-xl">
      <ul className="timeline timeline-vertical text-white [&>li]:mb-4 [&>li]:flex">
        <li>
          <div className="timeline-middle mr-5">
            <span className="inline-block h-4 w-4 rounded-lg border-2 border-white"></span>
          </div>
          <div className="timeline-end">
            <p className="mb-1 text-sm md:text-[18px] md:leading-5">
              Start your journey with <b>aitherapy</b> today.
            </p>
          </div>
        </li>
        <li>
          <hr className="ml-[7px] mr-7 !h-[5rem] !w-[2px] bg-white" />
          <div className="timeline-end">
            <p className="text-sm md:text-base md:leading-6">
              <span className="font-semibold">Create a Free Account</span>{' '}
              today!
            </p>
          </div>
        </li>
        <li>
          <div className="timeline-middle mr-5">
            <span className="inline-block h-4 w-4 rounded-lg border-2 border-white"></span>
          </div>
          <div className="timeline-end">
            <p className="mb-1 text-sm md:text-[18px] md:leading-5">
              Get help anywhere, anytime
            </p>
          </div>
        </li>
        <li>
          <div className="timeline-end ml-10">
            <p className="text-sm md:text-base md:leading-6">
              Use it anywhere and anytime easily.
            </p>
          </div>
        </li>
      </ul>
      <Image
        src={phoneImage}
        alt="aitherapy communicating with a user on their phone"
        className="absolute -top-8 sm:-top-10 lg:bottom-0 lg:left-[55vw] lg:top-auto"
        quality={100}
        width={300}
        height={400}
      />
      <Image
        src={bgImage}
        alt=""
        className="absolute -right-[30%] top-0 sm:-right-[6%] sm:top-16 lg:top-[8rem]"
      />
    </section>
  );
};

export default Info;

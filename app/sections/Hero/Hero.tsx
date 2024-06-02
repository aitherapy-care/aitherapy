import Image from 'next/image';
import Link from 'next/link';

import heroImage from '@/public/hero-image.svg';
import secureIcon from '@/public/secure.svg';
import verifiedIcon from '@/public/verified.svg';

const Hero = () => (
  <main className="mt-[5rem] flex h-full flex-col items-stretch gap-[3rem] px-4 py-global-y sm:mt-[4rem] sm:gap-[8.5rem] sm:px-global-x-sm lg:mt-[5rem] lg:min-h-screen lg:px-global-x-lg xl:mt-[8rem] 2xl:px-global-x-xl">
    <header className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:justify-between">
      <div className="flex flex-col items-start justify-center">
        <h1 className="inline-block text-[1.25rem] font-bold md:text-[2rem] lg:text-[2.25rem] xl:text-[2.5rem]">
          AI Therapy for a Better You
        </h1>
        <p className="my-8 text-base leading-[2.5rem] md:max-w-[80%] lg:max-w-full md:text-[1.25rem] md:leading-[2.5rem] xl:text-[1.5rem] xl:leading-[4rem]">
          Unlike traditional therapy, AI therapy offers you<br className='hidden xl:block' /> the convenience of
          accessing help anytime, anywhere,<br className='hidden lg:block' /> without long wait times or high
          costs.
        </p>
        <Link
          className="btn btn-primary mb-8 self-center text-sm font-semibold !text-white sm:btn-lg hover:-translate-y-1 hover:bg-primary hover:text-white sm:mb-0 sm:self-start sm:text-lg"
          href="/signup"
        >
          Start AI Therapy For Free!
        </Link>
      </div>
      <Image
        src={heroImage}
        alt="communication leading to mental health improvements"
        className="h-auto w-[50vw] sm:w-[30vw]"
        priority
      />
    </header>
    <div className="flex max-w-[60rem] flex-col gap-6 self-center rounded-3xl border-[1px] border-primary bg-infobox-bg p-4 sm:flex-row sm:gap-8 sm:p-8">
      <div className="flex flex-1 items-center gap-4 rounded-3xl border-[1px] border-primary p-5">
        <Image src={secureIcon} alt="" />
        <article>
          <header>
            <h2 className="mb-[6px] text-base font-semibold text-dark-text md:text-[1.25rem]">
              Private and Secure
            </h2>
          </header>
          <p className="text-xs leading-6 text-light-text md:text-[0.875rem]">
            Keeping conversations private and safe is our top priority. We will
            never sell or share users&apos; data for advertising or marketing
            purposes.
          </p>
        </article>
      </div>
      <div className="flex flex-1 items-center gap-4 rounded-3xl border-[1px] border-border-dark p-5">
        <Image src={verifiedIcon} alt="" />
        <article>
          <header>
            <h2 className="mb-[6px] text-base font-semibold text-dark-text md:text-[1.25rem]">
              Clinically Validated
            </h2>
          </header>
          <p className="text-xs leading-6 text-light-text md:text-[0.875rem]">
            aitherapy is designed based on the latest research available in the
            mental health field to provide users with the most effective
            solutions.
          </p>
        </article>
      </div>
    </div>
  </main>
);

export default Hero;

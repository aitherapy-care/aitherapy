import Image from 'next/image';

import affordableImage from '@public/landing-page/value/affordable.svg';
import cbtImage from '@public/landing-page/value/cbt.svg';
import memoryImage from '@public/landing-page/value/memory.svg';
import securityImage from '@public/landing-page/value/security.svg';

export default function Value() {
  return (
    <section className="relative mb-[2rem] flex flex-col items-center justify-center gap-5 bg-white px-4 py-12 sm:px-global-x-sm md:py-16 lg:mb-[5rem] lg:px-global-x-lg xl:px-global-x-xl">
      <h2 className="text-balance text-center text-[2.25rem] font-bold leading-[4rem] text-black md:text-[3rem] lg:text-[3.5rem]">
        When you have <span className="text-primary">Aitherapy</span> on your
        side
      </h2>
      <p className="text-balance text-center text-base font-normal text-black">
        Discover the safest way to get mental health support with powerful
        memory, HIPAA-aligned security, and therapy rooted in evidence-based
        care
      </p>
      <div className="flex-col items-center justify-start lg:mt-2 lg:grid lg:grid-cols-3 lg:grid-rows-4 lg:items-stretch lg:justify-start lg:gap-4">
        <div className="col-[1_/_span_1] row-[1_/_span_2] rounded-md bg-white p-2">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border-[1px] border-black/10 bg-[#f7f6f3] pt-6">
            <div>
              <h1 className="text-center text-lg font-semibold">
                HIPAA-aligned security
              </h1>
              <p className="text-center text-sm font-medium">
                Your data stays safe and private.
              </p>
            </div>
            <Image
              className="aspect-auto w-1/2 lg:w-4/5"
              src={securityImage}
              alt="lock icon"
            />
          </div>
        </div>

        <div className="col-[2_/_span_1] row-[1_/_span_2] rounded-md bg-white p-2">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border-[1px] border-black/10 bg-[#fffbf7] pb-3">
            <Image
              className="aspect-auto w-1/2 lg:w-4/5"
              src={memoryImage}
              alt="brain icon"
            />
            <div>
              <h1 className="text-center text-lg font-semibold">
                Powerful memory
              </h1>
              <p className="text-center text-sm font-medium">
                Remembers what matters to you.
              </p>
            </div>
          </div>
        </div>

        <div className="col-[3_/_span_1] row-[1_/_span_3] rounded-md bg-white p-2">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border-[1px] border-black/10 bg-[#fffbf7] pb-3">
            <Image
              className="aspect-auto w-1/2 lg:aspect-square lg:w-full"
              src={affordableImage}
              alt="wallet icon with a heart on it"
            />
            <div>
              <h1 className="text-center text-lg font-semibold">
                Affordable Pricing
              </h1>
              <p className="text-center text-sm font-medium">
                Therapy that fits your budget.
              </p>
            </div>
          </div>
        </div>

        <div className="col-[1_/_span_2] row-[3_/_span_2] rounded-md bg-white p-2 lg:p-0">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border-[1px] border-black/10 bg-[#fffefd] pb-3">
            <Image
              className="aspect-auto w-1/2 lg:w-1/3"
              src={cbtImage}
              alt="book with a green check on one of its pages"
            />
            <div>
              <h1 className="text-center text-lg font-semibold">
                Trained in Cognitive Behavioral Therapy
              </h1>
              <p className="text-center text-sm font-medium">
                Backed by real therappeutic methods.
              </p>
            </div>
          </div>
        </div>

        <div className="col-[3_/_span_1] row-[4_/_span_1] mt-4 flex items-center justify-center rounded-md bg-primary px-4 py-2 lg:mt-0 lg:px-2 lg:py-0">
          <p className="text-balance text-center text-base font-medium text-white">
            We’re just getting started. Even more powerful features are on the
            way.
          </p>
        </div>
      </div>
    </section>
  );
}

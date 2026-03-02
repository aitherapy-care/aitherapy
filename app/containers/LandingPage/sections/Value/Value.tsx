import Image from 'next/image';
import Link from 'next/link';

import availableImage from '@public/landing-page/value/available.png';
import cbtImage from '@public/landing-page/value/cbt.png';
import memoryImage from '@public/landing-page/value/memory.png';
import securityImage from '@public/landing-page/value/security.png';

export default function Value() {
  return (
    <section className="sm:px-global-x-sm lg:px-global-x-lg xl:px-global-x-xl relative mb-8 flex flex-col items-center justify-center gap-5 bg-white px-4 py-12 md:py-16 lg:mb-20">
      <h2 className="text-center text-[2.25rem] leading-16 font-bold text-balance text-black md:text-[3rem] lg:text-[3.5rem]">
        When you have <span className="text-primary">Faye</span> on your side
      </h2>
      <p className="text-center text-base font-normal text-balance text-black">
        Science-backed emotional regulation that works around your life
      </p>
      <div className="flex-col items-center justify-start lg:mt-2 lg:grid lg:grid-cols-3 lg:grid-rows-4 lg:items-stretch lg:justify-start lg:gap-4">
        <div className="col-[1/span_1] row-[1/span_2] rounded-md bg-white p-2">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border border-black/10 bg-[#f7f6f3] pt-6">
            <div>
              <h1 className="text-center text-lg font-semibold">
                Complete Privacy
              </h1>
              <p className="text-center text-sm font-medium">
                Bank-level encryption. Your data never leaves secure servers.
              </p>
            </div>
            <Image
              className="aspect-auto w-1/2 lg:w-4/5"
              sizes="(max-width: 1024px) 50vw, 33vw"
              quality={100}
              src={securityImage}
              alt="lock icon"
            />
          </div>
        </div>

        <div className="col-[2/span_1] row-[1/span_2] rounded-md bg-white p-2">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border border-black/10 bg-[#fffbf7] pb-3">
            <Image
              className="aspect-auto w-1/2 lg:w-4/5"
              sizes="(max-width: 1024px) 50vw, 33vw"
              quality={100}
              src={memoryImage}
              alt="brain icon"
            />
            <div>
              <h1 className="text-center text-lg font-semibold">
                Learns Your Patterns
              </h1>
              <p className="text-center text-sm font-medium">
                Remembers what triggers you and suggests personalized
                strategies.
              </p>
            </div>
          </div>
        </div>

        <div className="col-[3/span_1] row-[1/span_3] rounded-md bg-white p-2">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border border-black/10 bg-[#fffbf7] pb-3">
            <Image
              className="aspect-auto w-1/2 lg:aspect-square lg:w-full"
              sizes="(max-width: 1024px) 50vw, 33vw"
              src={availableImage}
              alt="wallet icon with a heart on it"
            />
            <div>
              <h1 className="text-center text-lg font-semibold">
                Always Available
              </h1>
              <p className="text-center text-sm font-medium">
                No appointments, no waiting. Support when emotions hit hardest.
              </p>
            </div>
          </div>
        </div>

        <Link
          className="col-[1/span_2] row-[3/span_2] rounded-md bg-white p-2 lg:p-0"
          href="/how-faye-works"
        >
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border border-black/10 bg-[#fffefd] pb-3">
            <Image
              className="aspect-auto w-1/2 lg:w-1/3"
              sizes="(max-width: 1024px) 50vw, 33vw"
              src={cbtImage}
              alt="book with a green check on one of its pages"
            />
            <div>
              <h1 className="text-center text-lg font-semibold">
                Evidence-Based
              </h1>
              <p className="text-center text-sm font-medium">
                Built on CBT and emotional regulation research
              </p>
            </div>
          </div>
        </Link>

        <div className="bg-primary col-[3/span_1] row-[4/span_1] mt-4 flex flex-col items-center justify-center rounded-md px-4 py-2 lg:mt-0 lg:px-2 lg:py-0">
          <h1 className="text-center text-lg font-semibold text-white">
            Effortlessly Simple
          </h1>
          <p className="text-center text-base font-medium text-balance text-white">
            Open app, start talking. No complicated setup or journaling prompts.
          </p>
        </div>
      </div>
    </section>
  );
}

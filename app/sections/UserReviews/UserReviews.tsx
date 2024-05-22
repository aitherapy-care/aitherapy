import Image from 'next/image';

import avatarOne from '@/public/avatar-1.png';
import avatarTwo from '@/public/avatar-2.png';
import avatarThree from '@/public/avatar-3.png';
import blockquoteImage from '@/public/blockquote.svg';

const UserReviews = () => {
  return (
    <section className="relative my-[2rem] flex flex-col items-center gap-[2.5rem] px-4 sm:px-global-x-sm lg:my-[5rem] lg:flex-row lg:px-global-x-lg xl:gap-[4.5rem] 2xl:px-global-x-xl">
      <article className="relative flex h-[27.5rem] w-full flex-1 flex-col items-start rounded-3xl bg-card px-6 pb-20 pt-10 lg:h-[32rem]">
        <Image src={blockquoteImage} alt="" />
        <blockquote className="mb-8 mt-9 text-base font-medium lg:text-xl">
          “Finding aithreapy has been a<br /> game-changer for me. It actually
          listens and offers valuable insights, making me feel understood and
          supported like never before.”
        </blockquote>
        <div className="absolute bottom-10 flex items-center justify-start gap-4 lg:bottom-20">
          <Image
            src={avatarOne}
            alt=""
            width={48}
            height={48}
            className="rounded-full"
          />
          <span className="text-sm font-semibold lg:text-base lg:leading-6">
            Tom P.
          </span>
        </div>
      </article>
      <article className="relative flex h-[27.5rem] w-full flex-1 flex-col items-start rounded-3xl bg-card px-6 pb-20 pt-10 lg:h-[32rem]">
        <Image src={blockquoteImage} alt="" />
        <blockquote className="mb-8 mt-9 text-base font-medium lg:text-xl">
          “As someone who felt hesitant about traditional therapy, aitherapy has
          been a revelation for me.”
        </blockquote>
        <div className="absolute bottom-10 flex items-center justify-start gap-4 lg:bottom-20">
          <Image
            src={avatarTwo}
            alt=""
            width={48}
            height={48}
            className="rounded-full"
          />
          <span className="text-sm font-semibold lg:text-base lg:leading-6">
            Elizabeth M.
          </span>
        </div>
      </article>
      <article className="relative flex h-[27.5rem] w-full flex-1 flex-col items-start rounded-3xl bg-card px-6 pb-20 pt-10 lg:h-[32rem]">
        <Image src={blockquoteImage} alt="" />
        <blockquote className="mb-8 mt-9 text-base font-medium lg:text-xl">
          aitherapy has been a lifeline for me. It gives me the privacy I need
          to open up and find the support I crave in my life.”
        </blockquote>
        <div className="absolute bottom-10 flex items-center justify-start gap-4 lg:bottom-20">
          <Image
            src={avatarThree}
            alt=""
            width={48}
            height={48}
            className="rounded-full"
          />
          <span className="text-sm font-semibold lg:text-base lg:leading-6">
            Nick G.
          </span>
        </div>
      </article>
    </section>
  );
};

export default UserReviews;

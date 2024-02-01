import Image from "next/image";

import blockquoteImage from "@/public/blockquote.svg";
import avatarOne from "@/public/avatar-1.png";
import avatarTwo from "@/public/avatar-2.png";
import avatarThree from "@/public/avatar-3.png";

const UserReviews = () => {
  return (
    <section className="px-4 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl flex flex-col lg:flex-row items-center relative gap-[2.5rem] xl:gap-[4.5rem] my-[2rem] lg:my-[5rem]">
      <article className="rounded-3xl flex flex-col items-start bg-card pt-10 pb-20 px-6 flex-1 h-[27.5rem] lg:h-[32rem] relative w-full">
        <Image src={blockquoteImage} alt="" />
        <blockquote className="text-base lg:text-xl font-medium mt-9 mb-8">
          “Finding aithreapy has been a<br /> game-changer for me. It actually
          listens and offers valuable insights, making me feel understood and
          supported like never before.”
        </blockquote>
        <div className="flex items-center justify-start gap-4 absolute bottom-10 lg:bottom-20">
          <Image
            src={avatarOne}
            alt=""
            width={48}
            height={48}
            className="rounded-full"
          />
          <span className="text-sm lg:text-base lg:leading-6 font-semibold">Tom P.</span>
        </div>
      </article>
      <article className="rounded-3xl flex flex-col items-start bg-card pt-10 pb-20 px-6 flex-1 h-[27.5rem] lg:h-[32rem] relative w-full">
        <Image src={blockquoteImage} alt="" />
        <blockquote className="text-base lg:text-xl font-medium mt-9 mb-8">
          “As someone who felt hesitant about traditional therapy, iListen has
          been a revelation for me.”
        </blockquote>
        <div className="flex items-center justify-start gap-4 absolute bottom-10 lg:bottom-20">
          <Image
            src={avatarTwo}
            alt=""
            width={48}
            height={48}
            className="rounded-full"
          />
          <span className="text-sm lg:text-base lg:leading-6 font-semibold">
            Elizabeth M.
          </span>
        </div>
      </article>
      <article className="rounded-3xl flex flex-col items-start bg-card pt-10 pb-20 px-6 flex-1 h-[27.5rem] lg:h-[32rem] relative w-full">
        <Image src={blockquoteImage} alt="" />
        <blockquote className="text-base lg:text-xl font-medium mt-9 mb-8">
          “iListen has been a lifeline for me. It gives me the privacy I need to
          open up and find the support I crave in my life.”
        </blockquote>
        <div className="flex items-center justify-start gap-4 absolute bottom-10 lg:bottom-20">
          <Image
            src={avatarThree}
            alt=""
            width={48}
            height={48}
            className="rounded-full"
          />
          <span className="text-sm lg:text-base lg:leading-6 font-semibold">Nick G.</span>
        </div>
      </article>
    </section>
  );
};

export default UserReviews;

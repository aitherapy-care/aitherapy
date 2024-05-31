import Image, { StaticImageData } from 'next/image';

import blockquoteImage from '@/public/blockquote.svg';

type ReviewCardProps = {
  avatar: StaticImageData;
  name: string;
  quote: string;
};

const ReviewCard = ({ avatar, name, quote }: ReviewCardProps) => (
  <article className="relative flex h-[27.5rem] flex-1 w-full flex-col items-start rounded-3xl bg-card px-6 pb-20 pt-10 md:max-w-full lg:h-[32rem]">
    <Image src={blockquoteImage} alt="" />
    <blockquote className="mb-8 mt-9 text-base font-medium lg:text-xl">
      “{quote}”
    </blockquote>
    <div className="absolute bottom-10 flex items-center justify-start gap-4 lg:bottom-20">
      <Image
        src={avatar}
        alt=""
        width={48}
        height={48}
        className="rounded-full"
      />
      <span className="text-sm font-semibold lg:text-base lg:leading-6">
        {name}
      </span>
    </div>
  </article>
);

export default ReviewCard;

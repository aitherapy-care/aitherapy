import Image, { StaticImageData } from 'next/image';

import blockquoteImage from '@/public/blockquote.svg';

type ReviewCardProps = {
  avatar: StaticImageData;
  name: string;
  quote: string;
};

const ReviewCard = ({ avatar, name, quote }: ReviewCardProps) => (
  <article className="relative flex h-[28.5rem] w-full flex-1 flex-col items-start rounded-3xl bg-card px-6 py-10 md:max-w-full lg:h-[34rem]">
    <Image src={blockquoteImage} alt="blockquote icon" />
    <blockquote className="mb-8 mt-9 text-sm lg:text-base font-medium">
      “{quote}”
    </blockquote>
    <div className="absolute bottom-6 flex items-center justify-start gap-4 lg:bottom-10">
      <Image
        src={avatar}
        alt={`${name} avatar`}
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

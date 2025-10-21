import Image, { type StaticImageData } from 'next/image';

import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// order is mixed because of being selective on which reviews to show
import avatarOne from '@public/avatar-4.png';
import avatarTwo from '@public/avatar-5.png';
import avatarThree from '@public/avatar-6.png';
import avatarFour from '@public/avatar-7.png';
import avatarFive from '@public/avatar-8.png';
import avatarSix from '@public/avatar-9.png';
import avatarSeven from '@public/avatar-10.png';
import avatarEight from '@public/avatar-11.png';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import quotes from './socialProof.json';

type ReviewCardProps = {
  avatar: StaticImageData;
  name: string;
  quote: string;
};

const stars = [...Array(5)].map((_, index) => (
  <FontAwesomeIcon
    key={`star-${index}`}
    className="mr-1 inline"
    color="#3664FD"
    icon={faStar}
  />
));

function ReviewCard({ avatar, name, quote }: ReviewCardProps) {
  return (
    <article className="bg-card relative flex h-40 flex-1 flex-col items-center justify-between rounded-md px-6 py-2 md:max-w-full lg:h-36 2xl:h-48">
      <div>{stars}</div>
      <blockquote className="font-regular text-center text-sm text-pretty 2xl:text-base">
        “{quote}”
      </blockquote>
      <div className="flex items-center justify-start gap-2 lg:bottom-10">
        <Image
          src={avatar}
          alt={`${name} avatar`}
          width={32}
          height={32}
          className="rounded-full"
        />
        <span className="text-sm font-semibold lg:text-base lg:leading-6 2xl:text-base">
          {name}
        </span>
      </div>
    </article>
  );
}

export default function SocialProof() {
  const avatars = [
    avatarOne,
    avatarTwo,
    avatarThree,
    avatarFour,
    avatarFive,
    avatarSix,
    avatarSeven,
    avatarEight,
  ];

  const reviews = quotes.map(review => (
    <SwiperSlide key={review.id} className="flex justify-center px-6">
      <ReviewCard {...review} avatar={avatars[Number(review.id) - 1]} />
    </SwiperSlide>
  ));

  return (
    <section className="my-2 flex max-w-screen justify-center gap-1 px-4 md:max-w-lg lg:max-w-(--breakpoint-md)">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 4000 }}
        speed={1000}
        loop
        slidesPerView={1}
        spaceBetween={30}
      >
        {reviews}
      </Swiper>
    </section>
  );
}

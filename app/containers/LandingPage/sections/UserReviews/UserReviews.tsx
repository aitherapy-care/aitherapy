'use client';
import dynamic from 'next/dynamic';

import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import useScreenSize from '@hooks/useScreenSize';

import avatarOne from '@public/avatar-1.png';
import avatarTwo from '@public/avatar-2.png';
import avatarThree from '@public/avatar-3.png';
import avatarFour from '@public/avatar-4.png';
import avatarFive from '@public/avatar-5.png';
import avatarSix from '@public/avatar-6.png';
import avatarSeven from '@public/avatar-7.png';
import avatarEight from '@public/avatar-8.png';
import avatarNine from '@public/avatar-9.png';
import avatarTen from '@public/avatar-10.png';
import avatarEleven from '@public/avatar-11.png';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import ReviewCard from './ReviewCard';
import quotes from './reviews.json';

function UserReviews() {
  const avatars = [
    avatarOne,
    avatarTwo,
    avatarThree,
    avatarFour,
    avatarFive,
    avatarSix,
    avatarSeven,
    avatarEight,
    avatarNine,
    avatarTen,
    avatarEleven,
  ];

  const screenSize = useScreenSize();

  const isMediumScreen = screenSize.width >= 768 && screenSize.width < 1024;
  const isLargeScreen = screenSize.width >= 1024;

  const reviews = quotes.map(review => (
    <SwiperSlide key={review.id}>
      <ReviewCard {...review} avatar={avatars[Number(review.id) - 1]} />
    </SwiperSlide>
  ));

  return (
    <>
      <p className="sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl px-4 text-2xl font-bold">
        Trusted by 10K+ users
      </p>
      <section className="sm:px-global-x-sm 2xl:px-global-x-xl relative my-8 flex flex-row items-center gap-10 px-4 lg:my-20 xl:gap-18">
        <Swiper
          modules={[Autoplay, Navigation]}
          autoplay={{ delay: 4000 }}
          speed={1000}
          loop
          slidesPerView={isLargeScreen ? 3 : isMediumScreen ? 2 : 1}
          spaceBetween={30}
        >
          {reviews}
        </Swiper>
      </section>
    </>
  );
}

const DynamicUserReviews = dynamic(() => Promise.resolve(UserReviews), {
  ssr: false,
});

export default DynamicUserReviews;

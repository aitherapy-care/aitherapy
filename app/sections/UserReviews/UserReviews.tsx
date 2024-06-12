'use client';

import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import ReviewCard from './ReviewCard';
import quotes from './reviews.json';
import useScreenSize from '@/app/hooks/useScreenSize';
import avatarOne from '@/public/avatar-1.png';
import avatarTwo from '@/public/avatar-2.png';
import avatarThree from '@/public/avatar-3.png';
import avatarFour from '@/public/avatar-4.png';
import avatarFive from '@/public/avatar-5.png';

const UserReviews = () => {
  const avatars = [avatarOne, avatarTwo, avatarThree, avatarFour, avatarFive];

  const screenSize = useScreenSize();

  const isLargeScreen = screenSize.width >= 768;

  const reviews = quotes.map(review => (
    <SwiperSlide key={review.id}>
      <ReviewCard {...review} avatar={avatars[Number(review.id) - 1]} />
    </SwiperSlide>
  ));

  return (
    <section className="relative my-[2rem] flex flex-row items-center gap-[2.5rem] px-4 sm:px-global-x-sm lg:my-[5rem] lg:px-global-x-lg xl:gap-[4.5rem] 2xl:px-global-x-xl">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 4000 }}
        speed={1000}
        loop
        slidesPerView={isLargeScreen ? 3 : 1}
        spaceBetween={30}
        className=""
      >
        {reviews}
      </Swiper>
    </section>
  );
};

export default UserReviews;

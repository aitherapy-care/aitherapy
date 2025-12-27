'use client';
import { Suspense, useEffect, useState } from 'react';

import useScreenSize from '@hooks/useScreenSize';

function VideoSkeleton() {
  return (
    <div className="skeleton hidden h-[342px] w-48 sm:block lg:h-[455px] lg:w-64 xl:h-[570px] xl:w-80 2xl:h-[684px] 2xl:w-96"></div>
  );
}

export default function CTAVideo() {
  const [isMounted, setIsMounted] = useState(false);
  const screenSize = useScreenSize();
  const isSmallScreen = screenSize.width < 640;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  if (isSmallScreen) return null;

  return (
    <div className="w-48 overflow-hidden outline-hidden focus:outline-hidden lg:w-64 xl:w-80 2xl:w-96">
      <Suspense fallback={<VideoSkeleton />}>
        <video
          className="relative bottom-px h-full w-full object-cover"
          autoPlay
          playsInline
          loop
          muted
        >
          <source
            src="https://assets.aitherapy.care/ait-demo.mp4"
            type="video/mp4"
          />
        </video>
      </Suspense>
    </div>
  );
}

import { Suspense } from 'react';

function VideoSkeleton() {
  return (
    <div className="skeleton hidden h-[342px] w-48 sm:block lg:h-[455px] lg:w-64 xl:h-[570px] xl:w-80 2xl:h-[684px] 2xl:w-96"></div>
  );
}

export default function CTAVideo() {
  return (
    <div className="hidden w-48 overflow-hidden outline-hidden focus:outline-hidden sm:block lg:w-64 xl:w-80 2xl:w-96">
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

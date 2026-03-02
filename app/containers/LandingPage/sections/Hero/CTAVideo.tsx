import { Suspense } from 'react';

function VideoSkeleton() {
  return (
    <div className="skeleton hidden h-[342px] w-48 sm:block lg:h-[455px] lg:w-64 xl:h-[570px] xl:w-80 2xl:h-[684px] 2xl:w-96"></div>
  );
}

export default function CTAVideo() {
  return (
    <div className="hidden w-40 overflow-hidden outline-hidden focus:outline-hidden sm:block lg:w-56 xl:mt-4 xl:w-72 2xl:w-80">
      <Suspense fallback={<VideoSkeleton />}>
        <video
          className="relative bottom-px hidden h-full w-full object-cover sm:block"
          autoPlay
          playsInline
          loop
          muted
          aria-description="using AI emotional regulation app to manage anxiety and stress"
        >
          <source
            src="https://assets.talktofayeai.com/faye-demo-desktop.mp4"
            type="video/mp4"
          />
        </video>
      </Suspense>
    </div>
  );
}

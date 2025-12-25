const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    qualities: [25, 50, 75, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
        port: '',
        pathname: '**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/ai-therapy-blog',
        destination: 'https://blog.aitherapy.care',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/ai-therapy-explained',
        destination: 'https://blog.aitherapy.care/ai-therapy-explained',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/ai-therapy-for-anxiety',
        destination: 'https://blog.aitherapy.care/ai-therapy-for-anxiety',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/ai-therapy-tools-2025',
        destination: 'https://blog.aitherapy.care/ai-therapy-tools-2025',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/ai-therapy-vs-traditional-therapy',
        destination:
          'https://blog.aitherapy.care/ai-therapy-vs-traditional-therapy',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/can-ai-be-used-as-a-therapist',
        destination:
          'https://blog.aitherapy.care/can-ai-be-used-as-a-therapist',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/can-ai-be-your-therapist-chatgpt-research',
        destination: 'https://blog.aitherapy.care/can-ai-be-your-therapist',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/cbt-with-ai',
        destination:
          'https://blog.aitherapy.care/cognitive-behavioral-therapy-with-ai',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/digital-mental-health-tools',
        destination: 'https://blog.aitherapy.care/digital-mental-health-tools',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/fear-of-ai-therapy-turing-heads-in-sand',
        destination:
          'https://blog.aitherapy.care/fear-of-ai-therapy-turing-heads-in-sand',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/free-ai-therapist',
        destination: 'https://blog.aitherapy.care/free-ai-therapist',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/mental-health-support-during-recession',
        destination:
          'https://blog.aitherapy.care/mental-health-support-during-recession',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/ai-therapy-vs-traditional-therapy-benefits',
        destination:
          'https://blog.aitherapy.care/ai-therapy-vs-traditional-therapy',
        permanent: true,
      },
      {
        source: '/ai-therapy-blog/why-we-started-aitherapy-free-ai-therapist',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/online-therapy/why-we-started-aitherapy-free-ai-therapist',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/online-therapy-for-anxiety',
        destination: '/anxiety',
        permanent: true,
      },
      {
        source: '/online-therapy-for-stress',
        destination: '/stress',
        permanent: true,
      },
      {
        source: '/online-therapy-for-depression',
        destination: '/depression',
        permanent: true,
      },
      {
        source: '/online-therapy-for-burnout',
        destination: '/burnout',
        permanent: true,
      },
      {
        source: '/cbt-ai-therapy',
        destination: '/cbt',
        permanent: true,
      },
      {
        source: '/about-ai-therapy',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/pricing-ai-therapy',
        destination: '/pricing',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/__/auth',
        destination: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseapp.com/__/auth`,
      },
      {
        source: '/__/auth/:path*',
        destination: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseapp.com/__/auth/:path*`,
      },
      {
        source: '/__/firebase/init.json',
        destination: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseapp.com/__/firebase/init.json`,
      },
    ];
  },
};

module.exports = withBundleAnalyzer(nextConfig);

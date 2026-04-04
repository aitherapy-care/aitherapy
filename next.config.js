/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    inlineCss: true,
  },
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
        source: '/online-therapy/why-we-started-aitherapy-free-ai-therapist',
        destination: '/about',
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
    return {
      beforeFiles: [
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
      ],
    };
  },
};

module.exports = nextConfig;

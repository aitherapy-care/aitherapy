import type { Metadata, Viewport } from 'next';
import { Poppins } from 'next/font/google';
import { headers } from 'next/headers';
import Script from 'next/script';

import type { FAQStructuredData } from '@ait-types/seo';

import './globals.css';

const faqStructuredData: FAQStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is AI Therapy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `AI therapy is a form of mental health support that utilizes
            artificial intelligence to provide personalized therapy sessions.
            Faye is trained to use Cognitive Behavioral Therapy techniques
            under the guidance of professional therapists.`,
      },
    },
    {
      '@type': 'Question',
      name: 'How Can AI Therapy Help Me?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `AI therapy is here to offer a safe space where you can talk about
            your feelings without judgement. Think AI therapy as a listening
            ear, ready to understand and support you. While its not a
            replacement for a human therapist, AI therapy is here to offer
            guidance, help you understand your emotions, and suggest ways to
            cope.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Is My Data Safe with Faye?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `At Faye, we prioritize your data's security. Utilizing
            advanced encryption, adhering to strict data protection laws like
            GDPR, and maintaining a ready incident response plan, we ensure your
            information is handled with the utmost care. You have complete
            control over your data on our platform, and we're committed to
            continuously evolving our security practices to safeguard your
            privacy. For any questions, please feel free to reach out to us.`,
      },
    },
  ],
};

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  preload: true,
});

const environment = process.env.ENVIRONMENT as Environment;
const siteUrl =
  environment === 'production'
    ? 'https://talktofayeai.com'
    : 'https://staging.talktofayeai.com';

export const viewport: Viewport = {
  initialScale: 1,
  maximumScale: 5,
  width: 'device-width',
  themeColor: '#3664FD',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
<<<<<<< HEAD
  title: 'Talk to Your AI Friend | Faye',
  description:
    'Have a conversation with your AI friend, Faye. Private and personalized conversations with simple and reliable AI companion, available 24/7.',
  url: siteUrl,
  siteName: 'faye',
  locale: 'en-US',
  type: 'website',
},
  twitter: {
    title: 'Talk to Your AI Friend | Faye',
    card: 'summary_large_image',
    description:
    'Have a conversation with your AI friend, Faye. Private and personalized conversations with simple and reliable AI companion, available 24/7.',
=======
  title: 'Your AI Friend | Faye',
  description:
    'Have a conversation with your AI friend. Private, personalized, science-based emotional support through a simple and reliable AI companion, available 24/7.',
  formatDetection: {
    email: true,
    telephone: false,
    url: true,
    address: false,
    date: false,
  },
  appleWebApp: {
    capable: true,
    title: 'Faye',
  },
  alternates: {
    canonical: 'https://www.talktofayeai.com/',
  },
  icons: {
    icon: [
      { url: '/metadata/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/metadata/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      {
        url: '/metadata/favicon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
    apple: [
      {
        url: '/metadata/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/metadata/safari-pinned-tab.svg',
        color: '#5bbad5',
      },
    ],
  },
  other: {
    'msapplication-TileColor': '#da532c',
  },
  openGraph: {
    title: 'Your AI Friend | Faye',
    description:
      'Have a conversation with your AI friend. Private, personalized, science-based emotional support through a simple and reliable AI companion, available 24/7.',
    url: siteUrl,
    siteName: 'faye',
    locale: 'en-US',
    type: 'website',
  },
  twitter: {
    title: 'Your AI Friend | Faye',
    card: 'summary_large_image',
    description:
      'Have a conversation with your AI friend. Private, personalized, science-based emotional support through a simple and reliable AI companion, available 24/7.',
>>>>>>> 01ddb8e (remove CBT language)
    creator: '@faye',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get('x-nonce')?.toString() || '';

  return (
    <html lang="en" data-theme="faye">
      <body className={`${poppins.variable} scroll-smooth font-sans`}>
        {children}
        <Script
          id="structured-data"
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqStructuredData),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-K77S6ZNEBK"
          nonce={nonce}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive" nonce={nonce}>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-K77S6ZNEBK');
          `}
        </Script>
        <Script id="google-tag" strategy="afterInteractive" nonce={nonce}>
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-M9WTHNJW');
          `}
        </Script>
      </body>
    </html>
  );
}

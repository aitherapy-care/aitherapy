import type { Metadata, Viewport } from 'next';
import { Poppins } from 'next/font/google';
import { cookies, headers } from 'next/headers';
import Script from 'next/script';
import {
  getFirebaseAuth,
  getTokens,
  type Tokens,
} from 'next-firebase-auth-edge';

import { config } from '@fortawesome/fontawesome-svg-core';
import type { UserRecord } from 'firebase-admin/auth';

import type { FAQStructuredData } from '@ait-types/seo';

import { clientConfig, serverConfig } from '@lib/firebase';

import { AuthProvider } from '@providers/authProvider';
import { ConvexClientProvider } from '@providers/convexClientProvider';

import './globals.css';
import '@fortawesome/fontawesome-svg-core/styles.css';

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
            Aitherapy is trained to use Cognitive Behavioral Therapy techniques
            under the guidance of professional therapists. At Aitherapy, we are
            using proven Cognitive Behavioral Therapy techniques that are backed
            by science. Aitherapy is designed to provide accessible,
            affordable, and effective mental wellness support at any given time.`,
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
      name: 'Is My Data Safe with Aitherapy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `At Aitherapy, we prioritize your data's security. Utilizing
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

config.autoAddCss = false;

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  preload: true,
});

const environment = process.env.ENVIRONMENT as Environment;
const siteUrl =
  environment === 'production'
    ? 'https://aitherapy.care'
    : 'https://staging.aitherapy.care';

export const viewport: Viewport = {
  initialScale: 1,
  maximumScale: 1,
  width: 'device-width',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'AI Therapy for Stress, Anxiety, and Overthinking | Aitherapy',
  description:
    'Get free daily support from Aitherapy, your CBT based and HIPAA aligned AI therapist. Manage anxiety, talk anytime, and feel better with private and compassionate support.',
  formatDetection: {
    email: true,
    telephone: false,
    url: true,
    address: false,
    date: false,
  },
  themeColor: '#3664FD',
  appleWebApp: {
    capable: true,
    title: 'Aitherapy',
  },
  alternates: {
    canonical: 'https://www.aitherapy.care/',
  },
  icons: {
    icon: [
      { url: '/metadata/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/metadata/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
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
    title: 'AI Therapy for Stress, Anxiety, and Overthinking | Aitherapy',
    description:
      'Get free daily support from Aitherapy, your CBT based and HIPAA aligned AI therapist. Manage anxiety, talk anytime, and feel better with private and compassionate support.',
    url: siteUrl,
    siteName: 'aitherapy',
    locale: 'en-US',
    type: 'website',
  },
  twitter: {
    title: 'AI Therapy for Stress, Anxiety, and Overthinking | Aitherapy',
    card: 'summary_large_image',
    description:
      'Get free daily support from Aitherapy, your CBT based and HIPAA aligned AI therapist. Manage anxiety, talk anytime, and feel better with private and compassionate support.',
    creator: '@aitherapy',
  },
};

async function getAuthenticatedUserData(): Promise<{
  user: UserRecord | null;
  tokens: Tokens | null;
}> {
  try {
    const tokens = await getTokens(await cookies(), {
      apiKey: clientConfig.apiKey,
      cookieName: serverConfig.cookieName,
      cookieSignatureKeys: serverConfig.cookieSignatureKeys,
      serviceAccount: serverConfig.serviceAccount,
    });

    if (!tokens) return { tokens: null, user: null };

    const { getUser } = getFirebaseAuth({
      apiKey: clientConfig.apiKey,
      serviceAccount: serverConfig.serviceAccount,
    });

    const userRecord = await getUser(tokens.decodedToken.uid);
    const user = userRecord?.toJSON() as UserRecord;

    return { tokens, user };
  } catch (error) {
    console.error(error);
  }

  return { tokens: null, user: null };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get('x-nonce')?.toString() || '';
  const { tokens, user } = await getAuthenticatedUserData();

  return (
    <html lang="en" data-theme="aitherapy">
      <body className={`${poppins.variable} font-sans`}>
        <AuthProvider user={user} tokens={tokens}>
          <ConvexClientProvider>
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
              strategy="afterInteractive"
              nonce={nonce}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              nonce={nonce}
            >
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

            <noscript>
              <iframe
                src="https://www.googletagmanager.com/ns.html?id=GTM-M9WTHNJW"
                height="0"
                width="0"
                style={{ display: 'none', visibility: 'hidden' }}
              />
            </noscript>
          </ConvexClientProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

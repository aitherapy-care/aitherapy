import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import Head from 'next/head';
import Script from 'next/script';
import { CookiesProvider } from 'next-client-cookies/server';

import { config } from '@fortawesome/fontawesome-svg-core';

import './globals.css';
import '@fortawesome/fontawesome-svg-core/styles.css';

config.autoAddCss = false;

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});

const environment = process.env.ENVIRONMENT;
const siteUrl =
  environment === 'staging'
    ? 'https://staging.aitherapy.care'
    : 'https://aitherapy.care';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'AI Therapy with aitherapy | Affordable and Accessible AI Therapist',
  description:
    'Discover the benefits of AI therapy with aitherapy. Our AI-powered therapist offers affordable, accessible, and personalized mental health support. Try free AI therapy today.',
  openGraph: {
    title: 'AI Therapy with aitherapy | Affordable and Accessible AI Therapist',
    description:
      'Discover the benefits of AI therapy with aitherapy. Our AI-powered therapist offers affordable, accessible, and personalized mental health support. Try free AI therapy today.',
    url: siteUrl,
    siteName: 'aitherapy',
    images: [
      {
        url: 'https://ait-general.s3.eu-north-1.amazonaws.com/ait-logo-big.png',
        width: 1024,
        height: 820,
      },
    ],
    locale: 'en-US',
    type: 'website',
  },
  twitter: {
    title: 'AI Therapy with aitherapy | Affordable and Accessible AI Therapist',
    card: 'summary_large_image',
    description:
      'Discover the benefits of AI therapy with aitherapy. Our AI-powered therapist offers affordable, accessible, and personalized mental health support. Try free AI therapy today.',
    creator: '@aitherapy',
    images: [
      {
        url: 'https://ait-general.s3.eu-north-1.amazonaws.com/ait-logo-big.png',
        width: 1024,
        height: 820,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CookiesProvider>
      <html lang="en" data-theme="aitherapy">
        <Head>
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/apple-touch-icon.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href="/favicon-32x32.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/favicon-16x16.png"
          />
          <link rel="manifest" href="/site.webmanifest" />
          <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
          <meta name="msapplication-TileColor" content="#da532c" />
          <meta name="theme-color" content="#ffffff" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, maximum-scale=1"
          />
          <title>aitherapy</title>
          <meta
            name="description"
            content="Transform your mental health journey with AI-powered therapy for free! Access help anytime, anywhere with no long wait times or high costs. Limited time offer!"
          />
        </Head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-K77S6ZNEBK" />
        <Script id="google-analytics">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-K77S6ZNEBK');
        `}
        </Script>
        <body className={`${poppins.variable} font-sans`}>{children}</body>
      </html>
    </CookiesProvider>
  );
}

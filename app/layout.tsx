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
const siteUrl = environment === 'staging' ? 'https://staging.aitherapy.care' : 'https://aitherapy.care';

export const metadata: Metadata = {
  title: 'aitherapy',
  description: 'Transform your mental health journey with AI-powered therapy for free! Access help anytime, anywhere with no long wait times or high costs. Limited time offer!',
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
          <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
          <title>aitherapy</title>
          <meta name="description" content="Transform your mental health journey with AI-powered therapy for free! Access help anytime, anywhere with no long wait times or high costs. Limited time offer!" />
          { /* Open Graph and Twitter tags */ }
          <meta property="og:url" content={siteUrl} />
          <meta property="og:type" content="website" />
          <meta property="og:title" content="aitherapy" />
          <meta property="og:description" content="Transform your mental health journey with AI-powered therapy for free! Access help anytime, anywhere with no long wait times or high costs. Limited time offer!" />
          <meta property="og:image" content="https://ait-general.s3.eu-north-1.amazonaws.com/ait-logo-big.png" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta property="twitter:domain" content="staging.aitherapy.care" />
          <meta property="twitter:url" content={siteUrl} />
          <meta name="twitter:title" content="aitherapy" />
          <meta name="twitter:description" content="Transform your mental health journey with AI-powered therapy for free! Access help anytime, anywhere with no long wait times or high costs. Limited time offer!" />
          <meta name="twitter:image" content="https://ait-general.s3.eu-north-1.amazonaws.com/ait-logo-big.png" />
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

import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import Head from 'next/head';
import { headers } from 'next/headers';
import Script from 'next/script';

import { config } from '@fortawesome/fontawesome-svg-core';

import './globals.css';
import '@fortawesome/fontawesome-svg-core/styles.css';

config.autoAddCss = false;

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});

const environment = process.env.ENVIRONMENT as Environment;
const siteUrl =
  environment === 'production'
    ? 'https://aitherapy.care'
    : 'https://staging.aitherapy.care';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Free AI Therapist | AI Therapy',
  description:
    'Discover the benefits of AI Therapy with your free AI therapist. Talk with your AI therapist anytime, anywhere. Start Today for Free!',
  openGraph: {
    title: 'Free AI Therapist | AI Therapy',
    description:
      'Discover the benefits of AI Therapy with your free AI therapist. Talk with your AI therapist anytime, anywhere. Start Today for Free!',
    url: siteUrl,
    siteName: 'aitherapy',
    locale: 'en-US',
    type: 'website',
  },
  twitter: {
    title: 'Free AI Therapist | AI Therapy',
    card: 'summary_large_image',
    description:
      'Discover the benefits of AI Therapy with your free AI therapist. Talk with your AI therapist anytime, anywhere. Start Today for Free!',
    creator: '@aitherapy',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = headers().get('x-nonce') || '';

  return (
    <html lang="en" data-theme="aitherapy">
      <Head key="root head">
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="../public/metadata/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="../public/metadata/favicon-16x16.png"
        />
        <link
          rel="mask-icon"
          href="../public/metadata/safari-pinned-tab.svg"
          color="#5bbad5"
        />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#3664FD" />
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
      <Script id="ms_clarity" nonce={nonce}>
        {`
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "ova6z4nteq");
        `}
      </Script>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-K77S6ZNEBK"
        nonce={nonce}
      />
      <Script id="google-analytics" nonce={nonce}>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-K77S6ZNEBK');
        `}
      </Script>
      <body className={`${poppins.variable} font-sans`}>{children}</body>
    </html>
  );
}

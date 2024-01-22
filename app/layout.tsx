import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';

import './globals.css';
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";

config.autoAddCss = false;

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'aitherapy',
  description: 'Mental health support at your fingertips',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="aitherapy">
      <body className={`${poppins.variable} font-sans`}>{children}</body>
    </html>
  )
};

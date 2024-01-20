import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import "@fortawesome/fontawesome-svg-core/styles.css"; // import Font Awesome CSS
import { config } from "@fortawesome/fontawesome-svg-core";

config.autoAddCss = false; // Tell Font Awesome to skip adding the CSS automatically since it's being imported above

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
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

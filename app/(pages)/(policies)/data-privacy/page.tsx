import type { Metadata } from 'next';
import Link from 'next/link';

import VisitorTopbar from '@components/VisitorTopbar/VisitorTopbar';

export const metadata: Metadata = {
  title: 'Faye HIPAA Safeguards & Data Privacy',
  description:
    'Learn how Faye keeps your data private with HIPAA-aligned safeguards, encryption, and strict confidentiality for your chats.',
  openGraph: {
    title: 'Faye HIPAA Safeguards & Data Privacy',
    description:
      'Learn how Faye keeps your data private with HIPAA-aligned safeguards, encryption, and strict confidentiality for your chats.',
    url: 'https://talktofayeai.com/data-privacy',
    siteName: 'Faye',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Faye HIPAA Safeguards & Data Privacy',
    description:
      'Learn how Faye keeps your data private with HIPAA-aligned safeguards, encryption, and strict confidentiality for your chats.',
  },
};

export default function DataPrivacy() {
  return (
    <>
      <VisitorTopbar />
      <main className="prose xl:prose-lg prose-headings:leading-9 prose-h1:mb-2 prose-h1:text-2xl prose-h1:font-bold prose-h2:text-[20px] prose-h2:font-semibold prose-h3:text-[16px] prose-h3:font-semibold prose-a:text-primary prose-img:mb-0 prose-img:mt-0 px-global-x-sm lg:px-global-x-lg mb-12 py-8 pt-32 md:max-w-none">
        <header>
          <h1>HIPAA-Aligned Privacy at Faye: How We Protect Your Data</h1>
        </header>
        <section>
          <h2>Why Privacy Matters in Emotional Wellness</h2>
          <p>
            Your emotional safety is as important as your emotional growth. When
            you open up to Faye about your feelings, triggers, and struggles,
            you share deeply personal information that deserves the highest
            level of protection. That&apos;s why we follow HIPAA-aligned
            safeguards to ensure your data remains secure, confidential, and
            entirely under your control.
          </p>
        </section>
        <section>
          <h2>What Is HIPAA and Why It Exists</h2>
          <p>
            HIPAA stands for the{' '}
            <strong>Health Insurance Portability and Accountability Act</strong>
            , a U.S. law created in 1996 to protect the privacy and security of
            individuals&apos; health information.
          </p>
          It sets strict standards for how healthcare organizations handle{' '}
          <strong>Protected Health Information (PHI)</strong> &mdash; any data
          that could identify you and relate to your mental or physical health.
          HIPAA requires that covered entities:
          <ul className="list-disc">
            <li>Keep sensitive information private and secure</li>
            <li>Limit who can access personal data</li>
            <li>Maintain logs and audit trails of how data is used</li>
            <li>Give users clear rights over their information</li>
          </ul>
        </section>
        <section>
          <h2>How Faye Aligns With HIPAA Standards</h2>
          <p>
            While Faye is not a medical institution and therefore cannot be
            HIPAA compliant, we voluntarily adopt HIPAA-inspired privacy and
            security practices because we believe your emotional health data
            deserves the same level of protection.
          </p>
          <h3>a. Encryption</h3>
          <p>
            All conversations between you and Faye are encrypted. This ensures
            that no one, not even our team, can read your private messages about
            your emotions, triggers, or personal challenges.
          </p>
          <h3>b. Limited Data Access</h3>
          <p>
            Your chat history is stored securely and accessible only to you
            through your personal account. Faye never sells or shares your
            emotional data with advertisers or external partners.
          </p>
          <h3>c. Secure Data Storage</h3>
          <p>
            We use industry-leading cloud infrastructure with continuous
            monitoring, redundancy, and threat detection to protect your
            information 24/7.
          </p>
          <h3>d. Minimal Data Collection</h3>
          <p>
            Faye collects only what&apos;s required to deliver effective
            emotional regulation support. You can delete your data by deleting
            your account through your profile settings or by contacting our
            support team at any time.
          </p>
        </section>
        <section>
          <h2>Your Rights and Control</h2>
          <p>
            You are always in control of your data. At any time, you can delete
            your account and all related data. These settings are available
            within your account, or you can contact our team directly at{' '}
            <a href="mailto:support@talktofayeai.com">
              support@talktofayeai.com
            </a>
          </p>
        </section>
        <section>
          <h2>Why This Matters</h2>
          <p>
            Trust is the foundation of emotional growth. Whether you&apos;re
            managing anxiety, recognizing emotional triggers, or building
            healthier emotional responses, you deserve a space that honors your
            privacy. Faye&apos;s HIPAA-aligned safeguards are our promise that
            your emotional regulation journey stays yours, secure, confidential,
            and protected. We care about you.
          </p>
        </section>
        <section>
          <h2>Frequently Asked Questions (FAQs)</h2>
          <h3>1. Can anyone see my conversations?</h3>
          <p>
            No. Your chats are encrypted and stored privately under your
            account. Even Faye&apos;s team cannot view your personal
            conversations about your emotions or challenges.
          </p>
          <h3>2. What kind of data does Faye collect?</h3>
          <p>
            We collect only what&apos;s necessary to provide and improve your
            emotional regulation experience, such as your messages, basic usage
            statistics, and optional feedback. We do not collect sensitive
            identifiers unless you choose to provide them.
          </p>
          <h3>3. How is my data stored and protected?</h3>
          <p>
            Your information is encrypted and our servers are hosted on secure
            infrastructure with strict access controls, audit trails, and
            automatic threat detection.
          </p>
          <h3>4. Can I delete my data or account?</h3>
          <p>
            Yes. You can permanently delete your data by deleting your account
            anytime through your profile settings or by contacting our support
            team. Once deleted, your information is removed from our active
            systems and backups.
          </p>
          <h3>5. Does Faye share information with third parties?</h3>
          <p>
            No. We do not share, sell, or trade your data with advertisers or
            outside partners. Any integrations (such as payment processors)
            follow their own security standards and are used solely to deliver
            the Faye service.
          </p>
          <h3>6. Is Faye HIPAA compliant?</h3>
          <p>
            Faye is not a medical institution, so we cannot be HIPAA compliant
            under the law. However, we voluntarily follow HIPAA-aligned privacy
            practices because we believe your emotional health data deserves the
            same rigorous protection standards that medical institutions must
            follow.
          </p>
        </section>
        <section>
          <h2>Related Pages</h2>
          <ul className="list-disc">
            <li>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-and-conditions">Terms and Conditions</Link>
            </li>
            <li>
              <Link href="/how-aitherapy-works">How Faye Works</Link>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}

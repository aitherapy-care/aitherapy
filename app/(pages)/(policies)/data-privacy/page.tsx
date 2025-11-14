import type { Metadata } from 'next';
import Link from 'next/link';

import Footer from '@components/Footer';
import Topbar from '@components/Topbar';

export const metadata: Metadata = {
  title: 'Aitherapy HIPAA Safeguards & Data Privacy',
  description:
    'Learn how Aitherapy keeps your data private with HIPAA-aligned safeguards, encryption, and strict confidentiality for your mental health chats.',
  openGraph: {
    title: 'Aitherapy HIPAA Safeguards & Data Privacy',
    description:
      'Learn how Aitherapy keeps your data private with HIPAA-aligned safeguards, encryption, and strict confidentiality for your mental health chats.',
    url: 'https://aitherapy.care/data-privacy',
    siteName: 'Aitherapy',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aitherapy HIPAA Safeguards & Data Privacy',
    description:
      'Learn how Aitherapy keeps your data private with HIPAA-aligned safeguards, encryption, and strict confidentiality for your mental health chats.',
  },
};

export default function DataPrivacy() {
  return (
    <>
      <Topbar />
      <main className="prose prose-headings:leading-9 prose-h1:mb-2 prose-h1:text-2xl prose-h1:font-bold prose-h2:text-[20px] prose-h2:font-semibold prose-h3:text-[16px] prose-h3:font-semibold prose-a:text-primary prose-img:mb-0 prose-img:mt-0 px-global-x-sm lg:px-global-x-lg mb-12 py-8 pt-32 md:max-w-none">
        <header>
          <h1>
            HIPAA Safeguards at Aitherapy: How We Protect Your Privacy and
            Mental Health Data
          </h1>
        </header>
        <section>
          <h2>Why Privacy Matters in Mental Health</h2>
          <p>
            Your emotional safety is as important as your mental wellness. When
            you open up to Aitherapy, you share thoughts and experiences that
            deserve the highest level of protection. That&apos;s why we follow
            HIPAA-aligned safeguards to ensure your data remains secure,
            confidential, and entirely under your control.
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
          It sets strict standards for how organizations handle{' '}
          <strong>Protected Health Information (PHI)</strong>. any data that
          could identify you and relate to your mental or physical health. HIPAA
          requires that companies:
          <ul className="list-disc">
            <li>Keep sensitive information private and secure</li>
            <li>Limit who can access personal data</li>
            <li>Maintain logs and audit trails of how data is used</li>
            <li>Give users clear rights over their information</li>
          </ul>
        </section>
        <section>
          <h2>How Aitherapy Aligns With HIPAA Standards</h2>
          <h3>a. Encryption</h3>
          <p>
            All conversations between you and Aitherapy are encrypted. This
            ensures that no one, not even our team, can read your private
            messages.
          </p>
          <h3>b. Limited Data Access</h3>
          <p>
            Your chat history is stored securely and accessible only to you
            through your personal account. Aitherapy&apos;s AI never sells or
            shares your data with advertisers or external partners.
          </p>
          <h3>c. Secure Data Storage</h3>
          <p>
            We use HIPAA-compliant cloud infrastructure with continuous
            monitoring, redundancy, and threat detection to protect your
            information 24/7.
          </p>
          <h3>d. Minimal Data Collection</h3>
          <p>
            Aitherapy collects only what&apos;s required to deliver effective
            CBT support. You can delete your data by deleting your account
            through your profile settings or by contacting our support team at
            any time.
          </p>
        </section>
        <section>
          <h2>Your Rights and Control</h2>
          <p>
            You are always in control of your data. At any time, you can delete
            your account and all related data. These settings are available
            within your account, or you can contact our team directly at{' '}
            <a href="mailto:support@aitherapy.care">support@aitherapy.care</a>
          </p>
        </section>
        <section>
          <h2>Why This Matters</h2>
          <p>
            Trust is the foundation of healing. Whether you&apos;re managing
            anxiety, reframing negative thoughts, or building healthier habits,
            you deserve a space that honors your privacy. Aitherapy&apos;s
            HIPAA-aligned safeguards are our promise that your journey stays
            yours, secure, confidential, and protected. We care about you.
          </p>
        </section>
        <section>
          <h2>Frequently Asked Questions (FAQs)</h2>
          <h3>1. Can anyone see my conversations?</h3>
          <p>
            No. Your chats are encrypted and stored privately under your
            account. Even Aitherapy&apos;s team cannot view your personal
            conversations.
          </p>
          <h3>2. What kind of data does Aitherapy collect?</h3>
          <p>
            We collect only what&apos;s necessary to provide and improve your
            CBT experience such as your messages, basic usage statistics, and
            optional feedback. We do not collect sensitive identifiers unless
            you choose to provide them.
          </p>
          <h3>3. How is my data stored and protected?</h3>
          <p>
            Your information is encrypted and our servers are hosted on secure,
            HIPAA-compliant infrastructure with strict access controls, audit
            trails, and automatic threat detection.
          </p>
          <h3>4. Can I delete my data or account?</h3>
          <p>
            Yes. You can permanently delete your data by deleting your account
            anytime through your profile settings or by contacting our support
            team. Once deleted, your information is removed from our active
            systems and backups.
          </p>
          <h3>5. Does Aitherapy share information with third parties?</h3>
          <p>
            No. We do not share, sell, or trade your data with advertisers or
            outside partners. Any integrations (such as payment processors)
            follow their own security standards and are used solely to deliver
            the Aitherapy service.
          </p>
          <h3>6. Why does HIPAA matter for Aitherapy?</h3>
          <p>
            HIPAA sets a gold standard for privacy in healthcare. By aligning
            with it, Aitherapy ensures that mental health support powered by AI
            remains as private, ethical, and secure as traditional therapy
            sessions.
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
              <Link href="/how-aitherapy-works">How Aitherapy Works</Link>
            </li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}

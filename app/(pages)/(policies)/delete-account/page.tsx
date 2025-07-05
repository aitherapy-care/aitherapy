import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Delete Your Account | Aitherapy',
  description:
    'Learn how to permanently delete your account and all associated data from Aitherapy. Contact us at support@aitherapy.care to request deletion.',
};

export default function DeleteAccountPage() {
  return (
    <main className="prose mt-[5rem] w-full max-w-full px-4 py-global-y lg:prose-lg xl:prose-xl sm:mt-[6rem] sm:gap-[4rem] sm:px-global-x-sm lg:mt-[8rem] lg:px-global-x-lg xl:mt-[10rem] 2xl:px-global-x-xl">
      <h1>Delete Your Account</h1>
      <p>
        If you would like to delete your account and all associated data from
        our systems, please send an email to{' '}
        <a href="mailto:support@aitherapy.care">support@aitherapy.care</a> with
        the subject line{' '}
        <strong>&quot;Delete My Account&quot;</strong> from the email address
        associated with your account.
      </p>

      <p>
        Once we receive your request, we will verify your identity and
        permanently delete your account and data within 7 business days.
      </p>

      <p>
        <strong>Please note:</strong>
      </p>
      <ul>
        <li>
          This action is <strong>irreversible</strong>.
        </li>
        <li>
          All of your data will be <strong>permanently deleted</strong> and
          cannot be recovered.
        </li>
      </ul>

      <h2>Frequently Asked Questions</h2>

      <p>
        <strong>Q: Can I delete my data without deleting my account?</strong>
        <br />
        A: No, all associated data is deleted when the account is deleted.
      </p>

      <p>
        <strong>Q: How long does it take to process my request?</strong>
        <br />
        A: We typically process requests within 7 business days.
      </p>

      <p>
        If you have any questions, feel free to contact us at{' '}
        <a href="mailto:support@mywebsite.com">support@aitherapy.care</a>.
      </p>
    </main>
  );
}

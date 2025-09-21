import { privacyPolicy } from '../config';

export default function PrivacyPolicy() {
  return (
    <main className="prose py-global-y lg:prose-lg xl:prose-xl sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl mt-20 w-full max-w-full px-4 sm:mt-24 sm:gap-16 lg:mt-32 xl:mt-40">
      <h1>Privacy Policy</h1>
      <div dangerouslySetInnerHTML={{ __html: privacyPolicy }} />
    </main>
  );
}

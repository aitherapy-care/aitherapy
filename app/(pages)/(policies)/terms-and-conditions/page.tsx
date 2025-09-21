import { termsAndConditions } from '../config';

export default function TermsAndConditions() {
  return (
    <main className="prose mt-20 w-full max-w-full px-4 py-global-y lg:prose-lg xl:prose-xl sm:mt-24 sm:gap-16 sm:px-global-x-sm lg:mt-32 lg:px-global-x-lg xl:mt-40 2xl:px-global-x-xl">
      <h1>Terms and Conditions</h1>
      <div dangerouslySetInnerHTML={{ __html: termsAndConditions }} />
    </main>
  );
}

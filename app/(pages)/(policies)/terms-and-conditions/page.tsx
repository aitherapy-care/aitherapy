import { termsAndConditions } from '../config';

export default function TermsAndConditions() {
  return (
    <main className="prose xl:prose-lg prose-headings:leading-9 prose-h1:mb-2 prose-h1:text-2xl prose-h1:font-bold prose-h2:text-[20px] prose-h2:font-semibold prose-h3:text-[16px] prose-h3:font-semibold prose-a:text-primary prose-img:mb-0 prose-img:mt-0 px-global-x-sm lg:px-global-x-lg mb-12 py-8 pt-32 md:max-w-none">
      <h1>Terms and Conditions</h1>
      <div dangerouslySetInnerHTML={{ __html: termsAndConditions }} />
    </main>
  );
}

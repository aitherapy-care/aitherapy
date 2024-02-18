import { termsAndConditions } from '../config';

const TermsAndConditions = () => {
  return (
    <main className="lg:prose-lg xl:prose-xl prose mt-[5rem] w-full max-w-full px-4 py-global-y sm:mt-[6rem] sm:gap-[4rem] sm:px-global-x-sm lg:mt-[8rem] lg:px-global-x-lg xl:mt-[10rem] 2xl:px-global-x-xl">
      <h1>Terms and Conditions</h1>
      <div dangerouslySetInnerHTML={{ __html: termsAndConditions }} />
    </main>
  );
};

export default TermsAndConditions;

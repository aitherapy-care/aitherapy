'use client';
import type { Dispatch, Ref, SetStateAction } from 'react';

import { config } from './config';

type FreePremiumExpirationModalProps = {
  setShowSubscribe: Dispatch<SetStateAction<boolean>>;
  ref?: Ref<HTMLDialogElement>;
};

function Header() {
  const { header, subheader } = config.freePremiumExpirationModal;
  return (
    <>
      <h3 className="text-center text-lg font-bold">{header}</h3>
      <p className="py-4 text-center text-sm text-pretty md:text-base">
        {subheader}
      </p>
    </>
  );
}

export default function FreePremiumExpirationModal({
  setShowSubscribe,
  ref,
}: FreePremiumExpirationModalProps) {
  const { ctaContinue, ctaUpgrade } = config.freePremiumExpirationModal;

  return (
    <dialog ref={ref} className="modal md:modal-middle items-start">
      <div className="modal-box sm:max-w-xl">
        <Header />

          <form method="dialog" className='flex justify-center gap-4'>
          <button
            onClick={() => setShowSubscribe(true)}
            className="btn btn-primary rounded-full text-white transition duration-300"
          >
            {ctaUpgrade}
          </button>
            <button className="btn btn-outline btn-primary text-primary rounded-lg transition duration-300 hover:text-white">
              {ctaContinue}
            </button>
          </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}

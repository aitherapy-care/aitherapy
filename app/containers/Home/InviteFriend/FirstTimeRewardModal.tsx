'use client';
import type { Ref } from 'react';

import { faGift, faShieldHeart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { config } from './config';

type FirstTimeRewardModalProps = {
  ref?: Ref<HTMLDialogElement>;
};

function Header() {
  const { header, subheader, extraMessage } = config.firstTimeRewardModal;
  return (
    <>
      <h3 className="text-center text-lg font-bold">
        <FontAwesomeIcon className="text-primary mr-2" icon={faGift} />
        {header}
      </h3>
      <p className="py-4 text-center text-sm text-pretty md:text-base">
        {subheader}
      </p>
      <p className="py-4 text-center text-xs text-balance md:text-sm">
        <FontAwesomeIcon className="text-primary mr-2" icon={faShieldHeart} />
        {extraMessage}
      </p>
    </>
  );
}

export default function FirstTimeRewardModal({
  ref,
}: FirstTimeRewardModalProps) {
  const { CTA } = config.firstTimeRewardModal;

  return (
    <dialog ref={ref} className="modal md:modal-middle items-start">
      <div className="modal-box sm:max-w-xl">
        <Header />

        <form method="dialog" className='flex justify-center'>
          <button className="btn btn-primary rounded-full text-white">
            {CTA}
          </button>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}

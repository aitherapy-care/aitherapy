'use client';
import type { Ref } from 'react';
import toast, { Toaster } from 'react-hot-toast';

import { faHeart, faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { config } from './config';

type InviteFriendModalProps = {
  referralCode: string;
  infoText: string;
  ref?: Ref<HTMLDialogElement>;
};

const toasterId = 'invite-friend';

function Header() {
  const { header, subheader } = config.inviteModal;
  return (
    <>
      <h3 className="text-center text-lg font-bold">{header}</h3>
      <p className="py-4 text-center text-sm text-pretty md:text-base">
        {subheader}
        <FontAwesomeIcon className="text-primary ml-2" icon={faHeart} />
      </p>
    </>
  );
}

export default function InviteFriendModal({
  referralCode,
  infoText,
  ref,
}: InviteFriendModalProps) {
  const { CTA } = config.inviteModal;
  const inviteLink = `${process.env.NEXT_PUBLIC_APP_URL}/signup?ref=${referralCode}`;

  const handleCopyInviteLinkClick = async () => {
    if (!navigator.clipboard) {
      toast.error('Could not copy to the clipboard', {
        toasterId,
      });

      return;
    }

    try {
      await navigator.clipboard.writeText(inviteLink);
      toast.success('Link copied successfully', {
        toasterId,
      });
    } catch (err) {
      toast.error('Could not copy to the clipboard', {
        toasterId,
      });
    }
  };

  return (
    <dialog ref={ref} className="modal md:modal-middle items-start">
      <Toaster toasterId={toasterId} position="top-right" />
      <div className="modal-box sm:max-w-xl">
        <Header />

        <div className="modal-action flex-col items-center justify-center gap-6">
          <span className="rounded-md bg-slate-200 px-2 py-1">
            {inviteLink}
          </span>
          <button
            onClick={handleCopyInviteLinkClick}
            className="btn btn-primary rounded-full text-white"
          >
            {CTA}
          </button>
          <p className="text-center text-xs text-balance text-slate-500">
            <FontAwesomeIcon className="mr-2" icon={faInfoCircle} />
            {infoText}
          </p>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}

'use client';
import { forwardRef, useEffect, useRef, useState } from 'react';

import { api } from '@ait-convex/_generated/api';
import { useMutation } from 'convex/react';
import type { User } from 'firebase/auth';

import { auth, deleteCurrentUser } from '@lib/firebase/auth';

type Mode = 'warning' | 'reauthentication';
type ProviderId = 'password' | 'google.com' | 'apple.com';

function getUserProviders(user: User) {
  if (!user) return [];

  return user.providerData.map(provider => ({
    providerId: provider.providerId as ProviderId,
    email: provider.email,
    displayName: provider.displayName,
  }));
}

function getProviderDisplayName(providerId: ProviderId) {
  switch (providerId) {
    case 'password':
      return 'Email & Password';
    case 'google.com':
      return 'Google';
    case 'apple.com':
      return 'Apple';
  }
}

const DeleteAccountModal = forwardRef<HTMLDialogElement>(function (_, ref) {
  const [mode, setMode] = useState<Mode>('warning');
  const [selectedProvider, setSelectedProvider] = useState<ProviderId>();

  const reauthenticationModalRef = useRef<HTMLDialogElement>(null);
  const errorModalRef = useRef<HTMLDialogElement>(null);

  const deleteAllForUserAndCancelSubscription = useMutation(
    api.chat.deleteAllForUserAndCancelSubscription,
  );

  useEffect(() => {
    const currentUser = auth.currentUser;
  }, []);

  if (!auth.currentUser) {
    return (
      <dialog
        ref={errorModalRef}
        className="modal modal-middle sm:modal-middle"
      >
        <div className="modal-box">
          <h3 className="text-center text-lg font-bold">Error</h3>
          <p className="py-4 text-sm md:text-base">
            Please sign in to delete your account.
          </p>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    );
  }

  return (
    <dialog ref={ref} className="modal modal-middle sm:modal-middle">
      <div className="modal-box">
        <h3 className="text-center text-lg font-bold">Delete Your Account?</h3>
        <p className="py-4 text-sm md:text-base">
          This will permanently delete your Aitherapy account, including all
          your chat history and personal data. If you are a Premium member, your
          subscription will be automatically canceled. Once deleted, your
          account cannot be recovered.
        </p>
        <div className="modal-action justify-center gap-2">
          <form method="dialog" className="">
            <button className="btn btn-ghost rounded-full border-2 border-black px-6 hover:border-black/80 hover:bg-slate-50">
              Cancel
            </button>
          </form>
          <button className="btn btn-ghost rounded-full text-red-500 hover:bg-slate-50">
            Delete My Account
          </button>
        </div>
        <p className="mt-6 text-xs md:text-sm">
          We&apos;re sad to see you go. If there&apos;s anything we can do to
          improve your experience, please let us know before you leave.
        </p>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
});

DeleteAccountModal.displayName = 'DeleteAccountModal';

export default DeleteAccountModal;

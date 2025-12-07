'use client';
import type { Dispatch, SetStateAction } from 'react';

import { api } from '@ait-convex/_generated/api';
import { useAction } from 'convex/react';

import { auth, deleteCurrentUser } from '@lib/firebase/auth';

import { signoutUser } from '@utils';

import { useUserStore } from '@providers/userStoreProvider';

type DeleteAccountModalProps = {
  setIsPending: Dispatch<SetStateAction<boolean>>;
};
function DeleteAccountModal({ setIsPending }: DeleteAccountModalProps) {
  const {
    clearPlaygroundMessages,
    setPlaygroundThreadId,
    setMainChatThreadId,
    setAccountDeletedRecently,
  } = useUserStore(state => state);
  const deleteAllForUserAndCancelSubscription = useAction(
    api.chat.deleteAllForUserAndCancelSubscription,
  );

  const handleDeleteButtonClick = async () => {
    if (!auth.currentUser || !auth.currentUser.email) return;

    try {
      setIsPending(true);
      setMainChatThreadId('');
      await deleteAllForUserAndCancelSubscription({
        userEmail: auth.currentUser.email,
      });
      await deleteCurrentUser();

      await signoutUser();

      clearPlaygroundMessages();
      setPlaygroundThreadId('');
      setAccountDeletedRecently(true);

      window.localStorage.removeItem('userLoggedIn');

      window.location.reload();
    } catch (error: any) {
      console.error(error);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <h3 className="text-center text-lg font-bold">Delete Your Account?</h3>
      <p className="py-4 text-center text-sm text-pretty md:text-base">
        This will permanently delete your Aitherapy account, including all your
        chat history and personal data. If you are a Premium member, your
        subscription will be automatically canceled. Once deleted, your account
        cannot be recovered.
      </p>
      <div className="modal-action justify-center gap-2">
        <form method="dialog" className="">
          <button className="btn btn-ghost rounded-full border-2 border-black px-6 hover:border-black/80 hover:bg-slate-50">
            Cancel
          </button>
        </form>
        <button
          onClick={handleDeleteButtonClick}
          className="btn btn-ghost rounded-sm text-red-500 hover:bg-slate-50"
        >
          Delete My Account
        </button>
      </div>
      <p className="mt-6 text-center text-xs text-pretty md:text-sm">
        We&apos;re sad to see you go. If there&apos;s anything we can do to
        improve your experience, please let us know before you leave.
      </p>
    </>
  );
}

DeleteAccountModal.displayName = 'DeleteAccountModal';

export default DeleteAccountModal;

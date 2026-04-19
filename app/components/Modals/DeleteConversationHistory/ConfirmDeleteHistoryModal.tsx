'use client';
import { type RefObject, useState } from 'react';

import { api } from '@ait-convex/_generated/api';
import { useMutation } from 'convex/react';

import { auth } from '@lib/firebase/auth';

import { useUserStore } from '@providers/userStoreProvider';

import Spinner from '@components/Spinner';

type ConfirmDeleteHistoryModalProps = {
  ref: RefObject<HTMLDialogElement | null>;
};

function ConfirmDeleteHistoryModal({ ref }: ConfirmDeleteHistoryModalProps) {
  const [isPending, setIsPending] = useState(false);

  const {
    clearPlaygroundMessages,
    setPlaygroundThreadId,
    setMainChatThreadId,
  } = useUserStore(state => state);

  const deleteConversationHistory = useMutation(
    api.v4.chat.deleteConversationHistory,
  );

  const handleDialogClose = () => {
    setIsPending(false);
  };

  const handleDeleteButtonClick = async () => {
    if (!auth.currentUser || !auth.currentUser.email) return;

    try {
      setIsPending(true);
      await deleteConversationHistory();
      
      clearPlaygroundMessages();
      setPlaygroundThreadId('');
      setMainChatThreadId('');

      window.location.reload();
    } catch (error: any) {
      console.error(error);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <dialog
      ref={ref}
      onClose={handleDialogClose}
      className="modal md:modal-middle items-start"
    >
      <div className="modal-box sm:max-w-xl">
        {isPending ? <Spinner isOverlay /> : null}
        <h3 className="text-center text-lg font-bold">
          Delete Your Conversation History?
        </h3>
        <p className="py-4 text-center text-sm text-pretty md:text-base">
          This will permanently delete your previous conversations with Faye.
          Once deleted, your previous chats cannot be recovered.
        </p>
        <div className="modal-action justify-center gap-2">
          <form method="dialog" className="">
            <button className="btn btn-ghost rounded-full border-2 border-black px-6 hover:border-black/80 hover:bg-slate-50">
              Cancel
            </button>
          </form>
          <button
            onClick={handleDeleteButtonClick}
            className="btn btn-ghost rounded-sm text-orange-500 hover:bg-slate-50"
          >
            Delete My Conversation History
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}

ConfirmDeleteHistoryModal.displayName = 'ConfirmDeleteHistoryModal';

export default ConfirmDeleteHistoryModal;

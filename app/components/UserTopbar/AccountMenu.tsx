import {
  type Dispatch,
  type RefObject,
  type SetStateAction,
  useState,
} from 'react';
import toast from 'react-hot-toast';

import Link from 'next/link';

import {
  Eraser,
  KeyRound,
  Loader2,
  NotebookText,
  Star,
  UserRoundMinus,
} from 'lucide-react';

import { useUIStore } from '@providers/uiStoreProvider';

import type { SidebarMode } from './types';
import { useUserStore } from '@/app/providers/userStoreProvider';

type AccountMenuProps = {
  email: string;
  userName: string;
  providerId: AuthProvider;
  labelRef: RefObject<HTMLLabelElement | null>;
  isUserPremium: boolean;
  setSidebarMode: Dispatch<SetStateAction<SidebarMode>>;
  reauthenticationModalRef: RefObject<HTMLDialogElement | null>;
  confirmDeleteHistoryModalRef: RefObject<HTMLDialogElement | null>;
};

export default function AccountMenu({
  email,
  userName,
  providerId,
  labelRef,
  isUserPremium,
  setSidebarMode,
  reauthenticationModalRef,
  confirmDeleteHistoryModalRef,
}: AccountMenuProps) {
  const [isDownloadPending, setIsDownloadPending] = useState(false);

  const setIsSubscribeOverlayVisible = useUIStore(
    state => state.setIsSubscribeOverlayVisible,
  );

  const mainChatThreadId = useUserStore(state => state.mainChatThreadId);

  const stripeCustomerPortalRoute = '/api/stripe/manage-subscription';

  const closeDrawer = () => {
    if (!labelRef.current) return;

    const controlEl = labelRef.current.control as HTMLInputElement;

    controlEl.checked = !controlEl.checked;
    setSidebarMode('menu');
  };

  const handleManageSubscriptionClick = async () => {
    if (!isUserPremium) {
      setIsSubscribeOverlayVisible(true);
      closeDrawer();
      return;
    }

    const portalResponse = await fetch(stripeCustomerPortalRoute, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const body = await portalResponse.json();
    const portalUrl = body.portalUrl;

    window.location.href = portalUrl;
  };

  const handleDownloadConversationClick = async () => {
    if (isDownloadPending) return;

    setIsDownloadPending(true);
    try {
      const response = await fetch(
        `/api/chat/download?threadId=${mainChatThreadId}&userName=${encodeURIComponent(userName)}&userLocale=${navigator.language || 'en-US'}`,
      );

      if (!response.ok) throw new Error('Download failed');

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `faye_conversation_history_${userName}.txt`;
      document.body.appendChild(a);
      a.click();

      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading file:', error);
      toast.error('An error occured', {
        position: 'top-right',
      });
    } finally {
      setIsDownloadPending(false);
    }
  };

  const handleDeleteAccountModalClick = () => {
    if (!reauthenticationModalRef.current) return;

    closeDrawer();
    reauthenticationModalRef.current.showModal();
  };

  const handleDeleteConversationClick = () => {
    if (!confirmDeleteHistoryModalRef.current) return;

    closeDrawer();
    confirmDeleteHistoryModalRef.current.showModal();
  };

  return (
    <>
      <span className="mt-16 px-8 text-center text-lg font-semibold md:text-left">
        Account Settings
      </span>
      <div className="flex flex-col gap-4 px-8">
        <button
          onClick={handleManageSubscriptionClick}
          className="inline-flex items-center rounded-md border border-slate-200 px-4 py-2 text-start hover:cursor-pointer hover:bg-slate-200"
        >
          <Star className="text-primary mr-2" size={16} fill="#3664FD" />
          Manage My Subscription
        </button>
        {providerId === 'password' && (
          <Link
            href={`/reset-password?userMail=${email}`}
            className="inline-flex items-center rounded-md border border-slate-200 px-4 py-2 hover:bg-slate-200"
          >
            <KeyRound className="text-primary mr-2" size={16} />
            Reset Password
          </Link>
        )}
        <button
          onClick={handleDownloadConversationClick}
          className={`inline-flex items-center rounded-md border border-slate-200 px-4 py-2 text-start hover:cursor-pointer hover:bg-slate-200 ${isDownloadPending && 'cursor-not-allowed bg-slate-200'}`}
        >
          {' '}
          {isDownloadPending ? (
            <Loader2 className="text-primary mr-2 animate-spin" size={16} />
          ) : (
            <NotebookText className="text-primary mr-2" size={16} />
          )}
          Download Conversation
        </button>
        <button
          onClick={handleDeleteConversationClick}
          className={`inline-flex items-center rounded-md border border-orange-400 px-4 py-2 text-start text-orange-400 hover:cursor-pointer hover:bg-orange-200 ${isDownloadPending && 'cursor-not-allowed bg-slate-200'}`}
        >
          <Eraser className="mr-2 text-orange-400" size={16} />
          Delete Conversation
        </button>
        <button
          onClick={handleDeleteAccountModalClick}
          className="inline-flex items-center rounded-md border border-red-400 px-4 py-2 text-start text-red-400 hover:cursor-pointer hover:bg-red-50"
        >
          <UserRoundMinus className="mr-2 text-red-400" size={16} />
          Delete Account
        </button>
      </div>
    </>
  );
}

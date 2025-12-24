import type { Dispatch, RefObject, SetStateAction } from 'react';

import Link from 'next/link';

import { KeyRound, Star, UserRoundMinus } from 'lucide-react';

import { useUIStore } from '@providers/uiStoreProvider';

import type { SidebarMode } from './types';

type AccountMenuProps = {
  email: string;
  providerId: AuthProvider;
  labelRef: RefObject<HTMLLabelElement | null>;
  isUserPremium: boolean;
  setSidebarMode: Dispatch<SetStateAction<SidebarMode>>;
  reauthenticationModalRef: RefObject<HTMLDialogElement | null>;
};

export default function AccountMenu({
  email,
  providerId,
  labelRef,
  isUserPremium,
  setSidebarMode,
  reauthenticationModalRef,
}: AccountMenuProps) {
  const setIsSubscribeOverlayVisible = useUIStore(
    state => state.setIsSubscribeOverlayVisible,
  );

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

  const handleDeleteAccountModalClick = () => {
    if (!reauthenticationModalRef.current) return;

    closeDrawer();
    reauthenticationModalRef.current.showModal();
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

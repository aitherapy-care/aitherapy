import type { Dispatch, RefObject, SetStateAction } from 'react';

import Link from 'next/link';

import { faKey, faStar, faUserMinus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useUIStore } from '@providers/uiStoreProvider';

import type { SidebarMode } from './UserSidebar';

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
          className="rounded-md border border-slate-200 px-4 py-2 text-start hover:cursor-pointer hover:bg-slate-200"
        >
          <FontAwesomeIcon
            className="text-primary mr-2"
            icon={faStar}
          ></FontAwesomeIcon>
          Manage My Subscription
        </button>
        {providerId === 'password' && (
          <Link
            href={`/reset-password?userMail=${email}`}
            className="rounded-md border border-slate-200 px-4 py-2 hover:bg-slate-200"
          >
            <FontAwesomeIcon
              className="text-primary mr-2"
              icon={faKey}
            ></FontAwesomeIcon>
            Reset Password
          </Link>
        )}
        <button
          onClick={handleDeleteAccountModalClick}
          className="rounded-md border border-red-400 px-4 py-2 text-start text-red-400 hover:cursor-pointer hover:bg-red-50"
        >
          <FontAwesomeIcon
            className="mr-2 text-red-400"
            icon={faUserMinus}
          ></FontAwesomeIcon>
          Delete Account
        </button>
      </div>
    </>
  );
}

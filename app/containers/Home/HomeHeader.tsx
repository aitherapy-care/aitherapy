'use client';

import { Dispatch, SetStateAction, useRef } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { signoutUser } from '@utils';
import type { UserRecord } from 'firebase-admin/auth';

import { useUserStore } from '@providers/userStoreProvider';

import logo from '@public/aitherapy-logo.svg';

import ReauthenticationModal, {
  type ProviderId,
} from './DeleteAccount/ReauthenticationModal';

type HomeHeaderProps = {
  user: UserRecord;
  isSubscriber: boolean;
  setShowSubscribe: Dispatch<SetStateAction<boolean>>;
  recordedUserName: string;
};

export default function HomeHeader({
  user,
  isSubscriber,
  setShowSubscribe,
  recordedUserName,
}: HomeHeaderProps) {
  const { email, providerData } = user;
  const providerId = providerData[0]?.providerId as AuthProvider;

  const userName = recordedUserName || user.displayName;

  const setMainChatThreadId = useUserStore(state => state.setMainChatThreadId);

  const labelRef = useRef<HTMLLabelElement>(null);
  const reauthenticationModalRef = useRef<HTMLDialogElement>(null);

  const router = useRouter();

  const stripeCustomerPortalRoute = '/api/stripe/manage-subscription';

  const closeDrawer = () => {
    if (!labelRef.current) return;

    const controlEl = labelRef.current.control as HTMLInputElement;

    controlEl.checked = !controlEl.checked;
  };

  const handleManageSubscriptionClick = async () => {
    if (!isSubscriber) {
      setShowSubscribe(true);
      closeDrawer();
      return;
    }

    const portalResponse = await fetch(stripeCustomerPortalRoute, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: email }),
    });

    const body = await portalResponse.json();
    const portalUrl = body.portalUrl;

    window.location.href = portalUrl;
  };

  const handleDeleteAcocuntModalClick = () => {
    if (!reauthenticationModalRef.current) return;

    closeDrawer();
    reauthenticationModalRef.current.showModal();
  };

  const handleSignoutClick = async () => {
    await signoutUser();
    setMainChatThreadId('');
    router.refresh();
  };

  const handleSubscribeClick = () => {
    setShowSubscribe(true);
  };

  return (
    <>
      <ReauthenticationModal
        ref={reauthenticationModalRef}
        providers={providerData.map(data => data.providerId as ProviderId)}
      />
      <header className="drawer drawer-end sticky top-0 z-10 w-screen grow-[1] bg-white px-4 shadow-sm md:px-16">
        <div className="flex items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <Image src={logo} width={24} height={24} alt="aitherapy logo" />
            <span className="text-sm font-bold md:text-xl">
              <span className="text-primary">ai</span>
              <span>therapy</span>
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 xsm:gap-4 md:gap-8">
            {!isSubscriber && (
              <button
                className="rounded-lg border-2 border-primary bg-primary px-1 py-2 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xsm:px-2 xsm:text-sm md:px-4 md:text-base"
                onClick={handleSubscribeClick}
              >
                Upgrade to Premium
              </button>
            )}
            <div>
              <input type="checkbox" className="drawer-toggle" id="user-menu" />
              <label
                htmlFor="user-menu"
                className="flex items-center justify-center"
              >
                <FontAwesomeIcon
                  className="swap-on text-xl text-primary hover:cursor-pointer sm:text-2xl"
                  icon={faBars}
                ></FontAwesomeIcon>
              </label>
              <div className="drawer-content"></div>
              <div className="drawer-side overflow-hidden md:inset-x-[50%] md:w-[50%] xl:inset-x-[70%] xl:w-[30%] 2xl:inset-x-[80%] 2xl:w-[20%]">
                <div className="menu flex min-h-full min-w-full flex-col justify-start gap-4 overflow-hidden bg-white p-0 text-base text-base-content shadow-inner [&>li]:cursor-none">
                  <div
                    className={`flex flex-row items-center justify-end px-4 ${isSubscriber ? 'py-4' : 'py-6'} md:px-16`}
                  >
                    <label
                      htmlFor="user-menu"
                      aria-label="close menu"
                      className="drawer-overlay p-0 pt-2"
                      ref={labelRef}
                    >
                      <FontAwesomeIcon
                        className="swap-on text-2xl text-primary hover:cursor-pointer sm:text-3xl"
                        icon={faXmark}
                      ></FontAwesomeIcon>
                    </label>
                  </div>
                  <div className="relative flex flex-col items-center justify-start gap-2 px-8">
                    <Image
                      src={logo}
                      width={64}
                      alt="aitherapy logo"
                      className="inline-block"
                    />
                    <p className="whitespace-normal break-all">{email}</p>
                  </div>
                  <div className="flex flex-col gap-4 px-8">
                    <button
                      onClick={handleManageSubscriptionClick}
                      className="rounded-lg border-[1px] border-slate-200 px-4 py-2 text-start hover:bg-slate-200"
                    >
                      Manage My Subscription
                    </button>
                    {providerId === 'password' && (
                      <Link
                        href={`/reset-password?userMail=${email}`}
                        className="rounded-lg border-[1px] border-slate-200 px-4 py-2 hover:bg-slate-200"
                      >
                        Reset Password
                      </Link>
                    )}
                    <Link
                      href={`https://form.jotform.com/242607579855168?name=${userName || ''}&email=${user.email}`}
                      className="rounded-lg border-[1px] border-slate-200 px-4 py-2 hover:bg-slate-200"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Give Feedback
                    </Link>
                    <button
                      onClick={handleDeleteAcocuntModalClick}
                      className="rounded-lg border-[1px] border-slate-200 px-4 py-2 text-start hover:bg-slate-200"
                    >
                      Delete Account
                    </button>
                  </div>
                  <div className="absolute bottom-8 flex list-none flex-col items-center justify-end gap-4 self-center">
                    <button
                      className="btn btn-primary rounded-3xl px-8 py-1 text-white"
                      onClick={handleSignoutClick}
                    >
                      Log Out
                    </button>
                    <span className="text-base font-bold">
                      Anytime, Anywhere
                    </span>
                    <div className="flex items-end">
                      <Image
                        src={logo}
                        alt="aitherapy logo"
                        className="mx-1 inline-block"
                        width={18}
                        height={18}
                      />
                      <span className="text-[1rem] font-bold leading-4">
                        <span className="text-primary">ai</span>therapy
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

'use client';

import { Dispatch, RefObject, SetStateAction, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { UserRecord } from 'firebase-admin/auth';

import { signoutUser } from '@utils';

import { useReferralStore } from '@providers/referralStoreProvider';
import { useUserStore } from '@providers/userStoreProvider';

import useScreenSize from '@hooks/useScreenSize';

import logo from '@public/aitherapy-logo.svg';

import ReauthenticationModal, {
  type ProviderId,
} from './DeleteAccount/ReauthenticationModal';
import FirstTimeRewardModal from './InviteFriend/FirstTimeRewardModal';
import FreePremiumExpirationModal from './InviteFriend/FreePremiumExpirationModal';
import InviteFriendModal from './InviteFriend/InviteFriendModal';

type HomeHeaderProps = {
  user: UserRecord;
  isSubscriber: boolean;
  setShowSubscribe: Dispatch<SetStateAction<boolean>>;
  recordedUserName: string;
  userReferralCode: string;
  remainingFreePremiumDayCount: number;
  freePremiumExpired: boolean;
};

function AitherapyLogo() {
  return (
    <div className="flex flex-none items-center gap-2">
      <Image src={logo} width={24} height={24} alt="aitherapy logo" />
      <span className="xsm:text-base text-sm font-bold md:text-xl">
        <span className="text-primary">ai</span>
        <span>therapy</span>
      </span>
    </div>
  );
}

function SidebarOpenToggle() {
  return (
    <label
      htmlFor="user-menu"
      className="flex flex-none items-center justify-center"
    >
      <FontAwesomeIcon
        className="swap-on text-primary text-xl hover:cursor-pointer sm:text-2xl"
        icon={faBars}
      ></FontAwesomeIcon>
    </label>
  );
}

function SidebarCloseToggle({
  labelRef,
}: {
  labelRef: RefObject<HTMLLabelElement>;
}) {
  return (
    <label
      htmlFor="user-menu"
      aria-label="close menu"
      className="drawer-overlay absolute top-6 right-4 z-20 p-0 hover:cursor-pointer md:right-8"
      ref={labelRef}
    >
      <FontAwesomeIcon
        className="swap-on text-primary text-2xl hover:cursor-pointer sm:text-3xl"
        icon={faXmark}
      ></FontAwesomeIcon>
    </label>
  );
}

export default function HomeHeader({
  user,
  isSubscriber,
  freePremiumExpired,
  setShowSubscribe,
  recordedUserName,
  userReferralCode,
  remainingFreePremiumDayCount,
}: HomeHeaderProps) {
  const { email, providerData } = user;
  const providerId = providerData[0]?.providerId as AuthProvider;

  const inviteLink = `https://invite.aitherapy.care/pQsR/refer?ref=${userReferralCode}`;

  const userName = recordedUserName || user.displayName;

  const setMainChatThreadId = useUserStore(state => state.setMainChatThreadId);
  const {
    expirationSeen,
    firstTimeRewardSeen,
    setExpirationSeen,
    setFirstTimeRewardSeen,
  } = useReferralStore(state => state);

  const screenSize = useScreenSize();
  const isSmallScreen = screenSize.width < 768;

  const labelRef = useRef<HTMLLabelElement>(null);
  const reauthenticationModalRef = useRef<HTMLDialogElement>(null);
  const inviteFriendModalRef = useRef<HTMLDialogElement>(null);
  const firstTimeRewardedModalRef = useRef<HTMLDialogElement>(null);
  const freePremiumExpirationModalRef = useRef<HTMLDialogElement>(null);

  const inviteTooltipText = isSubscriber
    ? 'When you’re on Premium, your free days will be saved and automatically activate after your plan ends.'
    : 'If you purchase Premium, your free days will be saved and automatically activate after your plan ends.';

  const router = useRouter();

  const stripeCustomerPortalRoute = '/api/stripe/manage-subscription';

  const closeDrawer = () => {
    if (!labelRef.current) return;

    const controlEl = labelRef.current.control as HTMLInputElement;

    controlEl.checked = !controlEl.checked;
  };

  const handleCopyInviteLinkClick = async () => {
    if (!navigator.clipboard) {
      toast.error('Could not copy to the clipboard', {
        position: 'top-right',
      });

      return;
    }

    try {
      await navigator.clipboard.writeText(inviteLink);
      toast.success('Link copied successfully', {
        position: 'top-right',
      });
    } catch (err) {
      toast.error('Could not copy to the clipboard', {
        position: 'top-right',
      });
    }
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

  const handleDeleteAccountModalClick = () => {
    if (!reauthenticationModalRef.current) return;

    closeDrawer();
    reauthenticationModalRef.current.showModal();
  };

  const handleInviteFriendClick = () => {
    if (!inviteFriendModalRef.current) return;

    inviteFriendModalRef.current.showModal();
  };

  const handleSignoutClick = async () => {
    await signoutUser();
    setMainChatThreadId('');
    window.localStorage.removeItem('userLoggedIn');
    router.refresh();
  };

  const handleSubscribeClick = () => {
    setShowSubscribe(true);
  };

  useEffect(() => {
    if (
      expirationSeen ||
      !freePremiumExpirationModalRef.current ||
      !freePremiumExpired
    )
      return;

    setTimeout(() => {
      if (!freePremiumExpirationModalRef.current) return;

      freePremiumExpirationModalRef.current.showModal();
    }, 4000);
    setExpirationSeen(true);
  }, [expirationSeen, freePremiumExpired, setExpirationSeen]);

  useEffect(() => {
    if (remainingFreePremiumDayCount < 1) return;

    if (firstTimeRewardSeen || !firstTimeRewardedModalRef.current) return;

    setTimeout(() => {
      if (!firstTimeRewardedModalRef.current) return;

      firstTimeRewardedModalRef.current.showModal();
    }, 4000);

    setFirstTimeRewardSeen(true);
  }, [
    firstTimeRewardSeen,
    remainingFreePremiumDayCount,
    setFirstTimeRewardSeen,
  ]);

  return (
    <>
      <InviteFriendModal
        referralCode={userReferralCode}
        infoText={inviteTooltipText}
        ref={inviteFriendModalRef}
      />
      <FirstTimeRewardModal ref={firstTimeRewardedModalRef} />
      <FreePremiumExpirationModal
        setShowSubscribe={setShowSubscribe}
        ref={freePremiumExpirationModalRef}
      />
      <ReauthenticationModal
        ref={reauthenticationModalRef}
        providers={providerData.map(data => data.providerId as ProviderId)}
      />
      <header className="drawer drawer-end fixed top-0 z-10 w-full bg-white px-4 shadow-xs md:px-8">
        <input type="checkbox" className="drawer-toggle" id="user-menu" />
        <div className="drawer-content flex flex-col">
          <div className="navbar w-full bg-white p-0 py-6">
            <AitherapyLogo />
            <div className="flex-1"></div>
            <div className="mr-4 flex items-center justify-start gap-2 md:mr-6 md:gap-4">
              <button
                className="btn btn-primary btn-md border-primary bg-primary xsm:px-2 xsm:text-sm hidden rounded-full px-1 py-2 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 md:block md:px-4 md:text-base"
                onClick={handleInviteFriendClick}
              >
                Invite a Friend
              </button>
              {!isSubscriber && (
                <button
                  className="btn btn-primary btn-md border-primary bg-primary xsm:px-2 xsm:text-sm rounded-full px-1 py-2 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 md:px-4 md:text-base"
                  onClick={handleSubscribeClick}
                >
                  Upgrade to Premium
                </button>
              )}
            </div>
            <SidebarOpenToggle />
          </div>
        </div>
        <div className="drawer-side">
          <label
            htmlFor="user-menu"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <div className="menu text-base-content flex min-h-full w-full flex-col justify-start gap-4 overflow-hidden bg-white p-0 py-2 text-base shadow-inner md:w-fit md:max-w-[60vw] lg:max-w-[33vw] [&>li]:cursor-none">
            <SidebarCloseToggle labelRef={labelRef} />
            <div className="relative flex flex-col items-center justify-start gap-2 px-8 pt-8">
              <Image
                src={logo}
                width={48}
                alt="aitherapy logo"
                className="inline-block"
              />
              <p className="break-all whitespace-normal">{email}</p>
            </div>
            <div className="flex flex-col gap-4 px-8">
              <div className="flex flex-col items-center gap-2">
                <div className="flex flex-col items-center">
                  <span className="text-center text-lg font-semibold">
                    Free Premium Days: {remainingFreePremiumDayCount}
                  </span>
                  <div>
                    <div className="text-center text-sm text-balance">
                      Share your link and get one free day of Aitherapy Premium
                      for every friend who joins with your link.
                      <span className="tooltip tooltip-primary tooltip-left inline after:-mr-4 lg:after:-mr-2">
                        <div
                          className={`tooltip-content ${isSmallScreen ? 'max-w-60' : ''} -mr-4 px-1 text-sm text-white! lg:-mr-2`}
                        >
                          {inviteTooltipText}
                        </div>
                        <FontAwesomeIcon
                          icon={faInfoCircle}
                          className="ml-2 text-slate-700 lg:ml-1"
                        />
                      </span>
                    </div>
                  </div>
                </div>
                <span className="rounded-md bg-slate-200 px-2 py-1 text-sm">
                  {inviteLink}
                </span>
                <button
                  className="btn btn-primary rounded-full text-white"
                  onClick={handleCopyInviteLinkClick}
                >
                  Copy Link
                </button>
              </div>
              <button
                onClick={handleManageSubscriptionClick}
                className="rounded-md border border-slate-200 px-4 py-2 text-start hover:cursor-pointer hover:bg-slate-200"
              >
                Manage My Subscription
              </button>
              {providerId === 'password' && (
                <Link
                  href={`/reset-password?userMail=${email}`}
                  className="rounded-md border border-slate-200 px-4 py-2 hover:bg-slate-200"
                >
                  Reset Password
                </Link>
              )}
              <Link
                href={`https://form.jotform.com/242607579855168?name=${userName || ''}&email=${user.email}`}
                className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-200"
                rel="noopener noreferrer"
                target="_blank"
              >
                Give Feedback
              </Link>
              <Link
                href="https://calendly.com/ali-aitherapy/15min"
                className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-200"
                rel="noopener noreferrer"
                target="_blank"
              >
                Talk to the Team Behind Aitherapy
              </Link>
              <button
                onClick={handleDeleteAccountModalClick}
                className="rounded-md border border-slate-200 px-4 py-2 text-start hover:cursor-pointer hover:bg-slate-200"
              >
                Delete Account
              </button>
            </div>
            <div className="flex-1"></div>
            <div className="flex list-none flex-col items-center justify-end gap-4 self-center">
              <button
                className="btn btn-primary btn-outline rounded-sm transition duration-300 ease-in-out hover:text-white"
                onClick={handleSignoutClick}
              >
                Log Out
              </button>
              <span className="text-base font-bold">Anytime, Anywhere</span>
              <div className="flex items-end">
                <Image
                  src={logo}
                  alt="aitherapy logo"
                  className="mx-1 inline-block"
                  width={18}
                  height={18}
                />
                <span className="text-[1rem] leading-4 font-bold">
                  <span className="text-primary">ai</span>therapy
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

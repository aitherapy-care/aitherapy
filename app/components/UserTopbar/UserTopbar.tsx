'use client';

import { useEffect, useRef } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { faBars, faHome } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useMutation, useQuery } from 'convex/react';
import type { UserRecord } from 'firebase-admin/auth';

import { getUserFingerprint } from '@utils';

import { useUIStore } from '@providers/uiStoreProvider';

import Subscribe from '@containers/Subscribe';

import InviteFriendModal from '@components/Modals/InviteFriend/InviteFriendModal';

import logo from '@public/aitherapy-logo.svg';

import { labelId } from './config';

import UserSidebar from './UserSidebar';
import { api } from '@/convex/_generated/api';

type UserTopbarProps = {
  user: UserRecord;
  isSubscriber: boolean;
  recordedUserName: string;
};

function AitherapyLogo() {
  return (
    <div className="flex flex-none items-center gap-2">
      <Image
        src={logo}
        width={0}
        height={0}
        className="h-6 w-6 lg:h-8 lg:w-8"
        alt="aitherapy logo"
      />
      <span className="text-base font-bold md:text-xl">
        <span className="text-primary">ai</span>
        <span>therapy</span>
      </span>
    </div>
  );
}

function SidebarOpenToggle() {
  const setIsSidebarOpen = useUIStore(state => state.setIsSidebarOpen);

  return (
    <label
      htmlFor={labelId}
      className="flex flex-none items-center justify-center"
    >
      <FontAwesomeIcon
        className="swap-on text-primary text-xl hover:cursor-pointer sm:text-2xl"
        icon={faBars}
        onClick={() => setIsSidebarOpen(true)}
      ></FontAwesomeIcon>
    </label>
  );
}

export default function UserTopbar({
  user,
  isSubscriber,
  recordedUserName,
}: UserTopbarProps) {
  const {
    setIsSubscribeOverlayVisible,
    isSubscribeOverlayVisible,
    setIsSidebarOpen,
  } = useUIStore(state => state);

  const referralCodeData = useQuery(api.referralCodes.getReferralCodeOfUser, {
    userId: user.uid,
  });
  const createReferralCode = useMutation(
    api.referralCodes.createUniqueReferralCode,
  );

  const pathname = usePathname();
  const inviteFriendModalRef = useRef<HTMLDialogElement>(null);

  const inviteTooltipText =
    'Once your referrals upgrade to Premium and stay active for 30 days, you earn $10 for each upgrade.';

  const createMissingReferralCode = async () => {
    const fingerprint = await getUserFingerprint();
    createReferralCode({
      fingerprint,
      userId: user.uid,
      userEmail: user.email || '',
    });
  };

  const handleInviteFriendClick = () => {
    if (!inviteFriendModalRef.current) return;

    inviteFriendModalRef.current.showModal();
  };

  const handleSubscribeClick = () => {
    setIsSubscribeOverlayVisible(true);
  };

  useEffect(() => {
    if (referralCodeData !== null) return;

    createMissingReferralCode();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [referralCodeData]);

  if (!referralCodeData) return;

  return (
    <>
      <InviteFriendModal
        referralCode={referralCodeData.code}
        infoText={inviteTooltipText}
        ref={inviteFriendModalRef}
      />
      {isSubscribeOverlayVisible && !isSubscriber ? (
        <Subscribe userEmail={user.email as string} userId={user.uid} />
      ) : null}
      <header className="drawer drawer-end fixed top-0 z-10 w-full bg-white px-4 shadow-xs md:px-8">
        <input
          type="checkbox"
          onChange={event => {
            setIsSidebarOpen(event.target.checked);
          }}
          className="drawer-toggle"
          id={labelId}
        />
        <div className="drawer-content flex flex-col">
          <div className="navbar w-full bg-white p-0 py-6">
            <AitherapyLogo />
            <div className="flex-1"></div>
            <div className="mr-4 flex items-center justify-start gap-2 md:mr-6 md:gap-4">
              {pathname !== '/' ? (
                <Link
                  className="btn btn-primary btn-circle border-primary bg-primary xsm:px-2 xsm:text-sm rounded-full px-1 py-2 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 md:px-4 md:text-base"
                  href="/"
                >
                  <FontAwesomeIcon icon={faHome} className="text-white" />
                </Link>
              ) : null}
              <button
                className={`btn btn-primary xsm:text-sm xsm:px-3 rounded-full px-3 py-1 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 md:px-4 md:text-base ${pathname !== '/affiliates' ? 'hidden md:block' : ''}`}
                onClick={handleInviteFriendClick}
              >
                Invite a Friend
              </button>
              {!isSubscriber && (
                <button
                  className={`btn btn-primary xsm:px-3 xsm:text-sm rounded-full px-3 py-1 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 md:px-4 md:text-base ${pathname === '/affiliates' ? 'hidden md:block' : ''}`}
                  onClick={handleSubscribeClick}
                >
                  Upgrade to Premium
                </button>
              )}
            </div>
            <SidebarOpenToggle />
          </div>
        </div>
        <UserSidebar
          isUserPremium={isSubscriber}
          recordedUserName={recordedUserName}
          user={user}
        />
      </header>
    </>
  );
}

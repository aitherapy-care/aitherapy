'use client';

import { usePathname } from 'next/navigation';

import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { UserRecord } from 'firebase-admin/auth';

import { useUIStore } from '@providers/uiStoreProvider';

import Subscribe from '@containers/Subscribe';

import AitherapyLogo from '@components/AitherapyLogo/AitherapyLogo';

import { labelId } from './config';

import UserSidebar from './UserSidebar';

type UserTopbarProps = {
  user: UserRecord;
  isSubscriber: boolean;
  recordedUserName: string;
};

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

  const pathname = usePathname();

  const handleSubscribeClick = () => {
    setIsSubscribeOverlayVisible(true);
  };

  return (
    <>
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
            <AitherapyLogo size="lg" />
            <div className="flex-1"></div>
            <div className="mr-4 flex items-center justify-start gap-2 md:mr-6 md:gap-4">
              {!isSubscriber && (
                <button
                  className={`btn btn-primary xsm:px-3 xsm:text-sm rounded-full px-3 py-1 text-center text-xs font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 md:px-4 md:text-base ${pathname === '/earn' ? 'hidden md:block' : ''}`}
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

'use client';

import { usePathname } from 'next/navigation';

import type { UserRecord } from 'firebase-admin/auth';
import { Menu } from 'lucide-react';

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
      <Menu
        className="swap-on text-primary text-xl hover:cursor-pointer sm:text-2xl"
        onClick={() => setIsSidebarOpen(true)}
      />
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
        <Subscribe />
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

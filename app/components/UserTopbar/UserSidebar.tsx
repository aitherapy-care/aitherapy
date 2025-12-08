import {
  type Dispatch,
  type RefObject,
  type SetStateAction,
  useRef,
  useState,
} from 'react';

import { faArrowLeft, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useQuery } from 'convex/react';
import type { UserRecord } from 'firebase-admin/auth';

import { useUIStore } from '@providers/uiStoreProvider';

import ReauthenticationModal, {
  type ProviderId,
} from '@components/Modals/DeleteAccount/ReauthenticationModal';

import { labelId } from './config';

import AccountMenu from './AccountMenu';
import ContactMenu from './ContactMenu';
import SidebarMenu from './SidebarMenu';
import { api } from '@/convex/_generated/api';

type UserSidebarProps = {
  user: UserRecord;
  isUserPremium: boolean;
  recordedUserName: string;
};

export type SidebarMode = 'menu' | 'account' | 'contact';

function SidebarCloseToggle({
  labelRef,
  onSidebarCloseClick,
}: {
  labelRef: RefObject<HTMLLabelElement | null>;
  onSidebarCloseClick: () => void;
}) {
  return (
    <label
      htmlFor={labelId}
      aria-label="close menu"
      className="drawer-overlay absolute top-6 right-4 z-20 p-0 hover:cursor-pointer md:right-8"
      onClick={onSidebarCloseClick}
      ref={labelRef}
    >
      <FontAwesomeIcon
        className="swap-on text-primary text-2xl hover:cursor-pointer sm:text-3xl"
        icon={faXmark}
      ></FontAwesomeIcon>
    </label>
  );
}

function GoBackButton({
  setSidebarMode,
}: {
  setSidebarMode: Dispatch<SetStateAction<SidebarMode>>;
}) {
  return (
    <button
      aria-label="go back"
      className="absolute top-6 left-4 z-20 flex items-center rounded-lg p-0 px-2 py-1 hover:cursor-pointer hover:bg-slate-200 md:left-8"
      onClick={() => setSidebarMode('menu')}
    >
      <FontAwesomeIcon
        className="text-primary mr-2 text-lg hover:cursor-pointer sm:text-xl"
        icon={faArrowLeft}
      ></FontAwesomeIcon>
      <span className="text-primary text-base">Go Back</span>
    </button>
  );
}

export default function UserSidebar({
  user,
  isUserPremium,
  recordedUserName,
}: UserSidebarProps) {
  const [sidebarMode, setSidebarMode] = useState<SidebarMode>('menu');

  const labelRef = useRef<HTMLLabelElement>(null);
  const reauthenticationModalRef = useRef<HTMLDialogElement>(null);

  const setIsSidebarOpen = useUIStore(state => state.setIsSidebarOpen);

  const providerId = user.providerData[0]?.providerId as AuthProvider;
  const userName = recordedUserName || user.displayName;

  const referralCodeData = useQuery(api.referralCodes.getReferralCodeOfUser, {
    userId: user.uid,
  });

  const handleCloseSidebarClick = () => {
    setIsSidebarOpen(false);
    setSidebarMode('menu');
  };

  if (!referralCodeData?.code || !userName || !user?.email) return;

  return (
    <>
      <ReauthenticationModal
        ref={reauthenticationModalRef}
        providers={user.providerData.map(data => data.providerId as ProviderId)}
      />
      <div className="drawer-side z-30">
        <label
          htmlFor={labelId}
          aria-label="close sidebar"
          className="drawer-overlay"
          onClick={handleCloseSidebarClick}
        ></label>
        <div className="menu text-base-content flex min-h-full w-full flex-col justify-start gap-4 overflow-hidden bg-white px-0 py-2 text-base shadow-inner md:w-[60vw] lg:w-[33vw] [&>li]:cursor-none">
          {sidebarMode !== 'menu' ? (
            <GoBackButton setSidebarMode={setSidebarMode} />
          ) : null}
          <SidebarCloseToggle
            labelRef={labelRef}
            onSidebarCloseClick={handleCloseSidebarClick}
          />
          {sidebarMode === 'menu' ? (
            <SidebarMenu
              email={user.email}
              referralCode={referralCodeData.code}
              setSidebarMode={setSidebarMode}
              labelRef={labelRef}
            />
          ) : null}
          {sidebarMode === 'account' ? (
            <AccountMenu
              email={user.email}
              isUserPremium={isUserPremium}
              labelRef={labelRef}
              providerId={providerId}
              setSidebarMode={setSidebarMode}
              reauthenticationModalRef={reauthenticationModalRef}
            />
          ) : null}
          {sidebarMode === 'contact' ? (
            <ContactMenu email={user.email} name={userName} />
          ) : null}
        </div>
      </div>
    </>
  );
}

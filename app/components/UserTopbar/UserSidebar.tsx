import {
  type Dispatch,
  type RefObject,
  type SetStateAction,
  useRef,
  useState,
} from 'react';

import type { UserRecord } from 'firebase-admin/auth';
import { ChevronLeft, X } from 'lucide-react';

import { useUIStore } from '@providers/uiStoreProvider';

import ReauthenticationModal, {
  type ProviderId,
} from '@components/Modals/DeleteAccount/ReauthenticationModal';
import ConfirmDeleteHistoryModal from '@components/Modals/DeleteConversationHistory/ConfirmDeleteHistoryModal';

import { labelId } from './config';

import AccountMenu from './AccountMenu';
import SidebarMenu from './SidebarMenu';
import type { SidebarMode } from './types';

type UserSidebarProps = {
  user: UserRecord;
  isUserPremium: boolean;
  recordedUserName: string;
};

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
      <X className="swap-on text-primary text-2xl hover:cursor-pointer sm:text-3xl" />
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
      <ChevronLeft className="text-primary mr-2 text-lg hover:cursor-pointer sm:text-xl" />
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
  const confirmDeleteHistoryModalRef = useRef<HTMLDialogElement>(null);

  const setIsSidebarOpen = useUIStore(state => state.setIsSidebarOpen);

  const providerId = user.providerData[0]?.providerId as AuthProvider;
  const userName = recordedUserName || user.displayName;

  const handleCloseSidebarClick = () => {
    setIsSidebarOpen(false);
    setSidebarMode('menu');
  };

  if (!user?.email) return;

  return (
    <>
      <ReauthenticationModal
        ref={reauthenticationModalRef}
        providers={user.providerData.map(data => data.providerId as ProviderId)}
      />
      <ConfirmDeleteHistoryModal ref={confirmDeleteHistoryModalRef} />
      <div className="drawer-side z-30">
        <label
          htmlFor={labelId}
          aria-label="close sidebar"
          className="drawer-overlay"
          onClick={handleCloseSidebarClick}
        ></label>
        <div className="menu text-base-content flex min-h-full w-full flex-col justify-start gap-8 overflow-hidden bg-white px-0 py-2 text-base shadow-inner md:w-[60vw] lg:w-[33vw] [&>li]:cursor-none">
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
              setSidebarMode={setSidebarMode}
              labelRef={labelRef}
              name={userName || ''}
            />
          ) : null}
          {sidebarMode === 'account' ? (
            <AccountMenu
              email={user.email}
              userName={userName || 'User'}
              isUserPremium={isUserPremium}
              labelRef={labelRef}
              providerId={providerId}
              setSidebarMode={setSidebarMode}
              reauthenticationModalRef={reauthenticationModalRef}
              confirmDeleteHistoryModalRef={confirmDeleteHistoryModalRef}
            />
          ) : null}
        </div>
      </div>
    </>
  );
}

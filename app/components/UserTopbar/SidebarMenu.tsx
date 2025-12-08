'use client';

import type { Dispatch, RefObject, SetStateAction } from 'react';
import toast from 'react-hot-toast';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import {
  faComment,
  faComments,
  faHome,
  faUserGear,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { signoutUser } from '@utils';

import { useUserStore } from '@providers/userStoreProvider';

import logo from '@public/aitherapy-logo.svg';

import type { SidebarMode } from './UserSidebar';

type SidebarMenuProps = {
  email: string;
  name: string;
  referralCode: string;
  setSidebarMode: Dispatch<SetStateAction<SidebarMode>>;
  labelRef: RefObject<HTMLLabelElement | null>;
};

export default function SidebarMenu({
  referralCode,
  name,
  setSidebarMode,
  email,
  labelRef,
}: SidebarMenuProps) {
  const setMainChatThreadId = useUserStore(state => state.setMainChatThreadId);

  const router = useRouter();

  const inviteLink = `https://invite.aitherapy.care/pQsR/refer?ref=${referralCode}`;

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

  const handleSignoutClick = async () => {
    await signoutUser();
    window.localStorage.removeItem('userLoggedIn');
    router.refresh();
    setSidebarMode('menu');
    setMainChatThreadId('');
  };

  const handleAccountClick = () => {
    setSidebarMode('account');
  };

  const closeSidebar = () => {
    if (!labelRef.current) return;

    const controlEl = labelRef.current.control as HTMLInputElement;

    controlEl.checked = !controlEl.checked;
    setSidebarMode('menu');
  };

  return (
    <>
      <div className="relative flex flex-col items-center justify-start gap-2 px-8 pt-8">
        <Image
          src={logo}
          width={48}
          alt="aitherapy logo"
          className="inline-block"
        />
        <p className="break-all whitespace-normal">{email}</p>
      </div>
      <div className="text-center text-sm text-balance">
        Share Aitherapy and earn $10 for each person who becomes a Premium
        member through your link. Check{' '}
        <Link onClick={closeSidebar} className="text-primary" href="/earn">
          Earn with Aitherapy
        </Link>{' '}
        for more details.
      </div>
      <div className="flex flex-col gap-4 px-8">
        <div className="flex flex-col items-center gap-2">
          <span className="rounded-md bg-slate-200 px-2 py-1 text-sm">
            {inviteLink}
          </span>
          <button
            className="btn btn-sm btn-primary rounded-full text-white"
            onClick={handleCopyInviteLinkClick}
          >
            Copy Link
          </button>
        </div>
        <Link
          className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-200"
          href="/"
          onClick={closeSidebar}
          prefetch
        >
          <FontAwesomeIcon icon={faHome} className="text-primary mr-2" />
          Home
        </Link>
        <button
          onClick={handleAccountClick}
          className="rounded-md border border-slate-200 px-4 py-2 text-start hover:cursor-pointer hover:bg-slate-200"
        >
          <FontAwesomeIcon icon={faUserGear} className="text-primary mr-2" />
          Account
        </button>
        <Link
          className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-200"
          href="/earn"
          prefetch
          onClick={closeSidebar}
        >
          <FontAwesomeIcon icon={faUserPlus} className="text-primary mr-2" />
          Earn with Aitherapy
        </Link>
        <Link
          href={`https://form.jotform.com/242607579855168?name=${name || ''}&email=${email}`}
          className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-200"
          rel="noopener noreferrer"
          target="_blank"
        >
          <FontAwesomeIcon
            className="text-primary mr-2"
            icon={faComment}
          ></FontAwesomeIcon>
          Give Feedback
        </Link>
        <Link
          href="https://calendly.com/ali-aitherapy/15min"
          className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-200"
          rel="noopener noreferrer"
          target="_blank"
        >
          <FontAwesomeIcon
            className="text-primary mr-2"
            icon={faComments}
          ></FontAwesomeIcon>
          Talk to the Aitherapy Team
        </Link>
      </div>
      <div className="flex-1"></div>
      <div className="flex list-none flex-col items-center justify-end gap-4 self-center">
        <button
          className="btn btn-primary btn-outline rounded-sm transition duration-300 ease-in-out hover:text-white"
          onClick={handleSignoutClick}
        >
          Log Out
        </button>
        <div className="flex items-end pb-2">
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
    </>
  );
}

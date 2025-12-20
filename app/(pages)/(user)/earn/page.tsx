'use client';

import toast from 'react-hot-toast';

import {
  faCheckCircle,
  faCoins,
  faInfoCircle,
  faMoneyBillTransfer,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useQuery } from 'convex/react';

import { useAuth } from '@providers/authProvider';

import AitherapyLogo from '@components/AitherapyLogo/AitherapyLogo';

import { api } from '@/convex/_generated/api';

export default function EarnWithAitherapy() {
  const { user } = useAuth();
  const referralCodeData = useQuery(api.referralCodes.getReferralCodeOfUser, {
    userId: user?.uid,
  });

  const inviteLink = `https://invite.aitherapy.care/pQsR/refer?ref=${referralCodeData?.code}`;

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

  return (
    <section className="prose flex max-w-none flex-1 flex-col justify-between">
      <div className="prose-p:my-1.5 prose-h1:my-2">
        <h1 className="text-center text-xl md:text-left lg:text-2xl">
          <span className="inline-flex items-center gap-2">
            Earn with <AitherapyLogo size="lg" />
          </span>
        </h1>
        <p>
          Share Aitherapy with your link and earn $10 for every person who
          becomes Premium after signing up to Aitherapy through your link.
        </p>
        <p>
          Your link:{' '}
          <span className="rounded-md bg-slate-200 px-2 py-1 text-sm">
            {inviteLink}
          </span>{' '}
        </p>
        <button
          className="btn btn-primary btn-sm mb-6 rounded-full text-white"
          onClick={handleCopyInviteLinkClick}
        >
          Copy Link
        </button>
        <div className="grid grid-cols-1 gap-4 px-2 md:grid-cols-2 xl:grid-cols-4">
          <div className="border-primary flex items-center justify-start gap-4 rounded-md border-2 bg-white p-4">
            <FontAwesomeIcon
              className="text-primary text-[18px] md:text-[24px] lg:text-[36px]"
              icon={faUserPlus}
            ></FontAwesomeIcon>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold md:text-lg">
                  TOTAL SIGN UPS
                </span>
                <span className="tooltip tooltip-primary tooltip-bottom inline-block text-xs md:text-sm">
                  <div className="tooltip-content max-w-32 px-1 text-sm text-white! md:max-w-40">
                    Number of people signed up to Aitherapy using your link
                  </div>
                  <FontAwesomeIcon
                    icon={faInfoCircle}
                    className="text-slate-700"
                  />
                </span>
              </div>
              <span>{referralCodeData?.signupCount ?? 0}</span>
            </div>
          </div>
          <div className="border-primary flex items-center justify-start gap-4 rounded-md border-2 bg-white p-4">
            <FontAwesomeIcon
              className="text-primary text-[18px] md:text-[24px] lg:text-[36px]"
              icon={faCheckCircle}
            ></FontAwesomeIcon>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold md:text-lg">
                  TOTAL SUBSCRIBERS
                </span>
                <span className="tooltip tooltip-primary tooltip-bottom inline-block text-xs md:text-sm">
                  <div className="tooltip-content max-w-32 px-1 text-sm text-white! md:max-w-40">
                    Number of people who became Premium through your link and
                    stayed subscribed for 30 days without a refund
                  </div>
                  <FontAwesomeIcon
                    icon={faInfoCircle}
                    className="text-slate-700"
                  />
                </span>
              </div>
              <span>{referralCodeData?.totalConversionCount ?? 0}</span>
            </div>
          </div>
          <div className="border-primary flex items-center justify-start gap-4 rounded-md border-2 bg-white p-4">
            <FontAwesomeIcon
              className="text-primary text-[18px] md:text-[24px] lg:text-[36px]"
              icon={faCoins}
            ></FontAwesomeIcon>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold md:text-lg">
                  RECEIVED PAYOUT
                </span>
                <span className="tooltip tooltip-primary tooltip-bottom inline-block text-xs md:text-sm">
                  <div className="tooltip-content max-w-32 px-1 text-sm text-white! md:max-w-40">
                    Total payout you received for the number of subscribers you
                    brought
                  </div>
                  <FontAwesomeIcon
                    icon={faInfoCircle}
                    className="text-slate-700"
                  />
                </span>
              </div>
              <span>
                $
                {(referralCodeData?.totalConversionCount ?? 0) -
                  (referralCodeData?.unpaidConversionCount ?? 0)}
              </span>
            </div>
          </div>
          <div className="border-primary flex items-center justify-start gap-4 rounded-md border-2 bg-white p-4">
            <FontAwesomeIcon
              className="text-primary text-[18px] md:text-[24px] lg:text-[36px]"
              icon={faMoneyBillTransfer}
            ></FontAwesomeIcon>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold md:text-lg">
                  UPCOMING PAYOUT
                </span>
                <span className="tooltip tooltip-primary tooltip-bottom inline-block text-xs md:text-sm">
                  <div className="tooltip-content max-w-32 px-1 text-sm text-white! md:max-w-40">
                    Payout you will receive in the next payment cycle
                  </div>
                  <FontAwesomeIcon
                    icon={faInfoCircle}
                    className="text-slate-700"
                  />
                </span>
              </div>
              <span>${referralCodeData?.unpaidConversionCount ?? 0}</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <p className="text-sm lg:text-base">
          <FontAwesomeIcon
            className="mr-2"
            icon={faInfoCircle}
          ></FontAwesomeIcon>
          Referred users generate earnings for you when they become a Premium
          member and remain a Premium member without requesting a refund for 30
          days. All eligible payments are processed on the 25th of each month.
        </p>
        <p className="text-sm lg:text-base">
          <FontAwesomeIcon
            className="mr-2"
            icon={faInfoCircle}
          ></FontAwesomeIcon>
          Please contact us at <strong>earn@aitherapy.care</strong> to provide
          your PayPal account information to receive payments for your earnings.
        </p>
      </div>
    </section>
  );
}

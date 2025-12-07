'use client';

import {
  faCheckCircle,
  faCoins,
  faMoneyBillTransfer,
  faUserPlus,
  faInfoCircle,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useQuery } from 'convex/react';

import { useAuth } from '@providers/authProvider';

import { api } from '@/convex/_generated/api';

export default function MyAffiliates() {
  const { user } = useAuth();
  const referralCodeData = useQuery(api.referralCodes.getReferralCodeOfUser, {
    userId: user?.uid,
  });

  return (
    <section className="prose flex max-w-none flex-1 flex-col justify-between">
      <div>
        <h1 className="text-center md:text-left">My Affiliates</h1>
        <div className="grid grid-cols-1 gap-4 px-2 sm:px-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="border-primary flex items-center justify-start gap-4 rounded-md border-2 bg-white p-4">
            <FontAwesomeIcon
              className="text-primary text-[18px] md:text-[24px] lg:text-[36px]"
              icon={faUserPlus}
            ></FontAwesomeIcon>
            <div className="flex flex-col">
              <span className="text-base font-semibold md:text-lg lg:text-xl">
                TOTAL SIGN UPS
              </span>
              <span>{referralCodeData?.signupCount ?? 0}</span>
            </div>
          </div>
          <div className="border-primary flex items-center justify-start gap-4 rounded-md border-2 bg-white p-4">
            <FontAwesomeIcon
              className="text-primary text-[18px] md:text-[24px] lg:text-[36px]"
              icon={faCheckCircle}
            ></FontAwesomeIcon>
            <div className="flex flex-col">
              <span className="text-base font-semibold md:text-lg lg:text-xl">
                TOTAL SUBSCRIBERS
              </span>
              <span>{referralCodeData?.totalConversionCount ?? 0}</span>
            </div>
          </div>
          <div className="border-primary flex items-center justify-start gap-4 rounded-md border-2 bg-white p-4">
            <FontAwesomeIcon
              className="text-primary text-[18px] md:text-[24px] lg:text-[36px]"
              icon={faCoins}
            ></FontAwesomeIcon>
            <div className="flex flex-col">
              <span className="text-base font-semibold md:text-lg lg:text-xl">
                RECEIVED PAYOUT
              </span>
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
              <span className="text-base font-semibold md:text-lg lg:text-xl">
                SCHEDULED PAYOUT
              </span>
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
          Referred users generate earnings for you once they become premium
          members and remain active without requesting a refund for 30 days. All
          eligible payments are processed on the 25th of each month.
        </p>
        <p className="text-sm lg:text-base">
          <FontAwesomeIcon
            className="mr-2"
            icon={faInfoCircle}
          ></FontAwesomeIcon>
          Please contact us at <strong>support@aitherapy.care</strong> to
          provide your account information to receive payments for your
          earnings.
        </p>
      </div>
    </section>
  );
}

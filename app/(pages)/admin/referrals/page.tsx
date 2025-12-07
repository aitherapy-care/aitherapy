'use client';

import { useRef, useState } from 'react';

import { useMutation, useQuery } from 'convex/react';

import { api } from '@/convex/_generated/api';

export default function AdminReferralsPage() {
  const [selectedEmail, setSelectedEmail] = useState('');
  const [selectedUnpaidConversionCount, setSelectedUnpaidConversionCount] =
    useState(0);
  const [selectedCode, setSelectedCode] = useState('');

  const confirmPaymentModalRef = useRef<HTMLDialogElement>(null);

  const unpaidReferralCodes = useQuery(
    api.referralCodes.getReferralCodesWithUnpaid,
  );

  const completePaymentForCode = useMutation(
    api.referralCodes.completePaymentForReferralsOfThisCode,
  );

  const handlePaymentCompleteClick = (
    email: string,
    unpaidConversionCount: number,
    referralCode: string,
  ) => {
    setSelectedEmail(email);
    setSelectedUnpaidConversionCount(unpaidConversionCount);
    setSelectedCode(referralCode);

    confirmPaymentModalRef.current?.showModal();
  };

  const handleVerifyPaymentClick = () => {
    completePaymentForCode({ referralCode: selectedCode });
  };

  const mapTableRows = () =>
    unpaidReferralCodes?.map(referralCodeData => (
      <tr key={referralCodeData._id}>
        <td>{referralCodeData.userEmail || ''}</td>
        <td>{referralCodeData.code}</td>
        <td>{referralCodeData.unpaidConversionCount ?? 0}</td>
        <td>{referralCodeData.totalConversionCount}</td>
        <th>
          <button
            className="btn btn-primary"
            onClick={() =>
              handlePaymentCompleteClick(
                referralCodeData?.userEmail || '',
                referralCodeData.unpaidConversionCount ?? 0,
                referralCodeData.code,
              )
            }
          >
            Ödedim
          </button>
        </th>
      </tr>
    ));

  return (
    <main className="prose max-w-none px-global-x-lg py-global-x-lg w-screen flex flex-col items-center justify-center gap-6">
      <h1 className='w-full text-center'>Referrals With Unpaid Payments</h1>
      <dialog
        ref={confirmPaymentModalRef}
        className="modal md:modal-middle items-start"
      >
        <div className="modal-box sm:max-w-xl">
          <h3 className="text-center text-lg font-bold">
            Hocam ödeme tamam mı?
          </h3>
          <p className="py-4 text-center text-sm text-pretty md:text-base">
            {selectedEmail} kullanıcısı için $
            {selectedUnpaidConversionCount * 10} ödeme yaptık di mi?
          </p>
          <div className="modal-action justify-center gap-2">
            <form method="dialog" className="">
              <button className="btn btn-ghost rounded-full border-2 border-black px-6 hover:border-black/80 hover:bg-slate-50">
                Yo
              </button>
            </form>
            <button
              onClick={() => handleVerifyPaymentClick()}
              className="btn btn-ghost rounded-sm text-green-500 hover:bg-slate-50"
            >
              Gitti paralar
            </button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
      <table className="table">
        {/* head */}
        <thead>
          <tr>
            <th>Email</th>
            <th>Referral Code</th>
            <th>Unpaid Conversion Count</th>
            <th>Total Conversion Count</th>
            <th></th>
          </tr>
        </thead>
        <tbody>{mapTableRows()}</tbody>
      </table>
    </main>
  );
}

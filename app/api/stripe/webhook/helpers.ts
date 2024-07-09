import type { CheckoutSession } from '@lib/stripe';

import { getUserDocumentReferenceByEmail, setUserDocument } from '@/app/lib/firebase/auth';

export const handleCheckoutSessionCompleted = async (
  checkoutSession: CheckoutSession,
) => {
  const customerEmail = checkoutSession.customer_details?.email || '';
  const { plan } = checkoutSession.metadata;

  const userRef = getUserDocumentReferenceByEmail(customerEmail); 
  await setUserDocument(
    userRef,
    {
      subscriptionActive: true,
      subscriptionEndDate: new Date(
        new Date().setMonth(
          new Date().getMonth() + (plan === 'monthly' ? 1 : 12),
        ),
      ),
      subscriptionStartDate: new Date(),
      ...(plan ? { plan } : {}),
    },
    { merge: true },
  );
};

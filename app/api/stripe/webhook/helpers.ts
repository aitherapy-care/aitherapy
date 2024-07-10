import type { Stripe } from 'stripe';

import { getUserDocumentByEmail, setUserDocument } from '@lib/firebase/auth';
import type { CheckoutSession } from '@lib/stripe';
import AitStripe from '@lib/stripe';
import { getPlanFromId } from '@lib/utils';

export const handleCheckoutSessionCompleted = async (
  checkoutSession: CheckoutSession,
): Promise<void> => {
  const customerEmail = checkoutSession.customer_details?.email || '';
  const { plan } = checkoutSession.metadata;

  await setUserDocument(
    customerEmail,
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

export const handleCustomerSubscriptionUpdated = async (
  updatedSubscription: Stripe.Subscription,
): Promise<void> => {
  const planId = updatedSubscription.items.data[0].plan.id;
  const plan = getPlanFromId(planId);

  const customerId = updatedSubscription.customer as string;
  const customer = await AitStripe.customers.retrieve(customerId);

  if (customer.deleted) {
    return;
  }

  const customerEmail = customer.email || '';
  const userSnapshot = await getUserDocumentByEmail(customerEmail);

  if (!userSnapshot.exists()) {
    return;
  }

  const { plan: userPlan, subscriptionEndDate } = userSnapshot.data();

  if (userPlan !== plan) {
    await setUserDocument(
      customerEmail,
      {
        subscriptionEndDate: new Date(
          new Date().setMonth(
            subscriptionEndDate.getMonth() + (userPlan === 'monthly' ? 1 : 12),
          ),
        ),
        plan: userPlan,
      },
      { merge: true },
    );
  }
};

export const handleCustomerSubscriptionDeleted = async (
  deletedSubscription: Stripe.Subscription,
): Promise<void> => {
  const customerId = deletedSubscription.customer as string;
  const customer = await AitStripe.customers.retrieve(customerId);

  if (customer.deleted) {
    return;
  }

  const customerEmail = customer.email || '';
  await setUserDocument(
    customerEmail,
    {
      subscriptionActive: false,
    },
    { merge: true },
  );
};

export const handleCustomerDeleted = async (
  deletedCustomer: Stripe.Customer,
): Promise<void> => {
  const customerEmail = deletedCustomer.email || '';

  await setUserDocument(
    customerEmail,
    {
      subscriptionActive: false,
    },
    { merge: true },
  );
};

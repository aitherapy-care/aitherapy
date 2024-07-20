import type { NextRequest } from 'next/server';

import type { Stripe } from 'stripe';

import {
  getUserByEmailFromAdmin,
  setCustomUserClaimsFromAdmin,
} from '@lib/firebase/admin/auth';
import {
  getUserDocumentByUserIdFromAdmin,
  setUserDocumentFromAdmin,
} from '@lib/firebase/admin/firestore';
import { FirebaseUser } from '@lib/firebase/types';
import type { CheckoutSession } from '@lib/stripe';
import AitStripe, { EventHandler } from '@lib/stripe';
import { getPlanFromId } from '@lib/utils';

export const getStripeEventFromRequest = async (
  req: NextRequest,
): Promise<Stripe.Event> => {
  let event: Stripe.Event;

  try {
    const headers = req.headers;
    const sig = headers.get('stripe-signature') || '';
    const bufferString = await req.text();
    const body = bufferString;
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

    // --- CONFIGURATION FOR TESTING ---
    /*     const header = AitStripe.webhooks.generateTestHeaderString({
      payload: body,
      secret: endpointSecret,
    });

    event = AitStripe.webhooks.constructEvent(body, header, endpointSecret); */
    // --- END CONFIGURATION FOR TESTING ---

    event = AitStripe.webhooks.constructEvent(body, sig, endpointSecret);
  } catch (error) {
    console.error(error);
    throw error;
  }

  return event;
};

export const handleCheckoutSessionCompleted: EventHandler<
  CheckoutSession
> = async (checkoutSession: CheckoutSession): Promise<void> => {
  console.log('handling checkout session completed event');
  if (checkoutSession.payment_status === 'unpaid') {
    console.log('checkout session is unpaid');
    return;
  }

  const customerEmail = checkoutSession.customer_details?.email || '';
  const { plan } = checkoutSession.metadata;

  const user = await getUserByEmailFromAdmin(customerEmail);

  console.log('user received from firebase admin', user);

  if (!user) {
    throw new Error('User not found with email: ' + customerEmail);
  }

  await setCustomUserClaimsFromAdmin(user.uid, { isSubscriber: true }, true);

  await setUserDocumentFromAdmin(
    user.uid,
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

export const handleCustomerSubscriptionUpdated: EventHandler<
  Stripe.Subscription
> = async (updatedSubscription: Stripe.Subscription): Promise<void> => {
  const planId = updatedSubscription.items.data[0].plan.id;
  const plan = getPlanFromId(planId);

  const customerId = updatedSubscription.customer as string;
  const customer = await AitStripe.customers.retrieve(customerId);

  if (customer.deleted) {
    return;
  }

  const customerEmail = customer.email || '';
  const user = await getUserByEmailFromAdmin(customerEmail);

  if (!user) {
    throw new Error('User not found with email: ' + customerEmail);
  }

  const userSnapshot = await getUserDocumentByUserIdFromAdmin(user.uid);

  if (!userSnapshot.exists || !userSnapshot.data()) {
    return;
  }

  const { plan: userPlan, subscriptionEndDate } =
    userSnapshot.data() as FirebaseUser;

  if (userPlan !== plan) {
    await setUserDocumentFromAdmin(
      user.uid,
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

export const handleCustomerSubscriptionDeleted: EventHandler<
  Stripe.Subscription
> = async (deletedSubscription: Stripe.Subscription): Promise<void> => {
  const customerId = deletedSubscription.customer as string;
  const customer = await AitStripe.customers.retrieve(customerId);

  if (customer.deleted) {
    return;
  }

  const customerEmail = customer.email || '';

  const user = await getUserByEmailFromAdmin(customerEmail);

  if (!user) {
    throw new Error('User not found with email: ' + customerEmail);
  }

  await setCustomUserClaimsFromAdmin(user.uid, { isSubscriber: false }, true);

  await setUserDocumentFromAdmin(
    user.uid,
    {
      subscriptionActive: false,
    },
    { merge: true },
  );
};

export const handleCustomerDeleted: EventHandler<Stripe.Customer> = async (
  deletedCustomer: Stripe.Customer,
): Promise<void> => {
  const customerEmail = deletedCustomer.email || '';

  const user = await getUserByEmailFromAdmin(customerEmail);

  if (!user) {
    throw new Error('User not found with email: ' + customerEmail);
  }

  await setUserDocumentFromAdmin(
    user.uid,
    {
      subscriptionActive: false,
    },
    { merge: true },
  );
};

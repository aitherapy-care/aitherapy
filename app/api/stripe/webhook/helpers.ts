import type { NextRequest } from 'next/server';
import { getFirebaseAuth } from 'next-firebase-auth-edge';

import type { Stripe } from 'stripe';

import { getUserByEmail } from '@lib/firebase/admin/auth';
import {
  getUserDocumentByUserId,
  setUserDocument,
} from '@lib/firebase/firestore';
import type { CheckoutSession } from '@lib/stripe';
import AitStripe, { EventHandler } from '@lib/stripe';
import { getPlanFromId } from '@lib/utils';

import { clientConfig, serverConfig } from '@/app/lib/firebase';
import { CustomUserClaims } from '@/app/lib/firebase/types';

const setCustomUserClaims = async (
  userId: string,
  userClaims: Partial<CustomUserClaims>,
  merge: boolean = false,
): Promise<void> => {
  const { setCustomUserClaims: setCustomUserClaimsEdge, getUser } =
    getFirebaseAuth({
      apiKey: clientConfig.apiKey,
      serviceAccount: serverConfig.serviceAccount,
    });

  if (!merge) {
    return setCustomUserClaimsEdge(userId, userClaims);
  }

  const user = await getUser(userId);

  console.log('new claims from setCustomUserClaims in webhook', {
    ...user?.customClaims,
    ...userClaims,
  });

  return setCustomUserClaimsEdge(userId, {
    ...user?.customClaims,
    ...userClaims,
  });
};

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
    // const header = AitStripe.webhooks.generateTestHeaderString({
    //   payload: body,
    //   secret: endpointSecret,
    // });

    // event = AitStripe.webhooks.constructEvent(body, header, endpointSecret);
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
  if (checkoutSession.payment_status === 'unpaid') {
    return;
  }

  const customerEmail = checkoutSession.customer_details?.email || '';
  const { plan } = checkoutSession.metadata;

  const user = await getUserByEmail(customerEmail);

  if (!user) {
    throw new Error('User not found with email: ' + customerEmail);
  }

  await setCustomUserClaims(user.uid, { isSubscriber: true }, true);

  await setUserDocument(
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
  const user = await getUserByEmail(customerEmail);

  if (!user) {
    throw new Error('User not found with email: ' + customerEmail);
  }

  const userSnapshot = await getUserDocumentByUserId(user.uid);

  if (!userSnapshot.exists()) {
    return;
  }

  const { plan: userPlan, subscriptionEndDate } = userSnapshot.data();

  if (userPlan !== plan) {
    await setUserDocument(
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
  const user = await getUserByEmail(customerEmail);

  if (!user) {
    throw new Error('User not found with email: ' + customerEmail);
  }

  await setCustomUserClaims(user.uid, { isSubscriber: false });

  await setUserDocument(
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

  const user = await getUserByEmail(customerEmail);

  if (!user) {
    throw new Error('User not found with email: ' + customerEmail);
  }

  await setUserDocument(
    user.uid,
    {
      subscriptionActive: false,
    },
    { merge: true },
  );
};

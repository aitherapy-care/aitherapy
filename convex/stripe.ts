import { v } from 'convex/values';
import Stripe from 'stripe';

import { internalAction } from './_generated/server';

const stripeKey = process.env.STRIPE_SECRET_KEY!;

const AitStripe = new Stripe(stripeKey, {
  typescript: true,
});

export const cancelUserSubscription = internalAction({
  args: { userEmail: v.string() },
  handler: async (_, { userEmail }) => {
    const stripeCustomerList = await AitStripe.customers.list({
      email: userEmail,
    });

    if (!stripeCustomerList.data.length) return;

    const stripeCustomer = stripeCustomerList.data[0];

    const subscriptions = await AitStripe.subscriptions.list({
      customer: stripeCustomer.id,
      limit: 100,
      status: 'active',
    });

    if (!subscriptions?.data.length) return;

    const deleteSubscriptions = subscriptions.data.map(subscription =>
      AitStripe.subscriptions.cancel(subscription.id),
    );

    await Promise.allSettled(deleteSubscriptions);
  },
});

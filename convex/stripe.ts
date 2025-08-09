import { v } from 'convex/values';
import Stripe from 'stripe';

import { internalAction } from './_generated/server';

const stripeKey = process.env.STRIPE_SECRET_KEY!;

const AitStripe = new Stripe(stripeKey, {
  typescript: true,
});

export const cancelUserSubscription = internalAction({
  args: { userEmail: v.string() },
  handler: async (ctx, { userEmail }) => {
    const stripeCustomerList = await AitStripe.customers.list({
      email: userEmail,
    });

    if (!stripeCustomerList.data.length) return;

    const stripeCustomer = stripeCustomerList.data[0];

    if (!stripeCustomer.subscriptions?.data.length) return;

    const subscriptionId = stripeCustomer.subscriptions.data[0].id;
    await AitStripe.subscriptions.cancel(subscriptionId);
  },
});

import { v } from 'convex/values';

import AitStripe from '../app/lib/stripe';
import { internalAction } from './_generated/server';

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

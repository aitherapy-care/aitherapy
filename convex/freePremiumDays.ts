import { v } from 'convex/values';

import { mutation, query } from './_generated/server';

export const getFreePremiumDaysOfUser = query({
  args: { userId: v.string() },
  handler: async () => {
    return {
      remainingFreePremiumDayCount: 0,
    };
  },
});

export const rewardUserWithAFreePremiumDay = mutation({
  args: {
    fingerprint: v.string(),
    userId: v.string(),
    utcHourForFreePremiumExpiration: v.number(),
  },
  handler: async () => {},
});

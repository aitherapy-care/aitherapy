import { v } from 'convex/values';

import { mutation, query } from './_generated/server';

export const getFreePremiumDaysOfUser = query({
  args: { userId: v.optional(v.string()) },
  handler: async () => {
    return {
      remainingFreePremiumDayCount: 0,
    };
  },
});

export const rewardUserWithAFreePremiumDay = mutation({
  args: {
    fingerprint: v.optional(v.string()),
    userId: v.optional(v.string()),
    utcHourForFreePremiumExpiration: v.optional(v.number()),
  },
  handler: async () => {},
});

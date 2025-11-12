import { ConvexError, v } from 'convex/values';

import { api, internal } from './_generated/api';
import { internalMutation, mutation, query } from './_generated/server';

export const getFreePremiumDaysOfUser = query({
  args: { userId: v.optional(v.string()) },
  handler: async (ctx, { userId }) => {
    if (!userId) return;

    const freePremiumDaysData = await ctx.db
      .query('freePremiumDays')
      .withIndex('by_user', q => q.eq('userId', userId))
      .unique();

    return freePremiumDaysData;
  },
});

export const setUserSubscribed = mutation({
  args: { userId: v.string(), isSubscribed: v.boolean() },
  handler: async (ctx, { isSubscribed, userId }) => {
    if (!userId.length) {
      throw new ConvexError('Required parameter was not provided');
    }

    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new ConvexError('No user identity found');
    }

    const freePremiumDaysData = await ctx.db
      .query('freePremiumDays')
      .withIndex('by_user', q => q.eq('userId', userId))
      .unique();

    if (!freePremiumDaysData) {
      await ctx.db.insert('freePremiumDays', {
        expired: false,
        isUserSubscriber: isSubscribed,
        remainingFreePremiumDayCount: 0,
        totalFreePremiumDayCount: 0,
        userId,
        utcHourForFreePremiumExpiration: 0,
      });

      return;
    }

    await ctx.db.patch(freePremiumDaysData._id, {
      isUserSubscriber: isSubscribed,
    });
  },
});

// reward the user with an extra free day of premium
// checks if the fingerprint has already been associated with the user's referral code
export const rewardUserWithAFreePremiumDay = mutation({
  args: {
    userId: v.string(),
    utcHourForFreePremiumExpiration: v.number(),
    fingerprint: v.string(),
  },
  handler: async (
    ctx,
    { userId, utcHourForFreePremiumExpiration, fingerprint },
  ) => {
    if (!userId.length) {
      throw new ConvexError('Required parameter was not provided');
    }

    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new ConvexError('No user identity found');
    }

    const freePremiumDaysData = await ctx.runQuery(
      api.freePremiumDays.getFreePremiumDaysOfUser,
      { userId },
    );
    const referralCode = await ctx.runQuery(
      api.referralCodes.getReferralCodeOfUser,
      { userId },
    );

    if (!referralCode) {
      throw new ConvexError('No referral code found for user');
    }

    const referralCodeApplicableForUser = await ctx.runQuery(
      api.referralCodes.checkReferralCodeApplicable,
      { code: referralCode.code, referralFingerprint: fingerprint },
    );

    if (!referralCodeApplicableForUser) {
      throw new ConvexError(
        'Potential fraud, skipping rewarding. If you see this and think this is a mistake, please contact us at support@aitherapy.care.',
      );
    }

    await ctx.scheduler.runAfter(
      0,
      internal.firebaseAdmin.writeUserSubscribedDataToFreePremiumDays,
      { userId },
    );

    if (!freePremiumDaysData) {
      await ctx.db.insert('freePremiumDays', {
        expired: false,
        remainingFreePremiumDayCount: 1,
        totalFreePremiumDayCount: 1,
        userId,
        utcHourForFreePremiumExpiration,
      });

      await ctx.runMutation(
        internal.referralCodes.addUsedFingerprintToReferralCode,
        { fingerprint, code: referralCode.code },
      );

      return;
    }

    await ctx.db.patch(freePremiumDaysData._id, {
      expired: false,
      remainingFreePremiumDayCount:
        freePremiumDaysData.remainingFreePremiumDayCount + 1,
      totalFreePremiumDayCount:
        freePremiumDaysData.totalFreePremiumDayCount + 1,
      utcHourForFreePremiumExpiration,
    });

    await ctx.runMutation(
      internal.referralCodes.addUsedFingerprintToReferralCode,
      { fingerprint, code: referralCode.code },
    );
  },
});

export const expireFreePremiumDays = internalMutation({
  handler: async ctx => {
    const utcHour = new Date().getUTCHours();

    console.log(`Running expireFreePremiumDays for UTC hour: ${utcHour}`);

    const freePremiumsExpiringThisHour = await ctx.db
      .query('freePremiumDays')
      .withIndex('by_utc_hour_expiration', q =>
        q.eq('utcHourForFreePremiumExpiration', utcHour),
      )
      .filter(q =>
        q.and(
          q.neq(q.field('isUserSubscriber'), true),
          q.gt(q.field('remainingFreePremiumDayCount'), 0),
        ),
      )
      .collect();

    const BATCH_SIZE = 100;

    for (let i = 0; i < freePremiumsExpiringThisHour.length; i += BATCH_SIZE) {
      const batch = freePremiumsExpiringThisHour.slice(i, i + BATCH_SIZE);
      const updates = batch.map(freePremium => {
        const expired = freePremium.remainingFreePremiumDayCount - 1 === 0;

        return ctx.db.patch(freePremium._id, {
          remainingFreePremiumDayCount:
            freePremium.remainingFreePremiumDayCount - 1,
          expired,
        });
      });

      await Promise.all(updates);
    }
  },
});

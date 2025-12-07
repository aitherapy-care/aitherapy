import { ConvexError, v } from 'convex/values';

import { api, internal } from './_generated/api';
import { internalMutation, mutation, query } from './_generated/server';

export const getReferralData = query({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity || identity.subject !== userId) {
      throw new ConvexError('Unauthorized');
    }

    const referralData = await ctx.db
      .query('referrals')
      .withIndex('by_user', q => q.eq('userId', userId))
      .unique();

    return referralData;
  },
});

export const addNewReferral = mutation({
  args: {
    userId: v.string(),
    usedReferralCode: v.string(),
    userEmail: v.string(),
  },
  handler: async (ctx, { usedReferralCode, userId, userEmail }) => {
    const userReferralData = await ctx.runQuery(api.referrals.getReferralData, {
      userId,
    });

    if (userReferralData) {
      throw new ConvexError('There is already a referral entry for this user!');
    }

    const referralCodeData = await ctx.runQuery(
      api.referralCodes.getReferralCodeData,
      { referralCode: usedReferralCode },
    );

    if (!referralCodeData) {
      throw new ConvexError(
        `This referral code does not exist: ${usedReferralCode}`,
      );
    }

    await ctx.db.insert('referrals', {
      rewardDate: 0,
      usedReferralCode,
      userId,
      userEmail,
      status: 'signed up',
    });

    await ctx.db.patch(referralCodeData._id, {
      signupCount: (referralCodeData.signupCount ?? 0) + 1,
    });
  },
});

export const subscribeReferral = mutation({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const userReferralData = await ctx.runQuery(api.referrals.getReferralData, {
      userId,
    });

    if (!userReferralData) {
      throw new ConvexError('There is not a referral entry for this user!');
    }

    const timestamp31DaysLater = Date.now() + 31 * 24 * 60 * 60 * 1000;

    await ctx.db.patch(userReferralData._id, {
      status: 'subscribed',
      rewardDate: timestamp31DaysLater,
    });
  },
});

export const refundReferral = mutation({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const userReferralData = await ctx.runQuery(api.referrals.getReferralData, {
      userId,
    });

    if (!userReferralData) {
      throw new ConvexError('There is not a referral entry for this user!');
    }

    await ctx.db.patch(userReferralData._id, {
      status: 'refunded',
    });
  },
});

export const rewardConversion = internalMutation({
  args: { referralId: v.id('referrals'), referralCode: v.string() },
  handler: async (ctx, { referralCode, referralId }) => {
    const referralCodeData = await ctx.runQuery(
      api.referralCodes.getReferralCodeData,
      { referralCode },
    );

    if (!referralCodeData) {
      throw new ConvexError(
        `This referral code does not exist: ${referralCode}`,
      );
    }

    await ctx.db.patch(referralId, {
      status: 'converted',
    });

    await ctx.db.patch(referralCodeData._id, {
      totalConversionCount: (referralCodeData.totalConversionCount ?? 0) + 1,
      unpaidConversionCount: (referralCodeData.unpaidConversionCount ?? 0) + 1,
    });
  },
});

export const rewardConversions = internalMutation({
  args: { cursor: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const utcTime = Date.now();

    console.log(`Running rewardConversions`);

    const BATCH_SIZE = 100;

    // get referrals that should be rewarded in current period
    const batch = await ctx.db
      .query('referrals')
      .withIndex('by_date', q => q.lte('rewardDate', utcTime))
      .filter(q => q.eq(q.field('status'), 'subscribed'))
      .paginate({ cursor: args.cursor ?? null, numItems: BATCH_SIZE });

    await Promise.all(
      batch.page.map(async referral => {
        await ctx.runMutation(internal.referrals.rewardConversion, {
          referralCode: referral.usedReferralCode,
          referralId: referral._id,
        });
      }),
    );

    if (!batch.isDone) {
      await ctx.scheduler.runAfter(0, internal.referrals.rewardConversions, {
        cursor: batch.continueCursor,
      });
    }

    return { conversionCount: batch.page.length };
  },
});

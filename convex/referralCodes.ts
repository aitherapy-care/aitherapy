import { ConvexError, v } from 'convex/values';

import { internal } from './_generated/api';
import { internalMutation, mutation, query } from './_generated/server';

export const getReferralCodeData = query({
  args: { referralCode: v.string() },
  handler: async (ctx, { referralCode }) => {
    const referralCodeData = await ctx.db
      .query('referralCodes')
      .withIndex('by_code', q => q.eq('code', referralCode))
      .unique();

    return referralCodeData;
  },
});

export const getReferralCodeOfUser = query({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    if (!userId.length) {
      throw new ConvexError('Required argument not provided');
    }

    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new ConvexError('No user identity found');
    }

    const referralCodeData = await ctx.db
      .query('referralCodes')
      .withIndex('by_user', q => q.eq('userId', userId))
      .unique();

    return referralCodeData;
  },
});

export const setNewReferralCodeData = internalMutation({
  args: { code: v.string(), fingerprint: v.string(), userId: v.string() },
  handler: async (ctx, { code, fingerprint, userId }) => {
    await ctx.db.insert('referralCodes', {
      code,
      fingerprint,
      usedFingerprints: [],
      userId,
    });
  },
});

export const createUniqueReferralCode = mutation({
  args: { userId: v.string(), fingerprint: v.string() },
  handler: async (ctx, { fingerprint, userId }) => {
    if (!fingerprint.length || !userId.length) {
      throw new ConvexError('Required params not provided');
    }

    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new ConvexError('No user identity found');
    }

    await ctx.scheduler.runAfter(
      0,
      internal.createReferralCode.createUniqueReferralCodeForUser,
      { fingerprint, userId },
    );
  },
});

export const addUsedFingerprintToReferralCode = internalMutation({
  args: { code: v.string(), fingerprint: v.string() },
  handler: async (ctx, { code, fingerprint }) => {
    const referralCodeData = await ctx.db
      .query('referralCodes')
      .withIndex('by_code', q => q.eq('code', code))
      .unique();

    if (!referralCodeData) {
      throw new ConvexError('No referral code found to update');
    }

    await ctx.db.patch(referralCodeData._id, {
      usedFingerprints: [
        ...new Set([...referralCodeData.usedFingerprints, fingerprint]),
      ],
    });
  },
});

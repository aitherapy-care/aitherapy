'use node';
import { ConvexError, v } from 'convex/values';
import crypto from 'crypto';

import { api, internal } from './_generated/api';
import { internalAction } from './_generated/server';

export const createReferralCode = internalAction({
  args: { length: v.optional(v.number()) },
  handler: async (_, { length = 6 }) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const bytes = crypto.randomBytes(length);
    let code = '';

    for (let i = 0; i < length; i++) {
      code += chars[bytes[i] % chars.length];
    }

    return code;
  },
});

export const createUniqueReferralCodeForUser = internalAction({
  args: { userId: v.string(), fingerprint: v.string() },
  handler: async (ctx, { fingerprint, userId }) => {
    const referralCodeOfUser = await ctx.runQuery(
      api.referralCodes.getReferralCodeOfUser,
      { userId },
    );

    if (referralCodeOfUser) {
      throw new ConvexError('User already has a referral code');
    }

    let referralCode = await ctx.runAction(
      internal.createReferralCode.createReferralCode,
      {},
    );

    let existingReferralCodeData = await ctx.runQuery(
      api.referralCodes.getReferralCodeData,
      { referralCode },
    );

    while (existingReferralCodeData) {
      referralCode = await ctx.runAction(
        internal.createReferralCode.createReferralCode,
        {},
      );
      existingReferralCodeData = await ctx.runQuery(
        api.referralCodes.getReferralCodeData,
        { referralCode },
      );
    }

    await ctx.runMutation(internal.referralCodes.setNewReferralCodeData, {
      code: referralCode,
      fingerprint,
      userId,
    });
  },
});

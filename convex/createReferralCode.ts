'use node';
import { Workpool } from '@convex-dev/workpool';
import { v } from 'convex/values';
import crypto from 'crypto';

import { api, components, internal } from './_generated/api';
import { internalAction } from './_generated/server';

const referralPool = new Workpool(components.referralWorkpool, {
  maxParallelism: 1,
});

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
  args: { userId: v.string(), fingerprint: v.string(), userEmail: v.string() },
  handler: async (ctx, { fingerprint, userId, userEmail }) => {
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

    await referralPool.enqueueMutation(
      ctx,
      internal.referralCodes.setNewReferralCodeData,
      { code: referralCode, fingerprint, userId, userEmail },
    );
  },
});

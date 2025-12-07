import { ConvexError, v } from 'convex/values';

import { api, internal } from './_generated/api';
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
  args: { userId: v.optional(v.string()) },
  handler: async (ctx, { userId }) => {
    if (!userId) return;

    const referralCodeData = await ctx.db
      .query('referralCodes')
      .withIndex('by_user', q => q.eq('userId', userId))
      .unique();

    return referralCodeData;
  },
});

// export const checkReferralCodeApplicable = query({
//   args: { code: v.string(), referralFingerprint: v.string() },
//   handler: async (ctx, { code, referralFingerprint }) => {
//     if (!referralFingerprint.length) return true;

//     const referralCodeData = await ctx.db
//       .query('referralCodes')
//       .withIndex('by_code', q => q.eq('code', code))
//       .unique();

//     if (!referralCodeData) return false;

//     return (
//       referralCodeData.fingerprint !== referralFingerprint &&
//       !(referralCodeData?.usedFingerprints?.includes(referralFingerprint))
//     );
//   },
// });

export const setNewReferralCodeData = internalMutation({
  args: {
    code: v.string(),
    fingerprint: v.string(),
    userId: v.string(),
    userEmail: v.string(),
  },
  handler: async (ctx, { code, fingerprint, userId, userEmail }) => {
    const userReferralCodeData = await ctx.runQuery(
      api.referralCodes.getReferralCodeOfUser,
      { userId },
    );

    if (userReferralCodeData) {
      throw new ConvexError('There is already a referral code for this user!');
    }

    await ctx.db.insert('referralCodes', {
      code,
      fingerprint,
      usedFingerprints: [],
      userId,
      unpaidConversionCount: 0,
      totalConversionCount: 0,
      signupCount: 0,
      userEmail,
    });
  },
});

export const createUniqueReferralCode = mutation({
  args: { userId: v.string(), fingerprint: v.string(), userEmail: v.string() },
  handler: async (ctx, { fingerprint, userId, userEmail }) => {
    if (!userId.length) {
      throw new ConvexError('Required params not provided');
    }

    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new ConvexError('No user identity found');
    }

    const referralCodeOfUser = await ctx.runQuery(
      api.referralCodes.getReferralCodeOfUser,
      { userId },
    );

    if (referralCodeOfUser) {
      throw new ConvexError('There is already a referral code for this user');
    }

    await ctx.scheduler.runAfter(
      0,
      internal.createReferralCode.createUniqueReferralCodeForUser,
      { fingerprint, userId, userEmail },
    );
  },
});

const adminEmails = ['berkay@aitherapy.care', 'ali@aitherapy.care', 'chtest04@aitherapy.care'];

export const completePaymentForReferralsOfThisCode = mutation({
  args: { referralCode: v.string() },
  handler: async (ctx, { referralCode }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity || !identity.email || !adminEmails.includes(identity.email)) {
      throw new ConvexError('Unauthorized');
    }

    const referralCodeData = await ctx.runQuery(
      api.referralCodes.getReferralCodeData,
      { referralCode },
    );

    if (!referralCodeData) {
      throw new ConvexError(
        `This referral code does not exist: ${referralCode}`,
      );
    }

    await ctx.db.patch(referralCodeData._id, { unpaidConversionCount: 0 });
  },
});

export const getReferralCodesWithUnpaid = query({
  handler: async ctx => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity || !identity.email || !adminEmails.includes(identity.email)) {
      throw new ConvexError('Unauthorized');
    }

    const referralCodes = await ctx.db
      .query('referralCodes')
      .withIndex('by_unpaid', q => q.gt('unpaidConversionCount', 0))
      .collect();

    return referralCodes;
  },
});

// export const addUsedFingerprintToReferralCode = mutation({
//   args: { code: v.string(), fingerprint: v.string() },
//   handler: async (ctx, { code, fingerprint }) => {
//     const referralCodeData = await ctx.db
//       .query('referralCodes')
//       .withIndex('by_code', q => q.eq('code', code))
//       .unique();

//     if (!referralCodeData) {
//       throw new ConvexError('No referral code found to update');
//     }

//     await ctx.db.patch(referralCodeData._id, {
//       usedFingerprints: [
//         ...new Set([...(referralCodeData.usedFingerprints ?? []), fingerprint]),
//       ],
//     });
//   },
// });

// export const signupWithReferralCode = mutation({
//   args: { code: v.string(), userId: v.string(), userEmail: v.string() },
//   handler: async (ctx, { code, userId, userEmail }) => {
//     const referralCodeData = await ctx.runQuery(api.referralCodes.getReferralCodeData, { referralCode: code });

//     if (!referralCodeData) {
//       throw new ConvexError(`This referral code does not exist: ${code}`);
//     }

//     await ctx.runMutation(api.referrals.addNewReferral, {
//       usedReferralCode: code,
//       userEmail,
//       userId,
//     });

//     await ctx.db.patch(referralCodeData._id, {
//       signupUseCount: (referralCodeData.signupUseCount ?? 0) + 1,
//     });
//   },
// });

// export const addNewConversionForReferralCode = mutation({
//   args: { code: v.string() },
//   handler: async (ctx, { code }) => {
//     const referralCodeData = await ctx.db
//       .query('referralCodes')
//       .withIndex('by_code', q => q.eq('code', code))
//       .unique();

//     if (!referralCodeData) {
//       throw new ConvexError('No referral code found to update');
//     }

//     await ctx.db.patch(referralCodeData._id, {
//       unpaidConversion: (referralCodeData.unpaidConversion ?? 0) + 1,
//       totalConversion: (referralCodeData.totalConversion ?? 0) + 1,
//     });
//   },
// });

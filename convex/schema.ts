import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  summaries: defineTable({
    userId: v.string(),
    summary: v.string(),
    createdAt: v.optional(v.number()),
    updatedAt: v.optional(v.number()),
    lastSummarizedMessageId: v.optional(v.string()),
  }).index('by_user', ['userId']),

  stats: defineTable({
    userId: v.string(),
    lastUsed: v.number(),
    lastDayMessages: v.number(),
    playgroundMessages: v.optional(v.number()),
    totalMessages: v.number(),
  })
    .index('by_user', ['userId'])
    .index('by_last_used', ['lastUsed'])
    .index('by_last_day_messages', ['lastDayMessages'])
    .index('by_total_messages', ['totalMessages']),

  deletedUsers: defineTable({
    userId: v.string(),
    userEmail: v.string(),
    deletionDate: v.number(),
  }).index('by_email', ['userEmail']),

  referralCodes: defineTable({
    code: v.string(),
    userId: v.string(),
    userEmail: v.optional(v.string()),
    fingerprint: v.optional(v.string()),
    usedFingerprints: v.optional(v.array(v.string())),
    signupCount: v.optional(v.number()),
    unpaidConversionCount: v.optional(v.number()),
    totalConversionCount: v.optional(v.number()),
  })
    .index('by_user', ['userId'])
    .index('by_code', ['code'])
    .index('by_unpaid', ['unpaidConversionCount']),

  referrals: defineTable({
    userId: v.string(),
    userEmail: v.string(),
    usedReferralCode: v.string(),
    rewardDate: v.number(),
    status: v.union(
      v.literal('signed up'),
      v.literal('subscribed'),
      v.literal('refunded'),
      v.literal('converted'),
    ),
  })
    .index('by_user', ['userId'])
    .index('by_code', ['usedReferralCode'])
    .index('by_date', ['rewardDate']),
});

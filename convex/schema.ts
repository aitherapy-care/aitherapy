import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  summaries: defineTable({
    userId: v.string(),
    summary: v.string(),
    createdAt: v.optional(v.number()),
    updatedAt: v.optional(v.number()),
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
    fingerprint: v.string(),
    usedFingerprints: v.array(v.string()),
  })
    .index('by_user', ['userId'])
    .index('by_code', ['code']),

  freePremiumDays: defineTable({
    remainingFreePremiumDayCount: v.number(),
    totalFreePremiumDayCount: v.number(),
    userId: v.string(),
    isUserSubscriber: v.optional(v.boolean()),
    expired: v.boolean(),
    utcHourForFreePremiumExpiration: v.number(),
  })
    .index('by_user', ['userId'])
    .index('by_utc_hour_expiration', ['utcHourForFreePremiumExpiration']),
});

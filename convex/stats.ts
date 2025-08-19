import { ConvexError, v } from 'convex/values';

import { api, internal } from './_generated/api';
import { internalAction, internalMutation, query } from './_generated/server';

export const queryUserStats = query({
  args: { userId: v.optional(v.string()) },
  handler: async (ctx, { userId }) => {
    if (!userId) return;

    const userStats = await ctx.db
      .query('stats')
      .withIndex('by_user', q => q.eq('userId', userId))
      .collect();
    
    console.log('userStats :>> ', userStats);

    return userStats[0];
  },
});

export const deleteUserStats = internalMutation({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const stats = await ctx.runQuery(api.stats.queryUserStats, { userId });

    if (!stats) return;

    await ctx.db.delete(stats._id);
  },
});

export const insertUserStats = internalMutation({
  args: {
    userId: v.string(),
    lastDayMessages: v.optional(v.number()),
    totalMessages: v.optional(v.number()),
    playgroundMessages: v.optional(v.number()),
  },
  handler: async (
    ctx,
    { userId, lastDayMessages, totalMessages, playgroundMessages = 0 },
  ) => {
    await ctx.db.insert('stats', {
      lastDayMessages: lastDayMessages ?? 1,
      totalMessages: totalMessages ?? 1,
      userId: userId,
      lastUsed: new Date().getTime(),
      playgroundMessages,
    });
  },
});

export const updateUserStats = internalMutation({
  args: {
    statsId: v.id('stats'),
    prevLastDayMessages: v.number(),
    prevTotalMessages: v.number(),
  },
  handler: async (ctx, { statsId, prevLastDayMessages, prevTotalMessages }) => {
    await ctx.db.patch(statsId, {
      lastDayMessages: prevLastDayMessages + 1,
      totalMessages: prevTotalMessages + 1,
      lastUsed: new Date().getTime(),
    });
  },
});

export const patchUserStats = internalMutation({
  args: {
    userId: v.string(),
    lastDayMessages: v.optional(v.number()),
    totalMessages: v.optional(v.number()),
    lastUsed: v.optional(v.number()),
    playgroundMessages: v.optional(v.number()),
  },
  handler: async (
    ctx,
    { userId, lastDayMessages, lastUsed, playgroundMessages, totalMessages },
  ) => {
    const prevStats = await ctx.runQuery(api.stats.queryUserStats, { userId });

    if (!prevStats) {
      throw new ConvexError('No previous stats found');
    }

    await ctx.db.patch(prevStats._id, {
      lastDayMessages,
      totalMessages,
      lastUsed: lastUsed || new Date().getTime(),
      playgroundMessages,
    });
  },
});

export const clearLastDayUsage = internalMutation({
  handler: async ctx => {
    const allStats = await ctx.db.query('stats').collect();

    const BATCH_SIZE = 100;
    let resetCount = 0;

    for (let i = 0; i < allStats.length; i += BATCH_SIZE) {
      const batch = allStats.slice(i, i + BATCH_SIZE);
      const updates = batch.map(stat =>
        ctx.db.patch(stat._id, { lastDayMessages: 0 }),
      );

      await Promise.all(updates);
      resetCount += batch.length;
    }

    return { resetCount };
  },
});

export const handleUpdateUserStats = internalAction({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const prevStats = await ctx.runQuery(api.stats.queryUserStats, { userId });

    if (!prevStats) {
      await ctx.runMutation(internal.stats.insertUserStats, { userId });

      return;
    }

    await ctx.runMutation(internal.stats.updateUserStats, {
      prevLastDayMessages: prevStats.lastDayMessages,
      prevTotalMessages: prevStats.totalMessages,
      statsId: prevStats._id,
    });
  },
});

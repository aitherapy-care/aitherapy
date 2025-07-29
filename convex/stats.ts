import { ConvexError, v } from 'convex/values';

import { api, internal } from './_generated/api';
import { internalAction, internalMutation, query } from './_generated/server';

export const queryUserStats = query({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const userStats = await ctx.db
      .query('stats')
      .withIndex('by_user', q => q.eq('userId', userId))
      .unique();

    return userStats;
  },
});

export const insertUserStats = internalMutation({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    await ctx.db.insert('stats', {
      lastDayMessages: 1,
      totalMessages: 1,
      userId: userId,
      lastUsed: new Date().getTime(),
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

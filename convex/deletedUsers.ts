import { v } from 'convex/values';

import { internalMutation } from './_generated/server';

export const insertDeletedUser = internalMutation({
  args: {
    userId: v.string(),
    userEmail: v.string(),
    deletionDate: v.number(),
  },
  handler: async (ctx, { deletionDate, userEmail, userId }) => {
    await ctx.db.insert('deletedUsers', { deletionDate, userEmail, userId });
  },
});

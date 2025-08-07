import { ConvexError, v } from 'convex/values';

import { internal } from './_generated/api';
import { internalMutation, internalQuery, mutation } from './_generated/server';

export const getSummary = internalQuery({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const userSummary = await ctx.db
      .query('summaries')
      .withIndex('by_user', q => q.eq('userId', userId))
      .unique();

    return userSummary;
  },
});

export const deleteUserSummary = internalMutation({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const summary = await ctx.runQuery(internal.summary.getSummary, { userId });

    if (!summary) return;

    await ctx.db.delete(summary._id);
  },
});

export const insertSummary = mutation({
  args: { newSummary: v.string(), userId: v.string() },
  handler: async (ctx, { newSummary, userId }) => {
    await ctx.db.insert('summaries', {
      summary: newSummary,
      userId,
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime(),
    });
  },
});

// export const updateSummary = internalMutation({
//   args: {
//     newSummary: v.string(),
//     summaryId: v.id('summaries'),
//     userId: v.string(),
//   },
//   handler: async (ctx, { newSummary, summaryId, userId }) => {
//     await ctx.db.patch(summaryId, {
//       summary: newSummary,
//       userId,
//       updatedAt: new Date().getTime(),
//     });
//   },
// });

// export const updateUserSummaryWithMessage = internalAction({
//   args: { message: v.string(), userId: v.string() },
//   handler: async (ctx, { message, userId }) => {
//     if (!message.length) return;

//     const { page } = await ctx.runQuery(
//       components.agent.threads.listThreadsByUserId,
//       { userId },
//     );

//     const activeThreads = page.filter(({ status }) => status === 'active');

//     const summaryThread = activeThreads.find(
//       thread => thread.title === summaryThreadTitle,
//     );
//     let summaryThreadId = summaryThread?._id;

//     if (!summaryThreadId) {
//       const { threadId } = await summarizer.createThread(ctx, {
//         userId,
//         title: summaryThreadTitle,
//       });
//       summaryThreadId = threadId;
//     }

//     const { thread } = await summarizer.continueThread(ctx, {
//       threadId: summaryThreadId,
//     });

//     const metadata = await thread.getMetadata();

//     if (metadata.userId !== userId) {
//       throw new ConvexError(
//         'User does not have permission for this summary thread',
//       );
//     }

//     const summaryResult = await thread.generateText({
//       system: prompts.summaryPrompt,
//       prompt: message,
//     });

//     const prevSummary = await ctx.runQuery(internal.summary.getSummary, {
//       userId,
//     });

//     if (prevSummary) {
//       await ctx.runMutation(internal.summary.updateSummary, {
//         newSummary: summaryResult.text,
//         summaryId: prevSummary._id,
//         userId,
//       });

//       return;
//     }

//     await ctx.runMutation(internal.summary.insertSummary, {
//       newSummary: summaryResult.text,
//       userId,
//     });
//   },
// });

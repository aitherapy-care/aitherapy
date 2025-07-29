import { anthropic } from '@ai-sdk/anthropic';
import { Agent } from '@convex-dev/agent';
import { ConvexError, v } from 'convex/values';

import { prompts } from '../prompts';
import { components, internal } from './_generated/api';
import {
  internalAction,
  internalMutation,
  internalQuery,
} from './_generated/server';

export const summaryThreadTitle = 'Summary';

export const summarizer = new Agent(components.agent, {
  name: 'Summarizer',
  chat: anthropic('claude-3-haiku-20240307'),
});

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

export const insertSummary = internalMutation({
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

export const updateSummary = internalMutation({
  args: {
    newSummary: v.string(),
    summaryId: v.id('summaries'),
    userId: v.string(),
  },
  handler: async (ctx, { newSummary, summaryId, userId }) => {
    await ctx.db.patch(summaryId, {
      summary: newSummary,
      userId,
      updatedAt: new Date().getTime(),
    });
  },
});

export const updateUserSummaryWithMessage = internalAction({
  args: { message: v.string(), userId: v.string() },
  handler: async (ctx, { message, userId }) => {
    if (!message.length) return;

    const { page } = await ctx.runQuery(
      components.agent.threads.listThreadsByUserId,
      { userId },
    );

    const activeThreads = page.filter(({ status }) => status === 'active');

    const summaryThread = activeThreads.find(
      thread => thread.title === summaryThreadTitle,
    );
    let summaryThreadId = summaryThread?._id;

    if (!summaryThreadId) {
      const { threadId } = await summarizer.createThread(ctx, {
        userId,
        title: summaryThreadTitle,
      });
      summaryThreadId = threadId;
    }

    const { thread } = await summarizer.continueThread(ctx, {
      threadId: summaryThreadId,
    });

    const metadata = await thread.getMetadata();

    if (metadata.userId !== userId) {
      throw new ConvexError(
        'User does not have permission for this summary thread',
      );
    }

    const summaryResult = await thread.generateText({
      system: prompts.summaryPrompt,
      prompt: message,
    });

    const prevSummary = await ctx.runQuery(internal.summary.getSummary, {
      userId,
    });

    if (prevSummary) {
      await ctx.runMutation(internal.summary.updateSummary, {
        newSummary: summaryResult.text,
        summaryId: prevSummary._id,
        userId,
      });

      return;
    }

    await ctx.runMutation(internal.summary.insertSummary, {
      newSummary: summaryResult.text,
      userId,
    });
  },
});

import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { Agent, vMessageDoc } from '@convex-dev/agent';
import { v } from 'convex/values';

import { components, internal } from './_generated/api';
import {
  internalAction,
  internalMutation,
  internalQuery,
} from './_generated/server';
import { prompts } from './prompts';

const addValuesToJSONString = (
  jsonString: string,
  valueObj: Record<string, string>,
) => {
  const matchingString = /{{\s?([^{}\s]*)\s?}}/g;

  return jsonString.replace(matchingString, (_substring, key) => valueObj[key]);
};

const gemini = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const summarizer = new Agent(components.agent, {
  name: 'Summarizer',
  languageModel: gemini('gemini-3-flash-preview'),
  instructions: prompts.summaryPrompt,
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

export const deleteUserSummary = internalMutation({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const summary = await ctx.runQuery(internal.summary.getSummary, { userId });

    if (!summary) return;

    await ctx.db.delete(summary._id);
  },
});

export const insertSummary = internalMutation({
  args: {
    newSummary: v.string(),
    userId: v.string(),
    lastSummarizedMessageId: v.string(),
  },
  handler: async (ctx, { newSummary, userId, lastSummarizedMessageId }) => {
    await ctx.db.insert('summaries', {
      summary: newSummary,
      userId,
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime(),
      lastSummarizedMessageId,
    });
  },
});

export const updateSummary = internalMutation({
  args: {
    newSummary: v.string(),
    summaryId: v.id('summaries'),
    lastSummarizedMessageId: v.string(),
    userId: v.string(),
  },
  handler: async (
    ctx,
    { newSummary, summaryId, userId, lastSummarizedMessageId },
  ) => {
    await ctx.db.patch(summaryId, {
      summary: newSummary,
      userId,
      lastSummarizedMessageId,
      updatedAt: new Date().getTime(),
    });
  },
});

export const updateUserSummaryWithMessages = internalAction({
  args: {
    messages: v.array(vMessageDoc),
    userId: v.string(),
  },
  handler: async (ctx, { messages, userId }) => {
    if (!messages.length) return;

    const prevSummary = await ctx.runQuery(internal.summary.getSummary, {
      userId,
    });

    if (prevSummary?.summary.length) {
      const prompt = addValuesToJSONString(prompts.summaryContextPrompt, {
        newMessages: JSON.stringify(
          messages.map(({ message }) => ({ ...message })),
        ),
        previousSummary: prevSummary.summary,
      });

      const newSummary = await summarizer.generateText(
        ctx,
        { userId },
        {
          system: prompts.summaryPrompt,
          prompt,
        },
      );
      await ctx.runMutation(internal.summary.updateSummary, {
        newSummary: newSummary.text,
        summaryId: prevSummary._id,
        lastSummarizedMessageId: messages[0]._id,
        userId,
      });

      return;
    }

    const prompt = addValuesToJSONString(prompts.summaryContextPrompt, {
      newMessages: JSON.stringify(
        messages.map(({ message }) => ({ ...message })),
      ),
      previousSummary: '',
    });

    const newSummary = await summarizer.generateText(
      ctx,
      { userId },
      {
        system: prompts.summaryPrompt,
        prompt,
      },
    );

    await ctx.runMutation(internal.summary.insertSummary, {
      newSummary: newSummary.text,
      userId,
      lastSummarizedMessageId: messages[0]._id,
    });
  },
});

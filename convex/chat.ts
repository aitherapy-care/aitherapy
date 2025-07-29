import { createAnthropic } from '@ai-sdk/anthropic';
import { Agent, vStreamArgs } from '@convex-dev/agent';
import { WorkflowManager } from '@convex-dev/workflow';
import { paginationOptsValidator } from 'convex/server';
import { ConvexError, v } from 'convex/values';

import { prompts } from '../prompts';
import { api, components, internal } from './_generated/api';
import { action, internalAction, mutation, query } from './_generated/server';
import { summarizer, summaryThreadTitle } from './summary';

export const addValuesToJSONString = (
  jsonString: string,
  valueObj: Record<string, string>,
) => {
  const matchingString = /{{\s?([^{}\s]*)\s?}}/g;

  return jsonString.replace(matchingString, (_substring, key) => valueObj[key]);
};

const chatThreadTitle = 'Main Chat';

const workflow = new WorkflowManager(components.workflow);

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const aitherapy = new Agent(components.agent, {
  name: 'Aitherapy',
  chat: anthropic('claude-3-5-haiku-latest'),
  // instructions: prompts.initialPrompt,
});

export const createPlaygroundThread = mutation({
  handler: async ctx => {
    const {} = await aitherapy.createThread(ctx);
  },
});

export const createOrGetUserThread = mutation({
  handler: async (ctx): Promise<{ threadId: string }> => {
    const identity = await ctx.auth.getUserIdentity();

    console.log('identity.subject :>> ', identity?.subject);

    if (!identity) {
      throw new ConvexError('No user identity found');
    }

    const { page } = await ctx.runQuery(
      components.agent.threads.listThreadsByUserId,
      { userId: identity.subject },
    );

    const activeThreads = page.filter(({ status }) => status === 'active');

    const chatThread = activeThreads.find(
      thread => thread.title === chatThreadTitle,
    );
    const summaryThread = activeThreads.find(
      thread => thread.title === summaryThreadTitle,
    );

    if (chatThread && summaryThread) {
      return {
        threadId: chatThread._id,
      };
    }

    const { threadId } = await aitherapy.createThread(ctx, {
      userId: identity.subject,
      title: chatThreadTitle,
    });
    await summarizer.createThread(ctx, {
      userId: identity.subject,
      title: summaryThreadTitle,
    });

    return {
      threadId,
    };
  },
});

export const streamAitResponse = internalAction({
  args: {
    threadId: v.string(),
    message: v.string(),
    userId: v.string(),
    userName: v.string(),
  },
  handler: async (ctx, { message, threadId, userId, userName }) => {
    const { thread } = await aitherapy.continueThread(ctx, { threadId });

    const metadata = await thread.getMetadata();

    if (userId !== metadata.userId) {
      throw new ConvexError('User does not have access to this thread');
    }

    const userSummaryDocument = await ctx.runQuery(
      internal.summary.getSummary,
      { userId },
    );

    console.log('userSummaryDocument :>> ', userSummaryDocument);
    console.log('result: ', addValuesToJSONString(prompts.initialPrompt, {
          name: userName,
          history:
            userSummaryDocument?.summary || 'No previous chat history found.',
        }));

    const result = await thread.streamText(
      {
        system: addValuesToJSONString(prompts.initialPrompt, {
          name: userName,
          history:
            userSummaryDocument?.summary || 'No previous chat history found.',
        }),
        ...(message.length ? { prompt: message } : {}),
        ...(!message.length
          ? {
              messages: [
                {
                  content: prompts.greetingPrompt,
                  role: 'user',
                  providerOptions: {
                    hidden: { value: true },
                  },
                },
              ],
            }
          : {}),
      },
      { saveStreamDeltas: true },
    );

    await result.consumeStream();
  },
});

export const sendMessageWorkflow = workflow.define({
  args: {
    message: v.string(),
    threadId: v.string(),
    userId: v.string(),
    userName: v.string(),
  },
  handler: async (step, { message, threadId, userId, userName }) => {
    await step.runAction(
      internal.chat.streamAitResponse,
      { message, threadId, userId, userName },
      { retry: true },
    );

    await Promise.all([
      step.runAction(internal.summary.updateUserSummaryWithMessage, {
        message,
        userId,
      }),
      step.runAction(internal.stats.handleUpdateUserStats, { userId }),
    ]);
  },
});

export const sendMessage = mutation({
  args: {
    threadId: v.string(),
    message: v.string(),
    userName: v.string(),
  },
  handler: async (ctx, { message, threadId, userName }) => {
    const identity = await ctx.auth.getUserIdentity();

    console.log('userName :>> ', userName);

    if (!identity) {
      throw new ConvexError('Unauthorized');
    }

    await workflow.start(ctx, internal.chat.sendMessageWorkflow, {
      message,
      threadId,
      userId: identity?.subject,
      userName,
    });
  },
});

export const sendPlaygroundMessage = action({
  args: { message: v.string(), threadId: v.string() },
  handler: async (ctx, { message, threadId }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity) {
      throw new ConvexError(
        "User is logged in - can't send playground message",
      );
    }

    const { thread } = await aitherapy.continueThread(ctx, { threadId });

    const metadata = await thread.getMetadata();

    if (metadata.userId) {
      throw new ConvexError('This is a private conversation');
    }

    const result = await thread.streamText({
      system: prompts.initialPrompt,
      ...(message.length ? { prompt: message } : {}),
      ...(!message.length
        ? {
            messages: [
              {
                content: prompts.greetingPrompt,
                role: 'user',
                providerOptions: {
                  hidden: { value: true },
                },
              },
            ],
          }
        : {}),
    });

    await result.consumeStream();
  },
});

export const listChatMessages = query({
  args: {
    threadId: v.string(),
    paginationOpts: paginationOptsValidator,
    streamArgs: vStreamArgs,
  },
  handler: async (ctx, { threadId, paginationOpts, streamArgs }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity || !identity?.user_id) {
      throw new ConvexError('No user identity found');
    }

    const metadata = await aitherapy.getThreadMetadata(ctx, { threadId });

    if (identity.subject !== metadata.userId) {
      throw new ConvexError('User does not have access to this thread');
    }

    const paginated = await aitherapy.listMessages(ctx, {
      threadId,
      paginationOpts,
    });

    const filteredPage = paginated.page.filter(
      messageWrapper => !messageWrapper.message?.providerOptions?.hidden.value,
    );
    paginated.page = filteredPage;

    const streams = await aitherapy.syncStreams(ctx, { threadId, streamArgs });

    return { ...paginated, streams };
  },
});

export const listPlaygroundMessages = query({
  args: { threadId: v.string(), paginationOpts: paginationOptsValidator },
  handler: async (ctx, { threadId, paginationOpts }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity) {
      throw new ConvexError(
        "User is logged in - can't read playground messages",
      );
    }

    return await aitherapy.listMessages(ctx, { threadId, paginationOpts });
  },
});

import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import {
  Agent,
  createTool,
  MessageDoc,
  saveMessage,
  vStreamArgs,
} from '@convex-dev/agent';
import { RAG } from '@convex-dev/rag';
import { WorkflowManager } from '@convex-dev/workflow';
import { type ModelMessage, stepCountIs } from 'ai';
import { paginationOptsValidator, PaginationResult } from 'convex/server';
import { ConvexError, v } from 'convex/values';
import z from 'zod';

import { api, components, internal } from '../_generated/api';
import { Doc } from '../_generated/dataModel';
import {
  action,
  internalAction,
  internalQuery,
  mutation,
  query,
} from '../_generated/server';
import { prompts } from '../prompts';
import { getTimeAgo } from '../utils';

const addValuesToJSONString = (
  jsonString: string,
  valueObj: Record<string, string>,
) => {
  const matchingString = /{{\s?([^{}\s]*)\s?}}/g;

  return jsonString.replace(matchingString, (_substring, key) => valueObj[key]);
};

const chatThreadTitle = 'Main Chat';

const summaryThreshold = 10;

const workflow = new WorkflowManager(components.workflow);

const gemini = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const rag = new RAG(components.rag, {
  textEmbeddingModel: gemini.textEmbeddingModel('gemini-embedding-001'),
  embeddingDimension: 3072,
  filterNames: ['issueType'],
});

const getMessageDateApproximationTool = createTool({
  description:
    'gets an approximation of how much time have passed since a message',
  args: z.object({
    message: z.string().describe('the message text'),
    // this doesn't affect the difference between now and previous data
    // but it affects the interpretation of time in day or day of week
    // e.g. without offset, tool might give "past Wednesday" thinking
    // it is Wednesday 01AM, but for the user it could be Tuesday 22PM
    // due to difference between their local time and UTC
    offsetMiliseconds: z
      .number()
      .describe('user timezone offset that is provided to you'),
  }),
  handler: async (ctx, { message, offsetMiliseconds }): Promise<string> => {
    const messageData = await faye.fetchContextMessages(ctx, {
      threadId: ctx.threadId,
      userId: ctx.userId,
      searchText: message,
      contextOptions: {
        searchOptions: {
          limit: 1,
          vectorSearch: true,
          textSearch: false,
          vectorScoreThreshold: 0.55,
        },
        excludeToolMessages: true,
        searchOtherThreads: false,
        recentMessages: summaryThreshold,
      },
    });

    return getTimeAgo(
      messageData[0]._creationTime - offsetMiliseconds,
      Date.now() - offsetMiliseconds,
    );
  },
});

const getDisorderTypeTool = createTool({
  description:
    'gets the name and information about the possible difficulty user is facing',
  args: z.object({
    userMessage: z
      .string()
      .describe(
        `the exact text user has written about the issues they are facing`,
      ),
  }),
  handler: async (ctx, { userMessage }): Promise<string> => {
    const result = await ctx.runAction(api.v4.chat.searchInformation, {
      query: userMessage,
    });

    return `This user is facing ${result.entries[0].filterValues[0].value}. Here is academic information about ${result.entries[0].filterValues[0].value} that might be useful: ${result.results[0].content[0].text}`;
  },
});

const getSolutionForDisorderTool = createTool({
  description:
    'gets the possible methods to make the user feel better about the specific problem user is facing',
  args: z.object({
    disorder: z
      .string()
      .describe(
        `the problem the user is predominantly facing, the name you got from getDisorderTypeTool`,
      ),
    userMessage: z
      .string()
      .describe(
        'the exact message user sent to you where they talk about their issues most clearly',
      ),
  }),
  handler: async (ctx, { disorder, userMessage }): Promise<string> => {
    const result = await ctx.runAction(api.v4.chat.searchSolution, {
      query: userMessage,
      issueType: disorder,
    });

    return result.results[0].content[0].text;
  },
});

const getHomeworkForDisorderTool = createTool({
  description:
    'gets homework ideas for you to suggest to the user that can be helpful for the difficulty they are facing',
  args: z.object({
    disorder: z
      .string()
      .describe(
        `the problem the user is predominantly facing, the name you got from getDisorderTypeTool`,
      ),
    userMessage: z
      .string()
      .describe(
        'the exact message user sent to you where they talk about their issues most clearly',
      ),
  }),
  handler: async (ctx, { disorder, userMessage }): Promise<string> => {
    const result = await ctx.runAction(api.v4.chat.searchHomework, {
      query: userMessage,
      issueType: disorder,
    });

    return result.results[0].content[0].text;
  },
});

const faye = new Agent(components.agent, {
  name: 'Faye',
  languageModel: gemini('gemini-flash-lite-latest'),
  // textEmbeddingModel: gemini.textEmbeddingModel('gemini-embedding-001'),
  // contextOptions: {
  //   searchOptions: { limit: 1, vectorSearch: true, textSearch: false },
  //   recentMessages: summaryThreshold,
  // },
  // contextHandler: async (ctx, args): Promise<ModelMessage[]> => {
  //   const identity = await ctx.auth.getUserIdentity();

  //   if (!identity) {
  //     return args.allMessages;
  //   }

  //   const userSummary: Doc<'summaries'> | null = await ctx.runQuery(
  //     internal.summary.getSummary,
  //     { userId: identity.subject },
  //   );

  //   if (!userSummary?.lastSummarizedMessageId) {
  //     return args.allMessages;
  //   }

  //   const { page } = await ctx.runQuery(
  //     components.agent.threads.listThreadsByUserId,
  //     { userId: identity.subject },
  //   );

  //   const activeThreads = page.filter(({ status }) => status === 'active');

  //   const chatThread = activeThreads.find(
  //     thread => thread.title === chatThreadTitle,
  //   );

  //   if (!chatThread) {
  //     return args.allMessages;
  //   }

  //   return [
  //     {
  //       role: 'system',
  //       content: `Here is the summary of your previous conversation with this user: <summary>${userSummary.summary}</summary>`,
  //     },
  //     ...args.recent,
  //   ];
  // },
  stopWhen: stepCountIs(20),
  tools: {
    getMessageDateApproximationTool,
    getDisorderTypeTool,
    getSolutionForDisorderTool,
    getHomeworkForDisorderTool,
  },
  instructions: prompts.fayePrompt,
});

export const insertInformation = action({
  args: { content: v.string(), issueType: v.string() },
  handler: async (ctx, { content, issueType }) => {
    const result = await rag.add(ctx, {
      namespace: 'information',
      text: content,
      filterValues: [{ name: 'issueType', value: issueType }],
    });

    return result;
  },
});

export const insertSolution = action({
  args: { content: v.string(), issueType: v.string() },
  handler: async (ctx, { content, issueType }) => {
    const result = await rag.add(ctx, {
      namespace: 'solution',
      text: content,
      filterValues: [{ name: 'issueType', value: issueType }],
    });

    return result;
  },
});

export const insertHomework = action({
  args: { content: v.string(), issueType: v.string() },
  handler: async (ctx, { content, issueType }) => {
    const result = await rag.add(ctx, {
      namespace: 'homework',
      text: content,
      filterValues: [{ name: 'issueType', value: issueType }],
    });

    return result;
  },
});

export const searchInformation = action({
  args: { query: v.string() },
  handler: async (ctx, { query }) => {
    const result = await rag.search(ctx, {
      namespace: 'information',
      query,
      vectorScoreThreshold: 0.55,
    });

    return result;
  },
});

export const searchSolution = action({
  args: { query: v.string(), issueType: v.string() },
  handler: async (ctx, { query, issueType }) => {
    const result = await rag.search(ctx, {
      namespace: 'solution',
      query,
      filters: [{ name: 'issueType', value: issueType }],
      // vectorScoreThreshold: 0.55,
    });

    return result;
  },
});

export const searchHomework = action({
  args: { query: v.string(), issueType: v.string() },
  handler: async (ctx, { query, issueType }) => {
    const result = await rag.search(ctx, {
      namespace: 'homework',
      // vectorScoreThreshold: 0.55,
      query,
      filters: [{ name: 'issueType', value: issueType }],
    });

    return result;
  },
});

export const createPlaygroundThread = mutation({
  args: {
    userTimezoneOffset: v.number(),
    userLanguage: v.optional(v.string()),
  },
  handler: async (
    ctx,
    { userLanguage, userTimezoneOffset },
  ): Promise<{ threadId: string }> => {
    const { threadId } = await faye.createThread(ctx);

    const offsetMiliseconds = userTimezoneOffset * 60 * 60 * 1000;

    await faye.saveMessage(ctx, {
      threadId,
      message: {
        role: 'system',
        content: addValuesToJSONString(prompts.playgroundContextPrompt, {
          language: userLanguage || 'en-US',
          offsetMiliseconds: `${offsetMiliseconds}`,
        }),
        providerOptions: { hidden: { value: true } },
      },
    });

    return { threadId };
  },
});

export const createOrGetUserThread = mutation({
  args: {
    playgroundThreadId: v.string(),
    userTimezoneOffset: v.number(),
    userLanguage: v.optional(v.string()),
    userName: v.optional(v.string()),
  },
  handler: async (
    ctx,
    { playgroundThreadId, userTimezoneOffset, userLanguage, userName },
  ): Promise<{ threadId: string }> => {
    const identity = await ctx.auth.getUserIdentity();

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

    if (chatThread) {
      return {
        threadId: chatThread._id,
      };
    }

    const { threadId } = await faye.createThread(ctx, {
      userId: identity.subject,
      title: chatThreadTitle,
    });

    const offsetMiliseconds = userTimezoneOffset * 60 * 60 * 1000;

    await faye.saveMessage(ctx, {
      threadId,
      message: {
        role: 'system',
        content: addValuesToJSONString(prompts.contextPrompt, {
          language: userLanguage || '',
          offsetMiliseconds: `${offsetMiliseconds}`,
          name: userName || '',
        }),
        providerOptions: { hidden: { value: true } },
      },
    });

    const prevStats = await ctx.runQuery(api.stats.queryUserStats, {
      userId: identity.subject,
    });

    // if the user has used the playground but it's the first time they are using the main app
    if (playgroundThreadId && !prevStats) {
      const paginated = await faye.listMessages(ctx, {
        threadId: playgroundThreadId,
        paginationOpts: { cursor: null, numItems: 20 },
      });

      const filtered = paginated.page
        .filter(
          messageWrapper =>
            !messageWrapper.message?.providerOptions?.hidden.value,
        )
        .map(({ message }) => message) as ModelMessage[];

      await faye.saveMessages(ctx, {
        threadId,
        messages: filtered.reverse(),
      });

      const filteredAitMessages = filtered.filter(
        message => message.role === 'assistant',
      );

      await ctx.runMutation(internal.stats.insertUserStats, {
        userId: identity.subject,
        totalMessages: filteredAitMessages.length,
        playgroundMessages: filteredAitMessages.length,
      });

      return {
        threadId,
      };
    }

    if (prevStats) {
      await ctx.runMutation(internal.stats.patchUserStats, {
        userId: identity.subject,
        lastDayMessages: 0,
        totalMessages: 0,
      });
    } else {
      await ctx.runMutation(internal.stats.insertUserStats, {
        userId: identity.subject,
        lastDayMessages: 0,
        totalMessages: 0,
      });
    }

    return {
      threadId,
    };
  },
});

export const deleteConversationHistory = mutation({
  handler: async ctx => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new ConvexError('No user identity found');
    }

    await ctx.runMutation(components.agent.users.deleteAllForUserIdAsync, {
      userId: identity.subject,
    });
  },
});

export const getMessagesPage = internalQuery({
  args: {
    threadId: v.string(),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, { threadId, paginationOpts }) => {
    const result = await faye.listMessages(ctx, {
      paginationOpts,
      threadId,
      excludeToolMessages: true,
      statuses: ['success'],
    });

    return result;
  },
});

export const getAllMessages = internalAction({
  args: { threadId: v.string() },
  handler: async (ctx, { threadId }) => {
    let messages: any[] = [];
    let cursor: string | null = null;
    let isDone = false;

    while (!isDone) {
      const result: PaginationResult<MessageDoc> = await ctx.runQuery(
        internal.v4.chat.getMessagesPage,
        {
          threadId,
          paginationOpts: { cursor, numItems: 100 },
        },
      );

      messages.push(...result.page);
      isDone = result.isDone;
      cursor = result.continueCursor;
    }

    return messages;
  },
});

export const getMessagesAfter = internalAction({
  args: {
    threadId: v.string(),
    messageId: v.string(),
  },
  handler: async (ctx, { messageId, threadId }) => {
    const messages: any[] = await ctx.runAction(
      internal.v4.chat.getAllMessages,
      { threadId },
    );

    const messageIndex = messages.findIndex(
      message => message._id === messageId,
    );

    if (messageIndex === -1) {
      throw new Error('Reference message not found in thread history');
    }

    return messages.slice(0, messageIndex).reverse();
  },
});

export const deleteAllForUserAndCancelSubscription = action({
  args: {
    userEmail: v.string(),
  },
  handler: async (ctx, { userEmail }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new ConvexError('Unauthorized');
    }

    const userId = (identity.user_id as string) || identity.subject;

    await ctx.runAction(components.agent.users.deleteAllForUserId, {
      userId,
    });

    await ctx.runMutation(internal.deletedUsers.insertDeletedUser, {
      userId,
      deletionDate: Date.now(),
      userEmail,
    });

    await ctx.runMutation(internal.stats.deleteUserStats, { userId });

    await ctx.runMutation(internal.summary.deleteUserSummary, { userId });

    await ctx.runAction(internal.stripe.cancelUserSubscription, { userEmail });
  },
});

export const streamAitResponse = internalAction({
  args: {
    threadId: v.string(),
    message: v.string(),
    messageId: v.string(),
    userId: v.string(),
  },
  handler: async (ctx, { message, messageId, threadId, userId }) => {
    const { thread } = await faye.continueThread(ctx, {
      threadId,
    });

    const metadata = await thread.getMetadata();

    if (userId !== metadata.userId) {
      throw new ConvexError('User does not have access to this thread');
    }

    const result = await thread.streamText(
      {
        ...(messageId.length ? { promptMessageId: messageId } : {}),
        ...(message.length
          ? { prompt: message }
          : {
              messages: [
                {
                  content: prompts.greetingPrompt,
                  role: 'user',
                  providerOptions: {
                    hidden: { value: true },
                  },
                },
              ],
            }),
      },
      {
        saveStreamDeltas: true,
      },
    );

    await result.consumeStream();
  },
});

// export const checkAndGenerateSummary = internalAction({
//   args: { userId: v.string(), threadId: v.string() },
//   handler: async (ctx, { userId, threadId }) => {
//     const userSummary = await ctx.runQuery(internal.summary.getSummary, {
//       userId,
//     });

//     if (!userSummary?.lastSummarizedMessageId) {
//       const messages = await ctx.runAction(internal.v4.chat.getAllMessages, {
//         threadId,
//       });

//       await ctx.runAction(internal.summary.updateUserSummaryWithMessages, {
//         messages,
//         userId,
//       });
//       return;
//     }

//     const nonSummarizedMessages = await ctx.runAction(
//       internal.v4.chat.getMessagesAfter,
//       { messageId: userSummary.lastSummarizedMessageId, threadId },
//     );

//     if (nonSummarizedMessages.length < summaryThreshold) return;

//     await ctx.runAction(internal.summary.updateUserSummaryWithMessages, {
//       messages: nonSummarizedMessages,
//       userId,
//     });
//   },
// });

export const sendMessageWorkflow = workflow.define({
  args: {
    message: v.string(),
    messageId: v.string(),
    threadId: v.string(),
    userId: v.string(),
  },
  handler: async (step, { message, messageId, threadId, userId }) => {
    await step.runAction(
      internal.v4.chat.streamAitResponse,
      {
        message,
        messageId,
        threadId,
        userId,
      },
      { retry: true },
    );

    // await step.runAction(
    //   internal.v4.chat.checkAndGenerateSummary,
    //   {
    //     threadId,
    //     userId,
    //   },
    //   { retry: true },
    // );

    await step.runAction(internal.stats.handleUpdateUserStats, { userId });
  },
});

export const sendPlaygroundMessageWorkflow = workflow.define({
  args: {
    message: v.string(),
    messageId: v.string(),
    threadId: v.string(),
  },
  handler: async (step, { message, messageId, threadId }) => {
    await step.runAction(
      internal.v4.chat.streamAitPlaygroundMessage,
      {
        message,
        messageId,
        threadId,
      },
      { retry: true },
    );
  },
});

export const sendMessage = mutation({
  args: {
    threadId: v.string(),
    message: v.string(),
    isFirstSession: v.optional(v.boolean()),
  },
  handler: async (ctx, { message, threadId, isFirstSession = false }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new ConvexError('Unauthorized');
    }

    let messageId = '';

    if (message.length) {
      const { messageId: promptMessageId } = await saveMessage(
        ctx,
        components.agent,
        {
          threadId,
          prompt: message,
        },
      );

      messageId = promptMessageId;
    }

    await workflow.start(ctx, internal.v4.chat.sendMessageWorkflow, {
      message,
      messageId,
      threadId,
      userId: identity?.subject,
    });
  },
});

export const sendPlaygroundMessage = mutation({
  args: {
    threadId: v.string(),
    message: v.string(),
  },
  handler: async (ctx, { message, threadId }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity) {
      throw new ConvexError(
        "User is logged in - can't send playground message",
      );
    }

    let messageId = '';

    if (message.length) {
      const { messageId: savedMessageId } = await saveMessage(
        ctx,
        components.agent,
        {
          threadId,
          prompt: message,
        },
      );

      messageId = savedMessageId;
    }

    await workflow.start(ctx, internal.v4.chat.sendPlaygroundMessageWorkflow, {
      message,
      messageId,
      threadId,
    });
  },
});

export const streamAitPlaygroundMessage = internalAction({
  args: {
    message: v.string(),
    messageId: v.string(),
    threadId: v.string(),
  },
  handler: async (ctx, { message, threadId, messageId }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity) {
      throw new ConvexError(
        "User is logged in - can't send playground message",
      );
    }

    const { thread } = await faye.continueThread(ctx, { threadId });

    const metadata = await thread.getMetadata();

    if (metadata.userId) {
      throw new ConvexError('This is a private conversation');
    }

    const result = await thread.streamText(
      {
        ...(messageId.length ? { promptMessageId: messageId } : {}),
        ...(message.length ? { prompt: message } : {}),
        ...(!message.length
          ? {
              messages: [
                {
                  content: prompts.playgroundGreetingPrompt,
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

export const listChatMessages = query({
  args: {
    threadId: v.string(),
    paginationOpts: paginationOptsValidator,
    streamArgs: vStreamArgs,
  },
  handler: async (ctx, { threadId, paginationOpts, streamArgs }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity || !identity?.subject) {
      throw new ConvexError('No user identity found');
    }

    const { page } = await ctx.runQuery(
      components.agent.threads.listThreadsByUserId,
      { userId: identity.subject },
    );

    const activeThreads = page.filter(({ status }) => status === 'active');

    const thread = activeThreads.find(
      thread => thread._id === threadId,
    );

    if (!thread) {
      throw new ConvexError('This thread does not exist or does not belong to this user');
    }

    const metadata = await faye.getThreadMetadata(ctx, { threadId });

    if (identity.subject !== metadata.userId) {
      throw new ConvexError('User does not have access to this thread');
    }

    const streams = await faye.syncStreams(ctx, {
      threadId,
      streamArgs,
    });

    const paginated = await faye.listMessages(ctx, {
      paginationOpts,
      threadId,
      excludeToolMessages: true,
    });

    const batchFiltered = paginated.page.filter(
      messageWrapper => !messageWrapper.message?.providerOptions?.hidden.value,
    );

    paginated.page = batchFiltered;

    return { ...paginated, streams };
  },
});

export const listPlaygroundChatMessages = query({
  args: {
    threadId: v.string(),
    paginationOpts: paginationOptsValidator,
    streamArgs: vStreamArgs,
  },
  handler: async (ctx, { threadId, paginationOpts, streamArgs }) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity) {
      throw new ConvexError('User is logged in');
    }

    const paginated = await faye.listMessages(ctx, {
      threadId,
      paginationOpts,
      excludeToolMessages: true,
    });

    const filtered = paginated.page.filter(
      messageWrapper => !messageWrapper.message?.providerOptions?.hidden.value,
    );

    paginated.page = filtered;

    const streams = await faye.syncStreams(ctx, { threadId, streamArgs });

    return { ...paginated, streams };
  },
});

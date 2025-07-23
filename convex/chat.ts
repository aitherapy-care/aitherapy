import { NextRequest } from 'next/server';

import { createAnthropic } from '@ai-sdk/anthropic';
import { Agent } from '@convex-dev/agent';
import { paginationOptsValidator } from 'convex/server';
import { ConvexError, v } from 'convex/values';

import { getAuthenticatedUser } from '../app/lib/authUtils';
import { prompts } from '../prompts';
import { components } from './_generated/api';
import { action, httpAction, mutation, query } from './_generated/server';

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const aitherapy = new Agent(components.agent, {
  name: 'Aitherapy',
  chat: anthropic('claude-3-5-haiku-latest'),
  instructions: prompts.initialPrompt,
});

export const createThread = mutation({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const { threadId } = await aitherapy.createThread(ctx, { userId });

    return threadId;
  },
});

export const sendMessage = action({
  args: {
    threadId: v.string(),
    message: v.string(),
  },
  handler: async (ctx, { message, threadId }) => {
    const { thread } = await aitherapy.continueThread(ctx, { threadId });

    const result = await thread.streamText(
      { prompt: message },
      { saveStreamDeltas: true },
    );

    await result.consumeStream();
  },
});

export const listMessages = httpAction(async (ctx, request) => {
  const { searchParams } = new URL(request.url);
  const uid = searchParams.get('uid');

  if (!uid) {
    return new Response(JSON.stringify('Access denied'), { status: 401 });
  }

  const user = await getAuthenticatedUser(new NextRequest(request), uid);

  if (!user) {
    return new Response(JSON.stringify('Access denied'), { status: 401 });
  }

  const messages = await aitherapy.listMessages(ctx, {}); 

});

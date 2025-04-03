import { NextRequest } from 'next/server';

import { createAnthropic } from '@ai-sdk/anthropic';
import {
  addValuesToJSONString,
  createMessage,
  getPlaygroundSystemMessages,
} from '@utils';
import { type Message, streamText } from 'ai';

import { prompts } from '@/prompts';

export const runtime = 'edge';

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function POST(request: NextRequest) {
  const { freeMessageLength, userName, userHistory, messages } =
    await request.json();
  let initialMessages;

  if (!isNaN(Number(freeMessageLength))) {
    if (freeMessageLength >= 5) {
      return new Response(
        JSON.stringify(
          'You have reached free message limit. Please sign up for free to continue.',
        ),
        { status: 401 },
      );
    }

    initialMessages = getPlaygroundSystemMessages();

    if (!messages.length) {
      messages.push(
        createMessage({
          role: 'user',
          content: prompts.greetingPrompt,
        }),
      );
    }
  } else {
    if (!messages.length) {
      messages.push(
        createMessage({
          role: 'user',
          content: prompts.greetingPrompt,
        }),
      );
    }
  }

  const systemMessage = createMessage({
    role: 'system',
    content: addValuesToJSONString(prompts.initialPrompt, {
      history: userHistory || 'No previous chat history found.',
      name: userName,
    }),
  });

  const result = await streamText({
    model: anthropic('claude-3-5-haiku-latest'),
    system: systemMessage.content,
    messages,
  });

  return result.toDataStreamResponse();
}

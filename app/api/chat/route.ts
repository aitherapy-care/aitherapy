import { NextRequest } from 'next/server';

import { createAnthropic } from '@ai-sdk/anthropic';
import {
  createMessage,
  getPlaygroundSystemMessages,
  getSystemMessages,
} from '@utils';
import { type Message, streamText } from 'ai';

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
          content:
            'Briefly introduce yourself and greet me warmly and thoughtfully.',
        }),
      );
    }
  } else {
    initialMessages = getSystemMessages(userName, userHistory);

    if (!messages.length) {
      messages.push(
        createMessage({
          role: 'user',
          content:
            'If we have talked before, briefly reference the last topic or progress in a way that feels natural and familiar, as though continuing an ongoing conversation. If not, greet me warmly and thoughtfully',
        }),
      );
    }
  }

  const systemMessage = initialMessages
    .filter((msg: Message) => msg.role === 'system')
    .map((msg: Message) => msg.content)
    .join(' ');

    console.log('systemMessage', systemMessage)

  const result = await streamText({
    model: anthropic('claude-3-5-haiku-latest'),
    system: systemMessage,
    messages,
  });

  return result.toDataStreamResponse();
}

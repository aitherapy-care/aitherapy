import { NextRequest } from 'next/server';

import { createAnthropic } from '@ai-sdk/anthropic';
import { type Message, streamText } from 'ai';

export const runtime = 'edge';

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function POST(request: NextRequest) {
  const { messages, freeMessageLength } = await request.json();

  const chatMessages = messages?.filter(
    (msg: Message) => msg.role === 'assistant' || msg.role === 'user',
  );

  if (freeMessageLength && freeMessageLength >= 5)
    return new Response(
      JSON.stringify(
        'You have reached free message limit. Please sign up for free to continue.',
      ),
      { status: 401 },
    );

  const result = await streamText({
    model: anthropic('claude-3-5-sonnet-latest'),
    system: messages
      .filter((msg: Message) => msg.role === 'system')
      .map((msg: Message) => msg.content)
      .join(''),
    // ...(chatMessages?.length
    //   ? {
    //       messages: chatMessages,
    //     }
    //   : { messages: [{ role: 'user', content: '' }] }),
    messages,
  });

  return result.toDataStreamResponse();
}

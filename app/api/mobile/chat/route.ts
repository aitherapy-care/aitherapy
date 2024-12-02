import { NextRequest } from 'next/server';

import { openai } from '@ai-sdk/openai';
import { type Message, streamText } from 'ai';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  const { messages, freeMessageLength } = await request.json();

  if (freeMessageLength && freeMessageLength >= 5)
    return new Response(
      JSON.stringify(
        'You have reached free message limit. Please sign up for free to continue.',
      ),
      { status: 401 },
    );

  const result = await streamText({
    model: openai('gpt-4o-mini'),
    messages: messages.map((msg: Message) => ({
      role: msg.role,
      content: msg.content,
    })),
  });

  return result.toDataStreamResponse();
}

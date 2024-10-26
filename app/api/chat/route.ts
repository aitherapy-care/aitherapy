import { NextRequest } from 'next/server';

import { OpenAIChat } from '@axflow/models/openai/chat';
import { type MessageType, StreamingJsonResponse } from '@axflow/models/shared';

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

  const stream = await OpenAIChat.streamTokens(
    {
      model: 'gpt-4o-mini',
      messages: messages.map((msg: MessageType) => ({
        role: msg.role,
        content: msg.content,
      })),
    },
    {
      apiKey: process.env.OPENAI_API_KEY!,
    },
  );

  return new StreamingJsonResponse(stream);
}

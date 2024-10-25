import { NextRequest } from 'next/server';
import { getTokens } from 'next-firebase-auth-edge';

import { OpenAIChat } from '@axflow/models/openai/chat';
import { type MessageType, StreamingJsonResponse } from '@axflow/models/shared';

import { clientConfig, serverConfig } from '@/app/lib/firebase';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  console.log('request.cookies', request.cookies)
  const tokens = await getTokens(request.cookies, {
    apiKey: clientConfig.apiKey,
    cookieName: serverConfig.cookieName,
    cookieSignatureKeys: serverConfig.cookieSignatureKeys,
    serviceAccount: serverConfig.serviceAccount,
  });

  if (!tokens) throw new Error('Unauthenticated')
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

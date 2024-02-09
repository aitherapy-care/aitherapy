'use server';
import openAI from '@lib/openai';

import { systemPrompt } from './config';

export default async function sendMessageToGPT(message: string) {
  const prompt = `${systemPrompt} ${message}`;

  const completion = await openAI.chat.completions.create({
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    model: 'gpt-3.5-turbo',
    n: 1,
    frequency_penalty: 0,
    max_tokens: 256,
    top_p: 1,
    presence_penalty: 0,
  });

  return completion.choices[0].message.content || '';
}

'use server';
import openAI from '@lib/openai';

import { starterPrompt } from './config';

export default async function getStarterGPTMessage() {
  const completion = await openAI.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: starterPrompt,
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

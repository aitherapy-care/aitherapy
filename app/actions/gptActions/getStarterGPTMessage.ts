'use server';
import openAI from '@lib/openai';

import { starterGptMessage } from './config';

export default async function getStarterGPTMessage() {
  const completion = await openAI.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: starterGptMessage,
      },
    ],
    model: 'gpt-3.5-turbo',
    n: 1,
  });

  return completion.choices[0].message.content || '';
}

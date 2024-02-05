'use server';
import openAI from '@lib/openai';

export default async function sendMessageToGPT(message: string) {
  const completion = await openAI.chat.completions.create({
    messages: [
      {
        role: 'user',
        content: message,
      },
    ],
    model: 'gpt-3.5-turbo',
    n: 1,
  });

  return completion.choices[0].message.content || '';
}

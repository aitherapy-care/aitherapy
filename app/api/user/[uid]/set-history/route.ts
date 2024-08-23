import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

import { OpenAIChat } from '@axflow/models/openai/chat';
import { createMessage } from '@axflow/models/shared';

import dbConnect from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

import { authorizeAccess } from '@/app/lib/utils';
import prompts from '@/systemMessages.json';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

const systemPrompt = createMessage({
  role: 'system',
  content: prompts.summaryPrompt,
});

export async function POST(req: NextRequest, { params }: Context) {
  const { uid } = params;

  try {
    await authorizeAccess(uid, cookies());

    await dbConnect();
    const userSummaryDoc = await Summary.findOne({ uid });
    const prevSummary = userSummaryDoc ? userSummaryDoc.get('summary') : null;

    const body = await req.json();
    const { message } = body;

    if (message.content.length === 0)
      return new NextResponse(null, { status: 200 });

    const prevSummaryPrompt = prevSummary
      ? createMessage({
          role: 'system',
          content: prevSummary,
        })
      : null;

    let gptMessages = [systemPrompt];

    prevSummaryPrompt && gptMessages.push(prevSummaryPrompt);

    gptMessages.push(message);

    const gptResponse = await OpenAIChat.run(
      {
        model: 'gpt-4o-mini',
        messages: gptMessages,
      },
      {
        apiKey: process.env.OPENAI_API_KEY!,
      },
    );

    const newSummary = gptResponse.choices[0].message.content;

    await Summary.findOneAndUpdate(
      { uid },
      { uid, summary: newSummary },
      { upsert: true },
    ).exec();

    return new NextResponse(null, { status: 200 });
  } catch (err: unknown) {
    return new NextResponse(JSON.stringify({ error: err }), { status: 401 });
  }
}

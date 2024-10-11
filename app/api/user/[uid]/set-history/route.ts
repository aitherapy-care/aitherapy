import { NextRequest, NextResponse } from 'next/server';

import { OpenAIChat } from '@axflow/models/openai/chat';
import { createMessage } from '@axflow/models/shared';

import { summariesDbConnect, usageDbConnect } from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';
import Usage from '@lib/mongoose/models/Usage';

import { getCurrentDateInUTC } from '@/app/lib/utils';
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
    await summariesDbConnect();
    await usageDbConnect();

    const userSummaryDoc = await Summary.findOne({ uid });
    const userUsageDoc = await Usage.findOne({ uid });

    // previous chat history
    const prevSummary = userSummaryDoc ? userSummaryDoc.get('summary') : null;

    // previous usage data
    const prevUsageToday = userUsageDoc
      ? userUsageDoc.get('lastDayMessages')
      : 0;
    const prevUsageTotal = userUsageDoc
      ? userUsageDoc.get('totalMessages')
      : 0;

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

    await Usage.findOneAndUpdate(
      { uid },
      {
        uid,
        lastUsed: getCurrentDateInUTC(),
        totalMessages: Number(prevUsageTotal) + 1,
        lastDayMessages: Number(prevUsageToday) + 1,
      },
      { upsert: true },
    );

    return new NextResponse(null, { status: 200 });
  } catch (err: unknown) {
    return new NextResponse(JSON.stringify({ error: err }), { status: 401 });
  }
}

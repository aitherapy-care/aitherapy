import { NextRequest, NextResponse } from 'next/server';

import { createAnthropic } from '@ai-sdk/anthropic';
import { generateText, type Message } from 'ai';

import { getAuthenticatedUser } from '@lib/authUtils';
import { dbConnect } from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

import { prompts } from '@/prompts';

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

async function getSummary(systemMessage: string, messages: Message[]) {
  const { text } = await generateText({
    model: anthropic('claude-3-5-haiku-latest'),
    system: systemMessage,
    messages,
  });

  return text;
}

export async function POST(req: NextRequest, { params }: Context) {
  const { uid } = params;

  const user = await getAuthenticatedUser(req, uid);

  if (!user?.token) {
    return new Response(JSON.stringify('Access denied'), { status: 401 });
  }

  try {
    await dbConnect();

    const userSummaryDoc = await Summary.findOne({ uid }).exec();

    // previous chat history
    const prevSummary = userSummaryDoc ? userSummaryDoc.get('summary') : null;

    const body = await req.json();
    const { message, messages } = body;

    if (messages && messages.length) {
      const summary = await getSummary(
        prompts.playgroundSummaryPrompt,
        messages,
      );

      await Summary.findOneAndUpdate(
        { uid },
        { uid, summary },
        { upsert: true },
      ).exec();

      return new NextResponse(JSON.stringify({ message: 'Success' }), {
        status: 200,
      });
    }

    if (message.content.length === 0)
      return new NextResponse(JSON.stringify({ message: 'Empty message' }), {
        status: 400,
      });

    let summaryPrompt = prompts.summaryPrompt;

    if (prevSummary) {
      summaryPrompt = `${summaryPrompt} Here is the previous summary for this patient: ${prevSummary}`;
    }

    const newSummary = await getSummary(summaryPrompt, [message]);

    await Summary.findOneAndUpdate(
      { uid },
      { uid, summary: newSummary },
      { upsert: true },
    ).exec();

    return new NextResponse(JSON.stringify({ message: 'Success' }), {
      status: 200,
    });
  } catch (err: unknown) {
    return new NextResponse(JSON.stringify({ error: err }), { status: 401 });
  }
}

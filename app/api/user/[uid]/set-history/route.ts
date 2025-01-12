import { NextRequest, NextResponse } from 'next/server';
import { getTokens } from 'next-firebase-auth-edge';

import { createAnthropic } from '@ai-sdk/anthropic';
import { generateText, type Message } from 'ai';

import { clientConfig, serverConfig } from '@lib/firebase';
import { dbConnect } from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

import prompts from '@/systemMessages.json';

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
  const tokens = await getTokens(req.cookies, {
    apiKey: clientConfig.apiKey,
    cookieName: serverConfig.cookieName,
    cookieSignatureKeys: serverConfig.cookieSignatureKeys,
    serviceAccount: serverConfig.serviceAccount,
  });

  const { uid } = params;

  if (!tokens || tokens.decodedToken.uid !== uid) {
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

      return new NextResponse(null, { status: 200 });
    }

    if (message.content.length === 0)
      return new NextResponse(null, { status: 200 });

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

    return new NextResponse(null, { status: 200 });
  } catch (err: unknown) {
    return new NextResponse(JSON.stringify({ error: err }), { status: 401 });
  }
}

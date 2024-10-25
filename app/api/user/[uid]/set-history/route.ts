import { NextRequest, NextResponse } from 'next/server';
import { getTokens } from 'next-firebase-auth-edge';

import { OpenAIChat } from '@axflow/models/openai/chat';
import { createMessage, MessageType } from '@axflow/models/shared';

import { clientConfig, serverConfig } from '@lib/firebase';
import { dbConnect } from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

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

const playgroundSystemPrompt = createMessage({
  role: 'system',
  content: prompts.playgroundSummaryPrompt,
});

async function getGptSummary(gptMessages: MessageType[]) {
  const gptResponse = await OpenAIChat.run(
    {
      model: 'gpt-4o-mini',
      messages: gptMessages,
    },
    {
      apiKey: process.env.OPENAI_API_KEY!,
    },
  );

  return gptResponse.choices[0].message.content;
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
      let gptMessages = [playgroundSystemPrompt];

      messages.forEach((message: string) =>
        gptMessages.push(createMessage({ content: message, role: 'user' })),
      );

      const summary = await getGptSummary(gptMessages);

      await Summary.findOneAndUpdate(
        { uid },
        { uid, summary },
        { upsert: true },
      ).exec();

      return new NextResponse(null, { status: 200 });
    }

    let gptMessages = [systemPrompt];

    if (message.content.length === 0)
      return new NextResponse(null, { status: 200 });

    const prevSummaryPrompt = prevSummary
      ? createMessage({
          role: 'system',
          content: prevSummary,
        })
      : null;

    prevSummaryPrompt && gptMessages.push(prevSummaryPrompt);

    gptMessages.push(message);

    const newSummary = await getGptSummary(gptMessages);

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

import { NextRequest, NextResponse } from 'next/server';
import { getTokens } from 'next-firebase-auth-edge';

import { getCurrentDateInUTC } from '@utils';

import { clientConfig, serverConfig } from '@lib/firebase';
import { dbConnect } from '@lib/mongoose/dbConnect';
import Usage from '@lib/mongoose/models/Usage';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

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

    const userUsageDoc = await Usage.findOne({ uid }).exec();

    // previous usage data
    const prevUsageToday = userUsageDoc
      ? userUsageDoc.get('lastDayMessages')
      : 1;
    const prevUsageTotal = userUsageDoc ? userUsageDoc.get('totalMessages') : 1;

    await Usage.findOneAndUpdate(
      { uid },
      {
        uid,
        lastUsed: getCurrentDateInUTC(),
        totalMessages: Number(prevUsageTotal) + 1,
        lastDayMessages: Number(prevUsageToday) + 1,
      },
      { upsert: true },
    ).exec();

    return new NextResponse(null, { status: 200 });
  } catch (err: unknown) {
    return new NextResponse(JSON.stringify({ error: err }), { status: 401 });
  }
}

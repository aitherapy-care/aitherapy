import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { getTokens } from 'next-firebase-auth-edge';

import { clientConfig, serverConfig } from '@lib/firebase';
import { dbConnect } from '@lib/mongoose/dbConnect';
import Usage from '@lib/mongoose/models/Usage';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

export async function GET(_req: NextRequest, { params }: Context) {
  const cookieStore = await cookies();

  console.log('cookieStore', cookieStore)

  const tokens = await getTokens(cookieStore, {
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
    const prevUsageTotal = userUsageDoc ? userUsageDoc.get('totalMessages') : 0;

    return new Response(
      JSON.stringify({
        lastDayMessages: prevUsageToday,
        totalMessages: prevUsageTotal,
      }),
      { status: 200 },
    );
  } catch (err: unknown) {
    return new Response(JSON.stringify({ error: err }), { status: 401 });
  }
}

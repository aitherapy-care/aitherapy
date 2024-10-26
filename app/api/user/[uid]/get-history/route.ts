import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { getTokens } from 'next-firebase-auth-edge';

import { clientConfig, serverConfig } from '@lib/firebase';
import { dbConnect } from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

export async function GET(_req: NextRequest, { params }: Context) {
  // const cookieStore = await cookies();

  // console.log('cookieStore', cookieStore)
  // console.log('_req.cookies', _req.cookies)

  // const tokens = await getTokens(cookieStore, {
  //   apiKey: clientConfig.apiKey,
  //   cookieName: serverConfig.cookieName,
  //   cookieSignatureKeys: serverConfig.cookieSignatureKeys,
  //   serviceAccount: serverConfig.serviceAccount,
  // });

  const { uid } = params;

  // if (!tokens || tokens.decodedToken.uid !== uid) {
  //   return new Response(JSON.stringify('Access denied'), { status: 401 });
  // }

  try {
    await dbConnect();
    const userHistoryDoc = await Summary.findOne({ uid }).exec();
    const userHistory = userHistoryDoc?.get('summary');

    return new Response(JSON.stringify({ userHistory }), { status: 200 });
  } catch (err: unknown) {
    return new Response(JSON.stringify('Access denied'), { status: 401 });
  }
}

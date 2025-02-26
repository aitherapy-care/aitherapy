import { NextRequest, NextResponse } from 'next/server';
import { getTokens } from 'next-firebase-auth-edge';

import { clientConfig, serverConfig } from '@lib/firebase';
import { setUserDocumentFromAdmin } from '@lib/firebase/admin/firestore';
import type { FirebaseUser } from '@lib/firebase/types';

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
    const body = (await req.json()) as Partial<FirebaseUser>;

    await setUserDocumentFromAdmin(uid, body);

    return new NextResponse(JSON.stringify({ success: true }), { status: 200 });
  } catch (err: unknown) {
    return new NextResponse(JSON.stringify({ error: err }), { status: 401 });
  }
}

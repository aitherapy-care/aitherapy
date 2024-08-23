import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

import dbConnect from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

import { authorizeAccess } from '@/app/lib/utils';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

export async function GET(_req: NextRequest, { params }: Context) {
  const { uid } = params;
  console.log('uid', uid)

  try {
    await authorizeAccess(uid, cookies());

    await dbConnect();
    const userHistoryDoc = await Summary.findOne({ uid }).exec();
    const userHistory = userHistoryDoc?.get('summary');

    return new Response(JSON.stringify({ userHistory }), { status: 200 });
  } catch (err: unknown) {
    return new Response(JSON.stringify("Access denied"), { status: 401 });
  }
}

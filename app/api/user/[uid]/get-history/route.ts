import { NextRequest } from 'next/server';

import dbConnect from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

export async function GET(_req: NextRequest, { params }: Context) {
  const { uid } = params;

  console.log('uid', uid)
  console.log('here')

  await dbConnect();
  const userSummary = await Summary.findOne({ uid }).exec();

  console.log('userSummary', userSummary)

  return new Response(JSON.stringify({ userSummary }), { status: 200 });
}

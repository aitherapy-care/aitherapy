import { NextRequest } from 'next/server';

import { summariesDbConnect } from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

export async function GET(_req: NextRequest, { params }: Context) {
  const { uid } = params;

  try {
    await summariesDbConnect();
    const userHistoryDoc = await Summary.findOne({ uid }).exec();
    const userHistory = userHistoryDoc?.get('summary');

    return new Response(JSON.stringify({ userHistory }), { status: 200 });
  } catch (err: unknown) {
    return new Response(JSON.stringify('Access denied'), { status: 401 });
  }
}

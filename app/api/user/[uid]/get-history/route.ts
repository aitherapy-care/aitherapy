import { NextRequest, NextResponse } from 'next/server';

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

  await dbConnect();
  const userSummary = await Summary.findOne({ uid }).exec();

  return new NextResponse(JSON.stringify({ userSummary }), { status: 200 });
}

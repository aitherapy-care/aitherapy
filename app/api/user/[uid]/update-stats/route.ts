import { NextRequest, NextResponse } from 'next/server';

import { usageDbConnect } from '@lib/mongoose/dbConnect';
import Usage from '@lib/mongoose/models/Usage';

import { getCurrentDateInUTC } from '@/app/lib/utils';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

export async function POST(_req: NextRequest, { params }: Context) {
  const { uid } = params;

  try {
    await usageDbConnect();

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

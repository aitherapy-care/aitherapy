import { NextRequest, NextResponse } from 'next/server';

import { usageDbConnect } from '@lib/mongoose/dbConnect';
import Usage from '@lib/mongoose/models/Usage';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

export async function GET(_req: NextRequest, { params }: Context) {
  const { uid } = params;

  try {
    await usageDbConnect();

    const userUsageDoc = await Usage.findOne({ uid });

    // previous usage data
    const prevUsageToday = userUsageDoc
      ? userUsageDoc.get('lastDayMessages')
      : 1;
    const prevUsageTotal = userUsageDoc ? userUsageDoc.get('totalMessages') : 1;

    return new NextResponse(
      JSON.stringify({
        lastDayMessages: prevUsageToday,
        totalMessages: prevUsageTotal,
      }),
      { status: 200 },
    );
  } catch (err: unknown) {
    return new NextResponse(JSON.stringify({ error: err }), { status: 401 });
  }
}

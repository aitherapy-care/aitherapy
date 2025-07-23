import { NextRequest } from 'next/server';

import { getAuthenticatedUser } from '@lib/authUtils';
import { dbConnect } from '@lib/mongoose/dbConnect';
import Summary from '@lib/mongoose/models/Summary';

type Params = {
  uid: string;
};

type Context = {
  params: Params;
};

export async function GET(req: NextRequest, { params }: Context) {
  const { uid } = params;

  const user = await getAuthenticatedUser(req, uid);

  if (!user?.token) {
    return new Response(JSON.stringify('Access denied'), { status: 401 });
  }

  try {
    await dbConnect();
    const userHistoryDoc = await Summary.findOne({ uid }).exec();
    const userHistory = userHistoryDoc?.get('summary');

    return new Response(JSON.stringify({ userHistory }), { status: 200 });
  } catch (err: unknown) {
    return new Response(JSON.stringify('Access denied'), { status: 401 });
  }
}

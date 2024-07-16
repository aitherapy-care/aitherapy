import { NextRequest, NextResponse } from 'next/server';

import { createUserWithEmail } from '@lib/firebase/admin/auth';

export async function POST(req: NextRequest) {
  const headers = req.headers;

  const body = await req.json();
  const token = await createUserWithEmail(body.email);

  return NextResponse.json(
    { signinToken: token },
    {
      headers,
      status: 200,
    },
  );
}

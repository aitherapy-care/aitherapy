import { NextRequest, NextResponse } from 'next/server';

import { setUserPassword } from '@lib/firebase/admin/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, password } = body;
    const token = await setUserPassword(userId, password);

    console.log('token in route', token)

    return new NextResponse(JSON.stringify({ signinToken: token }));
  } catch (error) {
    return new NextResponse(JSON.stringify({
      error,
    }), {
      status: 409,
    });
  }
}

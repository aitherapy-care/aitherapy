import { NextRequest, NextResponse } from 'next/server';

import { createUserWithEmail } from '@lib/firebase/admin/auth';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;
    const token = await createUserWithEmail(email);

    return new NextResponse(JSON.stringify({ signinToken: token }));
  } catch (error) {
    return new NextResponse(
      JSON.stringify({
        error,
      }),
      {
        status: 409,
      },
    );
  }
}

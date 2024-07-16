import { NextRequest, NextResponse } from 'next/server';

import { createUserWithEmail } from '@lib/firebase/admin/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = await createUserWithEmail(body.email);

    return NextResponse.json({ signinToken: token });
  } catch (error) {
    return NextResponse.json(
      {
        error,
      },
      {
        status: 409,
      },
    );
  }
}

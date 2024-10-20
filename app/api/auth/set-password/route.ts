import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

import { setUserPassword } from '@lib/firebase/admin/auth';
import { setUserDocumentFromAdmin } from '@lib/firebase/admin/firestore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, userId, password } = body;

    const token = await setUserPassword(userId, password);
    await setUserDocumentFromAdmin(userId, { name });

    return new NextResponse(JSON.stringify({ signinToken: token }));
  } catch (error) {
    return new NextResponse(
      JSON.stringify({
        error,
      }),
      {
        status: 401,
      },
    );
  }
}

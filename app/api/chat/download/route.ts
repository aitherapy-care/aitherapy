import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const threadId = searchParams.get('threadId');
  const userName = searchParams.get('userName') || 'User';
  const userLocale = searchParams.get('userLocale');

  if (!threadId) {
    return new Response('Thread ID is required', { status: 400 });
  }

  const convexBaseUrl = process.env.NEXT_PUBLIC_CONVEX_URL?.replace(
    '.convex.cloud',
    '.convex.site',
  ).replace(/\/$/, '');

  const response = await fetch(
    `${convexBaseUrl}/download_thread?threadId=${threadId}&userName=${encodeURIComponent(userName)}&userLocale=${userLocale}`,
  );

  if (!response.ok) return new Response('Download failed', { status: 500 });

  const text = await response.text();

  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Disposition': `attachment; filename="faye_conversation_history.txt"`,
    },
  });
}

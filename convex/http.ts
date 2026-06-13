import { httpRouter } from 'convex/server';

import { internal } from './_generated/api';
import { httpAction } from './_generated/server';

const http = httpRouter();

http.route({
  path: '/download_thread',
  method: 'GET',
  handler: httpAction(async (ctx, request) => {
    const url = new URL(request.url);
    const threadId = url.searchParams.get('threadId');
    const userName = url.searchParams.get('userName') || 'User';
    const userLocale = url.searchParams.get('userLocale') || 'en-US';

    if (!threadId) return new Response('Missing threadId', { status: 400 });

    const messages = await ctx.runAction(internal.v4.chat.getAllMessages, {
      threadId,
    });

    const textContent = messages
      .filter(
        msg => msg.message.role !== 'system' && !msg?.text?.includes('greet me'),
      )
      .map((msg: any) => {
        const timestamp = new Date(msg._creationTime).toLocaleString(
          userLocale,
          { day: '2-digit', month: 'long', year: 'numeric', second: '2-digit', minute: '2-digit', hour: '2-digit' },
        );
        const displayName = msg.message.role === 'user' ? userName : 'Faye';
        const text = msg.text;

        return `[${timestamp}] ${displayName}:\n${text}\n\n${'-'.repeat(50)}`;
      })
      .join('\n\n');

    return new Response(textContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': `attachment; filename="faye_conversation_history.txt"`,
      },
    });
  }),
});

export default http;

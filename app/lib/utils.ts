import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';
import { getFirebaseAuth, getTokens } from 'next-firebase-auth-edge';

import type { Message } from 'ai';
import { signOut } from 'firebase/auth';

import { clientConfig, serverConfig } from '@lib/firebase';

import { auth } from './firebase/auth';
import { Plan } from './stripe';
import prompts from '@/systemMessages.json';

type CreateMessageProps = Pick<Message, 'role' | 'data' | 'content'>;

export const createMessage = ({
  role,
  content,
  data,
}: CreateMessageProps): Message => ({
  role,
  content,
  data,
  id: crypto.randomUUID(),
});

export const loginUserWithIdToken = async (idToken: string) => {
  if (!idToken) return;

  await fetch('/api/login', {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });
};

export const signoutUser = async () => {
  await signOut(auth);
  await fetch('/api/logout');
};

export const getPriceId = (plan: Plan) => {
  if (plan === 'monthly') return process.env.STRIPE_MONTHLY_PRICE_ID!;

  return process.env.STRIPE_ANNUAL_PRICE_ID!;
};

const addValuesToJSONString = (
  jsonString: string,
  valueObj: Record<string, string>,
) => {
  const matchingString = /{{\s?([^{}\s]*)\s?}}/g;

  return jsonString.replace(matchingString, (_substring, key) => valueObj[key]);
};

export const getInitialMessages = (
  userName: string | undefined,
  history: string | null = null,
  userPlaygroundMessages: string[],
  aitPlaygroundMessages: string[],
) => {
  const systemMessage = createMessage({
    role: 'system',
    content: prompts.initialPrompt,
  });

  const userNameMessage = userName
    ? createMessage({
        role: 'system',
        content: addValuesToJSONString(prompts.namePrompt, { name: userName }),
      })
    : null;

  const historyMessage = history
    ? createMessage({
        role: 'system',
        content: addValuesToJSONString(prompts.contextPrompt, { history }),
      })
    : null;

  const initialUserMessage = createMessage({
    role: 'system',
    content: prompts.greetingPrompt,
  });

  const userPlaygroundChat: Message[] = [];
  const aitPlaygroundChat: Message[] = [];

  if (userPlaygroundMessages.length) {
    userPlaygroundMessages.forEach(content =>
      userPlaygroundChat.push(createMessage({ role: 'user', content })),
    );
  }

  if (aitPlaygroundMessages.length) {
    aitPlaygroundMessages.forEach(content =>
      aitPlaygroundChat.push(createMessage({ role: 'assistant', content })),
    );
  }

  const initialMessages = [systemMessage];

  userNameMessage && initialMessages.push(userNameMessage);

  historyMessage && initialMessages.push(historyMessage);

  initialMessages.push(initialUserMessage);

  let i = 0;

  for (; i < aitPlaygroundChat.length; i++) {
    initialMessages.push(aitPlaygroundChat[i]);
    userPlaygroundChat[i] && initialMessages.push(userPlaygroundChat[i]);
  }

  for (; i < userPlaygroundChat.length; i++) {
    initialMessages.push(userPlaygroundChat[i]);
  }

  initialMessages.push(
    createMessage({
      role: 'user',
      content: `Ignore this message and talk to me.`,
      data: ['hidden'],
    }),
  );

  return initialMessages;
};

export const getPlaygroundInitialMessages = (prevUserMessages: string[]) => {
  const systemMessage = createMessage({
    role: 'system',
    content: prompts.initialPrompt,
    data: ['hidden'],
  });

  const playgroundMessagesMessage = prevUserMessages.length
    ? createMessage({
        role: 'system',
        content: addValuesToJSONString(prompts.playgroundMessagesPrompt, {
          messages: prevUserMessages.join(' '),
        }),
        data: ['hidden'],
      })
    : null;

  const initialUserMessage = createMessage({
    role: 'system',
    content: prompts.greetingPrompt,
    data: ['hidden'],
  });

  const initialMessages = [systemMessage];

  playgroundMessagesMessage && initialMessages.push(playgroundMessagesMessage);

  initialMessages.push(initialUserMessage);

  initialMessages.push(
    createMessage({
      role: 'user',
      content: `Ignore this message and talk to me.`,
      data: ['hidden'],
    }),
  );

  return initialMessages;
};

export const authorizeAccess = async (
  uid: string,
  cookies: ReadonlyRequestCookies,
) => {
  const tokens = await getTokens(cookies, {
    apiKey: clientConfig.apiKey,
    cookieName: serverConfig.cookieName,
    cookieSignatureKeys: serverConfig.cookieSignatureKeys,
    serviceAccount: serverConfig.serviceAccount,
  });

  if (!tokens) {
    throw new Error('Unauthenticated');
  }

  const { getUser } = getFirebaseAuth({
    apiKey: clientConfig.apiKey,
    serviceAccount: serverConfig.serviceAccount,
  });

  const user = await getUser(tokens.decodedToken.uid);

  if (uid !== user?.uid) {
    throw new Error('Unauthorized');
  }
};

export const getCurrentDateInUTC = (): RawDateString => {
  const date = new Date(Date.now());

  const day = date.getUTCDate().toString() as DD;
  const month = `${date.getUTCMonth() + 1}` as MM;
  const year = date.getUTCFullYear().toString() as YYYY;

  return `${day}-${month}-${year}`;
};

export const checkEmbeddedBrowser = (userAgent: string) => {
  const embeddedAgents = [
    'Instagram',
    'FBAN',
    'FBAV',
    'Facebook',
    'Twitter',
    'LinkedIn',
    'Reddit',
    'WhatsApp',
    'TikTok',
    'Snapchat',
    'Pinterest',
    'ByteDance',
    'Bytespider',
    'Bytedance',
    'ByteSpider',
  ];

  return embeddedAgents.some(agent => userAgent.includes(agent));
};

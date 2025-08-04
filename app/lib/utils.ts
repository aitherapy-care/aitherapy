import type { Message } from 'ai';
import { signOut } from 'firebase/auth';

import { auth } from './firebase/auth';
import { Plan } from './stripe';
import { prompts } from '@/prompts';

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

export const addValuesToJSONString = (
  jsonString: string,
  valueObj: Record<string, string>,
) => {
  const matchingString = /{{\s?([^{}\s]*)\s?}}/g;

  return jsonString.replace(matchingString, (_substring, key) => valueObj[key]);
};

export const getPlaygroundSystemMessages = () => {
  const systemMessage = createMessage({
    role: 'system',
    content: prompts.initialPrompt,
    data: ['hidden'],
  });

  const initialUserMessage = createMessage({
    role: 'system',
    content: prompts.greetingPrompt,
    data: ['hidden'],
  });

  const systemMessages = [systemMessage, initialUserMessage];

  return systemMessages;
};

export const getInitialMessages = (
  userPlaygroundMessages: string[],
  aitPlaygroundMessages: string[],
) => {
  const initialMessages = [];

  const userPlaygroundChat: Message[] = [];
  const aitPlaygroundChat: Message[] = [];

  userPlaygroundMessages.forEach((content: string) =>
    userPlaygroundChat.push(createMessage({ role: 'user', content })),
  );

  aitPlaygroundMessages.forEach((content: string) =>
    aitPlaygroundChat.push(createMessage({ role: 'assistant', content })),
  );

  let i = 0;

  // add Aitherapy & user playground messages to message list
  for (; i < aitPlaygroundChat.length; i++) {
    initialMessages.push(aitPlaygroundChat[i]);
    userPlaygroundChat[i] && initialMessages.push(userPlaygroundChat[i]);
  }

  // if for some reason user has more messages than Aitherapy, add remaining user messages too
  for (; i < userPlaygroundChat.length; i++) {
    initialMessages.push(userPlaygroundChat[i]);
  }

  return initialMessages;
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

export function formatDate(date: Date): string {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const inputDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );

  const diffTime = today.getTime() - inputDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  const dayNames = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Yesterday';
  } else if (diffDays >= 2 && diffDays <= 6) {
    const dayName = dayNames[inputDate.getDay()];
    return `${dayName}`;
  } else {
    const day = inputDate.getDate().toString();
    const month = monthNames[inputDate.getMonth()];
    const year = inputDate.getFullYear();
    return `${day} ${month} ${year}`;
  }
}

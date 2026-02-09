import FingerprintJS from '@fingerprintjs/fingerprintjs';
import { signOut } from 'firebase/auth';

import { auth } from './firebase/auth';

const clearFirebaseClientState = async () => {
  try {
    await signoutUser();
  } catch {}

  localStorage.removeItem('firebase:previous_websocket_failure');
  localStorage.removeItem('firebase:host:');

  if ('indexedDB' in window) {
    indexedDB
      .databases()
      .then(dbs => dbs.forEach(db => indexedDB.deleteDatabase(db.name || '')));
  }
};

const getServerSessionExists = async (idToken: string) => {
  try {
    const res = await fetch('/api/refresh-token', {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });
    return res.ok;
  } catch {
    return false;
  }
};

export const loginUserWithIdToken = async (idToken: string) => {
  if (!idToken) return;

  const attemptLogin = async () =>
    fetch('/api/login', {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

  let res = await attemptLogin();

  await new Promise(r => setTimeout(r, 300));

  const hasSession = await getServerSessionExists(idToken);

  if (res.ok && hasSession) return;

  console.warn('Auth session corrupted, performing client reset…');

  await clearFirebaseClientState();

  await new Promise(r => setTimeout(r, 300));

  res = await attemptLogin();

  if (!res.ok) {
    console.error('Login failed after recovery attempt');
    throw new Error('Authentication failed');
  }
};

export const signoutUser = async () => {
  await signOut(auth);
  await fetch('/api/logout');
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

export async function getUserFingerprint() {
  const fingerprint = await FingerprintJS.load();
  const { visitorId } = await fingerprint.get();

  return visitorId;
}

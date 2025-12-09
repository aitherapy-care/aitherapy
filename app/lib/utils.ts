import FingerprintJS from '@fingerprintjs/fingerprintjs';
import { signOut } from 'firebase/auth';

import { auth } from './firebase/auth';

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

export function splitHtmlBySentence(html: string): string[] {
  const container = document.createElement('div');
  container.innerHTML = html;

  const result: string[] = [];

  // Sentence regex with spacing preservation
  const SENTENCE_REGEX = /[^.!?]+[.!?]*\s*/g;

  // Process each paragraph individually
  container.querySelectorAll('p').forEach(p => {
    const innerHtml = p.innerHTML;

    // Temporary container to inspect inline nodes
    const temp = document.createElement('div');
    temp.innerHTML = innerHtml;

    let currentSentenceParts: string[] = [];

    function processNode(node: Node) {
      // TEXT NODE → split sentences
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent || '';
        const parts = text.match(SENTENCE_REGEX);

        if (!parts) return;

        for (const part of parts) {
          const trimmed = part.trim();
          if (!trimmed) continue;

          // If we already accumulated text, this forms a new full sentence
          if (currentSentenceParts.length) {
            result.push(`<p>${currentSentenceParts.join('')}</p>`);
            currentSentenceParts = [];
          }

          // Start a new sentence
          currentSentenceParts.push(part);
        }

        return;
      }

      // ELEMENT NODE → keep inline tags intact
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;

        // Open tag
        currentSentenceParts.push(
          `<${el.tagName.toLowerCase()}${[...el.attributes]
            .map(a => ` ${a.name}="${a.value}"`)
            .join('')}>`,
        );

        // Recurse inside
        el.childNodes.forEach(processNode);

        // Close tag
        currentSentenceParts.push(`</${el.tagName.toLowerCase()}>`);
      }
    }

    temp.childNodes.forEach(processNode);

    if (currentSentenceParts.length) {
      result.push(`<p>${currentSentenceParts.join('').trim()}</p>`);
    }
  });

  return result.filter(p => p !== '<p></p>');
}

'use client';

import { useEffect, useState } from 'react';

export default function useEmbeddedBrowsers() {
  const [userAgent, setUserAgent] = useState<string>('');

  useEffect(() => {
    setUserAgent(navigator.userAgent);
  }, []);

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
  ];

  return {
    isEmbeddedBrowser: embeddedAgents.some(agent => userAgent.includes(agent)),
  };
}

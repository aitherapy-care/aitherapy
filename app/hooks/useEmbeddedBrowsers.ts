export default function useEmbeddedBrowsers(userAgent: string) {
  const embeddedAgents = [
    'Instagram',
    'FBAN',
    'FBAV',
    'Twitter',
    'LinkedIn',
    'Reddit',
    'WhatsApp',
    'TikTok',
    'Snapchat',
    'Pinteres',
  ];

  return {
    isEmbeddedBrowser: embeddedAgents.some(agent => userAgent.includes(agent)),
  };
}

import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://aitherapy.care',
    },
    {
      url: 'https://aitherapy.care/about-ai-therapy',
    },
    {
      url: 'https://aitherapy.care/pricing-ai-therapy',
    },
    {
      url: 'https://aitherapy.care/ai-therapy-blog',
    },
    {
      url: 'https://blog.aitherapy.care',
    },
    {
      url: 'https://aitherapy.care/privacy-policy',
    },
    {
      url: 'https://aitherapy.care/terms-and-conditions',
    },
    {
      url: 'https://www.aitherapy.care/aitherapy-vs-betterhelp',
    },
    {
      url: 'https://www.aitherapy.care/aitherapy-vs-chatgpt',
    },
  ];
}

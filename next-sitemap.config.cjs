const typesOfTherapy = require('./app/(pages)/(seo)/types-of-therapy/therapyTypes.json');
const howAitherapyHelps = require('./app/(pages)/(seo)/how-aitherapy-helps/howAitherapyHelps.json');
const locations = require('./app/lib/locations.js');

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://talktofayeai.com',
  outDir: './public',
  priority: 0.2,
  changefreq: 'yearly',

  async additionalPaths() {
    const typesOfTherapyPaths = typesOfTherapy.categories
      .map(category => {
        return category.types.map(type => ({
          loc: `/types-of-therapy/${type.slug}`,
          lastmod: new Date().toISOString(),
          changefreq: 'yearly',
          priority: 0.8,
        }));
      })
      .flat();

    const howAitherapyHelpsPaths = Object.keys(howAitherapyHelps)
      .map(category => {
        return howAitherapyHelps[category].map(article => ({
          loc: `/how-aitherapy-helps/${article.slug}`,
          lastmod: new Date().toISOString(),
          changefreq: 'yearly',
          priority: 0.8,
        }));
      })
      .flat();

    const locationPaths = locations.map(location => {
      return {
        loc: `/affordable-therapy-alternative/${location}`,
        lastmod: new Date().toISOString(),
        changefreq: 'yearly',
        priority: 0.8,
      };
    });

    const staticPaths = [
      {
        loc: '/',
        changefreq: 'monthly',
        priority: 1,
      },
      {
        loc: '/about',
        changefreq: 'yearly',
        priority: 0.4,
      },
      {
        loc: '/pricing',
        changefreq: 'yearly',
        priority: 0.4,
      },
      {
        loc: '/ai-therapy-blog',
        changefreq: 'yearly',
        priority: 0.4,
      },
      {
        loc: 'https://blog.aitherapy.care',
        changefreq: 'weekly',
        priority: 0.8,
      },
      {
        loc: '/privacy-policy',
        changefreq: 'yearly',
        priority: 0.4,
      },
      {
        loc: '/terms-and-conditions',
        changefreq: 'yearly',
        priority: 0.4,
      },
      {
        loc: '/types-of-therapy',
        changefreq: 'monthly',
        priority: 0.8,
      },
      {
        loc: '/lgbtq-friendly-online-support',
        changefreq: 'monthly',
        priority: 0.4,
      },
      {
        loc: '/eating-disorder-symptoms-causes-treatment',
        changefreq: 'monthly',
        priority: 0.4,
      },
      {
        loc: '/anonymous-free-self-care-chat-24-7',
        changefreq: 'monthly',
        priority: 0.4,
      },
      {
        loc: '/free-cbt-worksheets',
        changefreq: 'monthly',
        priority: 0.4,
      },
    ];

    return [
      ...staticPaths,
      ...typesOfTherapyPaths,
      ...howAitherapyHelpsPaths,
      ...locationPaths,
    ];
  },
};

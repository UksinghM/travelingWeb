// next.config.js  ← NOT .mjs
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'png.pngtree.com',
      },
      {
        protocol: 'https',
        hostname: 'tse1.mm.bing.net',
      },
    ],
  },
};
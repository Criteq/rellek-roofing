/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages that were merged into others. Old links keep working.
  async redirects() {
    return [
      { source: '/services', destination: '/#services', permanent: false },
      { source: '/credentials', destination: '/about#credentials', permanent: false },
      { source: '/reviews', destination: '/projects#reviews', permanent: false },
    ];
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'reactnative.dev',
      },
    ],
  },
};

export default nextConfig;

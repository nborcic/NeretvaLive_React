/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.met.no',
        pathname: '/weatherapi/**',
      },
    ],
  },
}

export default nextConfig

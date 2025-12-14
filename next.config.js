/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Configure for Vercel deployment
  output: 'standalone',
}

module.exports = nextConfig

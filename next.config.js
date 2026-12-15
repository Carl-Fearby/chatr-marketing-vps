/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  devIndicators: false,
  images: { unoptimized: process.env.NODE_ENV === 'production' },
}

module.exports = nextConfig

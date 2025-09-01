/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  env: {
    UPSTAGE_API_KEY: process.env.UPSTAGE_API_KEY,
  },
}

module.exports = nextConfig
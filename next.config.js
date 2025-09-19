/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['stackblitz.com'],
    unoptimized: true
  },
  trailingSlash: false,
  // Remove output: 'export' for development
}

module.exports = nextConfig
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allows production builds into a separate folder while `next dev` is running.
  distDir: process.env.NEXT_DIST_DIR || '.next',
}

module.exports = nextConfig

/**
 * next.config.mjs
 * Purpose: Next.js 14 configuration.
 * Enables strict mode, transpiles WebGL dependencies, and configures remote patterns
 * for Supabase storage, GitHub raw content, and project screenshot CDNs.
 */
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  images: {
    remotePatterns: [
      // Supabase storage (activate when backend is connected)
      { protocol: 'https', hostname: '**.supabase.co' },
      // GitHub raw content & user uploads
      { protocol: 'https', hostname: 'raw.githubusercontent.com' },
      { protocol: 'https', hostname: 'user-images.githubusercontent.com' },
      { protocol: 'https', hostname: 'github.com' },
      { protocol: 'https', hostname: 'camo.githubusercontent.com' },
      // General image CDNs for project screenshots
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'opengraph.githubassets.com' },
    ],
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Product images are arbitrary URLs pasted by the admin, so we use plain
  // <img> tags (not next/image) and don't need a remote-host allowlist.
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
};

export default nextConfig;

import type { NextConfig } from "next";

// Static files in /public are not fingerprinted, so Next's default is "revalidate every time".
// These folders rarely change: let browsers/CDN keep them a week and refresh quietly in the background.
const longCache = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }];

// No `images` config on purpose: the site uses plain <img> tags (no next/image optimizer), because
// the optimizer counts against the hosting free tier. Uploads are compressed in the admin instead.
const nextConfig: NextConfig = {
  redirects: async () => [
    { source: "/career", destination: "/careers", permanent: true },
    // Booking now lives on the Contact page.
    { source: "/book", destination: "/contact#book", permanent: true },
  ],
  headers: async () => [
    { source: "/grinscreen/:path*", headers: longCache },
    { source: "/statics/:path*", headers: longCache },
    { source: "/clients/:path*", headers: longCache },
    { source: "/client-whites/:path*", headers: longCache },
    { source: "/client-transparent/:path*", headers: longCache },
    { source: "/reels/:path*", headers: longCache },
  ],
};

export default nextConfig;

import type { NextConfig } from "next";

// No `images` config on purpose: the site uses plain <img> tags (no next/image optimizer), because
// the optimizer counts against the hosting free tier. Uploads are compressed in the admin instead.
const nextConfig: NextConfig = {
  redirects: async () => [
    { source: "/career", destination: "/careers", permanent: true },
    // Booking now lives on the Contact page.
    { source: "/book", destination: "/contact#book", permanent: true },
  ],
};

export default nextConfig;

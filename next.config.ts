import type { NextConfig } from "next"
import createNextIntlPlugin from 'next-intl/plugin';



const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ["geist"],
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.simpleicons.org',
        pathname: '/**',
      },
    ],
    // Required to serve SVGs from CDN
    dangerouslyAllowSVG: true,
    unoptimized: true, // SVGs are not optimized by Next.js, so skip optimization
  },
}


 
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);

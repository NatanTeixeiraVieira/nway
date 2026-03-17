import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [new URL(`${process.env.NEXT_PUBLIC_STORAGE_BASE_URL}/**`)],
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);

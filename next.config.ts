import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";
import { securityHeaders } from './src/config/security';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 95]
  },
  // The old CV file was linked from job applications
  redirects: async () => [
    { source: '/CV%20English%20-%20Vinicius%20Trevisan.pdf', destination: '/cv/CV-Vinicius-Trevisan-EN.pdf', permanent: true },
  ],
  headers: async () => [
    {
      source: '/:path*',
      headers: securityHeaders,
    },
  ],
  poweredByHeader: false,
};

export default withNextIntl(nextConfig);

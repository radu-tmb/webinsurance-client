import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@e30alex/insuretech-insurance-core-client',
    '@e30alex/insuretech-insurance-forms-antd',
  ],
  /* config options here */
  env: {
    CLIENT_API_NEST_URL: process.env.CLIENT_API_NEST_URL,
    FRONTEND_API_KEY: process.env.FRONTEND_API_KEY,
    ANTD_INPUT_STYLE: process.env.ANTD_INPUT_STYLE,
  },
  sassOptions: {
    silenceDeprecations: ['legacy-js-api'],
    implementation: 'sass',
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3.eu-central-1.amazonaws.com',
      },
    ],
  },
};

export default nextConfig;

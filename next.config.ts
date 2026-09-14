import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@e30alex/insuretech-insurance-core-client', '@e30alex/insuretech-insurance-forms-antd'],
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
};

export default nextConfig;

import path from 'path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@e30alex/insuretech-insurance-core-client',
    '@e30alex/insuretech-insurance-forms-antd',
  ],
  // Keep yarn-linked packages on their node_modules path. Following the symlink
  // makes Next compile them as app source and reject the client/server split.
  // The alias stops forms-antd from loading a second copy of core, which breaks AuthProvider.
  webpack: (config, { isServer }) => {
    config.resolve.symlinks = false;
    config.resolve.alias = {
      ...config.resolve.alias,
      '@e30alex/insuretech-insurance-core-client': path.resolve(
        __dirname,
        'node_modules/@e30alex/insuretech-insurance-core-client/src',
      ),
    };

    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        'react$': path.resolve(__dirname, 'node_modules/react'),
        'react-dom$': path.resolve(__dirname, 'node_modules/react-dom'),
        'react/jsx-runtime': path.resolve(__dirname, 'node_modules/react/jsx-runtime'),
        'react/jsx-dev-runtime': path.resolve(__dirname, 'node_modules/react/jsx-dev-runtime'),
        '@tanstack/react-query$': path.resolve(__dirname, 'node_modules/@tanstack/react-query'),
        'react-redux$': path.resolve(__dirname, 'node_modules/react-redux'),
      };
    }

    // Linked packages live under node_modules via symlinks. Next ignores that
    // folder, so edits in core-client do not refresh until the server restarts.
    config.watchOptions = {
      ...config.watchOptions,
      followSymlinks: true,
      ignored:
        /(?:^|\/)(\.git|\.next)(?:\/|$)|(?:^|\/)node_modules\/(?!@e30alex\/)/,
    };
    config.snapshot = {
      ...config.snapshot,
      managedPaths: [/^(.+?[\\/]node_modules[\\/])(?!@e30alex[\\/])/],
    };

    return config;
  },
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

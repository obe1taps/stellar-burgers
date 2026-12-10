import type { StorybookConfig } from '@storybook/react-webpack5';
import { fileURLToPath } from 'node:url';

const fromProject = (path: string) =>
  fileURLToPath(new URL(`../${path}`, import.meta.url));

const config: StorybookConfig = {
  stories: ['../src/stories/*.mdx', '../src/stories/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-webpack5-compiler-babel'],
  framework: '@storybook/react-webpack5',
  env: (environment) => ({
    ...environment,
    BURGER_MODE: 'api',
    BURGER_API_URL: '/api'
  }),
  webpackFinal: async (config) => {
    config.resolve ??= {};
    config.resolve.alias = {
      ...config.resolve.alias,
      '@pages': fromProject('src/pages'),
      '@components': fromProject('src/components'),
      '@ui': fromProject('src/components/ui'),
      '@ui-pages': fromProject('src/components/ui/pages'),
      '@utils-types': fromProject('src/utils/types'),
      '@api': fromProject('src/utils/burger-api.ts')
    };
    config.module?.rules?.push({
      test: /\.module\.css$/i,
      include: fromProject('src'),
      use: [
        'style-loader',
        {
          loader: 'css-loader',
          options: {
            modules: { namedExport: false, exportLocalsConvention: 'as-is' }
          }
        }
      ]
    });
    for (const rule of config.module?.rules ?? []) {
      if (
        rule &&
        typeof rule === 'object' &&
        String(rule.test) === String(/\.css$/)
      ) {
        rule.exclude = /\.module\.css$/i;
      }
    }
    return config;
  }
};

export default config;

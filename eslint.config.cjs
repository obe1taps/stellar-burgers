const parser = require('@typescript-eslint/parser');
const typescript = require('@typescript-eslint/eslint-plugin');
const react = require('eslint-plugin-react');
const hooks = require('eslint-plugin-react-hooks');
const prettier = require('eslint-plugin-prettier/recommended');

module.exports = [
  {
    ignores: [
      'dist/**',
      'storybook-static/**',
      'test-results/**',
      'playwright-report/**'
    ]
  },
  {
    ...prettier,
    files: ['**/*.{js,ts,tsx}'],
    languageOptions: {
      parser,
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    plugins: {
      ...prettier.plugins,
      '@typescript-eslint': typescript,
      react,
      'react-hooks': hooks
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...prettier.rules,
      'arrow-body-style': 'off',
      'prettier/prettier': 'warn',
      'use-isnan': ['error', { enforceForSwitchCase: true }],
      'react/void-dom-elements-no-children': 'warn',
      'react/no-unsafe': 'warn',
      'react/no-unused-state': 'warn',
      'react/self-closing-comp': 'warn',
      'react/jsx-key': 'warn',
      'react/jsx-max-depth': ['warn', { max: 8 }],
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn'
    }
  }
];

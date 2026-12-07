import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  globalIgnores(['build/', 'coverage/']),

  // Browser app code.
  {
    files: ['src/**/*.{js,jsx}'],
    extends: [js.configs.recommended, reactRefresh.configs.vite],
    plugins: { 'react-hooks': reactHooks },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // The two hook rules CRA's react-app config enforced. The plugin's newer
      // React Compiler rules are deliberately not enabled.
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      // Same options as CRA's react-app config: unused function parameters are
      // allowed (components destructure props just to keep them off the DOM).
      // `import React` is unused under the automatic JSX runtime but harmless.
      'no-unused-vars': ['error', { args: 'none', ignoreRestSiblings: true, varsIgnorePattern: '^React$' }],
    },
  },

  // Tests run in Vitest (globals: true) under Node with jsdom.
  {
    files: ['src/**/*.test.{js,jsx}', 'src/setupTests.js'],
    languageOptions: { globals: { ...globals.vitest, ...globals.node } },
    rules: { 'react-refresh/only-export-components': 'off' },
  },

  // Node tooling: ESM configs and CommonJS scripts.
  {
    files: ['*.config.mjs'],
    extends: [js.configs.recommended],
    languageOptions: { sourceType: 'module', globals: globals.node },
  },
  {
    files: ['scripts/**/*.js', 'postcss.config.js', 'tailwind.config.js'],
    extends: [js.configs.recommended],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
]);

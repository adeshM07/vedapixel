import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    plugins: { react },
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      // Count JSX usage (<motion.div>, <Footer />) so unused-vars is accurate,
      // and fail on JSX tags that are not defined/imported (e.g. a missing <Helmet> import).
      'react/jsx-uses-vars': 'error',
      'react/jsx-no-undef': 'error',
      'react/jsx-key': 'error',
      'react/jsx-no-duplicate-props': 'error',
      // No more blanket exemption for capitalised names: unused imports are real.
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    // TypeScript sources (new code): type-aware parsing + recommended TS rules.
    files: ['**/*.{ts,tsx}'],
    plugins: { react },
    extends: [tseslint.configs.recommended, reactHooks.configs['recommended-latest']],
    languageOptions: { globals: globals.browser },
    rules: {
      'react/jsx-uses-vars': 'error',
      'react/jsx-no-undef': 'off', // handled by the TypeScript compiler
      'react/jsx-key': 'error',
      'react/jsx-no-duplicate-props': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    // The team section in features/home/Body.tsx is intentionally left untouched for now
    // (unused avatar imports / disabled-state setter). Exempt exactly those names.
    files: ['src/features/home/Body.tsx'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^(adesh|susmita|shruti|setIsDisabled)$' },
      ],
    },
  },
])

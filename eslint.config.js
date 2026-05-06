// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@entities/*',
                '@/entities/*',
                '@features/*',
                '@/features/*',
                '@widgets/*',
                '@/widgets/*',
                '@pages/*',
                '@/pages/*',
              ],
              message:
                'FSD: shared es la capa mas baja y no puede importar entities, features, widgets ni pages.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/entities/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@features/*',
                '@/features/*',
                '@widgets/*',
                '@/widgets/*',
                '@pages/*',
                '@/pages/*',
              ],
              message:
                'FSD: entities solo puede depender de shared, no de features, widgets ni pages.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@widgets/*', '@/widgets/*', '@pages/*', '@/pages/*'],
              message:
                'FSD: features solo puede depender de entities y shared, no de widgets ni pages.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/widgets/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@pages/*', '@/pages/*'],
              message: 'FSD: widgets no puede depender de pages.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['app/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@shared/*',
                '@/shared/*',
                '@entities/*',
                '@/entities/*',
                '@features/*',
                '@/features/*',
                '@widgets/*',
                '@/widgets/*',
              ],
              message:
                'FSD: las rutas de Expo Router deben entrar por pages y no importar capas internas directamente.',
            },
          ],
        },
      ],
    },
  },
]);

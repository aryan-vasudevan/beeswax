// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    ignores: ['dist/*'],
  },
  {
    // React Navigation's theme reaches the app through expo-router and looks
    // close enough to ours to use by mistake -- the auth screens did for a
    // while, and shipped seven pairs below WCAG AA (BWX-133). It carries six
    // colours; none of onAccent, textMuted, borderStrong, danger or success,
    // which are the ones with a contrast floor attached. Take @/theme.
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'expo-router',
              importNames: ['useTheme', 'ThemeProvider', 'DefaultTheme', 'DarkTheme'],
              message:
                "Import useTheme from '@/theme'. Only src/theme/provider.tsx may touch the navigation theme.",
            },
          ],
        },
      ],
    },
  },
  {
    // The adapter itself. It exists to translate hive tokens into the
    // navigation theme, so it has to hold both.
    files: ['src/theme/provider.tsx'],
    rules: { 'no-restricted-imports': 'off' },
  },
]);

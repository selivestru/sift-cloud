import { defineConfig } from 'vite-plus'

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: {
    semi: false,
    singleQuote: true,
    jsxSingleQuote: false,
    trailingComma: 'all',
    printWidth: 100,
    tabWidth: 2,
    useTabs: false,
    arrowParens: 'always',
    bracketSpacing: true,
    bracketSameLine: false,
    quoteProps: 'as-needed',
    endOfLine: 'lf',
    sortImports: true,
    sortPackageJson: true,
    ignorePatterns: [
      'apps/web/src/app/routeTree.gen.ts',
      'apps/api/src/generated/prisma',
      '.agents',
    ],
    overrides: [
      {
        files: ['apps/web/**'],
        options: {
          sortTailwindcss: true,
        },
      },
    ],
  },
  lint: {
    plugins: ['typescript', 'unicorn', 'vitest', 'oxc', 'import', 'promise'],
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: [
      'apps/web/src/app/routeTree.gen.ts',
      'apps/api/src/generated/prisma',
      '.agents',
    ],
    overrides: [
      {
        files: ['apps/web/**'],
        plugins: ['react', 'oxc', 'react-perf', 'typescript', 'unicorn', 'vitest'],
        rules: {
          'react/rules-of-hooks': 'error',
          'react/only-export-components': ['warn', { allowConstantExport: true }],
        },
      },
      {
        files: ['apps/web/src/routes/**'],
        plugins: ['react', 'react-perf'],
        rules: {
          'react/only-export-components': 'off',
        },
      },
      {
        plugins: ['node'],
        files: ['apps/api/**'],
        rules: {
          'typescript/no-explicit-any': 'off',
          'typescript/no-floating-promises': 'error',
        },
        env: {
          node: true,
        },
      },
    ],
  },
  run: {
    cache: true,
  },
})

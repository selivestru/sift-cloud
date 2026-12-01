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
    overrides: [
      {
        files: ['apps/web/**'],
<<<<<<< HEAD
        plugins: ['react', 'oxc', 'react-perf', 'typescript', 'unicorn', 'vitest'],
=======
        plugins: ['react', 'react-perf'],
>>>>>>> f8ddb6c (wip: add login form)
        rules: {
          'react/rules-of-hooks': 'error',
          'react/only-export-components': ['warn', { allowConstantExport: true }],
        },
      },
      {
        files: ['apps/web/src/routes/**'],
<<<<<<< HEAD
=======
        plugins: ['react', 'react-perf'],
>>>>>>> f8ddb6c (wip: add login form)
        rules: {
          'react/only-export-components': 'off',
        },
      },
      {
<<<<<<< HEAD
=======
        plugins: ['node'],
>>>>>>> f8ddb6c (wip: add login form)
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

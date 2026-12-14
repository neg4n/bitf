import { defineConfig } from 'oxlint'
import core from 'ultracite/oxlint/core'
import vitest from 'ultracite/oxlint/vitest'

// Ultracite sets its vitest rules in a test-file override, which wins over `rules` below.
const tests = {
  ...vitest,
  overrides: vitest.overrides.map(override => ({
    ...override,
    rules: {
      ...override.rules,
      // The suite checks every flag of a value in one test, so many tests hold more than five expects.
      'vitest/max-expects': 'off',
      // has(), hasAny() and isBitflag() return booleans. toBe(true) fails on any other truthy value.
      'vitest/prefer-to-be-truthy': 'off',
      'vitest/prefer-to-be-falsy': 'off',
    },
  })),
}

export default defineConfig({
  env: core.env,
  extends: [core, tests],
  ignorePatterns: core.ignorePatterns,
  rules: {
    'no-undef': 'error',
    // oxfmt sortImports orders whole import lines, not the names inside braces.
    'sort-imports': ['error', { ignoreCase: true, ignoreDeclarationSort: true }],
    // Overrides Ultracite's func-style: expression.
    'func-style': ['error', 'declaration', { allowArrowFunctions: true }],
    // A bit flag library: bitwise operators are the point, and `1 << 0` names bit 0.
    'no-bitwise': 'off',
    'oxc/bad-bitwise-operator': 'off',
    'unicorn/prefer-math-trunc': 'off',
  },
  overrides: [
    {
      // The published types keep their 1.0.x shape. As interfaces they would lose the implicit
      // index signature (no longer assignable to Record<string, unknown>), and property
      // signatures would check method parameters contravariantly.
      files: ['src/**'],
      rules: {
        'typescript/consistent-type-definitions': 'off',
        'typescript/method-signature-style': 'off',
        'typescript/no-explicit-any': 'off',
      },
    },
    {
      // The benchmarks run on Node and read process and global.gc.
      files: ['benchmark/**'],
      env: { node: true },
      rules: {
        // Benchmarks run one after another, so their timings do not overlap.
        'no-await-in-loop': 'off',
        complexity: 'off',
        // The entry points end in .catch(), and top-level await would not change what runs.
        'promise/prefer-await-to-callbacks': 'off',
        // json-flags.ts is the baseline bitf is measured against. Rewriting its loops and
        // its JSON round trip would change the numbers it produces.
        'unicorn/no-array-for-each': 'off',
        'unicorn/prefer-structured-clone': 'off',
      },
    },
    {
      // The README embeds this file. It reads top-down, like a request handler: the async
      // entry point first, its helpers below it.
      files: ['examples/**'],
      rules: { 'require-await': 'off', 'no-use-before-define': 'off' },
    },
  ],
})

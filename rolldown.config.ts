import type { RolldownOptions } from 'rolldown'
import { defineConfig } from 'rolldown'
import { dts } from 'rolldown-plugin-dts'

const shared = {
  input: 'src/index.ts',
  external: (id: string) => !id.startsWith('.') && !id.startsWith('/') && !id.includes('src/'),
  platform: 'neutral',
  tsconfig: './tsconfig.build.json',
  transform: { target: 'es2022' },
} satisfies RolldownOptions

export default defineConfig([
  {
    ...shared,
    output: [
      { file: 'dist/index.esm.js', format: 'esm', sourcemap: true },
      {
        file: 'dist/index.cjs',
        format: 'cjs',
        sourcemap: true,
        exports: 'auto',
        strict: true,
        generatedCode: { symbols: false },
      },
    ],
  },
  {
    ...shared,
    output: {
      file: 'dist/index.esm.min.js',
      format: 'esm',
      sourcemap: true,
      minify: { mangleProps: { include: /^_/u } },
    },
  },
  {
    ...shared,
    // The declarations start with the `type-fest` import. The banner must stay directly above it,
    // so that projects without `type-fest` do not get TS2307.
    output: { dir: 'dist', banner: '// @ts-ignore' },
    plugins: [dts({ dtsOnly: true, sourcemap: false, tsconfig: './tsconfig.build.json' })],
  },
])

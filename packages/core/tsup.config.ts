import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: {
    compilerOptions: {
      composite: false,
      paths: {}
    }
  },
  sourcemap: true,
  clean: true,
  target: 'es2020',
  outDir: 'dist',
  external: ['@agentx/logger']
})

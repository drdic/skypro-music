import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

function normalizeDrive(path) {
  return path.charAt(0).toUpperCase() + path.slice(1)
}

const root = normalizeDrive(process.cwd())

export default defineConfig({
  root,
  plugins: [vue()],
  resolve: {
    alias: {
      '~': resolve(root, 'app'),
      '@': resolve(root, 'app'),
    },
  },
  define: {
    __APP_BASE_URL__: JSON.stringify('/'),
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    include: ['tests/**/*.spec.js'],
    coverage: {
      provider: 'istanbul',
      include: ['app/utils/formatDuration.js', 'app/utils/publicPath.js', 'app/utils/tracks.js'],
      reporter: ['text', 'html'],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 100,
        statements: 100,
      },
    },
  },
})

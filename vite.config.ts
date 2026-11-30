import { defineConfig } from 'vitest/config';

// VERCEL_ENV ve VERCEL_GIT_COMMIT_SHA, Vercel'in build sırasında
// otomatik tanımladığı ortam değişkenleridir. Lokal'de "local" / "dev" görünür.
export default defineConfig({
  define: {
    __APP_ENV__: JSON.stringify(process.env.VERCEL_ENV ?? 'local'),
    __COMMIT_SHA__: JSON.stringify(
      process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.GITHUB_SHA ?? 'dev',
    ),
  },
  test: {
    environment: 'node',
  },
});

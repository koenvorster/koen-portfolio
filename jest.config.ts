import type { Config } from 'jest';
import nextJest from 'next/jest.js';

const createJestConfig = nextJest({ dir: './' });

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(@vercel/analytics)/)',
  ],
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{ts,tsx}',
    '<rootDir>/src/**/*.test.{ts,tsx}',
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.stories.{ts,tsx}',
    '!src/types/**',
    '!src/tests/**',
    '!src/app/layout.tsx',
    // App Router route pages — integration-level, covered by E2E
    '!src/app/not-found.tsx',
    '!src/app/blog/**',
    '!src/app/cv/**',
    '!src/app/projects/**',
    '!src/app/robots.ts',
    '!src/app/sitemap.ts',
    '!src/app/og/**',
    '!src/app/api/**',
    '!src/app/auth/**',
    '!src/app/admin/**',
    '!src/app/[locale]/**',
    '!src/app/ai/**',
    // Server-only utilities — require real external services (Redis, GitHub API, Shiki, headers/cookies)
    '!src/lib/redis.ts',
    '!src/lib/github.ts',
    '!src/lib/shiki.ts',
    '!src/lib/locale.ts',
    '!src/lib/rateLimit.ts',
    // Re-export shim — no logic to test
    '!src/lib/auth.ts',
    // Locale-specific metadata config objects — App Router infrastructure, tested via build
    '!src/lib/metadata.ts',
  ],
  coverageThreshold: {
    global: { branches: 75, functions: 60, lines: 80, statements: 80 },
  },
};

export default createJestConfig(config);

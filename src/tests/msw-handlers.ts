/**
 * MSW request handlers — used in Playwright E2E tests (browser context).
 * NOT imported in Jest unit tests (MSW v2 is ESM-only, incompatible with Jest CJS).
 * For unit tests, use jest.fn() to mock global.fetch directly.
 */
import { http, HttpResponse } from 'msw';

export const handlers = [
  // Mock contact API route
  http.post('/api/contact', () => {
    return HttpResponse.json({ message: 'Success' }, { status: 200 });
  }),
];

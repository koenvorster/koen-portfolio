/**
 * @jest-environment node
 *
 * Unit tests for the contact API route handler.
 *
 * The `node` environment is required because next/server relies on the Web
 * Fetch API globals (Request, Response, Headers) which are available in
 * Node 18+ but are NOT provided by jsdom.
 *
 * The handler is imported directly and exercised with a real Request object,
 * so there is no HTTP server involved.  next/jest automatically polyfills
 * NextResponse, so no manual mock is needed.
 *
 * The route internally does `await new Promise(resolve => setTimeout(resolve, 1000))`
 * to simulate a network delay.  We use Jest fake timers so the suite finishes
 * in milliseconds instead of seconds.
 */

import { NextRequest } from 'next/server';
import { resetRateLimitStore } from '@/lib/rateLimit';
import { POST } from '../contact/route';

// Mock Resend to avoid API key requirement in tests
jest.mock('resend', () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: {
      send: jest.fn().mockResolvedValue({ data: { id: 'test-id' }, error: null }),
    },
  })),
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function makeRequest(body: unknown): NextRequest {
  return new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('POST /api/contact', () => {
  beforeEach(() => {
    resetRateLimitStore();
    // Suppress console output from the handler
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
    jest.spyOn(console, 'info').mockImplementation(() => undefined);
    // Replace real timers so setTimeout resolves instantly
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('returns 200 with success for a valid JSON body', async () => {
    const req = makeRequest({
      name: 'Jan',
      email: 'jan@example.com',
      subject: 'Hello',
      message: 'This is a test message.',
    });

    // Start the handler, then flush the fake timer so the internal delay resolves
    const responsePromise = POST(req);
    await jest.runAllTimersAsync();
    const res = await responsePromise;

    expect(res.status).toBe(200);
  });

  it('returns 400 for malformed JSON', async () => {
    // Provide a deliberately broken JSON string — request.json() will throw
    const req = makeRequest('{ this is: not valid JSON }');

    const res = await POST(req);

    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json).toMatchObject({ error: expect.any(String) });
  });

  it('accepts honeypot submissions without processing them further', async () => {
    const req = makeRequest({
      name: 'Jan',
      email: 'jan@example.com',
      subject: 'Hello there',
      message: 'This is a honeypot-triggering test message.',
      website: 'https://spam.example',
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toMatchObject({ message: expect.any(String) });
  });

  it('returns 429 after repeated requests from the same IP', async () => {
    const createReq = () =>
      new NextRequest('http://localhost/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-forwarded-for': '203.0.113.10',
        },
        body: JSON.stringify({
          name: 'Jan',
          email: 'jan@example.com',
          subject: 'Hello there',
          message: 'This is a test message that is long enough.',
          website: '',
        }),
      });

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const res = await POST(createReq());
      expect(res.status).toBe(200);
    }

    const blocked = await POST(createReq());

    expect(blocked.status).toBe(429);
  });
});

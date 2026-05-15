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

import { POST } from '../contact/route';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function makeRequest(body: unknown): Request {
  return new Request('http://localhost/api/contact', {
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
    // Suppress console.log output from the handler
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
    // Replace real timers so setTimeout resolves instantly
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('returns 200 with { message: "Success" } for a valid JSON body', async () => {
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
    const json = await res.json();
    expect(json).toEqual({ message: 'Success' });
  });

  it('returns 500 with { error: "Failed to process request" } for malformed JSON', async () => {
    // Provide a deliberately broken JSON string — request.json() will throw
    const req = makeRequest('{ this is: not valid JSON }');

    const res = await POST(req);

    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json).toEqual({ error: 'Failed to process request' });
  });
});

import http from 'k6/http';
import { check, sleep } from 'k6';

const baseUrl = __ENV.BASE_URL || 'http://127.0.0.1:3000';

export const options = {
  scenarios: {
    contact_api_smoke: {
      executor: 'per-vu-iterations',
      vus: 3,
      iterations: 2,
      maxDuration: '30s',
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'],
  },
};

export default function () {
  const uniqueId = `${__VU}-${__ITER}`;
  const payload = JSON.stringify({
    name: `K6 Test ${uniqueId}`,
    email: `k6-${uniqueId}@example.com`,
    subject: `Smoke Test ${uniqueId}`,
    message: 'This is a K6 smoke test payload for the portfolio contact route.',
  });

  const response = http.post(`${baseUrl}/api/contact`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': `10.0.${__VU}.${__ITER + 1}`,
    },
    tags: { api: 'contact' },
  });

  check(response, {
    'contact returns success or dev fallback': (res) => res.status === 200,
  });

  sleep(1);
}
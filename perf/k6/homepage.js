import http from 'k6/http';
import { check, sleep } from 'k6';

const baseUrl = __ENV.BASE_URL || 'http://127.0.0.1:3000';

export const options = {
  scenarios: {
    homepage_smoke: {
      executor: 'constant-vus',
      vus: 5,
      duration: '30s',
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1200'],
  },
};

export default function () {
  const response = http.get(`${baseUrl}/`, {
    tags: { page: 'homepage' },
  });

  check(response, {
    'homepage returns 200': (res) => res.status === 200,
    'homepage includes hero content': (res) =>
      res.body.includes('Koen') || res.body.includes('Developer'),
  });

  sleep(1);
}
import http from 'k6/http';
import { check } from 'k6';
import { sleep } from 'k6';

export let options = {
  vus: 1,
  iterations: 1,
};

// Configure via environment variables or fallback to these defaults
const BASE_URL = __ENV.BASE_URL || 'https://perfeng01.pl-stage3.com' 
const DEVICE_ID = __ENV.DEVICE_ID || '123123123'; // no need to change
const HOSTNAME = __ENV.HOSTNAME || '' //get from tools>Tokens>Auth Devices - Active Devices
const AUTH_CODE = __ENV.AUTH_CODE || '' //get from tools>Tokens>Auth Devices - Active Authorization Codes
const CLIENT_SECRET = __ENV.CLIENT_SECRET || 'secret';  // no need to change

export default function () {
  const url = `${BASE_URL}/api/oauth/access_token`;

  // Build x-www-form-urlencoded body
  const payload = `grant_type=${encodeURIComponent('device_authorization')}` +
    `&device_id=${encodeURIComponent(DEVICE_ID)}` +
    `&hostname=${encodeURIComponent(HOSTNAME)}` +
    `&authorization_code=${encodeURIComponent(AUTH_CODE)}` +
    `&client_secret=${encodeURIComponent(CLIENT_SECRET)}`;

  const params = {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  };

  const res = http.post(url, payload, params);

  // Basic checks
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response is JSON with access_token': (r) => {
      try {
        const j = r.json();
        return j && j.access_token;
      } catch (e) {
        return false;
      }
    },
  });

  console.log(`POST ${url} -> ${res.status}\n${res.body}`);

  sleep(1);
}

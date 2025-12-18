
import http from 'k6/http'
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
import { checkResponse } from '../../Utility.js'
import { users } from '../../users.js';

export const options = {
  summaryTrendStats: ['count', 'avg', 'min', 'med', 'max', 'p(90)', 'p(95)'],
  // summaryTimeUnit: 's',
   thresholds: {
    'group_duration{group:::03_01_IRSCheckin_Full}': ['p(90) < 2000'],
    'group_duration{group:::03_02_IRSCheckin_Short}': ['p(90) < 2000'],
    'group_duration{group:::03_03_IRSCheckin_List}': ['p(90) < 2000'],
    
  },
  // noCookiesReset: false,
  // discardResponseBodies: true,
  scenarios: {
    contacts: {
      executor: 'shared-iterations',
      vus: 1,
      iterations: 1
    },
  },
}

let response, envURL, token

envURL = users ? users[0].envUrl : __ENV.ENVURL || "perfeng02.pl-stage3.com";
token = users ? users[0].token : __ENV.TOKEN || "redacted";

export default function main() {
    IRS_Checkin(envURL, token, 'List', '' )
    IRS_Checkin(envURL, token, 'Full', '86' )
    IRS_Checkin(envURL, token, 'Short', '86' )
}

export function IRS_Checkin( envURL, token, type, serviceHostID ) {
    let num = '', query = '';
    const base = envURL.split(".")[0];

    switch (type) {
    case 'Full':
      num = '01';
      query = '?include=settings';
      break;

    case 'Short':
      num = '02';
      break;

    case 'List':
      num = '03';
      break;

    default:
      console.error(`Unknown type: ${type}`);
      return;
  }
  describe(`03_${num}_IRSCheckin_${type}`, () => {
    response = http.get(`https://${envURL}/api/service-hosts/${serviceHostID}${query}`,
      {
        headers: {
            'Authorization': 'Bearer '+ token,
            'x-site-id': base,
            'x-printerlogic-home-url': `https://${envURL}`,
            'X-PRINTERLOGIC-MS-AUTH-KEY': '1001-LOCAL-ENV-KEY-1001',
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, `03_${num}_IRSCheckin_${type} — status`).to.equal(200)
  })
}

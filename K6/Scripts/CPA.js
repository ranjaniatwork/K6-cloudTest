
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

// envURL = users ? users[0].envUrl : __ENV.ENVIRONMENT || "perfeng02.pl-stage3.com";
// token = users ? users[0].token : __ENV.USERNAME || "redacted";
envURL =  "perfeng02.pl-stage3.com";
token =  "QZzHfQbq9FsIm2uZvj169207dapIQDmAAN3lcEpi";

export default function main() {
    IRS_Checkin_APIGW(envURL, token, '215673' )
    IRS_Checkin_AgentGW(envURL, token, '215673' )
    IRS_Checkin_CPAGW(envURL, token, '153504' )
}

export function IRS_Checkin_APIGW( envURL, token, PrinterID ) {
    const base = envURL.split(".")[0];  //"perfeng02"

  describe(`04_01_CPA_Badge`, () => {
    response = http.post(`https://${envURL}/api-gateway/printers/${PrinterID}/badge-data'`,
      {
        "badgeData": [
          {
            "value": "badge1234"
          }
        ],
        "meta": {
          "printer": {
            "id": PrinterID,
            "manufacturerName": "Sharp",
            "hostAddress": "192.168.3.199"
          }
        }
      },
      {
        headers: {
            'Authorization': 'Bearer '+ token,
            'Content-Type': 'application/json',
            'x-site-id': base,
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })
}

export function IRS_Checkin_AgentGW( envURL, token, PrinterID ) {
    const base = envURL.split(".")[0];  //"perfeng02"
    const env = envURL.split(".")[1];   //"pl-stage3"

  describe(`04_02_CPA_Badge`, () => {
    response = http.post(`https://agent-api.app.${env}.com/v1/cpa/login/badge`,
      {
        "badgeData": [
          {
            "value": "badge1234"
          }
        ],
        "meta": {
          "printer": {
            "id": 215673,
            "manufacturerName": "Sharp",
            "hostAddress": "192.168.3.199"
          }
        }
      },
      {
        headers: {
            'Authorization': 'Bearer '+ token,
            'Content-Type': 'application/json',
            'x-site-id': base,
            'Tenant-Id': '1892'
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })
}

export function IRS_Checkin_CPAGW( envURL, token, PrinterID ) {
    const base = envURL.split(".")[0];  //"perfeng02"
    const env = envURL.split(".")[1];   //"pl-stage3"

  describe(`04_03_CPA_Badge`, () => {
    response = http.post(`https://cpa-api.app.${env}.com/authenticate/badge`,
      {
        "data": [
          {
            "type": "badgeData",
            "attributes": {
                "value": "badge1234"
            }
          }
        ]
      },
      {
        headers: {
            'Content-Type': 'application/json',
            'x-site-id': base,
            'Tenant-Id': '1892',
            'X-Printerlogic-Printer-Token': 'Bjk3VLujz9bMk1EW',
            'X-Printerlogic-Printer-Id': PrinterID
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })
}

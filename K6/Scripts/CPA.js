
import http from 'k6/http'
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
import { checkResponse } from '../../Utility.js'
import { users } from '../../users.js';
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';

export const options = {
  summaryTrendStats: ['count', 'avg', 'min', 'med', 'max', 'p(90)', 'p(95)'],
  // summaryTimeUnit: 's',
   thresholds: {
    'group_duration{group:::04_01_CPA_APIGW}': ['p(90) < 2000'],
    'group_duration{group:::04_02_CPA_AgentGW}': ['p(90) < 2000'],
    'group_duration{group:::04_03_CPA_CPAGW}': ['p(90) < 2000'],
    'group_duration{group:::04_04_CPA_UNPW_APIGW}': ['p(90) < 2000'],
    'group_duration{group:::04_05_CPA_UNPW_AgentGW}': ['p(90) < 2000'],
    'group_duration{group:::04_06_CPA_UNPW_CPAGW}': ['p(90) < 2000'],
    'group_duration{group:::04_07_CPA_Pin_APIGW}': ['p(90) < 2000'],
    'group_duration{group:::04_08_CPA_Pin_AgentGW}': ['p(90) < 2000'],
    'group_duration{group:::04_09_CPA_Pin_CPAGW}': ['p(90) < 2000'],
    'group_duration{group:::04_10_CPA_PIVCAC_AgentGW}': ['p(90) < 2000'],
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

let response, envURL, token, tenantID, printerToken
let UserName2 = 'mark.teceno@pldev1.onmicrosoft.com' 
let UserName = 'a-austin' 
let Domain = '' //idp user leave domain blank
let Password = 'PrinterLogic123!' 
let userID = '12345678901'
let pin = '12345678901'
let badgeId = '12345678901'

envURL = users ? users[0].envUrl : __ENV.ENVIRONMENT || "perfeng02.pl-stage3.com";
token = users ? users[0].tokenCPA : __ENV.TOKENCPA || "redacted";

export default function main() {
    // Badge_APIGW(envURL, token, '153504' )
    // Badge_AgentGW(envURL, token, '153504' )
    // Badge_CPAGW(envURL, token, '153504' )
    // UNPW_APIGW(envURL, token, '153504' )
    // UNPW_AgentGW(envURL, token, '153504' )
    // UNPW_CPAGW(envURL, token, '153504' )
    // PIN_APIGW(envURL, token, '153504' )
    // PIN_AgentGW(envURL, token, '153504' )
    // PIN_CPAGW(envURL, token, '153504' )
    PIVCAC_AgentGW(envURL, token, '153504' )
}

export function CPA_GetDetails( envURL, token, PrinterID ) {
  response = http.get(`https://${envURL}/api/meta`,
    {
      headers: {
          'Authorization': 'Bearer '+ token,  // will get from popstman collection
      },
    }
  )
  tenantID = findBetween(response.body, '"tenantId":"', '"')
  checkResponse(response, { expectStatus: 200 });
  expect(response.status, "response status").to.equal(200)

  response = http.get(`https://${envURL}/api-gateway/printers/${PrinterID}?include=additionalAttributes`,
    {
      headers: {
          'Authorization': 'Bearer '+ token,  // will get from popstman collection
      },
    }
  )
  checkResponse(response, { expectStatus: 200 });
  expect(response.status, "response status").to.equal(200)
  printerToken = findBetween(response.body, '"printer_token":"', '"')

}

export function Badge_APIGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_01_CPA_APIGW`, () => {
    response = http.post(`https://${envURL}/api-gateway/printers/${PrinterID}/badge-data`, 
     '{"badgeData":[{"value":"' + badgeId + '"}],"meta":{"printer":{"id":' + PrinterID + ',"manufacturerName":"Performance Testing","hostAddress":"192.168.3.199"}}}',
      {
        headers: {
            'Authorization': 'Bearer '+ token,  // will get from popstman collection
            'Content-Type': 'application/json',
            'x-site-id': base,
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })
}

export function Badge_AgentGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"
  const env = envURL.split(".")[1];   //"pl-stage3"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_02_CPA_AgentGW`, () => {
    response = http.post(`https://agent-api.app.${env}.com/v1/cpa/login/badge`,
      '{"badgeData":[{"value":"' + badgeId + '"}],"meta":{"printer":{"id":' + PrinterID + ',"manufacturerName":"Performance Testing","hostAddress":"192.168.3.199"}}}',
      {
        headers: {
            'Authorization': 'Bearer '+ token, 
            'Content-Type': 'application/json',
            'x-site-id': base,
            'Tenant-Id': tenantID 
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })
}

export function Badge_CPAGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"
  const env = envURL.split(".")[1];   //"pl-stage3"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_03_CPA_CPAGW`, () => {
    response = http.post(`https://cpa-api.app.${env}.com/authenticate/badge`,
      '{"data":[{"type":"badgeData","attributes":{"value":"' + badgeId + '"}}]}',
      {
        headers: {
            'Content-Type': 'application/json',
            'x-site-id': base,
            'Tenant-Id': tenantID, 
            'X-Printerlogic-Printer-Token': printerToken,  
            'X-Printerlogic-Printer-Id': PrinterID
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })
}

export function UNPW_APIGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_04_CPA_UNPW_APIGW`, () => {
    response = http.post(`https://${envURL}/api-gateway/printers/${PrinterID}/username-password-credentials`, 
     '{"usernamePasswordCredentials":[{"username":"'+ UserName +'","password":"'+ Password +'"}],"meta":{"printer":{"id":' + PrinterID + ',"manufacturerName":"Performance Testing","hostAddress":"192.168.3.199"}}}',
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

export function UNPW_AgentGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"
  const env = envURL.split(".")[1];   //"pl-stage3"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_05_CPA_UNPW_AgentGW`, () => {
    response = http.post(`https://agent-api.app.${env}.com/v1/cpa/login/ldap`,
      '{"usernamePasswordCredentials":[{"username":"'+ UserName +'","password":"'+ Password +'"}],"meta":{"printer":{"id":' + PrinterID + ',"manufacturerName":"Performance Testing","hostAddress":"192.168.3.199"}}}',
      {
        headers: {
            'Authorization': 'Bearer '+ token, 
            'Content-Type': 'application/json',
            'x-site-id': base,
            'Tenant-Id': tenantID 
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
    console.log(`04_05_CPA_UNPW_AgentGW Response: ${response.body}`);
  })
}

export function UNPW_CPAGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"
  const env = envURL.split(".")[1];   //"pl-stage3"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_06_CPA_UNPW_CPAGW`, () => {
    
    response = http.post(`https://cpa-api.app.${env}.com/authenticate/username-password`,
      '{"username":"'+ UserName +'","password":"'+ Password +'"}',
      {
        headers: {
            'Content-Type': 'application/json',
            'x-site-id': base,
            'Tenant-Id': tenantID, 
            'X-Printerlogic-Printer-Token': printerToken,  
            'X-Printerlogic-Printer-Id': PrinterID
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
    console.log(`04_06_CPA_UNPW_CPAGW Response: ${response.body}`);
  })
}

export function PIN_APIGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_07_CPA_Pin_APIGW`, () => {
    response = http.post(`https://${envURL}/api-gateway/printers/${PrinterID}/user-id-pin-credentials`, 
     '{"userIdPinCredentials":[{"userId":"' + userID + '","pin":"' + pin + '"}],"meta":{"printer":{"id":' + PrinterID + ',"manufacturerName":"Performance Testing","hostAddress":"192.168.3.199"}}}',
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
    console.log(`04_07_CPA_Pin_APIGW Response: ${response.body}`);
  })
}

export function PIN_AgentGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"
  const env = envURL.split(".")[1];   //"pl-stage3"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_08_CPA_Pin_AgentGW`, () => {
    response = http.post(`https://agent-api.app.${env}.com/v1/cpa/login/pin`,
      '{"userIdPinCredentials":[{"userId":"' + userID + '","pin":"' + pin + '"}],"meta":{"printer":{"id":' + PrinterID + ',"manufacturerName":"Performance Testing","hostAddress":"192.168.3.199"}}}',
      {
        headers: {
            'Authorization': 'Bearer '+ token, 
            'Content-Type': 'application/json',
            'x-site-id': base,
            'Tenant-Id': tenantID 
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
    console.log(`04_08_CPA_Pin_AgentGW Response: ${response.body}`);
  })
}

export function PIN_CPAGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"
  const env = envURL.split(".")[1];   //"pl-stage3"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_09_CPA_Pin_CPAGW`, () => {
    
    response = http.post(`https://cpa-api.app.${env}.com/authenticate/user-id-pin`,
      '{"userId":"'+ userID +'","pin":"'+ pin +'"}',
      {
        headers: {
            'Content-Type': 'application/json',
            'x-site-id': base,
            'Tenant-Id': tenantID, 
            'X-Printerlogic-Printer-Token': printerToken,  
            'X-Printerlogic-Printer-Id': PrinterID
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
    console.log(`04_09_CPA_Pin_CPAGW Response: ${response.body}`);
  })
}

export function PIVCAC_AgentGW( envURL, token, PrinterID ) {
  const base = envURL.split(".")[0];  //"perfeng02"
  const env = envURL.split(".")[1];   //"pl-stage3"

  CPA_GetDetails( envURL, token, PrinterID )

  describe(`04_10_CPA_PIVCAC_AgentGW`, () => {
    response = http.post(`https://agent-api.app.${env}.com/v1/cpa/login/sso-listener`,
      '{"ssoListenerCredentials":[{"username":"' + UserName2 + '","domain":"' + Domain + '"}],"meta":{"printer":{"id":' + PrinterID + ',"manufacturerName":"Performance Testing","hostAddress":"192.168.3.199"}}}',
      {
        headers: {
            'Authorization': 'Bearer '+ token, 
            'Content-Type': 'application/json',
            'x-site-id': base,
            'Tenant-Id': tenantID 
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
    console.log(`04_10_CPA_PIVCAC_AgentGW Response: ${response.body}`);
  })
}

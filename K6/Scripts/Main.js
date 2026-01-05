// Creator: WebInspector 537.36

import { sleep } from 'k6'
import http from 'k6/http'
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
import { checkResponse, removeById, addObject, findByType, validateItem, findParentId, encode, findBranchByName, findNode, deleteuserid, getNextRoleId, modifyuserfolderid, getTreeUserId, } from '../../Utility.js'
import { Client_CheckIn } from './clientcheckin.js'
import { IRS_Checkin } from './IRScheckin.js'
import { users } from '../../users.js'
import { scenarios } from '../Tests/TestScenarios.js'
import { SNMP_CheckIn } from './Snmp.js'

let response, csrfToken, headers, NodeID, tree, USERNAME, PASSWORD, envURL, ott, Env, Data, token, sceanrioName, treeSize, UserTree
let treeiduser = null;

let correlation_vars = {
  newuserid: null,  // Changed from '3' to null
  treeiduser: null,
  userIdsQueryString: '',
  availableUserIds: [],
  modifiedUserId: null
};
const scenarioSelector = 1 //0 - Load test, 1 - Smoke test, 2 - Create data, 3 - Debug
const user = 1;  // 0 - perfeng02 stage3, 1 - perfeng01 stage3, 2 - teceno-va2, 3 - ranjani-va, 4 - ss.redefinedit,
//  5 - perfeng01 srs stage, 6 - perfeng02 srs stage, 7 - perfeng01 srs azure, 8 - perfeng01 srs azure, 9 - FedRampProd, 10 - FedRampStage

if (scenarioSelector == 2) { sceanrioName = "CreateData" } else if (scenarioSelector == 1) { sceanrioName = "SmokeTest" } else { sceanrioName = "LoadTest" }

envURL = users ? users[user].envUrl : __ENV.ENVURL || "perfeng01.pl-stage3.com";
USERNAME = users ? users[user].user : __ENV.USERNAME || "perf";
PASSWORD = users ? users[user].pwd : __ENV.PASSWORD || "";
Env = users ? users[user].env : __ENV.ENV || "SASS";
token = users ? users[user].token : __ENV.TOKEN || "";
treeSize = users ? users[user].treeSize : __ENV.TREESIZE || "30k";

export const options = {
  cloud: {
    projectID: 3789495, // Project: Default project
    name: Env + '_' + sceanrioName + '_' + treeSize, // example: 'SRS_AZ_LoadTest_30k',
    staticIPs: true,
  },
  summaryTrendStats: ['count', 'avg', 'min', 'med', 'max', 'p(90)', 'p(95)'],
  // summaryTimeUnit: 's',
  thresholds: {
    'group_duration{group:::01_01_Printerlogic_OpenApp_SASS}': ['p(90) < 3000'],
    'group_duration{group:::01_02_Printerlogic_Login_SASS}': ['p(90) < 3000'],
    'group_duration{group:::01_03_Printerlogic_LoadPage_SASS}': ['p(90) < 3000'],
    'group_duration{group:::01_01_Printerlogic_OpenApp}': ['p(90) < 3000'],
    'group_duration{group:::01_02_Printerlogic_Login}': ['p(90) < 3000'],
    'group_duration{group:::01_03_Printerlogic_LoadPage}': ['p(90) < 3000'],
    'group_duration{group:::01_04_Printerlogic_CreateFolder}': ['p(90) < 3000'],
    'group_duration{group:::01_05_Printerlogic_CreatePrinter}': ['p(90) < 3000'],
    'group_duration{group:::01_06_Printerlogic_DeletePrinter}': ['p(90) < 3000'],
    'group_duration{group:::01_07_Printerlogic_DeleteFolder}': ['p(90) < 3000'],
    'group_duration{group:::01_08_Printerlogic_ModifyFolder}': ['p(90) < 3000'],
    'group_duration{group:::01_09_Printerlogic_ModifyPrinter}': ['p(90) < 3000'],
    'group_duration{group:::02_01_Printerlogic_ClientCheckin}': ['p(90) < 3000'],
    'group_duration{group:::01_10_Printerlogic_ServiceClient}': ['p(90) < 3000'],
    'group_duration{group:::01_11_Printerlogic_DeleteServiceClient}': ['p(90) < 3000'],
    'group_duration{group:::01_12_Printerlogic_CreateIPAddress}': ['p(90) < 3000'],
    'group_duration{group:::01_13_Printerlogic_DeleteIPAddress}': ['p(90) < 3000'],
    'group_duration{group:::01_14_Printerlogic_ClkToolsUsers}': ['p(90) < 3000'],
    'group_duration{group:::01_15_Printerlogic_AddUsers}': ['p(90) < 3000'],
    'group_duration{group:::01_16_Printerlogic_AddUsers}': ['p(90) < 3000'],
    'group_duration{group:::01_17_Printerlogic_ModifyFolderToUser}': ['p(90) < 3000'],
    'group_duration{group:::01_18_Printerlogic_DeleteUser}': ['p(90) < 3000'],
    'group_duration{group:::03_01_IRSCheckin_Full}': ['p(90) < 3000'],
    'group_duration{group:::03_02_IRSCheckin_Short}': ['p(90) < 3000'],
    'group_duration{group:::03_03_IRSCheckin_List}': ['p(90) < 3000'],
    'group_duration{group:::04_01_Reports_AdminAuditClick}': ['p(90) < 3000'],
    'group_duration{group:::04_02_Reports_AdminAuditSearch}': ['p(90) < 3000'],
    'group_duration{group:::04_03_Reports_ListWorkStationClick}': ['p(90) < 3000'],
    'group_duration{group:::04_04_Reports_ListWorkStationSearch}': ['p(90) < 3000'],
    'group_duration{group:::04_05_Reports_PrinterStatusAll}': ['p(90) < 3000'],
    'group_duration{group:::04_06_Reports_PrintJobClick}': ['p(90) < 3000'],
    'group_duration{group:::04_07_Reports_PrintJobRunReport}': ['p(90) < 3000'],
  },
  noCookiesReset: false,
  scenarios: scenarios[scenarioSelector], //0 - Load test, 1 - Smoke test, 2 - Create data
  "experimental-prometheus-rw": {
      trendAsNativeHistogram: true,
    },
  tags: {
    testid: Env + '_' + sceanrioName + '_' + treeSize, 
  },
}

export default function main() {
  Create(Env, envURL, USERNAME, PASSWORD)

}

export function Login(Env, envURL, USERNAME, PASSWORD) {
  let Data
  if (Env == "SASS" ) {
    Data = SassLogin(envURL, USERNAME, PASSWORD);
  } else {
    Data = VALogin(envURL, USERNAME, PASSWORD);
  }
  const LoginData = Data;
  const headers = LoginData.headers;
  let NodeID = LoginData.NodeID;
  let tree = LoginData.tree;

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID
  };
}

export function SassLogin(envURL, USERNAME, PASSWORD) {
  const str = envURL;
  const base = str.split(".")[0];
  const stage = str.split(".")[1];

  describe('01_01_Printerlogic_OpenApp_SASS', () => {
    response = http.get('https://' + base + '.' + stage + '.com/admin/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'none',
        'sec-fetch-user': '?1',
        'upgrade-insecure-requests': '1',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      },
    })
      checkResponse(response, { expectStatus: 200 });
      expect(response.status, '01_01_Printerlogic_OpenApp_SASS — status').to.equal(200)

    response = http.get('https://' + base + '.' + stage + '.com/admin/start-session', {
      headers: {
        accept: 'application/json, text/javascript, */*; q=0.01',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://' + base + '.' + stage + '.com/admin/',
        'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
        'x-requested-with': 'XMLHttpRequest',
      },
    })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_01_Printerlogic_OpenApp_SASS — status').to.equal(200)

    response = http.post('https://' + base + '.' + stage + '.com/lib/common/browse_complete.php',
      {
        autoselectdefault: 'false',
        child_id: '0',
        filter_name: 'admin_console_folder',
        formatter_name: 'json',
        open_root: '1',
        node_id_prefix: 'b',
        use_checkboxes: '0',
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + base + '.' + stage + '.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.' + stage + '.com/admin/',
          'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
          'x-requested-with': 'XMLHttpRequest',
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_01_Printerlogic_OpenApp_SASS — status').to.equal(200)

    response = http.get('https://' + base + '.vac.' + stage + '.com/login?redirect=/print', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        referer: 'https://' + base + '.' + stage + '.com/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'same-site',
        'upgrade-insecure-requests': '1',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      },
    })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_01_Printerlogic_OpenApp_SASS — status').to.equal(200)

    response = http.get('https://' + base + '.vac.' + stage + '.com/vac-ui-stack/importmap.json', {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://' + base + '.vac.' + stage + '.com/login?redirect=/print',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      },
    })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_01_Printerlogic_OpenApp_SASS — status').to.equal(200)

    response = http.get('https://plat-api.app.' + stage + '.com/v1/tenants/' + base + '/settings', {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://' + base + '.vac.' + stage + '.com',
        priority: 'u=1, i',
        referer: 'https://' + base + '.vac.' + stage + '.com/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-site',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        'x-site-id': '' + base + '',
      },
    })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_01_Printerlogic_OpenApp_SASS — status').to.equal(200)

    response = http.post('https://api2.amplitude.com/2/httpapi',
      '{"api_key":"f8cc4558e3b96fd76da7dcd0acdc1c6e","events":[{"device_id":"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e","session_id":1756828980745,"time":1756828980745,"platform":"Web","language":"en-US","ip":"$remote","insert_id":"e40bbe3c-9d5a-4fb7-a8fa-84f4d31d7c02","event_type":"session_start","event_id":0,"library":"amplitude-ts/2.20.1","user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"},{"device_id":"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e","session_id":1756828980745,"time":1756828980749,"platform":"Web","language":"en-US","ip":"$remote","insert_id":"4559392a-1bce-4a32-a542-9be6d43b5275","event_type":"[Amplitude] Page Viewed","event_properties":{"referrer":"https://' + base + '.' + stage + '.com/","referring_domain":"' + base + '.' + stage + '.com","[Amplitude] Page Domain":"' + base + '.vac.' + stage + '.com","[Amplitude] Page Location":"https://' + base + '.vac.' + stage + '.com/login?redirect=/print","[Amplitude] Page Path":"/login","[Amplitude] Page Title":"Vasion Automate","[Amplitude] Page URL":"https://' + base + '.vac.' + stage + '.com/login","[Amplitude] Page Counter":1},"event_id":1,"library":"amplitude-ts/2.20.1","user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"},{"device_id":"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e","session_id":1756828980745,"time":1756828980749,"platform":"Web","language":"en-US","ip":"$remote","insert_id":"86ef10a5-f7b6-4f6f-9d5b-60c467b5ede4","event_type":"Initialized","event_properties":{"app":"Vai","env":"virtual-appliance","instance":null},"event_id":2,"library":"amplitude-ts/2.20.1","user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"}],"options":{},"client_upload_time":"2025-09-02T16:03:01.765Z","request_metadata":{"sdk":{"metrics":{"histogram":{"remote_config_fetch_time_API_success":1818}}}}}',
      {
        headers: {
          accept: '*/*',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/json',
          origin: 'https://' + base + '.vac.' + stage + '.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.vac.' + stage + '.com/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'cross-site',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_01_Printerlogic_OpenApp_SASS — status').to.equal(200)
  })

  // Automatically added sleep
  sleep(1)

  describe('01_02_Printerlogic_Login_SASS', () => {
    response = http.post('https://plat-api.app.' + stage + '.com/v1/login/simple', '{"username":"' + USERNAME + '","password":"' + PASSWORD + '"}',
      {
        headers: {
          accept: 'application/json, text/plain, */*',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/json',
          origin: 'https://' + base + '.vac.' + stage + '.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.vac.' + stage + '.com/',
          'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-site',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
          'x-site-id': '' + base + '',
        },
      }
    )
      checkResponse(response, { expectStatus: 200, mustInclude: 'loggedin":"true' });
      expect(response.body, '01_02_Printerlogic_Login_SASS — body').to.include('loggedin":"true');

    response = http.get('https://plat-api.app.' + stage + '.com/v1/tokens/users', {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://' + base + '.vac.' + stage + '.com',
        priority: 'u=1, i',
        referer: 'https://' + base + '.vac.' + stage + '.com/',
        'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-site',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
        'x-site-id': '' + base + '',
      },
    })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_02_Printerlogic_Login_SASS — status').to.equal(200)
  })

  describe('01_03_Printerlogic_LoadPage_SASS', () => {
    response = http.get('https://' + base + '.vac.' + stage + '.com/?redirect=%2Fprint', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        referer: 'https://' + base + '.vac.' + stage + '.com/login?redirect=/print',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'same-origin',
        'sec-fetch-user': '?1',
        'upgrade-insecure-requests': '1',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      },
    })
          checkResponse(response, { expectStatus: 200 });
          expect(response.status, '01_03_Printerlogic_LoadPage_SASS — status').to.equal(200);

    response = http.get('https://' + base + '.vac.' + stage + '.com/print', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        referer: 'https://' + base + '.vac.' + stage + '.com/?redirect=%2Fprint',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'same-origin',
        'upgrade-insecure-requests': '1',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      },
    })
      checkResponse(response, { expectStatus: 200 });
      expect(response.status, '01_03_Printerlogic_LoadPage_SASS — status').to.equal(200)

    response = http.post('https://plat-api.app.' + stage + '.com/v1/one-time-tokens', null, {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://' + base + '.vac.' + stage + '.com',
        priority: 'u=1, i',
        referer: 'https://' + base + '.vac.' + stage + '.com/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-site',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        'x-site-id': '' + base + '',
      },
    })
      checkResponse(response, { expectStatus: 201 });
      expect(response.status, '01_03_Printerlogic_LoadPage_SASS — status').to.equal(201)
    ott = findBetween(response.body, 'token":"', '"')

    response = http.post('https://' + base + '.' + stage + '.com/admin/',
      {
        ott: ott,
      },
      {
        headers: {
          accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'cache-control': 'max-age=0',
          'content-type': 'application/x-www-form-urlencoded',
          origin: 'https://' + base + '.vac.' + stage + '.com',
          priority: 'u=0, i',
          referer: 'https://' + base + '.vac.' + stage + '.com/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'document',
          'sec-fetch-mode': 'navigate',
          'sec-fetch-site': 'same-site',
          'upgrade-insecure-requests': '1',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage_SASS — status').to.equal(200)
    csrfToken = findBetween(response.body, 'csrf-token" content="', '">')

    response = http.get('https://' + base + '.' + stage + '.com/admin/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'cache-control': 'max-age=0',
        priority: 'u=0, i',
        referer: 'https://' + base + '.vac.' + stage + '.com/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'same-site',
        'upgrade-insecure-requests': '1',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      },
    })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage_SASS — status').to.equal(200)

    response = http.post('https://' + base + '.' + stage + '.com/lib/common/browse_complete.php',
      {
        autoselectdefault: 'false',
        child_id: '0',
        filter_name: 'admin_console_folder',
        formatter_name: 'json',
        open_root: '1',
        node_id_prefix: 'b',
        use_checkboxes: '0',
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + base + '.' + stage + '.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.' + stage + '.com/admin/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
          'x-requested-with': 'XMLHttpRequest',
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage_SASS — status').to.equal(200)

    response = http.post('https://' + base + '.' + stage + '.com/lib/common/browse_complete.php?',
      {
        autoselectdefault: 'false',
        child_id: '0',
        filter_name: 'admin_console_navigation',
        formatter_name: 'json',
        open_root: '1',
        display_non_folders: '1',
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + base + '.' + stage + '.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.' + stage + '.com/admin/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
          'x-requested-with': 'XMLHttpRequest',
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage_SASS — status').to.equal(200)

    tree = JSON.parse(response.body)

    response = http.post('https://' + base + '.' + stage + '.com/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: '2',
        nodeType: 'account',
      },
      {
        headers: {
          accept: 'application/xml, text/xml, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + base + '.' + stage + '.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.' + stage + '.com/admin/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
          'x-csrf-token': csrfToken,
          'x-requested-with': 'XMLHttpRequest',
        },
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_03_Printerlogic_LoadPage_SASS — body').to.include('<result code="1">');

    headers = {
      accept: 'application/xml, text/xml, */*; q=0.01',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
      origin: 'https://' + base + '.' + stage + '.com',
      priority: 'u=1, i',
      referer: 'https://' + base + '.' + stage + '.com/admin/',
      'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      'x-csrf-token': csrfToken,
      'x-requested-with': 'XMLHttpRequest',
    },

      response = http.post('https://' + base + '.' + stage + '.com/admin/generators/management_mainpane.php',
        {
          time_offset: '-5',
          nodeid: '2',
        },
        {
          headers: {
            accept: 'text/html, */*; q=0.01',
            'accept-encoding': 'gzip, deflate, br, zstd',
            'accept-language': 'en-US,en;q=0.9',
            'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
            origin: 'https://' + base + '.' + stage + '.com',
            priority: 'u=1, i',
            referer: 'https://' + base + '.' + stage + '.com/admin/',
            'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-origin',
            'user-agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
            'x-requested-with': 'XMLHttpRequest',
          },
        }
      )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage_SASS — status').to.equal(200)
  })

  // Ensure we get null if the branch isn't found
  const _foundRoot = findBranchByName(tree.n[0], 'PerformanceRootTest');
  tree = _foundRoot ? _foundRoot : null;
  // TODO: Need to come up with a better way to handle this
  // const _foundUserTree = findBranchByName(tree && tree.n ? tree.n[0] : null, 'PerformanceTest_');
  // UserTree = _foundUserTree ? _foundUserTree : null;

  // Grab its id
  NodeID = tree ? tree.id : null;

  // Automatically added sleep
  sleep(1)

  return {
    tree: tree,
    UserTree: UserTree,
    headers: headers,
    NodeID: NodeID
  }
}

export function VALogin(envURL, USERNAME, PASSWORD) {
  
  describe('01_01_Printerlogic_OpenApp', () => {
    response = http.get('https://' + envURL + '/admin/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'none',
        'sec-fetch-user': '?1',
        'upgrade-insecure-requests': '1',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      },
    })

    response = http.get('https://' + envURL + '/admin/start-session', {
      headers: {
        accept: 'application/json, text/javascript, */*; q=0.01',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://' + envURL + '/admin/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        'x-requested-with': 'XMLHttpRequest',
      },
    })

    response = http.post('https://' + envURL + '/lib/common/browse_complete.php',
      {
        autoselectdefault: 'false',
        child_id: '0',
        filter_name: 'admin_console_folder',
        formatter_name: 'json',
        open_root: '1',
        node_id_prefix: 'b',
        use_checkboxes: '0',
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
          'x-requested-with': 'XMLHttpRequest',
        },
      }
    )
  })

  describe('01_02_Printerlogic_Login', () => {
    const encodedUser = encode.run(USERNAME);
    const encodedPwd = encode.run(PASSWORD);

    response = http.post('https://' + envURL + '/admin/query/verify_login.php',
      {
        user: encodedUser,
        password: encodedPwd,
        credential_enc: 'true',
      },
      {
        headers: {
          accept: 'application/xml, text/xml, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
          'x-requested-with': 'XMLHttpRequest',
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_02_Printerlogic_Login — status').to.equal(200)
  })

  describe('01_03_Printerlogic_LoadPage', () => {
    response = http.get('https://' + envURL + '/admin/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'cache-control': 'max-age=0',
        priority: 'u=0, i',
        referer: 'https://' + envURL + '/admin/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'same-origin',
        'sec-fetch-user': '?1',
        'upgrade-insecure-requests': '1',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      },
    })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage — status').to.equal(200)
    csrfToken = findBetween(response.body, 'csrf-token" content="', '">')

    response = http.get('https://' + envURL + '/admin/start-session', {
      headers: {
        accept: 'application/json, text/javascript, */*; q=0.01',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://' + envURL + '/admin/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        'x-requested-with': 'XMLHttpRequest',
      },
    })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage — status').to.equal(200)

    response = http.post('https://' + envURL + '/lib/common/browse_complete.php',
      {
        autoselectdefault: 'false',
        child_id: '0',
        filter_name: 'admin_console_folder',
        formatter_name: 'json',
        open_root: '1',
        node_id_prefix: 'b',
        use_checkboxes: '0',
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
          'x-requested-with': 'XMLHttpRequest',
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage — status').to.equal(200)

    response = http.post('https://' + envURL + '/lib/common/browse_complete.php?',
      {
        autoselectdefault: 'false',
        child_id: '0',
        filter_name: 'admin_console_navigation',
        formatter_name: 'json',
        open_root: '1',
        display_non_folders: '1',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage — status').to.equal(200)

    tree = JSON.parse(response.body)

    headers = {
      accept: 'application/xml, text/xml, */*; q=0.01',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
      origin: 'https://' + envURL + '',
      priority: 'u=1, i',
      referer: 'https://' + envURL + '/admin/',
      'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
      'x-csrf-token': csrfToken,
      'x-requested-with': 'XMLHttpRequest',
    }

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: '2',
        nodeType: 'account',
      }, {
      headers: headers,
    }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_03_Printerlogic_LoadPage — body').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: '2',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_03_Printerlogic_LoadPage — status').to.equal(200)
  })

  // Automatically added sleep
  sleep(1)

  // Ensure we get null if the branch isn't found
  const _foundRoot = findBranchByName(tree.n[0], 'PerformanceRootTest');
  tree = _foundRoot ? _foundRoot : null;
  //  TODO need to find a better way to handle this
  // const _foundUserTree = findBranchByName(tree && tree.n ? tree.n[0] : null, 'PerformanceTest_');
  // UserTree = _foundUserTree ? _foundUserTree : null;

  // Grab its id
  NodeID = tree ? tree.id : null;

  return {
    tree: tree,
    UserTree: UserTree,
    headers: headers,
    NodeID: NodeID
  }
}

export function CreateFolder(tree, headers, _nodeID) { //folders have their parent node appended to folderName
  let _folderName = 'PerformanceTest'
  if (!_nodeID) {
    _nodeID = '2'
    _folderName = 'PerformanceRootTest'
  } else {
    _folderName = _folderName + '_' + _nodeID
  }

  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=account", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    expect(response[1].status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)

    response = http.post('https://' + envURL + '/admin/design/addfolder.php?usepos=1',
      null,
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
          'x-requested-with': 'XMLHttpRequest',
        },
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)
  })

  describe('01_04_Printerlogic_CreateFolder', () => {
    response = http.post('https://' + envURL + '/admin/query/treeview_ajax.php',
      {
        is_hidden: '0',
        parentid: _nodeID,
        classname: 'folder',
        title: _folderName,
        mouseleft: '0',
        mousetop: '0',
        objectid: '',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_04_Printerlogic_CreateFolder — body').to.include('<result code="1">');
    NodeID = findBetween(response.body, '<id>', '</id>')

    addObject(tree, _nodeID, { r: "city", t: _folderName, id: NodeID });

    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=folder", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_04_Printerlogic_CreateFolder — body').to.include('<result code="1">');
    expect(response[1].status, '01_04_Printerlogic_CreateFolder — status').to.equal(200)
  })
  // Automatically added sleep
  sleep(1)

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

export function CreatePrinter(tree, headers, _nodeID) {
  if (!_nodeID) {
    console.error('No NodeID provided for CreatePrinter function')
    return
  }

  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=folder", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    expect(response[1].status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)

    response = http.post('https://' + envURL + '/admin/design/addip.php', null, {
      headers: {
        accept: 'text/html, */*; q=0.01',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://' + envURL + '',
        priority: 'u=1, i',
        referer: 'https://' + envURL + '/admin/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        'x-requested-with': 'XMLHttpRequest',
      },
    })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)
  })

  describe('01_05_Printerlogic_CreatePrinter', () => {
    response = http.post('https://' + envURL + '/admin/query/treeview_ajax.php',
      {
        is_hidden: '0',
        parentid: _nodeID,
        classname: 'printer',
        title: 'PerformancePrinter_' + _nodeID,
        location: 'Performance',
        comment: '',
        update_printer_id: '-1',
        ip_address: 'Performance',
        is_pull_printer: '0',
        is_omplus_managed: '0',
        os_4: '',
        os_9: '',
        os_99: '',
        os_7: '',
        os_10: '',
        os_50: '',
        os_61: '',
        os_65: '',
        mouseleft: '0',
        mousetop: '0',
        objectid: '',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_05_Printerlogic_CreatePrinter — body').to.include('<result code="1">');
    NodeID = findBetween(response.body, '<id>', '</id>')
    let newPrinter = addObject(tree, _nodeID, { r: "printer", t: "PerformancePrinter_" + _nodeID, "id": NodeID, "oid": 0, "ci": 0 });

    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=printer", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_05_Printerlogic_CreatePrinter — body').to.include('<result code="1">');
    expect(response[1].status, '01_05_Printerlogic_CreatePrinter — status').to.equal(200)
  })
  // Automatically added sleep
  sleep(1)

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

export function DeletePrinter(tree, headers, _nodeID) {
  if (!_nodeID) {
    console.error('No NodeID provided for DeletePrinter function')
    return
  } else if (!validateItem(tree, _nodeID, "printer")) {
    let printers = findByType(tree, 'printer', 'PerformanceRootTest')
    if (printers && printers.length > 0) {
      let num = Math.floor(Math.random() * printers.length) // 0-based index
      // Avoid printers with names containing "dont delete me"
      let attempts = 0
      const maxAttempts = printers.length * 2 // avoid infinite loop
      while (attempts < maxAttempts && printers[num] && ((printers[num].n && String(printers[num].n).toLowerCase().includes('dont delete me')) || (printers[num].t && String(printers[num].t).toLowerCase().includes('dont delete me')))) {
        num = Math.floor(Math.random() * printers.length)
        attempts++
      }
      if (printers[num]) {
        _nodeID = printers[num].id
      } else {
        console.warn('DeletePrinter: could not find a safe printer to delete; leaving _nodeID unchanged')
      }
    } else {
      console.warn('DeletePrinter: no printers found in tree')
    }
  }

  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=printer", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    expect(response[1].status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)
  })

  describe('01_06_Printerlogic_DeletePrinter', () => {
    response = http.post('https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'overview_delete',
        'node_ids[]': _nodeID,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_06_Printerlogic_DeletePrinter — body').to.include('<result code="1">');
    let printerRemoved = removeById(tree, _nodeID);
    NodeID = findParentId(tree, _nodeID)

    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + NodeID + "\u0026nodeType=city", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + NodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_06_Printerlogic_DeletePrinter — body').to.include('<result code="1">');
    expect(response[1].status, '01_06_Printerlogic_DeletePrinter — status').to.equal(200)
  })
  // Automatically added sleep
  sleep(1)

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

export function DeleteFolder(tree, headers, _nodeID) {
  if (!_nodeID) {
    console.error('No NodeID provided for DeletePrinter function')
    return
  } else if (!validateItem(tree, _nodeID, "city")) {
    let cities = findByType(tree, 'city', 'PerformanceRootTest')
    if (cities && cities.length > 0) {
      let num = Math.floor(Math.random() * cities.length) // 0-based index
      // Avoid cities with names containing "dont delete me"
      let attempts = 0
      const maxAttempts = cities.length * 2
      while (attempts < maxAttempts && cities[num] && ((cities[num].n && String(cities[num].n).toLowerCase().includes('dont delete me')) || (cities[num].t && String(cities[num].t).toLowerCase().includes('dont delete me')))) {
        num = Math.floor(Math.random() * cities.length)
        attempts++
      }
      if (cities[num]) {
        _nodeID = cities[num].id
      } else {
        console.warn('DeleteFolder: could not find a safe folder to delete; leaving _nodeID unchanged')
      }
    } else {
      console.warn('DeleteFolder: no folders found in tree')
    }
  }

  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=city", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    expect(response[1].status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)
  })

  sleep(1);

  describe('01_07_Printerlogic_DeleteFolder', () => {
    response = http.post('https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'overview_delete',
        'node_ids[]': _nodeID,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_07_Printerlogic_DeleteFolder — body').to.include('<result code="1">');
    removeById(tree, _nodeID);
    NodeID = findParentId(tree, _nodeID, 'city')

    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + NodeID + "\u0026nodeType=city", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + NodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_07_Printerlogic_DeleteFolder — body').to.include('<result code="1">');
    expect(response[1].status, '01_07_Printerlogic_DeleteFolder — status').to.equal(200)
  })
  // Automatically added sleep
  sleep(1)

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

export function ModifyFolder(tree, headers, _nodeID) {
  let node

  if (!_nodeID) {
    console.error('No NodeID provided for ModifyFolder function')
    return
  }
  let cities = findByType(tree, 'city', 'PerformanceRootTest')
  if (cities && cities.length > 0) {
    let num = Math.floor(Math.random() * cities.length) // 0-based index
    let attempts = 0
    const maxAttempts = cities.length * 2
    while (attempts < maxAttempts && cities[num] && ((cities[num].n && String(cities[num].n).toLowerCase().includes('dont delete me')) || (cities[num].t && String(cities[num].t).toLowerCase().includes('dont delete me')))) {
      num = Math.floor(Math.random() * cities.length)
      attempts++
    }
    if (cities[num]) {
      node = cities[num]
    } else {
      console.warn('ModifyFolder: could not find a safe folder to modify; aborting')
      return
    }
  } else {
    console.warn('ModifyFolder: no folders found in tree')
    return
  }

  if (node.t == 'PerformanceRootTest') {
    NodeID = null;
    console.error('Cannot modify root folder')
    return
  }
  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=city", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    expect(response[1].status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)
  })

  sleep(1);

  const str = node.t;
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', { day: 'numeric' });

  describe('01_08_Printerlogic_ModifyFolder', () => {
    response = http.post('https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'apply_data',
        setfolder: '1',
        nodeid: node.id,
        doGetNode: node.id,
        city_title: `Perf_${str.split("_")[1]}_Mod_${formattedDate}`,
        node_hidden: ''
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_08_Printerlogic_ModifyFolder — body').to.include('<result code="1">');
    NodeID = findBetween(response.body, '<id>', '</id>')

    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=city", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_08_Printerlogic_ModifyFolder — body').to.include('<result code="1">');
    expect(response[1].status, '01_08_Printerlogic_ModifyFolder — status').to.equal(200)
  })
  // Automatically added sleep
  sleep(1)

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

export function ModifyPrinter(tree, headers, _nodeID) {
  let node
  if (!_nodeID) {
    console.error('No NodeID provided for ModifyPrinter function')
    return
  } else if (!validateItem(tree, _nodeID, "printer")) {
    let printers = findByType(tree, 'printer', 'PerformanceRootTest')
    if (printers && printers.length > 0) {
      let num = Math.floor(Math.random() * printers.length)
      let attempts = 0
      const maxAttempts = printers.length * 2
      while (attempts < maxAttempts && printers[num] && ((printers[num].n && String(printers[num].n).toLowerCase().includes('dont delete me')) || (printers[num].t && String(printers[num].t).toLowerCase().includes('dont delete me')))) {
        num = Math.floor(Math.random() * printers.length)
        attempts++
      }
      node = printers[num]
    } else {
      console.warn('ModifyPrinter: no printers found in tree')
    }
  } else {
    node = findNode(tree, NodeID, 'printer')
  }

  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=printer", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    expect(response[1].status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)
  })

  sleep(1);

  const str = node.t;
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', { day: 'numeric' });

  describe('01_09_Printerlogic_ModifyPrinter', () => {
    response = http.post('https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'apply_data',
        setprinter: '1',
        nodeid: node.id,
        doGetNode: node.id,
        printer_id: node.oid,
        str_title: `Perf_${str.split("_")[1]}_Mod_${formattedDate}`,
        str_id: node.oid,
        str_location: 'Performance Location',
        str_comment: 'Performance Modifiy',
        node_hidden: '',
        int_is_color: '0',
        int_supports_duplex: '0',
        int_job_cost_template: '1',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_09_Printerlogic_ModifyPrinter — body').to.include('<result code="1">');
    NodeID = findBetween(response.body, '<id>', '</id>')

    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=city", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_09_Printerlogic_ModifyPrinter — body').to.include('<result code="1">');
    expect(response[1].status, '01_09_Printerlogic_ModifyPrinter — status').to.equal(200)
  })
  // Automatically added sleep
  sleep(1)

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

export function CreateServiceClient(tree, headers, _nodeID) {
  let serviceclientid = null;
  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=folder", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    expect(response[1].status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)
  })

  sleep(1);

  describe('01_10_Printerlogic_ServiceClient', () => {
    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'folder',
      },
      {
        headers: headers,
      }
    )

    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_10_Printerlogic_ServiceClient — body').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/design/add-service-host.php',
      null,
      {
        headers: headers,
      }

    )

    let now = new Date();
    let serviceHostName = `Perftest${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}${now.getMilliseconds()}`;

    // Generate fully random IP address: randamnum:randamnum:randamnum:randamnum
    let ip1 = Math.floor(Math.random() * 256);
    let ip2 = Math.floor(Math.random() * 256);
    let ip3 = Math.floor(Math.random() * 256);
    let ip4 = Math.floor(Math.random() * 256);
    let randomIP = `${ip1}.${ip2}.${ip3}.${ip4}`;

    let payload = {
      serviceHost: {
        name: 'PerfClient_' + _nodeID,
        hostname: randomIP,
        parent_node_id: _nodeID
      }
    };

    response = http.post('https://' + envURL + '/api/service-hosts',
      JSON.stringify(payload),
      {
        headers: {
          "sec-ch-ua-platform": `"Windows"`,
          "x-requested-with": `XMLHttpRequest`,
          accept: `application/json, text/javascript, */*; q=0.01`,
          "sec-ch-ua": `"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"`,
          "content-type": `application/json`,
          "sec-ch-ua-mobile": `?0`,
          origin: 'https://' + envURL + '',
          "sec-fetch-site": `same-origin`,
          "sec-fetch-mode": `cors`,
          "sec-fetch-dest": `empty`,
          referer: 'https://' + envURL + '/admin/',
          "accept-encoding": `gzip, deflate, br, zstd`,
          "accept-language": `en-US,en;q=0.9`,
          priority: `u=1, i`,
        },
      }
    );

    try {
      let respObj = JSON.parse(response.body);
      // Try to get id from the response (adjust path as needed)
      if (respObj && respObj.serviceHost && respObj.serviceHost.node && respObj.serviceHost.node.id) {
        serviceclientid = respObj.serviceHost.node.id;
      } else if (respObj && respObj.serviceHost && respObj.serviceHost.id) {
        serviceclientid = respObj.serviceHost.id;
      } else if (respObj && respObj.node && respObj.node.id) {
        serviceclientid = respObj.node.id;
      } else if (respObj && respObj.id) {
        serviceclientid = respObj.id;
      }
    } catch (e) {
      // fallback to findBetween if not JSON or structure is different
      serviceclientid = findBetween(response.body, '"id":', ',');
      if (!serviceclientid) {
        serviceclientid = findBetween(response.body, '"id":"', '"');
      }
    }
    if (serviceclientid) {
    } else {
      console.error("serviceclientid not found in response:", response.body);
    }

    // Store the correlated value for use in the next request
    correlation_vars.serviceclientid = serviceclientid;
    let newServiceClient = addObject(tree, _nodeID, { r: "serviceclient", t: "PerfClient_" + _nodeID, id: serviceclientid, oid: 0, ci: 0 });

    // Add serviceclientid to Data and log (injected at this point)
    if (typeof Data !== 'undefined') {
      let serviceClientResult = { serviceclientid: serviceclientid };
      Data.serviceclientid = serviceClientResult && serviceClientResult.serviceclientid ? serviceClientResult.serviceclientid : null;
    }

    // Prevent ReferenceError if serviceclientid is not found
    if (!serviceclientid) {
      throw new Error("serviceclientid is not defined or not found in the response. Aborting further requests.\nResponse: " + response.body);
    }

    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=folder", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + serviceclientid, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_10_Printerlogic_ServiceClient — body').to.include('<result code="1">');
    expect(response[1].status, '01_10_Printerlogic_ServiceClient — status').to.equal(200)
  })

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
    serviceclient: serviceclientid,
  }
}

export function DeleteServiceClient(tree, headers, _nodeID, serviceclientid) {
  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=folder", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    expect(response[1].status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)
  })

  sleep(1);

  describe('01_11_Printerlogic_DeleteServiceClient', () => {
    response = http.post('https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'overview_delete',
        nodeId: serviceclientid,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_11_Printerlogic_DeleteServiceClient — body').to.include('<result code="1">');

    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=folder", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_11_Printerlogic_DeleteServiceClient — body').to.include('<result code="1">');
    expect(response[1].status, '01_11_Printerlogic_DeleteServiceClient — status').to.equal(200)
  })

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

export function CreateIPAddress(tree, headers, _nodeID) {
  let ipaddressid = null;
  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=ipaddressrange", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    expect(response[1].status, '01_99_Printerlogic_ClickTreeItem — status').to.equal(200)
  })

  sleep(1);

  describe('01_11_Printerlogic_CreateIPAddress', () => {
    response = http.post('https://' + envURL + '/admin/design/addipaddressrange.php',
      null,
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_11_Printerlogic_CreateIPAddress — status').to.equal(200)

    // Generate random first octet between 180 and 254
    let firstOctet = Math.floor(Math.random() * (254 - 180 + 1)) + 180;
    let ipStart = `${firstOctet}.0.0.0`;
    let ipEnd = `${firstOctet}.0.0.5`;

    response = http.post('https://' + envURL + '/admin/query/treeview_ajax.php',
      {
        is_hidden: '0',
        parentid: _nodeID,
        classname: 'ipaddressrange',
        title: 'PerfIP_' + _nodeID,
        ip_start: ipStart,   // no quotes
        ip_end: ipEnd,
        mouseleft: '0',
        mousetop: '0',
        objectid: '',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '01_11_Printerlogic_CreateIPAddress — body').to.include('<result code="1">');

    // Then run your extraction logic
    try {
      // Try to extract using regex for <id>value</id>
      let match = response.body.match(/<id>(\d+)<\/id>/);
      if (match && match[1]) {
        ipaddressid = match[1];
      }
    } catch (e) {
      // fallback: try to find id using string search if needed
      ipaddressid = findBetween(response.body, '<id>', '</id>');
    }

    if (ipaddressid) {
    } else {
      console.error("ipaddressid not found in response:", response.body);
    }

    // Store the correlated value for use in the next request
    correlation_vars.ipaddressid = ipaddressid;
    let newIpAddress = addObject(tree, _nodeID, { r: "ipaddress", t: "IPAddress_" + _nodeID, id: ipaddressid, oid: 0, ci: 0 });

    // Add ipaddressid to Data and log (injected at this point)
    if (typeof Data !== 'undefined') {
      let ipResult = { ipaddressid: ipaddressid };
      Data.ipaddressid = ipResult && ipResult.ipaddressid ? ipResult.ipaddressid : null;
    }

    // Prevent ReferenceError if ipaddressid is not found
    if (!ipaddressid) {
      throw new Error("ipaddressid is not defined or not found in the response. Aborting further requests.\\nResponse: " + response.body);
    }

    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=ipaddressrange", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    checkResponse(response[1], { expectStatus: 200 });
    expect(response[0].body, '01_11_Printerlogic_CreateIPAddress — body').to.include('<result code="1">');
    expect(response[1].status, '01_11_Printerlogic_CreateIPAddress — status').to.equal(200);
  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
    ipaddressid: ipaddressid,
  }
})
}
export function DeleteIPAddress(tree, headers, _nodeID, ipaddressid) {
  describe('01_99_Printerlogic_ClickTreeItem', () => {
    response = http.batch([
      ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=ipaddressrange", { headers: headers }],
      ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response[0].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
    checkResponse(response[1], { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response[1].body, '01_99_Printerlogic_ClickTreeItem — body').to.include('<result code="1">');
  })

  sleep(1);

  describe('01_12_Printerlogic_DeleteIPAddress', () => {
    // Validate the ipaddressid
    if (!ipaddressid) {
      throw new Error('DeleteIPAddress: ipaddressid is missing or invalid!');
    }

    try {
      // Delete the IP address
      let response = http.post(`https://${envURL}/admin/query/server_write_requests.php`,
        {
          action: 'overview_delete',
          'node_ids[]': ipaddressid,
        },
        {
          headers: headers,
        }
      );
      checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
      expect(response.body, '01_12_Printerlogic_DeleteIPAddress — body').to.include('<result code="1">');

      response = http.batch([
        ['POST', 'https://' + envURL + '/admin/query/role.php', "action=get_admin_tree_node_options\u0026nodeId=" + _nodeID + "\u0026nodeType=ipaddressrange", { headers: headers }],
        ['POST', 'https://' + envURL + '/admin/generators/management_mainpane.php', "time_offset=-5\u0026nodeid=" + _nodeID, { headers: headers }],
      ]);
      checkResponse(response[0], { expectStatus: 200, mustInclude: '<result code="1">' });
      checkResponse(response[1], { expectStatus: 200, mustInclude: '<result code="1">' });
      expect(response[0].body, '01_12_Printerlogic_DeleteIPAddress — body').to.include('<result code="1">');
      expect(response[1].body, '01_12_Printerlogic_DeleteIPAddress — body').to.include('<result code="1">');
    } catch (error) {
      console.error('DeleteIPAddress: An error occurred:', error.message);
      throw error; // Re-throw the error after logging
    }
  })
}


export function ClkToolsUsers(tree, headers, _NodeID) {
  let userCount = 0; // Initialize count at function level

  describe('01_14_Printerlogic_ClkToolsUsers', () => {
    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: '2',
        nodeType: 'account',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_14_Printerlogic_ClkToolsUsers — status').to.equal(200);

    response = http.post('https://' + envURL + '/admin/generators/management_ts_account.php',
      {
        time_offset: '-5',
        nodeid: '2',
        tab: 'Users',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_14_Printerlogic_ClkToolsUsers — status').to.equal(200);

    // Add parsing for user IDs from the response
    try {
      // Parse the HTML response to extract user IDs
      const userTableRegex = /<tr\s+title=""\s+id="user_(\d+)"\s+class="(?:odd|even)">/g;
      let userIds = [];
      let match;

      while ((match = userTableRegex.exec(response.body)) !== null) {
        if (match[1] !== "1") { // Exclude user_1 (devops)
          userIds.push(match[1]);
        }
      }

      if (userIds.length > 0) {
        console.log("Found user IDs:", userIds);
        userCount = userIds.length;  // Set the count

        const userIdsQueryString = `1%2C${userIds.join('%2C')}`;

        // Store the formatted string
        correlation_vars.userIdsQueryString = userIdsQueryString;
        correlation_vars.availableUserIds = userIds;

        console.log("Created query string:", userIdsQueryString);
      } else {
        console.warn("No eligible user IDs found in response");
      }
    } catch (error) {
      console.error("Error parsing management_ts_account.php response:", error);
    }

    response = http.post('https://' + envURL + '/admin/query/role.php',
      `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`, // Fixed template literal
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_14_Printerlogic_ClkToolsUsers — status').to.equal(200)
  })

  return userCount; // Return the count from function level
}



//export function Addusers(tree, headers, NodeID, tree_userid, performanceTest) {
export function Addusers(tree, headers, NodeID, tree_userid) {
  describe('01_15_Printerlogic_AddUsers', () => {
    // Generate a random number to append to the username to avoid conflicts
    const randomNum = Math.floor(Math.random() * 10000);

    const username = `Perftest_${randomNum}`;
    //const username = `Demo_${randomNum}`;
    const email = `${username}@vasion.com`;

    response = http.post('https://' + envURL + '/admin/generators/management_ts_account.php',
      {
        time_offset: '-5',
        nodeid: '2',
        tab: 'Users',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_15_Printerlogic_AddUsers — status').to.equal(200);

    response = http.post('https://' + envURL + '/admin/query/role.php',
      `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`,
      //'action=get_assignments&userIds%5B%5D=1%2C4%2C3',
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_15_Printerlogic_AddUsers — status').to.equal(200);


    response = http.get('https://' + envURL + '/admin/design/adduser.php',
      { headers: headers })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_15_Printerlogic_AddUsers — status').to.equal(200);

    //TODO CANNOT have Passwords in scripts
    response = http.post(
      'https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'users_add',
        modify_user_id: '0',
        username: username,
        email: email,
        password: 'redacted',
        password2: 'redacted',
        currentPassword: '',
      },
      { headers: headers })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_15_Printerlogic_AddUsers — status').to.equal(200);

    // Log the server response for debugging
    try {
      // Extract response code and message
      const code = findBetween(response.body, 'code="', '"');
      const desc = findBetween(response.body, '<desc>', '</desc>');

      if (code === '1') {
        // Success case - use the returned ID
        correlation_vars.newuserid = desc;
        console.log("Successfully created user with ID:", desc);
      } else {
        // Error case - throw error instead of using default ID
        throw new Error(`Failed to create new user: ${desc}`);
      }

      // Log the final newuserid being used
      console.log("Using newuserid:", correlation_vars.newuserid);
    } catch (error) {
      // Handle any parsing errors by throwing
      console.error("Error processing response:", error);
      throw new Error("Failed to get new user ID");
    }

    response = http.post(
      'https://' + envURL + '/admin/generators/management_ts_account.php',
      {
        time_offset: '-5',
        nodeid: '2',
        tab: 'Users',
        defuserid: correlation_vars.newuserid,
        autosetuserrights: '1',
      },
      { headers: headers })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_15_Printerlogic_AddUsers — status').to.equal(200);

    response = http.post('https://' + envURL + '/admin/query/role.php', `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`,
      { headers: headers })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_15_Printerlogic_AddUsers — status').to.equal(200);

  })
}

export function AddAdminRoleToUser(tree, headers, _nodeID, newuserid, treeiduser) {
  if (!newuserid) {
    console.error("AddAdminRole called without valid newuserid");
    throw new Error("newuserid is required");
  }

  describe('01_16_Printerlogic_AddAdminRoleToUser', () => {
    response = http.get('https://' + envURL + '/admin/generators/configure_user_rights_dialog.php?user_id=' + newuserid,
      { headers: headers })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_16_Printerlogic_AddAdminRoleToUser — status').to.equal(200);

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'add_assignment',
        userId: newuserid,
        treeId: '0',
        roleId: '0',
      },
      { headers: headers })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_16_Printerlogic_AddAdminRoleToUser — status').to.equal(200);

    response = http.post('https://' + envURL + '/admin/query/role.php', `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`,
      { headers: headers })
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '01_16_Printerlogic_AddAdminRoleToUser — status').to.equal(200);

  })
}

export function Deleteuser(headers, NodeID, treeiduser) {
  describe('01_18_Printerlogic_DeleteUser', () => {
    try {
      const userIdToDelete = deleteuserid(treeiduser);

      response = http.post(
        'https://' + envURL + '/admin/query/server_write_requests.php',
        {
          action: 'users_remove',
          //'delete_user_ids[]': '15',
          'delete_user_ids[]': userIdToDelete
        },
        { headers: headers }
      )
      checkResponse(response, { expectStatus: 200 });
      expect(response.status, '01_18_Printerlogic_DeleteUser — status').to.equal(200);

      response = http.post(
        'https://' + envURL + '/admin/generators/management_ts_account.php',
        {
          time_offset: '-5',
          nodeid: '2',
          tab: 'Users',
        },
        { headers: headers }
      )
      checkResponse(response, { expectStatus: 200 });
      expect(response.status, '01_18_Printerlogic_DeleteUser — status').to.equal(200);

      // Update assignments query
      response = http.post(
        'https://' + envURL + '/admin/query/role.php',
        `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`,
        { headers: headers }
      );
      checkResponse(response, { expectStatus: 200 });
      expect(response.status, '01_18_Printerlogic_DeleteUser — status').to.equal(200);

    } catch (error) {
      console.error('Error in Deleteuser:', error.message);
      throw error;
    }
  });
}

//Report Functions
export function ReportAdminAudit(headers) {
  describe('04_01_Reports_AdminAuditClick', () => {
    response = http.post('https://' + envURL + '/admin/generators/management_ts_account.php',
      "time_offset=-6&nodeid=2&tab=Administrative+Audit+Records",
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '04_01_Reports_AdminAuditClick — status').to.equal(200);
  })

  sleep(1);

  describe('04_02_Reports_AdminAuditSearch', () => {
    response = http.post('https://' + envURL + '/admin/query/audit_auditrecords.php',
      "page=1&pagecount=-1&start_date=2025%2F11%2F12&stop_date=2025%2F11%2F12&start_time=12%3A00+AM&stop_time=11%3A59+PM&time_offset=-6&object_name=&username=&order=printed_asc",
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: 'report-results default-table' });
    expect(response.body, '04_02_Reports_AdminAuditSearch — body').to.include('report-results default-table');
  })

  sleep(1);

}

export function ReportListWorkStation(headers) {
  describe('04_03_Reports_ListWorkStationClick', () => {
    response = http.post('https://' + envURL + '/admin/generators/management_ts_account.php',
      {
        time_offset: '-6',
        nodeid: '2',
        tab: 'Workstations',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '04_03_Reports_ListWorkStationClick — status').to.equal(200);
  })

  sleep(1);

  describe('04_04_Reports_ListWorkStationSearch', () => {
    response = http.post('https://' + envURL + '/admin/query/list_view_data_workstation_ajax.php',
      {
        user: '',
        workstation_shortname: '',
        workstation_longname: '',
        workstation_os: '',
        workstation_ipv4: '',
        workstation_checkin_time_initial_from: '+12:00+AM+-6',
        workstation_checkin_time_initial_to: '+11:59+PM+-6',
        workstation_checkin_time_latest_from: '+12:00+AM+-6',
        workstation_checkin_time_latest_to: '+11:59+PM+-6',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '04_04_Reports_ListWorkStationSearch — status').to.equal(200);

    response = http.post('https://' + envURL + '/admin/query/list_view_data_workstation.php',
      {
        workstation_user: '',
        workstation_shortname: '',
        workstation_longname: '',
        workstation_os: '',
        workstation_ipv4: '',
        page: '1',
        workstation_pagination_limit: '50000',
        workstation_client_version: '',
        workstation_checkin_time_initial_from: '+12:00+AM+-6',
        workstation_checkin_time_initial_to: '+11:59+PM+-6',
        workstation_checkin_time_latest_from: '+12:00+AM+-6',
        workstation_checkin_time_latest_to: '+11:59+PM+-6',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: 'result":"1"' });
    expect(response.body, '04_04_Reports_ListWorkStationSearch — body').to.include('result":"1"');
  })

  sleep(1);

}

export function ReportPrinterStatusAll(headers) {
  describe('04_05_Reports_PrinterStatusAll', () => {
    response = http.post('https://' + envURL + '/admin/generators/management_ts_account.php',
      {
        time_offset: '-6',
        nodeid: '2',
        tab: 'All+Printers',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '04_05_Reports_PrinterStatusAll — status').to.equal(200);

    response = http.post('https://' + envURL + '/admin/query/list_view_data.php',
      {
        names:
          'printerName,serialNumber,path,location,comment,webInterface,statusLastAttempted,statusLastUpdated,icmpPingStatus,snmpConsoleMessage,snmpOperationalState,snmpCurrentStatus,snmpErrorCondition,snmpModel,snmpHasColor,snmpHasDuplex,snmpUptime,snmpHostname,snmpIpAddress,snmpMacAddress,snmpLifetimePageCount',
        time_offset: '-6',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: 'PerformancePrinter' });
    expect(response.body, '04_05_Reports_PrinterStatusAll — body').to.include('PerformancePrinter');
  })

  sleep(1);
}

export function ReportPrintJobRecords(headers) {
  describe('04_06_Reports_PrintJobClick', () => {
    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-6',
        nodeid: '2',
        tab: 'Overview',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '04_06_Reports_PrintJobClick — status').to.equal(200);

    response = http.post('https://' + envURL + '/admin/generators/management_ts_account.php',
      {
        time_offset: '-6',
        nodeid: '2',
        tab: 'Print+Job+Records',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '04_06_Reports_PrintJobClick — status').to.equal(200);

    response = http.batch([
      ['POST', 'https://' + envURL + '/lib/common/browse_complete.php', "autoselectdefault=false&child_id=0&filter_name=admin_console_folder&formatter_name=json&open_root=1&node_id_prefix=b&use_checkboxes=0", { headers: headers }],
      ['GET', 'https://' + envURL + '/admin/reports/schedule', , { headers: headers }],
      ['GET', 'https://' + envURL + '/admin/settings/validate-smtp', , { headers: headers }],
    ]);
    checkResponse(response[0], { expectStatus: 200, mustInclude: 'PerformanceRootTest' });
    checkResponse(response[1], { expectStatus: 200 });
    checkResponse(response[2], { expectStatus: 200, mustInclude: '"is_valid":true' });
    expect(response[0].body, '04_06_Reports_PrintJobClick — body').to.include('PerformanceRootTest');
    expect(response[1].status, '04_06_Reports_PrintJobClick — status').to.equal(200)
    expect(response[2].body, '04_06_Reports_PrintJobClick — body').to.include('"is_valid":true');
  })

  sleep(1);

  describe('04_07_Reports_PrintJobRunReport', () => {
    // Pick a random start date between 2025-01-01 and 2025-11-30 (inclusive)
    const minDate = new Date(2025, 0, 1);   // Jan 1, 2025
    const maxDate = new Date(2025, 10, 30); // Nov 30, 2025
    const diffDays = Math.floor((maxDate - minDate) / (24 * 60 * 60 * 1000));
    const offsetDays = Math.floor(Math.random() * (diffDays + 1));
    const startDateObj = new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate() + offsetDays);
    const stopDateObj = new Date(startDateObj.getFullYear(), startDateObj.getMonth(), startDateObj.getDate() + 1);
    function formatDateForQuery(d) {
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      return `${yyyy}/${mm}/${dd}`;
    }
    const encStart = encodeURIComponent(formatDateForQuery(startDateObj));
    const encStop = encodeURIComponent(formatDateForQuery(stopDateObj));

    // Log the dates selected for this run (human-readable)
    try {
      console.log('PrintJob report date range selected:', formatDateForQuery(startDateObj), '->', formatDateForQuery(stopDateObj));
    } catch (e) {
      // In case console or format fails, fallback to raw values
      console.log('PrintJob report date range (raw):', startDateObj, stopDateObj);
    }

    response = http.post('https://' + envURL + '/admin/query/async_database_query.php',
      `action=get_print_stats_rows_time_estimates&start_date=${encStart}&start_time=12%3A00+AM&stop_date=${encStop}&stop_time=11%3A59+PM&time_offset=-21600&name=Overview+-+All`,
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '04_07_Reports_PrintJobRunReport — body').to.include('<result code="1">');
    const rows = findBetween(response.body, '<rows>', '</rows>');
    console.log('Estimated rows for report:', rows);


    response = http.post('https://' + envURL + '/admin/query/reports.php',
      `action=start_database_query&export=0&report_type=Overview+-+All&sort_by=&sort_order=0&page=1&start_date=${encStart}&stop_date=${encStop}&start_time=12%3A00+AM&stop_time=11%3A59+PM&time_offset=-21600&order=&user_name=&job_title=&computer_name=&manager_name=&department_name=&printer_name=&printer_type=printer_type_all&job_type=job_type_all&user_name_wildcard=*&company_name_wildcard=*&job_title_wildcard=*&manager_name_wildcard=*&department_name_wildcard=*&printer_name_wildcard=*&folder_path=My+Company&show_tcpip_printers=1&show_usb_printers=1&show_folder_accumulate=0`,
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '04_07_Reports_PrintJobRunReport — body').to.include('<result code="1">');

    let ids = findBetween(response.body, '<id>', '</id>', true)
    let result = ''
    for (let i = 0; i < ids.length; i++) {
      result += ids[i];
      if (i < ids.length - 1) {
        result += ','
      }
    }

    response = http.post('https://' + envURL + '/admin/query/async_database_query.php',
      `action=is_any_running&ids%5B%5D=${encodeURIComponent(result)}`,
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, '04_07_Reports_PrintJobRunReport — body').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/query/async_database_query.php',
      {
        action: 'record_query_time',
        name: 'Overview+-+All',
        milliseconds: '2966',
        rows: '0',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, '04_07_Reports_PrintJobRunReport — status').to.equal(200);
  })

  sleep(1);
}

// TestCase Functions
export function Create() {
  Data = Login(Env, envURL, USERNAME, PASSWORD);

  Data = CreateFolder(Data.tree, Data.headers, Data.NodeID);
  Data = CreatePrinter(Data.tree, Data.headers, Data.NodeID);
}

export function Delete() {
  Data = Login(Env, envURL, USERNAME, PASSWORD);

  Data = DeletePrinter(Data.tree, Data.headers, Data.NodeID);
  Data = DeleteFolder(Data.tree, Data.headers, Data.NodeID);
}

export function Modify() {
  Data = Login(Env, envURL, USERNAME, PASSWORD);

  Data = ModifyPrinter(Data.tree, Data.headers, Data.NodeID);
  Data = ModifyFolder(Data.tree, Data.headers, Data.NodeID);
}

export function ClientCheckin() {
  Client_CheckIn(envURL, token)
}

export function IRSCheckin() {
  IRS_Checkin(envURL, token, type, serviceHostID) // type: Full, Short, List Service host needs to be pulled before test run
}

export function SNMPCheckin() {
  SNMP_CheckIn(envURL, token)
}

export function CreatefolderandServiceClient() {
  Data = Login(Env, envURL, USERNAME, PASSWORD);
  headers = Data.headers
  NodeID = Data.NodeID
  tree = Data.tree
  Data = CreateFolder(tree, headers, NodeID);
  Data = CreateServiceClient(tree, headers, NodeID);
  let createResult = CreateServiceClient(tree, headers, NodeID);
  Data = DeleteServiceClient(tree, headers, NodeID, createResult.serviceclient);
  Data = DeleteFolder(tree, headers, NodeID)
}

export function CreatefolderandIPAddress() {
  Data = Login(Env, envURL, USERNAME, PASSWORD);
  headers = Data.headers
  NodeID = Data.NodeID
  tree = Data.tree
  Data = CreateFolder(tree, headers, NodeID);
  let ipResult = CreateIPAddress(tree, headers, NodeID);
  Data = DeleteIPAddress(tree, headers, NodeID, ipResult.ipaddressid);
  Data = DeleteFolder(tree, headers, NodeID);
}

// AdminUser TestCase Functions
function initializeUserOperation() {
  const loginData = Login(Env, envURL, USERNAME, PASSWORD);
  const { headers, NodeID, tree } = loginData;

  // Initialize correlation_vars if needed
  correlation_vars = correlation_vars || {};

  // Get available nodes first
  response = http.post(
    'https://' + envURL + '/lib/common/browse_complete.php',
    {
      autoselectedefault: 'false',
      child_id: '0',
      filter_name: 'admin_console_navigation_role_assignment',
      formatter_name: 'json',
      open_root: '1',
      node_id_prefix: 's',
      use_checkboxes: '0',
    },
    { headers: headers }
  );

  // Use getTreeUserId to get a random valid tree ID
  const treeiduser = getTreeUserId(response, correlation_vars);

  // Store the treeiduser in correlation_vars
  correlation_vars.treeiduser = treeiduser;

  // Initialize users list and get count
  const userCount = ClkToolsUsers(tree, headers, NodeID);

  return {
    headers,
    NodeID,
    tree,
    treeiduser,
    userCount
  };
}

export function Createusers() {
  const { headers, NodeID, tree, treeiduser } = initializeUserOperation();

  // Create new user
  Addusers(tree, headers, NodeID, treeiduser);

  // Add folder permissions and admin roles to the new user
  //AddFolderToUsers(tree, headers, NodeID, correlation_vars.newuserid, treeiduser);
  AddAdminRoleToUser(tree, headers, NodeID, correlation_vars.newuserid, treeiduser);
}

export function Modifyusers() {
  const { headers, NodeID, tree, treeiduser } = initializeUserOperation();

  // Modify user's folder permissions
  ModifyFolderToUsers(headers, NodeID, treeiduser, tree);
}

export function Deleteusers() {
  const { headers, NodeID, tree, treeiduser } = initializeUserOperation();

  // Find and delete eligible user
  const userIdToDelete = deleteuserid(treeiduser);
  Deleteuser(headers, NodeID, treeiduser);
}

export function cleanupuser() {
  const { headers, NodeID, tree, treeiduser } = initializeUserOperation();

  describe('01_20_Printerlogic_CleanupPerfTestUsers', () => {
    // Get the management page to load users
    let response = http.post('https://' + envURL + '/admin/generators/management_ts_account.php',
      {
        time_offset: '-5',
        nodeid: '2',
        tab: 'Users',
      },
      {
        headers: headers,
      }
    );
    checkResponse(response, { expectStatus: 200 });

    // Parse the response to find users with Perftest_ prefix
    try {
      const userTableRegex = /title=""\s+id="user_(\d+)"\s+class="(?:odd|even).*?id="account_users_table_checkbox_Perftest_(\d+)"/g;
      let match;
      let userIdsToDelete = [];

      while ((match = userTableRegex.exec(response.body)) !== null) {
        const userId = match[1];
        const perfTestId = match[2];

        userIdsToDelete.push(userId);
        console.log(`Found Perftest user to delete: Perftest_${perfTestId} (User ID: ${userId})`);
      }

      // Create the query string by joining userIds with %2C
      const DeletequeryString = userIdsToDelete.join('%2C');
      console.log('Created query string:', DeletequeryString);

      // Delete each found user
      for (const userId of userIdsToDelete) {
        console.log(`Deleting user with ID: ${userId}`);

        // First, verify the user exists
        response = http.post('https://' + envURL + '/admin/generators/management_ts_account.php',
          {
            time_offset: '-5',
            nodeid: userId,
          },
          {
            headers: headers,
          }
        );

        if (response.status === 200) {
          // Proceed with deletion
          response = http.post('https://' + envURL + '/admin/query/server_write_requests.php',
            `action=users_remove&delete_user_ids%5B%5D=${DeletequeryString}`,
            {
              headers: headers,
            }
          );

          checkResponse(response, { expectStatus: 200 });
        }
      }
    } catch (err) {
      console.error('Error cleaning up perf test users:', err);
    }
  });
}

// Reports TestCase Functions
export function Reports() {
  Data = Login(Env, envURL, USERNAME, PASSWORD);

  ReportAdminAudit(Data.headers);
  ReportListWorkStation(Data.headers);
  ReportPrinterStatusAll(Data.headers);
  ReportPrintJobRecords(Data.headers);
}

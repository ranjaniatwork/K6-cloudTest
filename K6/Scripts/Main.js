// Creator: WebInspector 537.36

import { sleep } from 'k6'
import http from 'k6/http'
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
import { checkResponse, removeById, addObject, findByType, validateItem, findParentId, encode, findBranchByName, findNode } from '../../Utility.js'
import { CheckIn } from './ClientCheckin.js'
import { users } from '../../users.js'
import { scenarios } from '../Tests/TestScenarios.js'

let response, csrfToken, headers, NodeID, tree, UserTree, treeusernew, USERNAME, PASSWORD, envURL, ott, Env, Data, token, sceanrioName, treeSize;
let correlation_vars = {
  newuserid: null,  // Changed from '3' to null
  treeiduser: null,
  userIdsQueryString: '',
  availableUserIds: [],
  modifiedUserId: null
};
const scenarioSelector = 2; //0 - Load test, 1 - Smoke test, 2 - Create data1
const user = 3  // 0 - perfeng02 stage3, 1 - perfeng01 stage3, 2 - teceno-va2, 3 - ranjani-va, 4 - ss.redefinedit, 5 - perfeng01 srs stage, 6 - perfeng01 srs azure

if (scenarioSelector == 2) { sceanrioName = "CreateData" } else if (scenarioSelector == 1) { sceanrioName = "SmokeTest" } else { sceanrioName = "LoadTest" }

envURL = users ? users[user].envUrl : __ENV.ENVURL || "'+ envURL +'";
USERNAME = users ? users[user].user : __ENV.USERNAME || "perf";
PASSWORD = users ? users[user].pwd : __ENV.PASSWORD || "<redacted>";
Env = users ? users[user].env : __ENV.ENV || "SASS";
token = users ? users[user].token : __ENV.TOKEN || "<redacted>";
treeSize = users ? users[user].treeSize : __ENV.TREESIZE || "<redacted>";

export const options = {
  cloud: {
    projectID: 3789495, // Project: Default project
    name: Env + '_' + sceanrioName + '_' + treeSize, // example: 'SRS_AZ_LoadTest_30k',
    staticIPs: true,
  },
  summaryTrendStats: ['count', 'avg', 'min', 'med', 'max', 'p(90)', 'p(95)'],
  summaryTimeUnit: 's',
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
    'group_duration{group:::Test_new}': ['p(90) < 3000'],


  },
  noCookiesReset: false,
  scenarios: scenarios[scenarioSelector], //0 - Load test, 1 - Smoke test, 2 - Create data
}

export default function main() {
  Create(Env, envURL, USERNAME, PASSWORD)

}

export function Login(Env, envURL, USERNAME, PASSWORD) {
  let Data
  if (Env == "SASS") {
    Data = SassLogin(envURL, USERNAME, PASSWORD);
  } else {
    Data = VALogin(envURL, USERNAME, PASSWORD);
  }
  const LoginData = Data;
  const headers = LoginData.headers;
  let NodeID = LoginData.NodeID;
  let tree = LoginData.tree;
  let treeiduser = LoginData.treeiduser;
  let response = LoginData.response;

return {
  tree: tree,
  headers: headers,
  NodeID: NodeID,
  treeiduser: treeiduser,
  response: response
};
}

export function SassLogin(envURL, USERNAME, PASSWORD) {
  const str = envURL;
  const base = str.split(".")[0];
  const stage = str.split(".")[1];
  let treeiduser = null;
  let UserTree, tree, NodeID, response;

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)
  })

  // Automatically added sleep
  sleep(1)

  describe('01_02_Printerlogic_Login_SASS', () => {
    response = http.post('https://plat-api.app.' + stage + '.com/v1/login/simple',
      '{"username":"' + USERNAME + '","password":"' + PASSWORD + '"}',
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
    expect(response.body, 'response contains successful').to.include('loggedin":"true');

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
    expect(response.status, "response status").to.equal(200)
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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(201)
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
    expect(response.status, "response status").to.equal(200)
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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)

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
    const responseData = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
    expect(response.status, "response status").to.equal(200)
    tree = JSON.parse(response.body)
    tree = findBranchByName(tree.n[0], 'PerformanceRootTest')
    UserTree = JSON.parse(response.body)
    UserTree = findBranchByName(UserTree.n[0], 'PerformanceTest_')

    // Grab its id
    NodeID = tree ? tree.id : null;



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
    expect(response.body, 'response contains successful').to.include('<result code="1">');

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
    expect(response.status, "response status").to.equal(200)
  })
  // Automatically added sleep
  sleep(1)



 correlation_vars.treeiduser = treeiduser;

  return {
    tree: tree,
    UserTree: UserTree,
    headers: headers,
    NodeID: NodeID,
    treeiduser: treeiduser,
    response: response
  }
}

export function VALogin(envURL, USERNAME, PASSWORD) {
  let treeiduser = null;
  let tree, NodeID, response;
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
    expect(response.status, "response status").to.equal(200)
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
    expect(response.status, "response status").to.equal(200)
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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)
    const responseData = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
    expect(response.status, "response status").to.equal(200)
    tree = JSON.parse(response.body)
    tree = findBranchByName(tree.n[0], 'PerformanceRootTest')
     UserTree = JSON.parse(response.body)
    UserTree = findBranchByName(UserTree.n[0], 'PerformanceTest_')

    // Grab its id
    NodeID = tree ? tree.id : null;
    // Get treeiduser using the optimized utility function with correlation state
    //treeiduser = getTreeUserId(UserTree, correlation_vars);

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
    expect(response.body, 'response contains successful').to.include('<result code="1">');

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
    expect(response.status, "response status").to.equal(200)
  })

  // Automatically added sleep
  sleep(1)

  correlation_vars.treeiduser = treeiduser;

  return {
    tree: tree,
    UserTree: UserTree,
    headers: headers,
    NodeID: NodeID,
    treeiduser: treeiduser,
    response: response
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

  describe('01_04_Printerlogic_CreateFolder', () => {
    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'account',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    NodeID = findBetween(response.body, '<id>', '</id>')

    addObject(tree, _nodeID, { r: "city", t: _folderName, id: NodeID });

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: NodeID,
        nodeType: 'folder',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: NodeID,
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
    expect(response.status, "response status").to.equal(200)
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

  describe('01_05_Printerlogic_CreatePrinter', () => {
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
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    NodeID = findBetween(response.body, '<id>', '</id>')
    let newPrinter = addObject(tree, _nodeID, { r: "printer", t: "PerformancePrinter_" + _nodeID, "id": NodeID, "oid": 0, "ci": 0 });

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: NodeID,
        nodeType: 'printer',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: NodeID,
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
    expect(response.status, "response status").to.equal(200)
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
    let num = Math.floor(Math.random() * printers.length) + 1
    _nodeID = printers[num].id
  }

  describe('01_06_Printerlogic_DeletePrinter', () => {
    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'printer',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: _nodeID,
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/index.php',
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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'Delete Printer successful').to.include('<result code="1">');
    let printerRemoved = removeById(tree, _nodeID);
    NodeID = findParentId(tree, _nodeID)

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: NodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: NodeID,
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/index.php',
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
    expect(response.status, "response status").to.equal(200)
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
    let num = Math.floor(Math.random() * cities.length) + 1
    _nodeID = cities[num].id
  }

  describe('01_07_Printerlogic_DeleteFolder', () => {
    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: _nodeID,
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/index.php',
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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.body, 'Delete Folder successful').to.include('<result code="1">');
    removeById(tree, _nodeID);
    NodeID = findParentId(tree, _nodeID, 'city')

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: NodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: NodeID,
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/index.php',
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
    expect(response.status, "response status").to.equal(200)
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
    console.error('No NodeID provided for ModifyPrinter function')
    return
  }
  let cities = findByType(tree, 'city', 'PerformanceRootTest')
  let num = Math.floor(Math.random() * cities.length) + 1
  node = cities[num]

  if (node.t == 'PerformanceRootTest') {
    NodeID = null;
    console.error('Cannot modify root folder')
    return
  }

  describe('01_08_Printerlogic_ModifyFolder', () => {
    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: node.id,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: node.id,
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/index.php',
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
    expect(response.status, "response status").to.equal(200)

    const str = node.t;
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', { day: 'numeric' });


    response = http.post('https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'apply_data',
        setfolder: '1',
        nodeid: node.id,
        doGetNode: node.id,
        city_title: `${str.split("_")[0]}_${str.split("_")[1]}_Modified_${formattedDate}`,
        node_hidden: ''
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'Modify Folder successful').to.include('<result code="1">');
    NodeID = findBetween(response.body, '<id>', '</id>')

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: node.id,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: node.id,
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/index.php',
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
    expect(response.status, "response status").to.equal(200)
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
    console.error('No NodeID provided for CreatePrinter function')
    return
  } else if (!validateItem(tree, _nodeID, "printer")) {
    let printers = findByType(tree, 'printer', 'PerformanceRootTest')
    let num = Math.floor(Math.random() * printers.length) + 1
    node = printers[num]
  } else {
    node = findNode(tree, NodeID, 'printer')
  }

  describe('01_09_Printerlogic_ModifyPrinter', () => {
    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: node.id,
        nodeType: 'printer',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: node.id,
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/index.php',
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
    expect(response.status, "response status").to.equal(200)

    const str = node.t;
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', { day: 'numeric' });

    response = http.post('https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'apply_data',
        setprinter: '1',
        nodeid: node.id,
        doGetNode: node.id,
        printer_id: node.oid,
        str_title: `${str.split("_")[0]}_${str.split("_")[1]}_Modified_${formattedDate}`,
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
    expect(response.body, 'Modify Printer successful').to.include('<result code="1">');
    NodeID = findBetween(response.body, '<id>', '</id>')

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: node.id,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: node.id,
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + envURL + '',
          priority: 'u=1, i',
          referer: 'https://' + envURL + '/admin/index.php',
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
    expect(response.status, "response status").to.equal(200)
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
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeId: _nodeID,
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
    expect(response.status, "response status").to.equal(200)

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
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');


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

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: serviceclientid,
        nodeType: 'service-host',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeId: serviceclientid,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })


  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
    serviceclient: serviceclientid,
  }
}

export function DeleteServiceClient(tree, headers, _nodeID, serviceclientid) {
  describe('01_11_Printerlogic_DeleteServiceClient', () => {
    response = http.post(
      'https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'overview_delete',
        nodeId: serviceclientid,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'Delete ServiceClient successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: _nodeID,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )

    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: _nodeID,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

export function CreateIPAddress(tree, headers, _nodeID) {

  let ipaddressid = null;
  describe('01_11_Printerlogic_CreateIPAddress', () => {

    response = http.post('https://' + envURL + '/admin/design/addipaddressrange.php',
      null,
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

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
    expect(response.body, 'response contains successful').to.include('<result code="1">');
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

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: ipaddressid,
        nodeType: 'ipaddressrange',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: ipaddressid,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: ipaddressid,
        nodeType: 'ipaddressrange',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: ipaddressid,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
    ipaddressid: ipaddressid,
  }
}

export function DeleteIPAddress(tree, headers, _nodeID, ipaddressid) {
  describe('01_12_Printerlogic_DeleteIPAddress', () => {
    // Log the value before any request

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
      expect(response.body, 'Delete IPAdress successful').to.include('<result code="1">');

      // Fetch admin tree node options
      response = http.post(`https://${envURL}/admin/query/role.php`,
        {
          action: 'get_admin_tree_node_options',
          nodeId: _nodeID,
          nodeType: 'city',
        },
        {
          headers: headers,
        }
      );
      checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
      expect(response.body, 'response contains successful').to.include('<result code="1">');

      // Update the management main pane
      response = http.post(`https://${envURL}/admin/generators/management_mainpane.php`,
        {
          time_offset: '-5',
          nodeId: _nodeID,
        },
        {
          headers: headers,
        }
      );
      checkResponse(response, { expectStatus: 200 });
      expect(response.status, "response status").to.equal(200)
    } catch (error) {
      console.error('DeleteIPAddress: An error occurred:', error.message);
      throw error; // Re-throw the error after logging
    }
  });
}


export function ClkToolsUsers(tree, headers, _NodeID) {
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
    expect(response.status, "response status").to.equal(200);

    //console.log("role.php", response.body); // Debug log


    response = http.post(
      'https://' + envURL + '/admin/generators/management_ts_account.php',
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
    expect(response.status, "response status").to.equal(200);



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

    //console.log("management_ts_account", response.body); // Debug log


    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`, // Fixed template literal
      {
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
  })
}


export function Addusers(tree, headers, NodeID, tree_userid) {
  describe('01_15_Printerlogic_AddUsers', () => {
    // Generate a random number to append to the username to avoid conflicts
    const randomNum = Math.floor(Math.random() * 10000);
    const username = `Perftest_${randomNum}`;
    const email = `${username}@vasion.com`;

    response = http.post(
      'https://' + envURL + '/admin/generators/management_ts_account.php',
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
    expect(response.status, "response status").to.equal(200);


    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`,
      //'action=get_assignments&userIds%5B%5D=1%2C4%2C3',
      {
        headers: headers,
      }
    )

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200);


    response = http.get('https://' + envURL + '/admin/design/adduser.php',
      { headers: headers })

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200);

    response = http.post(
      'https://' + envURL + '/admin/query/server_write_requests.php',
      {
        action: 'users_add',
        modify_user_id: '0',
        username: username,
        email: email,
        password: 'password1',
        password2: 'password1',
        currentPassword: '',
      },
      { headers: headers })

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200);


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
    expect(response.status, "response status").to.equal(200);

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`,
      { headers: headers })

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200);

  })
}


export function AddFolderToUsers(tree, headers, _nodeID, newuserid, treeiduser) {
  if (!newuserid) {
    console.error("AddFolderToUsers called without valid newuserid");
    throw new Error("newuserid is required");
  }

  // Log the input parameters for debugging
  console.log("AddFolderToUsers parameters:", {
    newuserid,
    treeiduser,
    correlation_treeiduser: correlation_vars.treeiduser
  });

  describe('01_16_Printerlogic_AddUsers', () => {
    // Use the actual newuserid in the URL
    response = http.get(
      `https://${envURL}/admin/generators/configure_user_rights_dialog.php?user_id=${newuserid}`,
      {
        headers: headers
      }
    )

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200);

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
        selected_printers: '',
      },
      { headers: headers })

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200);


    console.log("Assigning role with:", {
      userId: newuserid,
      treeId: treeiduser,
      roleId: '2'
    });

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'add_assignment',
        userId: newuserid,
        treeId: treeiduser,
        roleId: '2',
      },
      {
        headers: headers
      }
    )

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200);

    // Log the response for debugging
    console.log("Role assignment response:", response.body);

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`,
      {
        headers: headers
      }
    )

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200);


  })
}
export function ModifyFolderToUsers(headers, NodeID, treeiduser, tree) {
  describe('01_17_Printerlogic_ModifyFolderToUser', () => {
    try {
      // Validate required parameters
      if (!tree) {
        throw new Error('Tree parameter is required for ModifyFolderToUsers');
      }

      if (!NodeID) {
        console.error('No NodeID provided for ModifyFolderToUsers function');
        return;
      }

      // Add folder validation - use NodeID first, fallback to treeiduser
      let _folderID = NodeID || treeiduser;

      if (!_folderID) {
        console.error('No valid folder ID found for ModifyFolderToUsers function');
        return;
      } else if (!validateItem(tree, _folderID, "city")) {
        // Try to find a folder in either PerformanceTest or PerformanceRootTest
        let folder = findByType(tree, 'city', 'PerformanceTest');
        if (!folder || folder.length === 0) {
          folder = findByType(tree, 'city', 'PerformanceRootTest');
        }
        
        if (folder && folder.length > 0) {
          let num = Math.floor(Math.random() * folder.length);
          _folderID = folder[num].id;
          console.log('Selected random folder:', {
            folderId: _folderID,
            folderName: folder[num].t
          });
        } else {
          throw new Error('No valid city folders found in Performance or PerformanceRootTest');
        }
      }
      // Get the stored user IDs from ClkToolsUsers
      const availableUserIds = correlation_vars.availableUserIds;

      if (!availableUserIds || availableUserIds.length === 0) {
        throw new Error('No user IDs available from ClkToolsUsers');
      }

      // Filter out devops and treeiduser (if exists) from the list
      const eligibleForModify = availableUserIds.filter(id => {
        if (id === "1") return false; // Exclude devops
        if (treeiduser != null && id === String(treeiduser)) return false; // Exclude treeiduser if it exists
        return true;
      });

      if (eligibleForModify.length === 0) {
        throw new Error('No eligible users for modification');
      }

      // Randomly select a user ID
      const randomIndex = Math.floor(Math.random() * eligibleForModify.length);
      const selectedUserId = eligibleForModify[randomIndex];
      correlation_vars.modifiedUserId = selectedUserId;


      // Helper function to get next role ID
      function getNextRoleId(currentRoleId) {
        const validRoleIds = ['2', '3', '4', '5'];
        const currentIndex = validRoleIds.indexOf(currentRoleId);
        return validRoleIds[(currentIndex + 1) % validRoleIds.length];
      }


      // First get current role assignment
      let response = http.post(
        'https://' + envURL + '/admin/query/role.php',
        `action=get_assignments&userIds%5B%5D=${selectedUserId}`,
        { headers: headers }
      );

      // Parse current role ID from response
      const currentRoleMatch = response.body.match(/<roleId>(\d+)<\/roleId>/);
      const currentRoleId = currentRoleMatch ? currentRoleMatch[1] : '2';
      const nextRoleId = getNextRoleId(currentRoleId);
      checkResponse(response, { expectStatus: 200 });
      expect(response.status, "response status").to.equal(200);

      console.log('Modifying role for user:', {
        userId: selectedUserId,
        currentRoleId: currentRoleId,
        newRoleId: nextRoleId,
        treeId: _folderID
      });

      // Remove existing assignment
      response = http.post(
        'https://' + envURL + '/admin/query/role.php',
        {
          action: 'remove_assignment',
          userId: selectedUserId,
          treeId: _folderID,
          roleId: currentRoleId
        },
        { headers: headers }
      );

      checkResponse(response, { expectStatus: 200 });
      expect(response.status, "response status").to.equal(200);

      // Add new assignment with next role
      response = http.post(
        'https://' + envURL + '/admin/query/role.php',
        {
          action: 'add_assignment',
          userId: selectedUserId,
          treeId: _folderID,
          roleId: nextRoleId
        },
        { headers: headers }
      );

      checkResponse(response, { expectStatus: 200 });
      expect(response.status, "response status").to.equal(200);

      // Verify the changes
      response = http.post(
        'https://' + envURL + '/admin/query/role.php',
        `action=get_assignments&userIds%5B%5D=${selectedUserId}`,
        { headers: headers }
      );

      checkResponse(response, { expectStatus: 200 });
      expect(response.status, "response status").to.equal(200);

      console.log('Role modification complete:', {
        userId: selectedUserId,
        oldRoleId: currentRoleId,
        newRoleId: nextRoleId,
        folderId: _folderID
      });

    } catch (error) {
      console.error('Error in ModifyFolderToUsers:', error.message);
      throw error;
    }
  });
}

export function Deleteuser(headers, NodeID, treeiduser) {
  describe('01_18_Printerlogic_DeleteUser', () => {

    try {
      const availableUserIds = correlation_vars.availableUserIds;

      if (!availableUserIds || availableUserIds.length === 0) {
        throw new Error('No user IDs available for deletion');
      }

      // Create set of used IDs to exclude
      const usedIds = new Set();
      if (correlation_vars.newuserid) usedIds.add(correlation_vars.newuserid); // ID used in AddFolderToUsers
      if (correlation_vars.modifiedUserId) usedIds.add(correlation_vars.modifiedUserId); // ID used in ModifyFolderToUsers
      if (treeiduser != null) usedIds.add(String(treeiduser)); // Exclude treeiduser if it exists

      const eligibleIds = availableUserIds.filter(id =>
        id !== "1" && // Exclude devops
        !usedIds.has(id) // Exclude IDs used in other operations
      );

      if (eligibleIds.length === 0) {
        throw new Error('No eligible user IDs for deletion');
      }

      // Randomly select a user ID for deletion
      const randomIndex = Math.floor(Math.random() * eligibleIds.length);
      const userIdToDelete = eligibleIds[randomIndex];

      console.log('Selected user for deletion:', {
        availableIds: availableUserIds,
        usedIds: Array.from(usedIds),
        eligibleIds: eligibleIds,
        selectedId: userIdToDelete,
        treeiduser: treeiduser,
        modifiedUserId: correlation_vars.modifiedUserId
      });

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
      expect(response.status, "response status").to.equal(200);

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
      expect(response.status, "response status").to.equal(200);

      // Update assignments query
      response = http.post(
        'https://' + envURL + '/admin/query/role.php',
        `action=get_assignments&userIds%5B%5D=${correlation_vars.userIdsQueryString}`,
        { headers: headers }
      );

      checkResponse(response, { expectStatus: 200 });
      expect(response.status, "response status").to.equal(200);

      console.log('User deletion complete:', {
        deletedUserId: userIdToDelete
      });

    } catch (error) {
      console.error('Error in Deleteuser:', error.message);
      throw error;
    }
  });
}



export function Createusers() {
  // Add initial logging
  console.log('Starting user operations with:', {
    newuserid: correlation_vars.newuserid,
    treeiduser: correlation_vars.treeiduser,
    availableUserIds: correlation_vars.availableUserIds?.length || 0
  });
  const loginData = Login(Env, envURL, USERNAME, PASSWORD);
  const { headers, NodeID, tree, treeiduser: loginTreeId } = loginData;
  
  // Initialize correlation_vars if needed
  correlation_vars = correlation_vars || {};
  
  // Use the treeiduser from login
  const treeiduser = loginTreeId;

  ClkToolsUsers(tree, headers, NodeID, treeiduser);
  Addusers(tree, headers, NodeID, treeiduser);
  AddFolderToUsers(tree, headers, NodeID, correlation_vars.newuserid, treeiduser);
  console.log('Completed user operations:', {
    finalNewUserId: correlation_vars.newuserid,
    finalModifiedUserId: correlation_vars.modifiedUserId,
    remainingUserIds: correlation_vars.availableUserIds?.length || 0
  });
}

export function Modifyusers() {
  // Add initial logging
  console.log('Starting user operations with:', {
    newuserid: correlation_vars.newuserid,
    treeiduser: correlation_vars.treeiduser,
    availableUserIds: correlation_vars.availableUserIds?.length || 0
  });
  const loginData = Login(Env, envURL, USERNAME, PASSWORD);
  const { headers, NodeID, tree, treeiduser: loginTreeId } = loginData;
  
  // Initialize correlation_vars if needed
  correlation_vars = correlation_vars || {};
  
  // Use the treeiduser from login
  const treeiduser = loginTreeId;
  ClkToolsUsers(tree, headers, NodeID, treeiduser);
  ModifyFolderToUsers(headers, NodeID, treeiduser, tree);

  console.log('Completed user operations:', {
    finalNewUserId: correlation_vars.newuserid,
    finalModifiedUserId: correlation_vars.modifiedUserId,
    remainingUserIds: correlation_vars.availableUserIds?.length || 0
  });
}


export function Deleteusers() {
  // Add initial logging
  console.log('Starting user operations with:', {
    newuserid: correlation_vars.newuserid,
    treeiduser: correlation_vars.treeiduser,
    availableUserIds: correlation_vars.availableUserIds?.length || 0
  });
  const loginData = Login(Env, envURL, USERNAME, PASSWORD);
  const { headers, NodeID, tree, treeiduser: loginTreeId } = loginData;
  
  // Initialize correlation_vars if needed
  correlation_vars = correlation_vars || {};
  
  // Use the treeiduser from login
  const treeiduser = loginTreeId;

  ClkToolsUsers(tree, headers, NodeID, treeiduser);

  Deleteuser(headers, NodeID, treeiduser);
  console.log('Completed user operations:', {
    finalNewUserId: correlation_vars.newuserid,
    finalModifiedUserId: correlation_vars.modifiedUserId,
    remainingUserIds: correlation_vars.availableUserIds?.length || 0
  });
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
  CheckIn(envURL, token)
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



// Utility function to get tree user ID
export function getTreeUserId(response, correlation_vars = {}) {
  // Ensure correlation_vars exists
  correlation_vars = correlation_vars || {};

  try {
    // Fast-fail if response body is invalid
    if (!response?.body) throw new Error('Invalid response');

    // Use UserTree from correlation_vars if available for user operations
    let data;
    if (correlation_vars.UserTree) {
        data = { n: [correlation_vars.UserTree] };
    } else {
        data = JSON.parse(response.body);
    }
    const rootNode = data?.n?.[0];
    if (!rootNode) throw new Error('No root node');

    // Quick lookup for PerformanceTest branch - optimized search
    const queue = [rootNode];
    let perfBranch = null;

    // Breadth-first search for PerformanceTest branch
    while (queue.length) {
      const node = queue.shift();
      if (node.t === 'PerformanceTest_') {
        perfBranch = node;
        break;
      }
      if (node.n?.length) queue.push(...node.n);
    }

    if (!perfBranch) throw new Error('No Performance_ branch found');

    // Optimized function to find eligible nodes with pre-allocated array
    const findEligibleNodes = (node, maxNodes = 100) => {
      if (!node) return [];
      const nodes = new Array(maxNodes);
      let nodeCount = 0;
      const stack = [node];

      while (stack.length > 0 && nodeCount < maxNodes) {
        const current = stack.pop();

        if (current && current.id !== undefined &&
          current.oid !== undefined &&
          current.t !== 'PerformanceRootTest') {
          nodes[nodeCount++] = current;
        }

        if (current && current.n) {
          for (let i = current.n.length - 1; i >= 0; i--) {
            stack.push(current.n[i]);
          }
        }
      }

      return nodeCount < maxNodes ? nodes.slice(0, nodeCount) : nodes;
    };

    const eligibleNodes = perfBranch ? findEligibleNodes(perfBranch, 100) : [];
    let treeiduser;

    if (eligibleNodes.length > 0) {
      // Use bitwise OR 0 for faster Math.floor
      const selectedNode = eligibleNodes[(Math.random() * eligibleNodes.length) | 0];
      treeiduser = selectedNode.id;

      __ENV.SHOW_DEBUG_LOGS && console.log({
        message: "Selected node from Performance_ branch",
        nodeName: selectedNode.t,
        nodeId: treeiduser,
        totalEligibleNodes: eligibleNodes.length,
        originalNode: `id:${selectedNode.id},oid:${selectedNode.oid}`
      });
    } else {
      // Use bitwise OR 0 for faster Math.floor
      treeiduser = (Math.random() * 100000) | 0;
      __ENV.SHOW_DEBUG_LOGS && console.log("No eligible nodes found, using random treeiduser:", treeiduser);
    }

    correlation_vars.treeiduser = treeiduser;
    return treeiduser;

  } catch (error) {
    const treeiduser = (Math.random() * 100000) | 0;
    correlation_vars.treeiduser = treeiduser;
    __ENV.SHOW_DEBUG_LOGS && console.error("Error in getTreeUserId:", error.message);
    return treeiduser;
  }
}

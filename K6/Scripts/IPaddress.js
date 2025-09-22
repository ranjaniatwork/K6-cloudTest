let correlation_vars = {};
// Creator: WebInspector 537.36

import { sleep } from 'k6'
import http from 'k6/http'
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
<<<<<<<< HEAD:K6/Scripts/Main.js
import { checkResponse,  removeById, addObject, findByType, validateItem, findParentId, encode, findBranchByName, findNode} from '../../Utility.js'
import { CheckIn } from './ClientCheckin.js'
import {} from '../../users.json'
import { scenarios } from '../Tests/TestScenarios.js'
========
import { checkResponse, removeById, addObject, findByType, validateItem, findParentId, encode, findBranchByName, findNode } from '../../Utility.js'
import { } from '../../users.json'
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js

export const options = {
  cloud: {
    // Project: Default project
    projectID: 3789495,
    // Test runs with the same name groups test runs together.
    name: 'Test (16/09/2025-09:02:54)',
    staticIPs: true,
  },
  summaryTrendStats: ['count', 'avg', 'min', 'med', 'max', 'p(90)', 'p(95)'],
  summaryTimeUnit: 's',
   thresholds: {
    'group_duration{group:::01_01_Printerlogic_OpenApp_SASS}': ['p(90) < 2000'],
    'group_duration{group:::01_02_Printerlogic_Login_SASS}': ['p(90) < 2000'],
    'group_duration{group:::01_03_Printerlogic_LoadPage_SASS}': ['p(90) < 2000'],
    'group_duration{group:::01_01_Printerlogic_OpenApp}': ['p(90) < 2000'],
    'group_duration{group:::01_02_Printerlogic_Login}': ['p(90) < 2000'],
    'group_duration{group:::01_03_Printerlogic_LoadPage}': ['p(90) < 2000'],
    'group_duration{group:::01_04_Printerlogic_CreateFolder}': ['p(90) < 2000'],
<<<<<<<< HEAD:K6/Scripts/Main.js
    'group_duration{group:::01_05_Printerlogic_CreatePrinter}': ['p(90) < 2000'],
    'group_duration{group:::01_06_Printerlogic_DeletePrinter}': ['p(90) < 2000'],
    'group_duration{group:::01_07_Printerlogic_DeleteFolder}': ['p(90) < 2000'],
    'group_duration{group:::01_08_Printerlogic_ModifyFolder}': ['p(90) < 2000'],
    'group_duration{group:::01_09_Printerlogic_ModifyPrinter}': ['p(90) < 2000'],
    'group_duration{group:::02_01_Printerlogic_ClientCheckin}': ['p(90) < 2000'],
    'group_duration{group:::01_10_Printerlogic_ServiceClient}': ['p(90) < 2000'],
    'group_duration{group:::01_11_Printerlogic_DeleteServiceClient}': ['p(90) < 2000'],
    'group_duration{group:::01_12_Printerlogic_CreateIPAddress}': ['p(90) < 2000'],
    'group_duration{group:::01_13_Printerlogic_DeleteIPAddress}': ['p(90) < 2000'],

========
    'group_duration{group:::01_05_Printerlogic_ServiceClient}': ['p(90) < 2000'],
    'group_duration{group:::01_06_Printerlogic_DeleteServiceClient}': ['p(90) < 2000'],
    'group_duration{group:::01_07_Printerlogic_CreateIPAddress}': ['p(90) < 2000'],
    'group_duration{group:::01_08_Printerlogic_DeleteIPAddress}': ['p(90) < 2000'],
    'group_duration{group:::0101_09_Printerlogic_DeleteFolder}': ['p(90) < 2000'],
  },
  // noCookiesReset: false,
  // discardResponseBodies: true,
  scenarios: {
    contacts: {
      executor: 'shared-iterations',
      vus: 1,
      iterations: 1
    },
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
  },
  noCookiesReset: false,
  scenarios: scenarios[0]
  // {
  //   Create: {
  //     exec: 'Create',
  //     executor: 'shared-iterations',
  //     vus: 1,
  //     iterations: 100
  //   },
  //   Modify: {
  //     executor: 'shared-iterations',
  //     exec: 'Modify',
  //     vus: 1,
  //     iterations: 1
  //   },
  //   Delete: {
  //     executor: 'shared-iterations',
  //     exec: 'Delete',
  //     vus: 1,
  //     iterations: 1
  //   },
  //   ClientCheckin: {
  //     executor: 'shared-iterations',
  //     exec: 'ClientCheckin',
  //     vus: 1,
  //     iterations: 1
  //   },
  // },
}
let response, csrfToken, headers, NodeID, tree, USERNAME, PASSWORD, users, envURL, ott, Env, Data, token

try {
  users = JSON.parse(open('../../users.json'));
} catch (e) {
  console.log("No users.json file found, using credentials from environment variables.");
}
envURL = users ? users[0].envUrl : __ENV.ENVURL || "perfeng02.pl-stage3.com";
USERNAME = users ? users[0].user : __ENV.USERNAME || "devops@vasion.com";
PASSWORD = users ? users[0].pwd : __ENV.PASSWORD || "P3rftesting!";
Env = users ? users[0].env : __ENV.ENV || "SASS";
token = users ? users[0].token : __ENV.TOKEN || "<redacted>";

export default function main() {
<<<<<<<< HEAD:K6/Scripts/Main.js
  Create(Env, envURL, USERNAME, PASSWORD)
========
  CreatefolderandIPAddress(Env, envURL, USERNAME, PASSWORD)
  //CreatefolderandServiceClient(Env, envURL, USERNAME, PASSWORD) 
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js

  }

 export function Login(Env, envURL, USERNAME, PASSWORD) {
  let Data
<<<<<<<< HEAD:K6/Scripts/Main.js
  if(Env == "SASS"){
========
  console.log("Environment: " + Env);
  if (Env == "SASS") {
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    Data = SassLogin(envURL, USERNAME, PASSWORD);
  }else {
    Data = VALogin(envURL, USERNAME, PASSWORD);
  }
  const LoginData = Data
  const headers = LoginData.headers
  let NodeID = LoginData.NodeID
  let tree = LoginData.tree

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
 }

export function SassLogin( envURL, USERNAME, PASSWORD){
  const str = envURL;
  const base = str.split(".")[0];

  describe('01_01_Printerlogic_OpenApp_SASS', () => {
    response = http.get('https://'+ base +'.pl-stage3.com/admin/', {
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)

    response = http.get('https://'+ base +'.pl-stage3.com/admin/start-session', {
      headers: {
        accept: 'application/json, text/javascript, */*; q=0.01',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://'+ base +'.pl-stage3.com/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://'+ base +'.pl-stage3.com/lib/common/browse_complete.php',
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
          origin: 'https://'+ base +'.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://'+ base +'.pl-stage3.com/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
  
    response = http.get('https://'+ base +'.vac.pl-stage3.com/login?redirect=/print', {
        headers: {
        accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        referer: 'https://'+ base +'.pl-stage3.com/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)

    response = http.get('https://'+ base +'.vac.pl-stage3.com/vac-ui-stack/importmap.json', {
        headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://'+ base +'.vac.pl-stage3.com/login?redirect=/print',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)

    response = http.get('https://plat-api.app.pl-stage3.com/v1/tenants/'+ base +'/settings', {
        headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://'+ base +'.vac.pl-stage3.com',
        priority: 'u=1, i',
        referer: 'https://'+ base +'.pl-stage3.com/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-site',
        'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        'x-site-id': ''+ base +'',
        },
    })
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://api2.amplitude.com/2/httpapi',
        '{"api_key":"f8cc4558e3b96fd76da7dcd0acdc1c6e","events":[{"device_id":"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e","session_id":1756828980745,"time":1756828980745,"platform":"Web","language":"en-US","ip":"$remote","insert_id":"e40bbe3c-9d5a-4fb7-a8fa-84f4d31d7c02","event_type":"session_start","event_id":0,"library":"amplitude-ts/2.20.1","user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"},{"device_id":"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e","session_id":1756828980745,"time":1756828980749,"platform":"Web","language":"en-US","ip":"$remote","insert_id":"4559392a-1bce-4a32-a542-9be6d43b5275","event_type":"[Amplitude] Page Viewed","event_properties":{"referrer":"https://'+ base +'.pl-stage3.com/","referring_domain":"'+ base +'.pl-stage3.com","[Amplitude] Page Domain":"'+ base +'.vac.pl-stage3.com","[Amplitude] Page Location":"https://'+ base +'.vac.pl-stage3.com/login?redirect=/print","[Amplitude] Page Path":"/login","[Amplitude] Page Title":"Vasion Automate","[Amplitude] Page URL":"https://'+ base +'.vac.pl-stage3.com/login","[Amplitude] Page Counter":1},"event_id":1,"library":"amplitude-ts/2.20.1","user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"},{"device_id":"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e","session_id":1756828980745,"time":1756828980749,"platform":"Web","language":"en-US","ip":"$remote","insert_id":"86ef10a5-f7b6-4f6f-9d5b-60c467b5ede4","event_type":"Initialized","event_properties":{"app":"Vai","env":"virtual-appliance","instance":null},"event_id":2,"library":"amplitude-ts/2.20.1","user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"}],"options":{},"client_upload_time":"2025-09-02T16:03:01.765Z","request_metadata":{"sdk":{"metrics":{"histogram":{"remote_config_fetch_time_API_success":1818}}}}}',
        {
        headers: {
            accept: '*/*',
            'accept-encoding': 'gzip, deflate, br, zstd',
            'accept-language': 'en-US,en;q=0.9',
            'content-type': 'application/json',
            origin: 'https://'+ base +'.vac.pl-stage3.com',
            priority: 'u=1, i',
            referer: 'https://'+ base +'.vac.pl-stage3.com/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
  })

  // Automatically added sleep
  sleep(1)

  describe('01_02_Printerlogic_Login_SASS', () => {
    response = http.post('https://plat-api.app.pl-stage3.com/v1/login/simple',
      '{"username":"'+ USERNAME +'","password":"'+ PASSWORD +'"}',
      {
        headers: {
          accept: 'application/json, text/plain, */*',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/json',
          origin: 'https://'+ base +'.vac.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://'+ base +'.vac.pl-stage3.com/',
          'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-site',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
          'x-site-id': ''+ base +'',
        },
      }
    )
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200, mustInclude: 'loggedin":"true'});
========
    checkResponse(response, { expectStatus: 200, mustInclude: 'loggedin":"true' });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('loggedin":"true');

    response = http.get('https://plat-api.app.pl-stage3.com/v1/tokens/users', {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://'+ base +'.vac.pl-stage3.com',
        priority: 'u=1, i',
        referer: 'https://'+ base +'.vac.pl-stage3.com/',
        'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-site',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
        'x-site-id': ''+ base +'',
      },
    })
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
  })

  describe('01_03_Printerlogic_LoadPage_SASS', () => {
    response = http.get('https://'+ base +'.vac.pl-stage3.com/?redirect=%2Fprint', {
          headers: {
            accept:
              'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
            'accept-encoding': 'gzip, deflate, br, zstd',
            'accept-language': 'en-US,en;q=0.9',
            priority: 'u=0, i',
            referer: 'https://'+ base +'.vac.pl-stage3.com/login?redirect=/print',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
    

<<<<<<<< HEAD:K6/Scripts/Main.js
    response = http.get('https://'+ base +'.vac.pl-stage3.com/print', {
        headers: {
========

    response = http.get('https://' + base + '.vac.pl-stage3.com/print', {
      headers: {
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
        accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        referer: 'https://'+ base +'.vac.pl-stage3.com/?redirect=%2Fprint',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)


    response = http.post('https://plat-api.app.pl-stage3.com/v1/one-time-tokens', null, {
        headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://'+ base +'.vac.pl-stage3.com',
        priority: 'u=1, i',
        referer: 'https://'+ base +'.vac.pl-stage3.com/',
        'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-site',
        'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
        'x-site-id': ''+ base +'',
        },
    })
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 201});
========
    checkResponse(response, { expectStatus: 201 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(201)
    ott = findBetween(response.body, 'token":"', '"')
    
    response = http.post('https://'+ base +'.pl-stage3.com/admin/',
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
                origin: 'https://'+ base +'.vac.pl-stage3.com',
                priority: 'u=0, i',
                referer: 'https://'+ base +'.pl-stage3.com/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
    csrfToken = findBetween(response.body, 'csrf-token" content="', '">')
        
    
    response = http.get('https://'+ base +'.pl-stage3.com/admin/', {
        headers: {
        accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'cache-control': 'max-age=0',
        priority: 'u=0, i',
        referer: 'https://'+ base +'.pl-stage3.com/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://'+ base +'.pl-stage3.com/lib/common/browse_complete.php',
        {
        autoselectdefault: 'false',
        child_id: '0',
        filter_name: 'admin_console_folder',
        formatter_name: 'json',
        open_root: '1',
        node_id_prefix: 'b',
        use_checkboxes: '0',
<<<<<<<< HEAD:K6/Scripts/Main.js
========
      },
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://' + base + '.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.pl-stage3.com/admin/',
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

    response = http.post('https://' + base + '.pl-stage3.com/lib/common/browse_complete.php?',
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
          origin: 'https://' + base + '.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.pl-stage3.com/admin/',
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
    tree = JSON.parse(response.body)
    tree = findBranchByName(tree.n[0], 'PerformanceRootTest')

    // Grab its id
    NodeID = tree ? tree.id : null;

    response = http.post('https://' + base + '.pl-stage3.com/admin/query/role.php',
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
          origin: 'https://' + base + '.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.pl-stage3.com/admin/',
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
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    headers = {
      accept: 'application/xml, text/xml, */*; q=0.01',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
      origin: 'https://' + base + '.pl-stage3.com',
      priority: 'u=1, i',
      referer: 'https://' + base + '.pl-stage3.com/admin/',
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

      response = http.post('https://' + base + '.pl-stage3.com/admin/generators/management_mainpane.php',
        {
          time_offset: '-5',
          nodeid: '2',
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
        },
        {
        headers: {
            accept: 'text/html, */*; q=0.01',
            'accept-encoding': 'gzip, deflate, br, zstd',
            'accept-language': 'en-US,en;q=0.9',
            'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
            origin: 'https://'+ base +'.pl-stage3.com',
            priority: 'u=1, i',
            referer: 'https://'+ base +'.pl-stage3.com/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    )
    checkResponse(response, {expectStatus: 200});
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://'+ base +'.pl-stage3.com/lib/common/browse_complete.php?',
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
            origin: 'https://'+ base +'.pl-stage3.com',
            priority: 'u=1, i',
            referer: 'https://'+ base +'.pl-stage3.com/admin/',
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
    checkResponse(response, {expectStatus: 200});
    expect(response.status, "response status").to.equal(200)
    tree = JSON.parse(response.body)
    tree =  findBranchByName(tree.n[0], 'PerformanceRootTest' )

    // Grab its id
    NodeID = tree ? tree.id : null;

    response = http.post('https://'+ base +'.pl-stage3.com/admin/query/role.php',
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
            origin: 'https://'+ base +'.pl-stage3.com',
            priority: 'u=1, i',
            referer: 'https://'+ base +'.pl-stage3.com/admin/',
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
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    headers= {
            accept: 'application/xml, text/xml, */*; q=0.01',
            'accept-encoding': 'gzip, deflate, br, zstd',
            'accept-language': 'en-US,en;q=0.9',
            'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
            origin: 'https://'+ base +'.pl-stage3.com',
            priority: 'u=1, i',
            referer: 'https://'+ base +'.pl-stage3.com/admin/',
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

    response = http.post('https://'+ base +'.pl-stage3.com/admin/generators/management_mainpane.php',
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
            origin: 'https://'+ base +'.pl-stage3.com',
            priority: 'u=1, i',
            referer: 'https://'+ base +'.pl-stage3.com/admin/',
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
    checkResponse(response, {expectStatus: 200});
========
      )
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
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

export function VALogin(envURL, USERNAME, PASSWORD) {  
    describe('01_01_Printerlogic_OpenApp', () => {
    response = http.get('https://'+ envURL +'/admin/', {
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

    response = http.get('https://'+ envURL +'/admin/start-session', {
      headers: {
        accept: 'application/json, text/javascript, */*; q=0.01',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://'+ envURL +'/admin/',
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

    response = http.post('https://'+ envURL +'/lib/common/browse_complete.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/',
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
    
    response = http.post('https://'+ envURL +'/admin/query/verify_login.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
    expect(response.status, "response status").to.equal(200)  
========
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
  })

  describe('01_03_Printerlogic_LoadPage', () => {
    response = http.get('https://'+ envURL +'/admin/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'cache-control': 'max-age=0',
        priority: 'u=0, i',
        referer: 'https://'+ envURL +'/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
    csrfToken = findBetween(response.body, 'csrf-token" content="', '">')
    
    response = http.get('https://'+ envURL +'/admin/start-session', {
      headers: {
        accept: 'application/json, text/javascript, */*; q=0.01',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://'+ envURL +'/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
    
    response = http.post('https://'+ envURL +'/lib/common/browse_complete.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://'+ envURL +'/lib/common/browse_complete.php?',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
    tree = JSON.parse(response.body).n[0]
    tree =  findBranchByName(tree, 'PerformanceRootTest' )

    // Grab its id
    const NodeID = tree ? tree.id : null;

    headers = {
          accept: 'application/xml, text/xml, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/',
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

    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: '2',
        nodeType: 'account',
      },{
        headers: headers,
      }
    )
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
========
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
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

//folders have their parent node appended to folderName
export function CreateFolder(tree, headers, _nodeID ) {
  let _folderName = 'PerformanceTest'
  if (!_nodeID){
    _nodeID = '2'
    _folderName = 'PerformanceRootTest'
  }else{
    _folderName = _folderName + '_' + _nodeID 
  }

  describe('01_04_Printerlogic_CreateFolder', () => {
    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'account',
      },
      {
        headers: headers,
      }
    )
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
========
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/design/addfolder.php?usepos=1',
      null,
      {
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://'+ envURL +'/admin/query/treeview_ajax.php',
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
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    NodeID = findBetween(response.body, '<id>', '</id>')

    addObject(tree, _nodeID, { r: "city", t: _folderName, id: NodeID });
    
    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: NodeID,
        nodeType: 'folder',
      },
      {
        headers: headers,
      }
    )
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
========
    checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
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

<<<<<<<< HEAD:K6/Scripts/Main.js
export function CreatePrinter(tree, headers, _nodeID){
  describe('01_05_Printerlogic_CreatePrinter', () => {
    response = http.post('https://'+ envURL +'/admin/query/role.php',
        {
          action: 'get_admin_tree_node_options',
          nodeId: _nodeID,
          nodeType: 'folder',
        },
        {
          headers: headers,
        }
      )
      checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
      expect(response.status, "response status").to.equal(200)
      expect(response.body, 'response contains successful').to.include('<result code="1">');

      response = http.post('https://'+ envURL +'/admin/design/addip.php', null, {
========
export function CreateServiceClient(tree, headers, _nodeID) {
  let serviceclientid = null;
  describe('01_05_Printerlogic_ServiceClient', () => {

    //console.log("service client - role", response.body);

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'folder',
      },
      {
        headers: headers,
      }
    )

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeId: _nodeID,
      },
      {
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
<<<<<<<< HEAD:K6/Scripts/Main.js
          referer: 'https://'+ envURL +'/admin/',
          'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
========
          referer: 'https://' + envURL + '/admin/',
          'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-origin',
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
          'x-requested-with': 'XMLHttpRequest',
        },
<<<<<<<< HEAD:K6/Scripts/Main.js
      })
      checkResponse(response, {expectStatus: 200});
    expect(response.status, "response status").to.equal(200)

      response = http.post('https://'+ envURL +'/admin/query/treeview_ajax.php',
        {
          is_hidden: '0',
          parentid: _nodeID,
          classname: 'printer',
          title: 'PerformancePrinter_'+ _nodeID,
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
      checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
      expect(response.status, "response status").to.equal(200)
      expect(response.body, 'response contains successful').to.include('<result code="1">');
      NodeID = findBetween(response.body, '<id>', '</id>')
      let newPrinter = addObject(tree, _nodeID, {r:"printer",t:"PerformancePrinter_"+_nodeID,"id":NodeID,"oid":0,"ci":0});

      response = http.post('https://'+ envURL +'/admin/query/role.php',
        {
          action: 'get_admin_tree_node_options',
          nodeId: NodeID,
          nodeType: 'printer',
        },
        {
          headers: headers,
        }
      )
      checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
      expect(response.status, "response status").to.equal(200)
      expect(response.body, 'response contains successful').to.include('<result code="1">');

      response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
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
            origin: 'https://'+ envURL +'',
            priority: 'u=1, i',
            referer: 'https://'+ envURL +'/admin/',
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
      checkResponse(response, {expectStatus: 200});
    expect(response.status, "response status").to.equal(200)
    })
    // Automatically added sleep
  sleep(1)
========
      }
    )

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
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


    response = http.post(
      'https://' + envURL + '/admin/design/add-service-host.php',
      null,
      {
        headers: headers,
      }

    )

    //add-service-host.php

    console.log("service client - add-service-host.php", response.body);

    let now = new Date();
    let serviceHostName = `Perftest${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}${now.getMilliseconds()}`;

    // Generate fully random IP address: randamnum:randamnum:randamnum:randamnum
    let ip1 = Math.floor(Math.random() * 256);
    let ip2 = Math.floor(Math.random() * 256);
    let ip3 = Math.floor(Math.random() * 256);
    let ip4 = Math.floor(Math.random() * 256);
    let randomIP = `${ip1}.${ip2}.${ip3}.${ip4}`;
    console.log("Generated random IP address:", randomIP);


    let payload = {
      serviceHost: {
        name: 'PerfClient_' + _nodeID,
        hostname: randomIP,
        parent_node_id: _nodeID
      }
    };

    // Log the server request payload (after payload is defined)
    console.log("service client ADD - request payload:", JSON.stringify(payload, null, 2));
    response = http.post(
      'https://' + envURL + '/api/service-hosts',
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


    // Extract serviceclientid from JSON response (node.id)
    // serviceclientid is already declared at the top of the function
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
      console.log("Correlated serviceclientid:", serviceclientid);
    } else {
      console.log("serviceclientid not found in response:", response.body);
    }

    // Store the correlated value for use in the next request
    correlation_vars.serviceclientid = serviceclientid;
    let newServiceClient = addObject(tree, _nodeID, { r: "serviceclient", t: "PerfClient_" + _nodeID, id: serviceclientid, oid: 0, ci: 0 });

    // Add serviceclientid to Data and log (injected at this point)
    if (typeof Data !== 'undefined') {
      let serviceClientResult = { serviceclientid: serviceclientid };
      Data.serviceclientid = serviceClientResult && serviceClientResult.serviceclientid ? serviceClientResult.serviceclientid : null;
      console.log('create: ' + JSON.stringify(Data));
    }

    // Prevent ReferenceError if serviceclientid is not found
    if (!serviceclientid) {
      throw new Error("serviceclientid is not defined or not found in the response. Aborting further requests.\nResponse: " + response.body);
    }

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: serviceclientid,
        nodeType: 'service-host',
      },
      {
        headers: headers,
      }
    )

    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeId: serviceclientid,
      },
      {
        headers: headers,
      }
    )
  })


  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
    serviceclient: serviceclientid,
  }
}

export function DeleteServiceClient(tree, headers, _nodeID, serviceclientid) {
  describe('01_06_Printerlogic_DeleteServiceClient', () => {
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

    // checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    // expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )


    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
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

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )

    // checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    // expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: _nodeID,
      },
      {
        headers: headers,
      }
    )

    // checkResponse(response, { expectStatus: 200 });
    // expect(response.status, "response status").to.equal(200)
  })
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

<<<<<<<< HEAD:K6/Scripts/Main.js
export function DeletePrinter(tree, headers, _nodeID){
 
  if(!validateItem(tree, _nodeID, "printer")){
    let printers = findByType(tree, 'printer')
    _nodeID = printers[1].id
  }
  
  describe('01_06_Printerlogic_DeletePrinter', () => {
    response = http.post('https://'+ envURL +'/admin/query/role.php',
========


export function CreateIPAddress(tree, headers, _nodeID) {

  let ipaddressid = null;
  describe('01_07_Printerlogic_CreateIPAddress', () => {

    response = http.post(
      'https://' + envURL + '/admin/design/addipaddressrange.php',
      null,
      {
        headers: headers,
      }
    )


    //let now = new Date();
    //let ipTitle = `Perftestip${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}${now.getMilliseconds()}`;
    // Generate random first octet between 180 and 254
    let firstOctet = Math.floor(Math.random() * (254 - 180 + 1)) + 180;
    let ipStart = `${firstOctet}.0.0.0`;
    let ipEnd = `${firstOctet}.0.0.5`;


    response = http.post(
      'https://' + envURL + '/admin/query/treeview_ajax.php',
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
    expect(response.status, "response status").to.equal(200)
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
      console.log("Correlated ipaddressid:", ipaddressid);
    } else {
      console.log("ipaddressid not found in response:", response.body);
    }

    // Store the correlated value for use in the next request
    correlation_vars.ipaddressid = ipaddressid;
    let newIpAddress = addObject(tree, _nodeID, { r: "ipaddress", t: "IPAddress_" + _nodeID, id: ipaddressid, oid: 0, ci: 0 });

    // Add ipaddressid to Data and log (injected at this point)
    if (typeof Data !== 'undefined') {
      let ipResult = { ipaddressid: ipaddressid };
      Data.ipaddressid = ipResult && ipResult.ipaddressid ? ipResult.ipaddressid : null;
      console.log('create: ' + JSON.stringify(Data));
    }

    // Prevent ReferenceError if ipaddressid is not found
    if (!ipaddressid) {
      throw new Error("ipaddressid is not defined or not found in the response. Aborting further requests.\\nResponse: " + response.body);
    }

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
      {
        action: 'get_admin_tree_node_options',
        nodeId: ipaddressid,
        nodeType: 'ipaddressrange',
      },
      {
        headers: headers,
      }
    )
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/index.php',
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
    checkResponse(response, {expectStatus: 200});
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://'+ envURL +'/admin/query/server_write_requests.php',
      {
        action: 'overview_delete',
        'node_ids[]': _nodeID,
========

    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: ipaddressid,
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
      },
      {
        headers: headers,
      }
    )
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    let printerRemoved = removeById(tree, _nodeID);
   NodeID = findParentId(tree, _nodeID)

    response = http.post('https://'+ envURL +'/admin/query/role.php',
========

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
      {
        action: 'get_admin_tree_node_options',
        nodeId: ipaddressid,
        nodeType: 'ipaddressrange',
      },
      {
        headers: headers,
      }
    )
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
========

    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
      {
        time_offset: '-5',
        nodeid: ipaddressid,
      },
      {
<<<<<<<< HEAD:K6/Scripts/Main.js
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/index.php',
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
    checkResponse(response, {expectStatus: 200});
    expect(response.status, "response status").to.equal(200)
========
        headers: headers,
      }
    )


>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
  })

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
    ipaddressid: ipaddressid,
  }
}

<<<<<<<< HEAD:K6/Scripts/Main.js
export function DeleteFolder(tree, headers, _nodeID){
  if(!validateItem(tree, _nodeID, "city")){
========
export function DeleteIPAddress(tree, headers, _nodeID, ipaddressid) {
  // Log the value before any request
  console.log('DeleteIPAddress: about to delete ipaddressid =', ipaddressid);
  if (!ipaddressid) {
    throw new Error('DeleteIPAddress: ipaddressid is missing or invalid!');
  }

  let response = http.post(
    'https://' + envURL + '/admin/query/server_write_requests.php',
    {
      action: 'overview_delete',
      'node_ids[]': ipaddressid,
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: delete response:', response.body);

  response = http.post(
    'https://' + envURL + '/admin/query/role.php',
    {
      action: 'get_admin_tree_node_options',
      nodeId: _nodeID,
      nodeType: 'city',
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: after role.php 1');

  response = http.post(
    'https://' + envURL + '/admin/generators/management_mainpane.php',
    {
      time_offset: '-5',
      nodeId: _nodeID,
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: after management_mainpane.php 1');

  response = http.post(
    'https://' + envURL + '/admin/query/role.php',
    {
      action: 'get_admin_tree_node_options',
      nodeId: _nodeID,
      nodeType: 'city',
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: after role.php 2');

  response = http.post(
    'https://' + envURL + '/admin/generators/management_mainpane.php',
    {
      time_offset: '-5',
      nodeId: _nodeID,
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: after management_mainpane.php 2');
}

export function DeleteFolder(tree, headers, _nodeID) {
  if (!validateItem(tree, _nodeID, "city")) {
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    let cities = findByType(tree, 'city')
    _nodeID = cities[1].id
  }

<<<<<<<< HEAD:K6/Scripts/Main.js
  describe('01_07_Printerlogic_DeleteFolder', () => {
    response = http.post('https://'+ envURL +'/admin/query/role.php',
========
  describe('01_09_Printerlogic_DeleteFolder', () => {
    response = http.post('https://' + envURL + '/admin/query/role.php',
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: _nodeID,
      },
      {
<<<<<<<< HEAD:K6/Scripts/Main.js
        headers: {
          accept: 'text/html, */*; q=0.01',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/index.php',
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
    checkResponse(response, {expectStatus: 200});
========
        headers: headers,
      }
    )
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://'+ envURL +'/admin/query/server_write_requests.php',
      {
        action: 'overview_delete',
        'node_ids[]': _nodeID,
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    removeById(tree, _nodeID);
    NodeID = findParentId(tree, _nodeID, 'city')

    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: NodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/index.php',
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
<<<<<<<< HEAD:K6/Scripts/Main.js
    checkResponse(response, {expectStatus: 200});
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

export function ModifyFolder(tree, headers, _nodeID){
  let node

  if(!validateItem(tree, _nodeID, "city")){
    let cities = findByType(tree, 'city')
    node = cities[1]
  } else {
    node = findNode(tree, _nodeID, 'city')
  }

  describe('01_08_Printerlogic_ModifyFolder', () => {
    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: node.id,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/index.php',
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
    checkResponse(response, {expectStatus: 200});
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://'+ envURL +'/admin/query/server_write_requests.php',
      {
        action: 'apply_data',
        setfolder: '1', 
        nodeid: node.id,
        doGetNode: node.id,
        city_title: node.t + '_Modified',
        node_hidden: ''      
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    // NodeID = findBetween(response.body, '<id>', '</id>')

    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: node.id,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/index.php',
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
    checkResponse(response, {expectStatus: 200});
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

export function ModifyPrinter(tree, headers, _nodeID){
  let node

  if(!validateItem(tree, _nodeID, "printer")){
    let printers = findByType(tree, 'printer')
    node = printers[1]
  } else {
    node = findNode(tree, NodeID, 'printer')
  }
  

  describe('01_09_Printerlogic_ModifyPrinter', () => {
    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: node.id,
        nodeType: 'printer',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/index.php',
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
    checkResponse(response, {expectStatus: 200});
    expect(response.status, "response status").to.equal(200)

    response = http.post('https://'+ envURL +'/admin/query/server_write_requests.php',
      {
        action: 'apply_data',
        setprinter: '1',
        nodeid: node.id,
        doGetNode: node.id,
        printer_id: node.oid,
        str_title: node.t + '_modified',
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
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    // NodeID = findBetween(response.body, '<id>', '</id>')

    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: node.id,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1">'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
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
          origin: 'https://'+ envURL +'',
          priority: 'u=1, i',
          referer: 'https://'+ envURL +'/admin/index.php',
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
    checkResponse(response, {expectStatus: 200});
========
    checkResponse(response, { expectStatus: 200 });
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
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

<<<<<<<< HEAD:K6/Scripts/Main.js
export function CreateServiceClient(tree, headers, _nodeID) {
  let serviceclientid = null;
  describe('01_10_Printerlogic_ServiceClient', () => {

    //console.log("service client - role", response.body);

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'folder',
      },
      {
        headers: headers,
      }
    )

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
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

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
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


    response = http.post(
      'https://' + envURL + '/admin/design/add-service-host.php',
      null,
      {
        headers: headers,
      }

    )

    //add-service-host.php

    console.log("service client - add-service-host.php", response.body);

    let now = new Date();
    let serviceHostName = `Perftest${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}${now.getMilliseconds()}`;

    // Generate fully random IP address: randamnum:randamnum:randamnum:randamnum
    let ip1 = Math.floor(Math.random() * 256);
    let ip2 = Math.floor(Math.random() * 256);
    let ip3 = Math.floor(Math.random() * 256);
    let ip4 = Math.floor(Math.random() * 256);
    let randomIP = `${ip1}.${ip2}.${ip3}.${ip4}`;
    console.log("Generated random IP address:", randomIP);


    let payload = {
      serviceHost: {
        name: 'PerfClient_' + _nodeID,
        hostname: randomIP,
        parent_node_id: _nodeID
      }
    };

    // Log the server request payload (after payload is defined)
    console.log("service client ADD - request payload:", JSON.stringify(payload, null, 2));
    response = http.post(
      'https://' + envURL + '/api/service-hosts',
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


    // Extract serviceclientid from JSON response (node.id)
    // serviceclientid is already declared at the top of the function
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
      console.log("Correlated serviceclientid:", serviceclientid);
    } else {
      console.log("serviceclientid not found in response:", response.body);
    }

    // Store the correlated value for use in the next request
    correlation_vars.serviceclientid = serviceclientid;
    let newServiceClient = addObject(tree, _nodeID, { r: "serviceclient", t: "PerfClient_" + _nodeID, id: serviceclientid, oid: 0, ci: 0 });

    // Add serviceclientid to Data and log (injected at this point)
    if (typeof Data !== 'undefined') {
      let serviceClientResult = { serviceclientid: serviceclientid };
      Data.serviceclientid = serviceClientResult && serviceClientResult.serviceclientid ? serviceClientResult.serviceclientid : null;
      console.log('create: ' + JSON.stringify(Data));
    }

    // Prevent ReferenceError if serviceclientid is not found
    if (!serviceclientid) {
      throw new Error("serviceclientid is not defined or not found in the response. Aborting further requests.\nResponse: " + response.body);
    }

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: serviceclientid,
        nodeType: 'service-host',
      },
      {
        headers: headers,
      }
    )

    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeId: serviceclientid,
      },
      {
        headers: headers,
      }
    )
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

    // checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    // expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )


    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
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

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )

    // checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    // expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: _nodeID,
      },
      {
        headers: headers,
      }
    )

    // checkResponse(response, { expectStatus: 200 });
    // expect(response.status, "response status").to.equal(200)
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

    response = http.post(
      'https://' + envURL + '/admin/design/addipaddressrange.php',
      null,
      {
        headers: headers,
      }
    )


    //let now = new Date();
    //let ipTitle = `Perftestip${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}${now.getMilliseconds()}`;
    // Generate random first octet between 180 and 254
    let firstOctet = Math.floor(Math.random() * (254 - 180 + 1)) + 180;
    let ipStart = `${firstOctet}.0.0.0`;
    let ipEnd = `${firstOctet}.0.0.5`;


    response = http.post(
      'https://' + envURL + '/admin/query/treeview_ajax.php',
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
    expect(response.status, "response status").to.equal(200)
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
      console.log("Correlated ipaddressid:", ipaddressid);
    } else {
      console.log("ipaddressid not found in response:", response.body);
    }

    // Store the correlated value for use in the next request
    correlation_vars.ipaddressid = ipaddressid;
    let newIpAddress = addObject(tree, _nodeID, { r: "ipaddress", t: "IPAddress_" + _nodeID, id: ipaddressid, oid: 0, ci: 0 });

    // Add ipaddressid to Data and log (injected at this point)
    if (typeof Data !== 'undefined') {
      let ipResult = { ipaddressid: ipaddressid };
      Data.ipaddressid = ipResult && ipResult.ipaddressid ? ipResult.ipaddressid : null;
      console.log('create: ' + JSON.stringify(Data));
    }

    // Prevent ReferenceError if ipaddressid is not found
    if (!ipaddressid) {
      throw new Error("ipaddressid is not defined or not found in the response. Aborting further requests.\\nResponse: " + response.body);
    }

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: ipaddressid,
        nodeType: 'ipaddressrange',
      },
      {
        headers: headers,
      }
    )

    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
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

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: ipaddressid,
        nodeType: 'ipaddressrange',
      },
      {
        headers: headers,
      }
    )

    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: ipaddressid,
      },
      {
        headers: headers,
      }
    )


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
    console.log('DeleteIPAddress: about to delete ipaddressid =', ipaddressid);

<<<<<<< HEAD:K6/Scripts/Main.js
    // Validate the ipaddressid
    if (!ipaddressid) {
      throw new Error('DeleteIPAddress: ipaddressid is missing or invalid!');
    }

    try {
      // Delete the IP address
      let response = http.post(
        `https://${envURL}/admin/query/server_write_requests.php`,
        {
          action: 'overview_delete',
          'node_ids[]': ipaddressid,
        },
        {
          headers: headers,
        }
      );
      console.log('DeleteIPAddress: delete response:', response.body);

      // Fetch admin tree node options
      response = http.post(
        `https://${envURL}/admin/query/role.php`,
        {
          action: 'get_admin_tree_node_options',
          nodeId: _nodeID,
          nodeType: 'city',
        },
        {
          headers: headers,
        }
      );
      console.log('DeleteIPAddress: after role.php');

      // Update the management main pane
      response = http.post(
        `https://${envURL}/admin/generators/management_mainpane.php`,
        {
          time_offset: '-5',
          nodeId: _nodeID,
        },
        {
          headers: headers,
        }
      );
      console.log('DeleteIPAddress: after management_mainpane.php');
    } catch (error) {
      console.error('DeleteIPAddress: An error occurred:', error.message);
      throw error; // Re-throw the error after logging
    }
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

    Data = CreateFolder(Data.tree, Data.headers, Data.NodeID);
    Data = CreatePrinter(Data.tree, Data.headers, Data.NodeID);
    Data = DeletePrinter(Data.tree, Data.headers, Data.NodeID);
    Data = DeleteFolder(Data.tree, Data.headers, Data.NodeID);
}

export function Modify() {
    Data = Login(Env, envURL, USERNAME, PASSWORD);

    Data = CreateFolder(Data.tree, Data.headers, Data.NodeID);
    Data = CreatePrinter(Data.tree, Data.headers, Data.NodeID);
    Data = ModifyPrinter(Data.tree, Data.headers, Data.NodeID);
    Data = ModifyFolder(Data.tree, Data.headers, Data.NodeID);
}

export function ClientCheckin() {
    CheckIn(envURL, token)
}

export function CreatefolderandServiceClient(Env, envURL, USERNAME, PASSWORD) {
=======
export function CreateFolderandPrinter(Env, envURL, USERNAME, PASSWORD) {
>>>>>>> f3039e7 (modify export function):K6/VA/Scripts/VA_Main.js
========

export function CreatefolderandServiceClient(Env, envURL, USERNAME, PASSWORD) {
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js
  Data = Login(Env, envURL, USERNAME, PASSWORD);
  headers = Data.headers
  NodeID = Data.NodeID
  tree = Data.tree
<<<<<<< HEAD:K6/Scripts/Main.js
  Data = CreateFolder(tree, headers, NodeID);
  Data = CreateServiceClient(tree, headers, NodeID);
  let createResult = CreateServiceClient(tree, headers, NodeID);
  Data = DeleteServiceClient(tree, headers, NodeID, createResult.serviceclient);
  Data = DeleteFolder(tree, headers, NodeID)
}


export function CreatefolderandIPAddress(Env, envURL, USERNAME, PASSWORD) {
  Data = Login(Env, envURL, USERNAME, PASSWORD);
  headers = Data.headers
  NodeID = Data.NodeID
  tree = Data.tree
  Data = CreateFolder(tree, headers, NodeID);
  let ipResult = CreateIPAddress(tree, headers, NodeID);
  Data = DeleteIPAddress(tree, headers, NodeID, ipResult.ipaddressid);
  Data = DeleteFolder(tree, headers, NodeID);
}


=======
  CreateFolder(tree, headers, NodeID);
  CreateServiceClient(tree, headers, NodeID);
  let createResult = CreateServiceClient(tree, headers, NodeID);
  DeleteServiceClient(tree, headers, NodeID, createResult.serviceclient);
  DeleteFolder(tree, headers, NodeID)
}
<<<<<<<< HEAD:K6/Scripts/Main.js
>>>>>>> f3039e7 (modify export function):K6/VA/Scripts/VA_Main.js
========


export function CreatefolderandIPAddress(Env, envURL, USERNAME, PASSWORD) {
  Data = Login(Env, envURL, USERNAME, PASSWORD);
  headers = Data.headers
  NodeID = Data.NodeID
  tree = Data.tree
  CreateFolder(tree, headers, NodeID);
  let ipResult = CreateIPAddress(tree, headers, NodeID);
  DeleteIPAddress(tree, headers, NodeID, ipResult.ipaddressid);
  DeleteFolder(tree, headers, NodeID);
}
>>>>>>>> d0929b4 (second commit):K6/Scripts/IPaddress.js

let correlation_vars = {};
// Creator: WebInspector 537.36

import { sleep } from 'k6'
import http from 'k6/http'
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
import { checkResponse, removeById, addObject, findByType, validateItem, findParentId, encode, findBranchByName, findNode } from '../../Utility.js'
import { } from '../../users.json'

export const options = {
  summaryTrendStats: ['count', 'avg', 'min', 'med', 'max', 'p(90)', 'p(95)'],
  summaryTimeUnit: 's',
  thresholds: {
    'group_duration{group:::01_01_Printerlogic_OpenApp_SASS}': ['p(90) < 2000'],
    'group_duration{group:::01_02_Printerlogic_Login_SASS}': ['p(90) < 2000'],
    'group_duration{group:::01_03_Printerlogic_LoadPage_SASS}': ['p(90) < 2000'],
    'group_duration{group:::01_01_Printerlogic_OpenApp}': ['p(90) < 2000'],
    'group_duration{group:::01_02_Printerlogic_Login}': ['p(90) < 2000'],
    'group_duration{group:::01_03_Printerlogic_LoadPage}': ['p(90) < 2000'],
    'group_duration{group:::01_04_Printerlogic_CreateFolder}': ['p(90) < 2000'],
    'group_duration{group:::01_05_Printerlogic_ServiceClient}': ['p(90) < 2000'],
    'group_duration{group:::01_06_Printerlogic_DeleteServiceClient}': ['p(90) < 2000'],
    'group_duration{group:::01_07_Printerlogic_CreateIPAddress}': ['p(90) < 2000'],
    'group_duration{group:::01_08_Printerlogic_DeleteIPAddress}': ['p(90) < 2000'],
    'group_duration{group:::0101_09_Printerlogic_DeleteFolder}': ['p(90) < 2000'],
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
let response, csrfToken, headers, NodeID, tree, USERNAME, PASSWORD, users, envURL, ott, Env, Data, token

try {
  users = JSON.parse(open('../../users.json'));
} catch (e) {
  console.log("No users.json file found, using credentials from environment variables.");
}
envURL = users ? users[0].envUrl : __ENV.ENVURL || "perfeng02.pl-stage3.com";
USERNAME = users ? users[0].user : __ENV.USERNAME || "devops@vasion.com";
PASSWORD = users ? users[0].pwd : __ENV.PASSWORD || "P3rftesting!";
Env = users ? users[0].env : __ENV.ENV || "SASS";
token = users ? users[0].token : __ENV.TOKEN || "<redacted>";

export default function main() {
  CreatefolderandIPAddress(Env, envURL, USERNAME, PASSWORD)
  //CreatefolderandServiceClient(Env, envURL, USERNAME, PASSWORD) 

}

export function Login(Env, envURL, USERNAME, PASSWORD) {
  let Data
  console.log("Environment: " + Env);
  if (Env == "SASS") {
    Data = SassLogin(envURL, USERNAME, PASSWORD);
  } else {
    Data = VALogin(envURL, USERNAME, PASSWORD);
  }
  const LoginData = Data
  const headers = LoginData.headers
  let NodeID = LoginData.NodeID
  let tree = LoginData.tree

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

export function SassLogin(envURL, USERNAME, PASSWORD) {
  const str = envURL;
  const base = str.split(".")[0];

  describe('01_01_Printerlogic_OpenApp_SASS', () => {
    response = http.get('https://' + base + '.pl-stage3.com/admin/', {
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

    response = http.get('https://' + base + '.pl-stage3.com/admin/start-session', {
      headers: {
        accept: 'application/json, text/javascript, */*; q=0.01',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://' + base + '.pl-stage3.com/admin/',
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

    response = http.post('https://' + base + '.pl-stage3.com/lib/common/browse_complete.php',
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
          origin: 'https://' + base + '.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.pl-stage3.com/admin/',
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

    response = http.get('https://' + base + '.vac.pl-stage3.com/login?redirect=/print', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        referer: 'https://' + base + '.pl-stage3.com/',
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

    response = http.get('https://' + base + '.vac.pl-stage3.com/vac-ui-stack/importmap.json', {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1, i',
        referer: 'https://' + base + '.vac.pl-stage3.com/login?redirect=/print',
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

    response = http.get('https://plat-api.app.pl-stage3.com/v1/tenants/' + base + '/settings', {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://' + base + '.vac.pl-stage3.com',
        priority: 'u=1, i',
        referer: 'https://' + base + '.vac.pl-stage3.com/',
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
      '{"api_key":"f8cc4558e3b96fd76da7dcd0acdc1c6e","events":[{"device_id":"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e","session_id":1756828980745,"time":1756828980745,"platform":"Web","language":"en-US","ip":"$remote","insert_id":"e40bbe3c-9d5a-4fb7-a8fa-84f4d31d7c02","event_type":"session_start","event_id":0,"library":"amplitude-ts/2.20.1","user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"},{"device_id":"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e","session_id":1756828980745,"time":1756828980749,"platform":"Web","language":"en-US","ip":"$remote","insert_id":"4559392a-1bce-4a32-a542-9be6d43b5275","event_type":"[Amplitude] Page Viewed","event_properties":{"referrer":"https://' + base + '.pl-stage3.com/","referring_domain":"' + base + '.pl-stage3.com","[Amplitude] Page Domain":"' + base + '.vac.pl-stage3.com","[Amplitude] Page Location":"https://' + base + '.vac.pl-stage3.com/login?redirect=/print","[Amplitude] Page Path":"/login","[Amplitude] Page Title":"Vasion Automate","[Amplitude] Page URL":"https://' + base + '.vac.pl-stage3.com/login","[Amplitude] Page Counter":1},"event_id":1,"library":"amplitude-ts/2.20.1","user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"},{"device_id":"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e","session_id":1756828980745,"time":1756828980749,"platform":"Web","language":"en-US","ip":"$remote","insert_id":"86ef10a5-f7b6-4f6f-9d5b-60c467b5ede4","event_type":"Initialized","event_properties":{"app":"Vai","env":"virtual-appliance","instance":null},"event_id":2,"library":"amplitude-ts/2.20.1","user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36"}],"options":{},"client_upload_time":"2025-09-02T16:03:01.765Z","request_metadata":{"sdk":{"metrics":{"histogram":{"remote_config_fetch_time_API_success":1818}}}}}',
      {
        headers: {
          accept: '*/*',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/json',
          origin: 'https://' + base + '.vac.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.vac.pl-stage3.com/',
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
    response = http.post('https://plat-api.app.pl-stage3.com/v1/login/simple',
      '{"username":"' + USERNAME + '","password":"' + PASSWORD + '"}',
      {
        headers: {
          accept: 'application/json, text/plain, */*',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/json',
          origin: 'https://' + base + '.vac.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.vac.pl-stage3.com/',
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
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('loggedin":"true');

    response = http.get('https://plat-api.app.pl-stage3.com/v1/tokens/users', {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://' + base + '.vac.pl-stage3.com',
        priority: 'u=1, i',
        referer: 'https://' + base + '.vac.pl-stage3.com/',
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
    response = http.get('https://' + base + '.vac.pl-stage3.com/?redirect=%2Fprint', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        referer: 'https://' + base + '.vac.pl-stage3.com/login?redirect=/print',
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


    response = http.get('https://' + base + '.vac.pl-stage3.com/print', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0, i',
        referer: 'https://' + base + '.vac.pl-stage3.com/?redirect=%2Fprint',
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


    response = http.post('https://plat-api.app.pl-stage3.com/v1/one-time-tokens', null, {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://' + base + '.vac.pl-stage3.com',
        priority: 'u=1, i',
        referer: 'https://' + base + '.vac.pl-stage3.com/',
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

    response = http.post('https://' + base + '.pl-stage3.com/admin/',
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
          origin: 'https://' + base + '.vac.pl-stage3.com',
          priority: 'u=0, i',
          referer: 'https://' + base + '.vac.pl-stage3.com/',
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


    response = http.get('https://' + base + '.pl-stage3.com/admin/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'cache-control': 'max-age=0',
        priority: 'u=0, i',
        referer: 'https://' + base + '.vac.pl-stage3.com/',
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

    response = http.post('https://' + base + '.pl-stage3.com/lib/common/browse_complete.php',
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
          origin: 'https://' + base + '.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.pl-stage3.com/admin/',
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

    response = http.post('https://' + base + '.pl-stage3.com/lib/common/browse_complete.php?',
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
          origin: 'https://' + base + '.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.pl-stage3.com/admin/',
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
    tree = JSON.parse(response.body)
    tree = findBranchByName(tree.n[0], 'PerformanceRootTest')

    // Grab its id
    NodeID = tree ? tree.id : null;

    response = http.post('https://' + base + '.pl-stage3.com/admin/query/role.php',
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
          origin: 'https://' + base + '.pl-stage3.com',
          priority: 'u=1, i',
          referer: 'https://' + base + '.pl-stage3.com/admin/',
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
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    headers = {
      accept: 'application/xml, text/xml, */*; q=0.01',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
      origin: 'https://' + base + '.pl-stage3.com',
      priority: 'u=1, i',
      referer: 'https://' + base + '.pl-stage3.com/admin/',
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

      response = http.post('https://' + base + '.pl-stage3.com/admin/generators/management_mainpane.php',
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
            origin: 'https://' + base + '.pl-stage3.com',
            priority: 'u=1, i',
            referer: 'https://' + base + '.pl-stage3.com/admin/',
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
    tree = JSON.parse(response.body).n[0]
    tree = findBranchByName(tree, 'PerformanceRootTest')

    // Grab its id
    const NodeID = tree ? tree.id : null;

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
    expect(response.status, "response status").to.equal(200)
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

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}

//folders have their parent node appended to folderName
export function CreateFolder(tree, headers, _nodeID) {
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

export function CreateServiceClient(tree, headers, _nodeID) {
  let serviceclientid = null;
  describe('01_05_Printerlogic_ServiceClient', () => {

    //console.log("service client - role", response.body);

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'folder',
      },
      {
        headers: headers,
      }
    )

    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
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

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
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


    response = http.post(
      'https://' + envURL + '/admin/design/add-service-host.php',
      null,
      {
        headers: headers,
      }

    )

    //add-service-host.php

    console.log("service client - add-service-host.php", response.body);

    let now = new Date();
    let serviceHostName = `Perftest${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}${now.getMilliseconds()}`;

    // Generate fully random IP address: randamnum:randamnum:randamnum:randamnum
    let ip1 = Math.floor(Math.random() * 256);
    let ip2 = Math.floor(Math.random() * 256);
    let ip3 = Math.floor(Math.random() * 256);
    let ip4 = Math.floor(Math.random() * 256);
    let randomIP = `${ip1}.${ip2}.${ip3}.${ip4}`;
    console.log("Generated random IP address:", randomIP);


    let payload = {
      serviceHost: {
        name: 'PerfClient_' + _nodeID,
        hostname: randomIP,
        parent_node_id: _nodeID
      }
    };

    // Log the server request payload (after payload is defined)
    console.log("service client ADD - request payload:", JSON.stringify(payload, null, 2));
    response = http.post(
      'https://' + envURL + '/api/service-hosts',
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


    // Extract serviceclientid from JSON response (node.id)
    // serviceclientid is already declared at the top of the function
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
      console.log("Correlated serviceclientid:", serviceclientid);
    } else {
      console.log("serviceclientid not found in response:", response.body);
    }

    // Store the correlated value for use in the next request
    correlation_vars.serviceclientid = serviceclientid;
    let newServiceClient = addObject(tree, _nodeID, { r: "serviceclient", t: "PerfClient_" + _nodeID, id: serviceclientid, oid: 0, ci: 0 });

    // Add serviceclientid to Data and log (injected at this point)
    if (typeof Data !== 'undefined') {
      let serviceClientResult = { serviceclientid: serviceclientid };
      Data.serviceclientid = serviceClientResult && serviceClientResult.serviceclientid ? serviceClientResult.serviceclientid : null;
      console.log('create: ' + JSON.stringify(Data));
    }

    // Prevent ReferenceError if serviceclientid is not found
    if (!serviceclientid) {
      throw new Error("serviceclientid is not defined or not found in the response. Aborting further requests.\nResponse: " + response.body);
    }

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: serviceclientid,
        nodeType: 'service-host',
      },
      {
        headers: headers,
      }
    )

    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeId: serviceclientid,
      },
      {
        headers: headers,
      }
    )
  })


  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
    serviceclient: serviceclientid,
  }
}

export function DeleteServiceClient(tree, headers, _nodeID, serviceclientid) {
  describe('01_06_Printerlogic_DeleteServiceClient', () => {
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

    // checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    // expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
    checkResponse(response, { expectStatus: 200 });
    expect(response.status, "response status").to.equal(200)

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )


    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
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

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )

    // checkResponse(response, { expectStatus: 200, mustInclude: '<result code="1">' });
    // expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: _nodeID,
      },
      {
        headers: headers,
      }
    )

    // checkResponse(response, { expectStatus: 200 });
    // expect(response.status, "response status").to.equal(200)
  })

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
  }
}



export function CreateIPAddress(tree, headers, _nodeID) {

  let ipaddressid = null;
  describe('01_07_Printerlogic_CreateIPAddress', () => {

    response = http.post(
      'https://' + envURL + '/admin/design/addipaddressrange.php',
      null,
      {
        headers: headers,
      }
    )


    //let now = new Date();
    //let ipTitle = `Perftestip${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}${now.getMilliseconds()}`;
    // Generate random first octet between 180 and 254
    let firstOctet = Math.floor(Math.random() * (254 - 180 + 1)) + 180;
    let ipStart = `${firstOctet}.0.0.0`;
    let ipEnd = `${firstOctet}.0.0.5`;


    response = http.post(
      'https://' + envURL + '/admin/query/treeview_ajax.php',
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
    expect(response.status, "response status").to.equal(200)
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
      console.log("Correlated ipaddressid:", ipaddressid);
    } else {
      console.log("ipaddressid not found in response:", response.body);
    }

    // Store the correlated value for use in the next request
    correlation_vars.ipaddressid = ipaddressid;
    let newIpAddress = addObject(tree, _nodeID, { r: "ipaddress", t: "IPAddress_" + _nodeID, id: ipaddressid, oid: 0, ci: 0 });

    // Add ipaddressid to Data and log (injected at this point)
    if (typeof Data !== 'undefined') {
      let ipResult = { ipaddressid: ipaddressid };
      Data.ipaddressid = ipResult && ipResult.ipaddressid ? ipResult.ipaddressid : null;
      console.log('create: ' + JSON.stringify(Data));
    }

    // Prevent ReferenceError if ipaddressid is not found
    if (!ipaddressid) {
      throw new Error("ipaddressid is not defined or not found in the response. Aborting further requests.\\nResponse: " + response.body);
    }

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: ipaddressid,
        nodeType: 'ipaddressrange',
      },
      {
        headers: headers,
      }
    )

    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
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

    response = http.post(
      'https://' + envURL + '/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: ipaddressid,
        nodeType: 'ipaddressrange',
      },
      {
        headers: headers,
      }
    )

    expect(response.body, 'response contains successful').to.include('<result code="1">');

    response = http.post(
      'https://' + envURL + '/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: ipaddressid,
      },
      {
        headers: headers,
      }
    )


  })

  return {
    tree: tree,
    headers: headers,
    NodeID: NodeID,
    ipaddressid: ipaddressid,
  }
}

export function DeleteIPAddress(tree, headers, _nodeID, ipaddressid) {
  // Log the value before any request
  console.log('DeleteIPAddress: about to delete ipaddressid =', ipaddressid);
  if (!ipaddressid) {
    throw new Error('DeleteIPAddress: ipaddressid is missing or invalid!');
  }

  let response = http.post(
    'https://' + envURL + '/admin/query/server_write_requests.php',
    {
      action: 'overview_delete',
      'node_ids[]': ipaddressid,
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: delete response:', response.body);

  response = http.post(
    'https://' + envURL + '/admin/query/role.php',
    {
      action: 'get_admin_tree_node_options',
      nodeId: _nodeID,
      nodeType: 'city',
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: after role.php 1');

  response = http.post(
    'https://' + envURL + '/admin/generators/management_mainpane.php',
    {
      time_offset: '-5',
      nodeId: _nodeID,
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: after management_mainpane.php 1');

  response = http.post(
    'https://' + envURL + '/admin/query/role.php',
    {
      action: 'get_admin_tree_node_options',
      nodeId: _nodeID,
      nodeType: 'city',
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: after role.php 2');

  response = http.post(
    'https://' + envURL + '/admin/generators/management_mainpane.php',
    {
      time_offset: '-5',
      nodeId: _nodeID,
    },
    {
      headers: headers,
    }
  );
  console.log('DeleteIPAddress: after management_mainpane.php 2');
}

export function DeleteFolder(tree, headers, _nodeID) {
  if (!validateItem(tree, _nodeID, "city")) {
    let cities = findByType(tree, 'city')
    _nodeID = cities[1].id
  }

  describe('01_09_Printerlogic_DeleteFolder', () => {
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
        headers: headers,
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
    expect(response.body, 'response contains successful').to.include('<result code="1">');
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


export function CreatefolderandServiceClient(Env, envURL, USERNAME, PASSWORD) {
  Data = Login(Env, envURL, USERNAME, PASSWORD);
  headers = Data.headers
  NodeID = Data.NodeID
  tree = Data.tree
  CreateFolder(tree, headers, NodeID);
  CreateServiceClient(tree, headers, NodeID);
  let createResult = CreateServiceClient(tree, headers, NodeID);
  DeleteServiceClient(tree, headers, NodeID, createResult.serviceclient);
  DeleteFolder(tree, headers, NodeID)
}


export function CreatefolderandIPAddress(Env, envURL, USERNAME, PASSWORD) {
  Data = Login(Env, envURL, USERNAME, PASSWORD);
  headers = Data.headers
  NodeID = Data.NodeID
  tree = Data.tree
  CreateFolder(tree, headers, NodeID);
  let ipResult = CreateIPAddress(tree, headers, NodeID);
  DeleteIPAddress(tree, headers, NodeID, ipResult.ipaddressid);
  DeleteFolder(tree, headers, NodeID);
}

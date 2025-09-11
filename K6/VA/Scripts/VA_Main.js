// Creator: WebInspector 537.36

import { sleep, group, check, fail } from 'k6'
import http from 'k6/http'
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
import { checkResponse, addItemToJson, getResourceIdFromObject, failureLogs, removeById, addObject, findByType, findById, validateItem, findParentId, encode, findBranchByName  } from '../../../Utility.js'
import {} from '../../../users.json'

export const options = {
  summaryTrendStats: ['count', 'avg', 'min', 'med', 'max', 'p(90)', 'p(95)'],
  summaryTimeUnit: 's',
   thresholds: {
    'group_duration{group:::01_01_Printerlogic_OpenApp}': ['p(90) < 2000'],
    'group_duration{group:::01_02_Printerlogic_Login}': ['p(90) < 2000'],
    'group_duration{group:::01_03_Printerlogic_LoadPage}': ['p(90) < 2000'],
    'group_duration{group:::01_04_Printerlogic_CreateFolder}': ['p(90) < 2000'],
    'group_duration{group:::01_05_Printerlogic_CreatePrinter}': ['p(90) < 2000'],
    'group_duration{group:::01_06_Printerlogic_DeletePrinter}': ['p(90) < 2000'],
    'group_duration{group:::01_07_Printerlogic_DeleteFolder}': ['p(90) < 2000'],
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
let response, csrfToken, headers, NodeID, tree, rootTestNode, USERNAME, PASSWORD, users, envURL, checkOutput, ott

try {
  users = JSON.parse(open('../../../users.json'));
} catch (e) {
  console.log("No users.json file found, using credentials from environment variables.");
}
envURL = users ? users[0].env : __ENV.ENVIRONMENT || "'+ envURL +'";
USERNAME = users ? users[0].user : __ENV.USERNAME || "perf";
PASSWORD = users ? users[0].pwd : __ENV.PASSWORD || "<redacted>";


export default function main() {
  // OpenApp();
  SassLogin();
  // VALogin();
  for(let i=0; i<2; i++){
    CreateFolder(NodeID, 'PerformanceTest');   //rootTestNode is the folder where performance folders and printers will be created
  }
   CreatePrinter(NodeID);
  const num = Math.floor(Math.random() * 10) + 1;
  // if(num === 1){
    // DeletePrinter(NodeID);
    // DeleteFolder(NodeID);
  // }
  // Modify();  
  // Logout()
  }

export function OpenApp() {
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
}

export function SassLogin(){
  const str = envURL;
  const base = str.split(".")[0];

  group('01_01_Printerlogic_OpenApp_SASS', function () {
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
    check(response, { "status equals 200": (r) => r.status === 200 });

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
    check(response, { "status equals 200": (r) => r.status === 200 });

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
    check(response, { "status equals 200": (r) => r.status === 200 });
  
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

    response = http.get('https://plat-api.app.pl-stage3.com/v1/tenants/'+ base +'/settings', {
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
  })

  // Automatically added sleep
  sleep(1)

  group('01_02_Printerlogic_Login_SASS', function () {
    response = http.post('https://plat-api.app.pl-stage3.com/v1/login/simple',
      '{"username":"devops@vasion.com","password":"P3rftesting!"}',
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
    check(response, { "status equals 200": (r) => r.status === 200 });
    // console.log('login: '+ response.body);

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
    check(response, { "status equals 200": (r) => r.status === 200 });
    // console.log('tokens: '+ response.body);
  })

  group('01_03_Printerlogic_LoadPage_SASS', function () {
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
        check(response, { "status equals 200": (r) => r.status === 200 });
    
    response = http.get('https://'+ base +'.vac.pl-stage3.com/print', {
        headers: {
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
    check(response, { "status equals 200": (r) => r.status === 200 });
    // console.log('print: '+ response.status);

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
    check(response, { "status equals 201": (r) => r.status === 201 });
    ott = findBetween(response.body, 'token":"', '"')
    // console.log('tokens: '+ response.status);
    // console.log('token: ' + ott)
    // console.log('tokens: '+ response.body);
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
                referer: 'https://'+ base +'.vac.pl-stage3.com/',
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
    check(response, { "status equals 200": (r) => r.status === 200 });
    csrfToken = findBetween(response.body, 'csrf-token" content="', '">')
    // console.log('Admin: '+ response.body);
    // console.log('csrfToken: ' + csrfToken);
        
    
    response = http.get('https://'+ base +'.pl-stage3.com/admin/', {
        headers: {
        accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'cache-control': 'max-age=0',
        priority: 'u=0, i',
        referer: 'https://'+ base +'.vac.pl-stage3.com/',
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
    check(response, { "status equals 200": (r) => r.status === 200 });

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
    check(response, { "status equals 200": (r) => r.status === 200 });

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
    check(response, { "status equals 200": (r) => r.status === 200 });
    // console.log(response.body)
    tree = JSON.parse(response.body)
    // console.log(tree.n[0])
    tree =  findBranchByName(tree.n[0], 'PerformanceRootTest' )
    // console.log(tree)

    // Find the root folder object by name
    const node = tree.n?.find(item => item.r === "city" && item.t === "PerformanceRootTest")  ?? null
    // console.log(node)

    // Grab its id
    rootTestNode = node ? node.id : null;
    NodeID = rootTestNode;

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
    // console.log('role: '+ JSON.stringify(response));
    check(response, { "status equals 200": (r) => r.status === 200 });
    check(response, {"Login result code 1": (r) => r.body.includes('<result code="1">')})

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
    check(response, { "status equals 200": (r) => r.status === 200 });

  })

  // Automatically added sleep
  sleep(1)
}

export function VALogin() {    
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
    // console.log('Login: ' + JSON.stringify(response));
    expect(response.status, "response status").to.equal(200)  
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
    expect(response.status, "response status").to.equal(200)
    // console.log('admin: ' + JSON.stringify(response.body));
    csrfToken = findBetween(response.body, 'csrf-token" content="', '">')
    // console.log('csrf: ' + csrfToken)
    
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
    expect(response.status, "response status").to.equal(200)
    // console.log('startSession: ' + JSON.stringify(response));
    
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
    //console.log('complete: ' + JSON.stringify(response.body));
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
    expect(response.status, "response status").to.equal(200)
    // console.log('browse_complete: ' + JSON.stringify(response));
    tree = JSON.parse(response.body).n[0]
    tree =  findBranchByName(tree, 'PerformanceRootTest' )
    //  console.log(tree)

    // Find the root folder object by name
    const node = tree.n?.find(item => item.r === "city" && item.t === "PerformanceRootTest")  ?? null
    // console.log(node)

    // Grab its id
    rootTestNode = node ? node.id : null;
    NodeID = rootTestNode;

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
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');
    // console.log('role: ' + JSON.stringify(response.body));

    response = http.post('https://'+ envURL +'/admin/generators/management_mainpane.php',
      {
        time_offset: '-5',
        nodeid: '2',
      },
      {
         headers: headers,
      }
    )
    expect(response.status, "response status").to.equal(200)
    // console.log('management_mainpane: ' + JSON.stringify(response.body));
    // console.log(headers)
  })

  // Automatically added sleep
  sleep(1)
}

//folders have their parent node appended to folderName
export function CreateFolder(_nodeID, _folderName) {
  if (!rootTestNode){
    _nodeID = '2'
    _folderName = 'PerformanceRootTest'
  }else{
    _folderName = _folderName + '_' + _nodeID 
  }
  describe('01_04_Printerlogic_CreateFolder', () => {
    // console.log('createfolder ' +_nodeID)
    // console.log(headers)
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
    // console.log('role: ' + JSON.stringify(response));
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');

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
    expect(response.status, "response status").to.equal(200)
    // console.log('addFolder: ' + JSON.stringify(response.body));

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
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1"><desc>Successful</desc>'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');
    // console.log('treeviewajax: ' + JSON.stringify(response.body));
    NodeID = findBetween(response.body, '<id>', '</id>')
    rootTestNode = NodeID

    // const newFolder = addItemToJson(tree, _nodeID, 'city', _folderName, NodeID)
    let newFolder = addObject(tree, _nodeID, { r: "city", t: _folderName, id: NodeID });
    // console.log('newfolder added: ' + newFolder + NodeID);
    // console.log('tree: ' + JSON.stringify(tree));
    // console.log('newfolder: '+JSON.stringify(newFolder))
    // console.log(JSON.stringify(tree))
    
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
    console.log('role: ' + JSON.stringify(response));
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');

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
    expect(response.status, "response status").to.equal(200)
  })
  // Automatically added sleep
  sleep(1)
}

export function CreatePrinter(_nodeID){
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
      expect(response.status, "response status").to.equal(200)
      expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');
      // console.log('role: ' + JSON.stringify(response));

      response = http.post('https://'+ envURL +'/admin/design/addip.php', null, {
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
      })
      expect(response.status, "response status").to.equal(200)
      // console.log('addIP: ' + JSON.stringify(response.body));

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
      checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1"><desc>Successful</desc>'});
      expect(response.status, "response status").to.equal(200)
      expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');
      // console.log('TreeView: ' + JSON.stringify(response.body));
      NodeID = findBetween(response.body, '<id>', '</id>')
      // const newPrinter = addItemToJson(tree, _nodeID, 'printer', 'PerformancePrinter_'+ _nodeID, NodeID)
      let newPrinter = addObject(tree, _nodeID, {r:"printer",t:"PerformancePrinter_"+_nodeID,"id":NodeID,"oid":0,"ci":0});
      // console.log('newPrinter: '+ newPrinter + NodeID);
      // console.log('tree: ' + JSON.stringify(tree));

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
      expect(response.status, "response status").to.equal(200)
      expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');
      // console.log('role: ' + JSON.stringify(response.body));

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
      expect(response.status, "response status").to.equal(200)
      // console.log('mainPane: ' + JSON.stringify(response.body));
    })
    // Automatically added sleep
  sleep(1)
}

export function DeletePrinter(_nodeID){
  // _nodeID = getResourceIdFromObject(tree, _nodeID, "printer")
  // console.log('findbyID: '+ JSON.stringify(findById(tree, _nodeID)))
  // console.log(tree)
  // if(!findById(tree, _nodeID)){
  //   let findme = findById(tree, _nodeID)
  //   console.log('find printer' +JSON.stringify(findme))
  //    if(!JSON.parse.findById(tree, _nodeID).r=='printer'){
  //   let printers = findByType(tree, 'printer')
  // console.log('printers: '+ JSON.stringify(printers))
  // }}
  if(!validateItem(tree, _nodeID, "printer")){
    let printers = findByType(tree, 'printer')
    // console.log('printers: '+ JSON.stringify(printers))
    // console.log(_nodeID +'replaced with: '+ printers[1].id)
    _nodeID = printers[1].id
  }
  
  describe('01_06_Printerlogic_DeletePrinter', () => {
    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'printer',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1"><desc>Successful</desc>'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');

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
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1"><desc>Successful</desc>'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');
    let printerRemoved = removeById(tree, _nodeID);
    console.log('Printer Remove: '+ printerRemoved + _nodeID)
    // console.log('deleteprinter: '+ response.body)
   NodeID = findParentId(tree, _nodeID)
    // console.log('NodeID' +NodeID)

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
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1"><desc>Successful</desc>'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');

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
    expect(response.status, "response status").to.equal(200)
  })
  // Automatically added sleep
  sleep(1)
}

export function DeleteFolder(_nodeID){
  // _nodeID = getResourceIdFromObject(tree, _nodeID, "city")
  //  console.log('findbyID: '+ JSON.stringify(findById(tree, _nodeID)))
  // if(!findById(tree, _nodeID)){
  //   if(!JSON.parse.findById(tree, _nodeID).r=='city'){
  //   let cities = findByType(tree, 'city')
  //   // console.log('cities: '+ JSON.stringify(cities))
  //   // console.log('Id not found: '+_nodeID)
  //   _nodeID = cities[1].id
  //   // console.log('ID replaced with: '+ _nodeID)
  //   // console.log(tree)
  // }}
  if(!validateItem(tree, _nodeID, "city")){
    let cities = findByType(tree, 'city')
    // console.log('printers: '+ JSON.stringify(cities))
    // console.log(_nodeID +'replacced with: '+ cities[1].id)
    _nodeID = cities[1].id
  }

  describe('01_07_Printerlogic_DeleteFolder', () => {
    response = http.post('https://'+ envURL +'/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1"><desc>Successful</desc>'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');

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
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1"><desc>Successful</desc>'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');
    let folderRemoved = removeById(tree, _nodeID);
    // console.log('Folder Remove: '+ folderRemoved + _nodeID)
    //NodeID = findParentId(tree, _nodeID)
    NodeID = findParentId(tree, _nodeID, 'city')
    // console.log('NodeID' +NodeID)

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
    checkResponse(response, {expectStatus: 200, mustInclude: '<result code="1"><desc>Successful</desc>'});
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1"><desc>Successful</desc>');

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
    expect(response.status, "response status").to.equal(200)
  })
  // Automatically added sleep
  sleep(1)
}

// export function handleSummary(data) {
//   return {
//     "summary.json": JSON.stringify(data, null, 2),
//     "failures.json": JSON.stringify(failureLogs, null, 2), // write all failures
//     // stdout: JSON.stringify(data, null, 2), // still print summary
//   };
// }



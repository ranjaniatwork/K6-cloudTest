// Creator: WebInspector 537.36

import { sleep } from 'k6'
import http from 'k6/http'
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
import { checkResponse, encode, findBranchByName } from '../../Utility.js'

let response, csrfToken, headers, NodeID, tree, ott, UserTree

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

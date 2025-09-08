// Creator: WebInspector 537.36

import { sleep, group, check } from 'k6'
import http from 'k6/http'
import exec from "k6/execution";
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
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
  },
}
let response, csrfToken, headers, NodeID, tree, rootTestNode, USERNAME, PASSWORD, users, envURL

try {
  users = JSON.parse(open('../../../users.json'));
} catch (e) {
  console.log("No users.json file found, using credentials from environment variables.");
}
envURL = users ? users[0].env : __ENV.ENVIRONMENT || "teceno-va2.user.pl-labs.com";
USERNAME = users ? users[0].user : __ENV.USERNAME || "perf";
PASSWORD = users ? users[0].pwd : __ENV.PASSWORD || "<redacted>";


export default function main() {
  OpenApp();
  Login();
  for(let i=0; i<2; i++){
    CreateFolder(NodeID, 'PerformanceTest');   //rootTestNode is the folder where performance folders and printers will be created
  }
  CreatePrinter(NodeID);
  DeletePrinter(NodeID);
  DeleteFolder(NodeID);
  // Modify();  
  // Logout()
  }

export function OpenApp() {
  group('01_01_Printerlogic_OpenApp', function () {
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
export function Login() {    
  group('01_02_Printerlogic_Login', function () {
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
    check(response, { "status equals 200": (r) => r.status === 200 });  
  })

  group('01_03_Printerlogic_LoadPage', function () {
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
    check(response, { "status equals 200": (r) => r.status === 200 });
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
    check(response, { "status equals 200": (r) => r.status === 200 });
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
    check(response, { "status equals 200": (r) => r.status === 200 });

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
    check(response, { "status equals 200": (r) => r.status === 200 });
    // console.log('browse_complete: ' + JSON.stringify(response));
    tree = JSON.parse(response.body).n[0]
    console.log(tree)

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
    check(response, { "status equals 200": (r) => r.status === 200 });
    check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});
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
    check(response, { "status equals 200": (r) => r.status === 200 });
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
  group('01_04_Printerlogic_CreateFolder', function () {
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
    check(response, { "status equals 200": (r) => r.status === 200 });
    check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});
    // console.log('role: ' + JSON.stringify(response.body));
    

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
    check(response, { "status equals 200": (r) => r.status === 200 });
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
    check(response, { "status equals 200": (r) => r.status === 200 });
    check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});
    // console.log('treeviewajax: ' + JSON.stringify(response.body));
    NodeID = findBetween(response.body, '<id>', '</id>')
    rootTestNode = NodeID

    const newFolder = addItemToJson(tree, _nodeID, 'city', _folderName, NodeID)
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
    check(response, { "status equals 200": (r) => r.status === 200 });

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
    check(response, { "status equals 200": (r) => r.status === 200 });
  })
  // Automatically added sleep
  sleep(1)
}

export function CreatePrinter(_nodeID){
  group('01_05_Printerlogic_CreatePrinter', function () {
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
      check(response, { "status equals 200": (r) => r.status === 200 });
      check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});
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
      check(response, { "status equals 200": (r) => r.status === 200 });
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
      check(response, { "status equals 200": (r) => r.status === 200 });
      check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});
      // console.log('TreeView: ' + JSON.stringify(response.body));
      NodeID = findBetween(response.body, '<id>', '</id>')
      const newPrinter = addItemToJson(tree, _nodeID, 'printer', 'PerformancePrinter_'+ _nodeID, NodeID)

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
      check(response, { "status equals 200": (r) => r.status === 200 });
      check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});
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
      check(response, { "status equals 200": (r) => r.status === 200 });
      // console.log('mainPane: ' + JSON.stringify(response.body));
    })
}

export function DeletePrinter(_nodeID){
  _nodeID = getResourceIdFromObject(tree, _nodeID, "printer")
  
  group('01_06_Printerlogic_DeletePrinter', function () {
    response = http.post('https://teceno-va2.user.pl-labs.com/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'printer',
      },
      {
        headers: headers,
      }
    )
    check(response, { "status equals 200": (r) => r.status === 200 });
    check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});

    response = http.post('https://teceno-va2.user.pl-labs.com/admin/generators/management_mainpane.php',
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
          origin: 'https://teceno-va2.user.pl-labs.com',
          priority: 'u=1, i',
          referer: 'https://teceno-va2.user.pl-labs.com/admin/index.php',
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

    response = http.post('https://teceno-va2.user.pl-labs.com/admin/query/server_write_requests.php',
      {
        action: 'overview_delete',
        'node_ids[]': _nodeID,
      },
      {
        headers: headers,
      }
    )
    check(response, { "status equals 200": (r) => r.status === 200 });
    // console.log('deleteprinter: '+ response.body)
    NodeID = _nodeID - 1
    // console.log('NodeID' +NodeID)

    response = http.post('https://teceno-va2.user.pl-labs.com/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: NodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    check(response, { "status equals 200": (r) => r.status === 200 });
    check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});

    response = http.post('https://teceno-va2.user.pl-labs.com/admin/generators/management_mainpane.php',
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
          origin: 'https://teceno-va2.user.pl-labs.com',
          priority: 'u=1, i',
          referer: 'https://teceno-va2.user.pl-labs.com/admin/index.php',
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
}

export function DeleteFolder(_nodeID){
  console.log(tree);
  
  console.log(_nodeID)
  _nodeID = getResourceIdFromObject(tree, _nodeID, "city")
  console.log(getResourceIdFromObject(tree, _nodeID, "city"));
  console.log(_nodeID)

  group('01_07_Printerlogic_DeleteFolder', function () {
    response = http.post('https://teceno-va2.user.pl-labs.com/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: _nodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    check(response, { "status equals 200": (r) => r.status === 200 });
    check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});

    response = http.post('https://teceno-va2.user.pl-labs.com/admin/generators/management_mainpane.php',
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
          origin: 'https://teceno-va2.user.pl-labs.com',
          priority: 'u=1, i',
          referer: 'https://teceno-va2.user.pl-labs.com/admin/index.php',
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

    response = http.post('https://teceno-va2.user.pl-labs.com/admin/query/server_write_requests.php',
      {
        action: 'overview_delete',
        'node_ids[]': _nodeID,
      },
      {
        headers: headers,
      }
    )
    check(response, { "status equals 200": (r) => r.status === 200 });
    NodeID = _nodeID - 1
    // console.log('NodeID' +NodeID)

    response = http.post('https://teceno-va2.user.pl-labs.com/admin/query/role.php',
      {
        action: 'get_admin_tree_node_options',
        nodeId: NodeID,
        nodeType: 'city',
      },
      {
        headers: headers,
      }
    )
    check(response, { "status equals 200": (r) => r.status === 200 });
    check(response, {'response contains successful result': (r) =>r.body.includes('<result code="1"><desc>Successful</desc>')});

    response = http.post('https://teceno-va2.user.pl-labs.com/admin/generators/management_mainpane.php',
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
          origin: 'https://teceno-va2.user.pl-labs.com',
          priority: 'u=1, i',
          referer: 'https://teceno-va2.user.pl-labs.com/admin/index.php',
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
}
// TM - encode function from common-5395cd5a65.js
// Modified to include missing variable declarations, e.g. "var i=0;"
var encode = {
	alphabet: ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z','0','1','2','3','4','5','6','7','8','9','+','/'],
	dec2bin: function (dec) {
		return ('00000000' + (dec >>> 0).toString(2)).slice(-8);
	},

	bin2dec: function (binStr) {
		return parseInt(binStr,2);
	},

	char2dec: function (alpha) {
		if(alpha.length > 1 || alpha.length < 1){
			return null;
		}
		return alpha.charCodeAt(0);
	},

	string2byteStr: function (str){
    let D, B;
		var byteStr = '';
		for(var i=0;i<str.length;i++){
			D = this.char2dec(str[i]);
			B = this.dec2bin(D);
			byteStr += B;
		}
		return byteStr;
	},

	splitAtSix: function (str) {
		var sixBinArr = [];
		var t = '';
		for(var i = 0; i < str.length; i++){
			t += str[i];
			if(t.length % 6 == 0 && i != 0){
				sixBinArr.push(t);
				t = '';
			}
		}
		return sixBinArr;
	},

	bin2char64: function (str) {
		var idx = parseInt(str,2);
		return this.alphabet[idx];
	},

	padString: function (str){
		// padd to length of 63
		var overallLength = str.length + ( 3 - (str.length % 3)); // how many to get to multiple of 3
		var neededChars = 0;
		if(overallLength < 63){
			neededChars = 63 - overallLength;
		}
		for(var i = 0; i < neededChars; i++){
			var random = String.fromCharCode(Math.floor(Math.random() * (126 - 0) + 0));
			str += random;
		}
		return str; // should be 63 characters
	},

	encode: function (str) {
		// padd to min length of 63, multiple of 3
		str = this.padString(str);
		// change to binary string
		var string = this.string2byteStr(str);
		// split
		var a = this.splitAtSix(string);
		var sixFourCharStr = '';
		// convert
		for(var i = 0; i < a.length; i++){
			var c = this.bin2char64(a[i]);
			sixFourCharStr += c;
		}
		return sixFourCharStr;
	},

	run: function (str) {
		var utf8EncodedStr = encodeURIComponent(str);
		var length = utf8EncodedStr.length;
		var firstEncoded = this.encode(utf8EncodedStr);
		var lenHex = length.toString(16);
		var preEncoded = '0x' + lenHex + '~' + firstEncoded;
		var lastEncoded = this.encode(preEncoded);
		return lastEncoded;
	}
};

function getResourceIdFromObject(data, targetId, resourceType) {
  function findNodeById(node, id) {
    if (String(node.id) === String(id)) return node;
    if (Array.isArray(node.n)) {
      for (const child of node.n) {
        const found = findNodeById(child, id);
        if (found) return found;
      }
    }
    return null;
  }

  function findResourceId(node, type) {
    if (node.r === type) return node.id;
    if (Array.isArray(node.n)) {
      for (const child of node.n) {
        const found = findResourceId(child, type);
        if (found) return found;
      }
    }
    return null;
  }

  const node = findNodeById(data, targetId);
  if (!node) {
    console.error(`Node with id ${targetId} not found`);
    return null;
  }

  if (node.r === resourceType) return node.id;

  const foundId = findResourceId(node, resourceType);
  if (!foundId) {
    console.error(`No ${resourceType} found under node id ${targetId}`);
    return null;
  }
  return foundId;
}

function addItemToJson(data, parentId, type, title, id) {
  if (!id) {
    console.error("Error: ID must be provided for the new item.");
    return false;
  }

  // recursive search to find the parent node
  function findNodeById(node, id) {
    if (node.id === id) return node;
    if (Array.isArray(node.n)) {
      for (const child of node.n) {
        const found = findNodeById(child, id);
        if (found) return found;
      }
    }
    return null;
  }

  const parentNode = findNodeById(data, parentId);
  if (!parentNode) {
    console.error(`Parent node with id ${parentId} not found`);
    return false;
  }

  if (!parentNode.n) parentNode.n = []; // ensure "n" array exists

  const newItem = {
    r: type,
    t: title,
    id: id,
    oid: 0,
    ci: 0
  };

  // if adding a city, initialize "n" array for children
  if (type === "city") newItem.n = [];

  parentNode.n.push(newItem);
  return newItem; // return the newly added item
}





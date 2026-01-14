// Creator: WebInspector 537.36

import { sleep } from 'k6'
import http from 'k6/http'
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
import { checkResponse } from '../../Utility.js'
import { users } from '../../users.js'
import { Login } from './login.js'

let response, headers, NodeID, tree, USERNAME, PASSWORD, envURL, Env, Data
let correlation_vars = {};

const user = 1;  // 0 - perfeng02 stage3, 1 - perfeng01 stage3, 2 - teceno-va2, 3 - ranjani-va, 4 - ss.redefinedit,
//  5 - perfeng01 srs stage, 6 - perfeng02 srs stage, 7 - perfeng01 srs azure, 8 - perfeng01 srs azure, 9 - FedRampProd, 10 - FedRampStage

envURL = users ? users[user].envUrl : __ENV.ENVURL || "perfeng01.pl-stage3.com";
USERNAME = users ? users[user].user : __ENV.USERNAME || "perf";
PASSWORD = users ? users[user].pwd : __ENV.PASSWORD || "";
Env = users ? users[user].env : __ENV.ENV || "SASS";

// Setup function with login
export function setup() {
  Data = Login(Env, envURL, USERNAME, PASSWORD);
  return Data;
}
export default function main() {
  Reports();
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

// Reports TestCase Functions
export function Reports() {
  Data = Login(Env, envURL, USERNAME, PASSWORD);

  // ReportAdminAudit(Data.headers);
  // ReportListWorkStation(Data.headers);
  // ReportPrinterStatusAll(Data.headers);
  ReportPrintJobRecords(Data.headers);
}

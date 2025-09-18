
import http from 'k6/http'
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';

export const options = {
  summaryTrendStats: ['count', 'avg', 'min', 'med', 'max', 'p(90)', 'p(95)'],
  // summaryTimeUnit: 's',
   thresholds: {
    'group_duration{group:::02_01_Printerlogic_ClientCheckin}': ['p(90) < 2000'],
    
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

let response, envURL, token, tokens

try {
  tokens = JSON.parse(open('../../clientCheckinTokens.json'));
} catch (e) {
  console.log("No users.json file found, using credentials from environment variables.");
}
envURL = tokens ? tokens[0].env : __ENV.ENVIRONMENT || "perfeng02.pl-stage3.com";
token = tokens ? tokens[0].token : __ENV.USERNAME || "redacted";

export default function main() {
    CheckIn();
}

export function CheckIn(envURL, token) {
  describe('02_01_Printerlogic_ClientCheckin', () => {
    // TODO get actual sized checkIn body 
    response = http.post('https://'+ envURL +'/client/gateway.php?checkin=1',
       '<?xml version="1.0" encoding="utf-8"?><system pm_mode="0" tsm="0" interface="2" minutes_since_update="1497" cachemode="0" syncmode="0" version="19.0.33.8010" os="w10064" serveros="0"><machine><domain>printerlogic.local</domain><commonnames><name>WAYNE</name><name>WAYNE.printerlogic.local</name></commonnames><ips><ip mask="255.255.255.000">192.168.000.015</ip><ip mask="255.255.255.000">172.016.200.013</ip><ip mask="255.255.255.240">172.028.225.001</ip><ip mask="255.255.000.000">010.201.000.001</ip></ips><!-- trimmed for brevity --></machine> </system>'
      ,
      {
        headers: {
            'accept-encoding': 'gzip, deflate, br',
            'accept-language': 'en-US,en;q=0.9',
            'user-agent': 'PrinterInstallerClient.exe',
            'Authorization': 'Bearer '+ token,
        },
      }
    )
    // console.log('Login: ' + JSON.stringify(response));
    expect(response.status, "response status").to.equal(200)
    expect(response.body, 'response contains successful').to.include('<result code="1">');
  })
}
import { sleep, group, check, fail } from 'k6'
import http from 'k6/http'
import { findBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js';
import { checkResponse, addItemToJson, getResourceIdFromObject, failureLogs, removeById, addObject, findByType, findById, validateItem, findParentId, encode, findBranchByName  } from '../../Utility.js'
import { CreateFolder, CreatePrinter, DeletePrinter, DeleteFolder, Login} from '../Scripts/Main.js'
import { CheckIn } from '../Scripts/clientcheckin.js'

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
    'group_duration{group:::02_01_Printerlogic_ClientCheckin}': ['p(90) < 2000'],
  },
  // noCookiesReset: false,
  discardResponseBodies: true,
  scenarios: {
    Create: {
      executor: 'shared-iterations',
      exec: 'Create',
      vus: 1,
      iterations: 1
    },
    Delete: {
      executor: 'shared-iterations',
      exec: 'Delete',
      vus: 1,
      iterations: 1
    },
    ClientCheckin: {
      executor: 'shared-iterations',
      exec: 'ClientCheckin',
      vus: 1,
      iterations: 1
    },
  },
}
let response, csrfToken, headers, NodeID, tree, rootTestNode, USERNAME, PASSWORD, users, envURL, checkOutput, ott, Env

try {
  users = JSON.parse(open('../../users.json'));
} catch (e) {
  console.log("No users.json file found, using credentials from environment variables.");
}
envURL = users ? users[0].envUrl : __ENV.ENVIRONMENT || "'+ envURL +'";
USERNAME = users ? users[0].user : __ENV.USERNAME || "perf";
PASSWORD = users ? users[0].pwd : __ENV.PASSWORD || "<redacted>";
Env = users ? users[0].env : __ENV.ENV || "SASS";

export default function main() {

}

export function Delete() {
    // const Data = Login(Env, envURL, USERNAME, PASSWORD);
    // const headers = Data.headers
    // let NodeID = Data.NodeID
    // CreateFolder(headers, NodeID);
    // CreatePrinter(headers, NodeID)
    // DeletePrinter(headers, NodeID);
    // DeleteFolder(headers, NodeID);
}

export function Create() {
    const Data = Login(Env, envURL, USERNAME, PASSWORD);
    console.log('create: ' +Data)
    const headers = Data.headers
    let NodeID = Data.NodeID
    CreateFolder(headers, NodeID);
    CreatePrinter(headers, NodeID)
}

export function ClientCheckin() {
    // CheckIn();
}
// Define different test scenarios
export const scenarios = [
    { //Smoke test
        Create: {
            exec: 'Create',
            executor: 'shared-iterations',
            vus: 1,
            iterations: 1,
            maxDuration: '10m'
        },
        Modify: {
            executor: 'shared-iterations',
            exec: 'Modify',
            vus: 1,
            iterations: 1,
            maxDuration: '10m'
        },
        Delete: {
            executor: 'shared-iterations',
            exec: 'Delete',
            vus: 1,
            iterations: 1,
            maxDuration: '10m'
        },
        ClientCheckin: {
            executor: 'shared-iterations',
            exec: 'ClientCheckin',
            vus: 1,
            iterations: 1,
            maxDuration: '10m'
        },
        CreatefolderandIPAddress: {
            executor: 'shared-iterations',
            exec: 'ClientCheckin',
            vus: 1,
            iterations: 1,
            maxDuration: '10m'
        },
        CreatefolderandServiceClient: {
            executor: 'shared-iterations',
            exec: 'CreatefolderandServiceClient',
            vus: 1,
            iterations: 1,
            maxDuration: '10m'
        },
   },
   { //Load test
        Create: {
            exec: 'Create',
            executor: 'constant-arrival-rate',
            duration: '60m',
            preAllocatedVUs: 1,
            timeUnit: '60m',
            rate: 100,
            maxVUs: 10,
        },
        Modify: {
            exec: 'Modify',
            executor: 'constant-arrival-rate',
            duration: '60m',
            preAllocatedVUs: 1,
            timeUnit: '60m',
            rate: 2200,
            maxVUs: 20,
        },
        Delete: {
            exec: 'Delete',
            executor: 'constant-arrival-rate',
            duration: '60m',
            preAllocatedVUs: 1,
            timeUnit: '60m',
            rate: 30,
            maxVUs: 2,
        },
        ClientCheckin: {
            exec: 'ClientCheckin',
            executor: 'constant-arrival-rate',
            duration: '60m',
            preAllocatedVUs: 1,
            timeUnit: '60m',
            rate: 1000,
            maxVUs: 10,
        },
   }
];
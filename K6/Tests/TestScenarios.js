// Define different test scenarios
export const scenarios = [
    { //Load test 
        Create: {
            exec: 'Create',
            executor: 'ramping-arrival-rate',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 2,
            maxVUs: 10,
			stages: [
				{ target: 100, duration: '5m' },
                { target: 100, duration: '60m' },
				{ target: 0, duration: '5m' },// Ramps down to 0
			],
        },
        Modify: {
            executor: 'ramping-arrival-rate',
            exec: 'Modify',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 50,
            maxVUs: 50,
			stages: [
				{ target: 2200, duration: '5m' }, 
                { target: 2200, duration: '60m' },
				{ target: 0, duration: '5m' },
			],
        },
        Delete: {
            executor: 'ramping-arrival-rate',
            exec: 'Delete',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 10,
            maxVUs: 10,
			stages: [
				{ target: 30, duration: '5m' }, 
                { target: 30, duration: '60m' },
				{ target: 0, duration: '5m' },
			],
        },
        ClientCheckin: {
            executor: 'ramping-arrival-rate',
            exec: 'ClientCheckin',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 20,
            maxVUs: 20,
			stages: [
				{ target: 1000, duration: '5m' }, 
                { target: 1000, duration: '60m' }, 
				{ target: 0, duration: '5m' },
			],
        },
   },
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
            exec: 'CreatefolderandIPAddress',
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
   }
];
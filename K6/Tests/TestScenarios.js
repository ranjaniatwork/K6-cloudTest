// Define different test scenarios
export const scenarios = [
    { //ramp test 
        Create: {
            exec: 'Create',
            executor: 'ramping-arrival-rate',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 10,
			stages: [
				{ target: 50, duration: '5m' }, 
                { target: 50, duration: '20m' },
				{ target: 100, duration: '5m' },
                { target: 100, duration: '20m' },
				// { target: 150, duration: '5m' },
                // { target: 150, duration: '20m' }, 
				{ target: 0, duration: '5m' },// Ramps down to 0
			],
        },
        Modify: {
            executor: 'ramping-arrival-rate',
            exec: 'Modify',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 50,
			stages: [
				{ target: 1100, duration: '5m' }, 
                { target: 1100, duration: '20m' }, 
				{ target: 2200, duration: '5m' }, 
                { target: 2200, duration: '20m' }, //2200/3
				// { target: 3300, duration: '5m' },
                // { target: 3300, duration: '20m' },
				{ target: 0, duration: '5m' },
			],
        },
        Delete: {
            executor: 'ramping-arrival-rate',
            exec: 'Delete',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 10,
			stages: [
				{ target: 15, duration: '5m' }, 
                { target: 15, duration: '20m' },
				{ target: 30, duration: '5m' }, 
                { target: 30, duration: '20m' },
				// { target: 45, duration: '5m' },
                // { target: 45, duration: '20m' },
				{ target: 0, duration: '5m' },
			],
        },
        ClientCheckin: {
            executor: 'ramping-arrival-rate',
            exec: 'ClientCheckin',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 20,
			stages: [
				{ target: 500, duration: '5m' }, 
                { target: 500, duration: '20m' }, 
				{ target: 1000, duration: '5m' }, 
                { target: 1000, duration: '20m' }, 
				// { target: 1500, duration: '5m' },
                // { target: 1500, duration: '20m' },
				{ target: 0, duration: '5m' },
			],
        },
        CreatefolderandIPAddress: {
            executor: 'ramping-arrival-rate',
            exec: 'CreatefolderandIPAddress',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 1,
            stages: [
                {target: 30, duration: '40m',}
            ],
        },
        CreatefolderandServiceClient: {
            executor: 'ramping-arrival-rate',
            exec: 'CreatefolderandServiceClient',
            startRate: 0,
            timeUnit: '60m',
            preAllocatedVUs: 1,
            stages: [
                {target: 30, duration: '40m',}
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
        // CreatefolderandIPAddress: {
        //     executor: 'shared-iterations',
        //     exec: 'ClientCheckin',
        //     vus: 1,
        //     iterations: 1,
        //     maxDuration: '10m'
        // },
        // CreatefolderandServiceClient: {
        //     executor: 'shared-iterations',
        //     exec: 'CreatefolderandServiceClient',
        //     vus: 1,
        //     iterations: 1,
        //     maxDuration: '10m'
        // },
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
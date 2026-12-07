import { Uri } from 'vscode';
export const EMULATOR_ENDPOINT = 'https://emulator.local.invalid';
const CLOUDFORMATION_AUTHORITY = 'cloudformation.local.invalid';
const SERVICES_IN_CLOUDFORMATION_COMPONENT = new Set(['s3', 'iam', 'ssm', 'ecr', 'kms', 'lambda', 'apigateway']);
let emulatorLoaded;
function signingService(request) {
    const scope = request.headers.get('authorization')?.split('Credential=')[1]?.split(/[,\s]/)[0];
    return scope?.split('/')[3];
}
async function routeToCloudFormationComponent(request, fetchInEmulator) {
    const url = new URL(request.url);
    url.host = CLOUDFORMATION_AUTHORITY;
    const body = request.method === 'GET' || request.method === 'HEAD' ? undefined : await request.arrayBuffer();
    return fetchInEmulator(url.toString(), { method: request.method, headers: request.headers, body });
}
export function loadEmulator(extensionUri) {
    if (emulatorLoaded === undefined) {
        const uri = Uri.joinPath(extensionUri, 'emulator', 'external-dispatch-bridge.js');
        emulatorLoaded = import(`${uri.toString()}`).then(() => {
            const fetchInEmulator = globalThis.fetch;
            globalThis.fetch = (input, init) => {
                const request = input instanceof Request && init === undefined ? input : new Request(input, init);
                const url = new URL(request.url);
                const service = url.hostname === new URL(EMULATOR_ENDPOINT).hostname ? signingService(request) : undefined;
                if (service !== undefined && SERVICES_IN_CLOUDFORMATION_COMPONENT.has(service)) {
                    return routeToCloudFormationComponent(request, fetchInEmulator);
                }
                return fetchInEmulator(request);
            };
        });
    }
    return emulatorLoaded;
}
//# sourceMappingURL=emulator.js.map
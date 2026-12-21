/** Microsoft cloud the app registration lives in. GCC (moderate) uses `global`. */
export type CloudName = 'global'|'usgov'|'usgovdod'|'china';

export interface ICloudEndpoints
{
    /** Entra ID login host */
    login: string;
    /** Microsoft Graph host */
    graph: string;
    /** Default domain suffix for tenant names, such as contoso.onmicrosoft.us */
    tenantSuffix: string;
}

/** Source: https://learn.microsoft.com/graph/deployments */
export const clouds: Record<CloudName, ICloudEndpoints> = {
    global: {
        login: 'https://login.microsoftonline.com',
        graph: 'https://graph.microsoft.com',
        tenantSuffix: 'onmicrosoft.com',
    },
    usgov: { // GCC High
        login: 'https://login.microsoftonline.us',
        graph: 'https://graph.microsoft.us',
        tenantSuffix: 'onmicrosoft.us',
    },
    usgovdod: {
        login: 'https://login.microsoftonline.us',
        graph: 'https://dod-graph.microsoft.us',
        tenantSuffix: 'onmicrosoft.us',
    },
    china: { // Operated by 21Vianet
        login: 'https://login.chinacloudapi.cn',
        graph: 'https://microsoftgraph.chinacloudapi.cn',
        tenantSuffix: 'partner.onmschina.cn',
    },
};

/** Accept a few common spellings so `GCCHigh` or `DoD` work too. */
const aliases: Record<string, CloudName> = {
    global: 'global',
    commercial: 'global',
    gcc: 'global',
    usgov: 'usgov',
    gcchigh: 'usgov',
    usgovdod: 'usgovdod',
    dod: 'usgovdod',
    china: 'china',
};

export function parseCloud(value: unknown): CloudName|undefined
{
    if(value === undefined || value === null || value === '') return 'global';
    if(typeof value !== 'string') return undefined;
    return aliases[value.toLowerCase().replace(/[\s_-]/g, '')];
}

/** Build the MSAL authority from a tenant GUID, a short tenant name, or a full domain. */
export function cloudAuthority(cloud: CloudName, tenant: string): string
{
    const endpoints = clouds[cloud];
    const isGuid = /^[0-9a-f]{8}\-[0-9a-f]{4}\-[0-9a-f]{4}\-[0-9a-f]{4}\-[0-9a-f]{12}$/i.test(tenant);
    const tenantPart = (isGuid || tenant.includes('.')) ? tenant : `${tenant}.${endpoints.tenantSuffix}`;
    return `${endpoints.login}/${tenantPart}`;
}

export function cloudGraphScope(cloud: CloudName): string
{
    return `${clouds[cloud].graph}/.default`;
}

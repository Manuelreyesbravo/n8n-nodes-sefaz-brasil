"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SefazBrasilApi = void 0;
class SefazBrasilApi {
    constructor() {
        this.name = 'sefazBrasilApi';
        this.displayName = 'SEFAZ Brasil / Nota Fiscal Eletrônica';
        this.documentationUrl = 'https://nfe.io/docs';
        this.properties = [
            {
                displayName: 'Provedor de Notas Fiscais',
                name: 'provider',
                type: 'options',
                options: [
                    { name: 'NFe.io', value: 'nfeio' },
                    { name: 'Enotas', value: 'enotas' },
                    { name: 'Tecnospeed', value: 'tecnospeed' },
                    { name: 'Apenas Funções Locais (sem emissão)', value: 'none' },
                ],
                default: 'none',
            },
            {
                displayName: 'API Key NFe.io',
                name: 'nfeioApiKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
                displayOptions: { show: { provider: ['nfeio'] } },
            },
            {
                displayName: 'Company ID NFe.io',
                name: 'nfeioCompanyId',
                type: 'string',
                default: '',
                displayOptions: { show: { provider: ['nfeio'] } },
            },
            {
                displayName: 'API Key Enotas',
                name: 'enotasApiKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
                displayOptions: { show: { provider: ['enotas'] } },
            },
            {
                displayName: 'API Key Tecnospeed',
                name: 'tecnospeedApiKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
                displayOptions: { show: { provider: ['tecnospeed'] } },
            },
            {
                displayName: 'CNPJ Emissor',
                name: 'cnpjEmissor',
                type: 'string',
                default: '',
                placeholder: '11.222.333/0001-81',
                displayOptions: { hide: { provider: ['none'] } },
            },
        ];
        this.test = {
            request: {
                baseURL: 'https://api.exchangerate-api.com',
                url: '/v4/latest/USD',
                method: 'GET',
            },
        };
    }
}
exports.SefazBrasilApi = SefazBrasilApi;

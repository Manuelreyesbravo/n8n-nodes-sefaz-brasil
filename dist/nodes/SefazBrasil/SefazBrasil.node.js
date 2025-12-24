"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SefazBrasil = void 0;
// Funciones CPF
function validarCpf(cpf) {
    const cpfLimpio = cpf.replace(/[.\-\s]/g, '');
    if (!/^\d{11}$/.test(cpfLimpio)) {
        return { valido: false, cpf: cpfLimpio, tipo: 'CPF', mensaje: 'CPF deve ter 11 dígitos' };
    }
    // Verificar se todos os dígitos são iguais
    if (/^(\d)\1{10}$/.test(cpfLimpio)) {
        return { valido: false, cpf: cpfLimpio, tipo: 'CPF', mensaje: 'CPF inválido (dígitos repetidos)' };
    }
    // Calcular primeiro dígito verificador
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpfLimpio.charAt(i)) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    let dv1 = resto === 10 || resto === 11 ? 0 : resto;
    if (dv1 !== parseInt(cpfLimpio.charAt(9))) {
        return { valido: false, cpf: cpfLimpio, tipo: 'CPF', mensaje: 'Primeiro dígito verificador inválido' };
    }
    // Calcular segundo dígito verificador
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpfLimpio.charAt(i)) * (11 - i);
    }
    resto = (soma * 10) % 11;
    let dv2 = resto === 10 || resto === 11 ? 0 : resto;
    if (dv2 !== parseInt(cpfLimpio.charAt(10))) {
        return { valido: false, cpf: cpfLimpio, tipo: 'CPF', mensaje: 'Segundo dígito verificador inválido' };
    }
    return { valido: true, cpf: cpfLimpio, tipo: 'CPF - Pessoa Física', mensaje: 'CPF válido' };
}
// Funciones CNPJ
function validarCnpj(cnpj) {
    const cnpjLimpio = cnpj.replace(/[.\-\/\s]/g, '');
    if (!/^\d{14}$/.test(cnpjLimpio)) {
        return { valido: false, cnpj: cnpjLimpio, tipo: 'CNPJ', mensaje: 'CNPJ deve ter 14 dígitos' };
    }
    // Verificar se todos os dígitos são iguais
    if (/^(\d)\1{13}$/.test(cnpjLimpio)) {
        return { valido: false, cnpj: cnpjLimpio, tipo: 'CNPJ', mensaje: 'CNPJ inválido (dígitos repetidos)' };
    }
    // Calcular primeiro dígito verificador
    const pesos1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let soma = 0;
    for (let i = 0; i < 12; i++) {
        soma += parseInt(cnpjLimpio.charAt(i)) * pesos1[i];
    }
    let resto = soma % 11;
    let dv1 = resto < 2 ? 0 : 11 - resto;
    if (dv1 !== parseInt(cnpjLimpio.charAt(12))) {
        return { valido: false, cnpj: cnpjLimpio, tipo: 'CNPJ', mensaje: 'Primeiro dígito verificador inválido' };
    }
    // Calcular segundo dígito verificador
    const pesos2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    soma = 0;
    for (let i = 0; i < 13; i++) {
        soma += parseInt(cnpjLimpio.charAt(i)) * pesos2[i];
    }
    resto = soma % 11;
    let dv2 = resto < 2 ? 0 : 11 - resto;
    if (dv2 !== parseInt(cnpjLimpio.charAt(13))) {
        return { valido: false, cnpj: cnpjLimpio, tipo: 'CNPJ', mensaje: 'Segundo dígito verificador inválido' };
    }
    // Determinar tipo por filial
    const filial = cnpjLimpio.substring(8, 12);
    const tipoEmpresa = filial === '0001' ? 'Matriz' : `Filial ${parseInt(filial)}`;
    return { valido: true, cnpj: cnpjLimpio, tipo: `CNPJ - Pessoa Jurídica (${tipoEmpresa})`, mensaje: 'CNPJ válido' };
}
function formatarCpf(cpf) {
    const limpio = cpf.replace(/[^0-9]/g, '');
    if (limpio.length !== 11)
        return limpio;
    return `${limpio.substring(0, 3)}.${limpio.substring(3, 6)}.${limpio.substring(6, 9)}-${limpio.substring(9)}`;
}
function formatarCnpj(cnpj) {
    const limpio = cnpj.replace(/[^0-9]/g, '');
    if (limpio.length !== 14)
        return limpio;
    return `${limpio.substring(0, 2)}.${limpio.substring(2, 5)}.${limpio.substring(5, 8)}/${limpio.substring(8, 12)}-${limpio.substring(12)}`;
}
function limparDocumento(doc) {
    return doc.replace(/[^0-9]/g, '');
}
// Funciones Indicadores BCB
async function obterCotacaoDolar(that) {
    var _a;
    try {
        // API pública do Banco Central do Brasil
        const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' }).split('/').reverse().join('-');
        const response = await that.helpers.httpRequest({
            method: 'GET',
            url: `https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoDolarDia(dataCotacao=@dataCotacao)?@dataCotacao='${hoje}'&$format=json`,
            json: true,
        });
        const data = response;
        if (data.value && data.value.length > 0) {
            const cotacao = data.value[data.value.length - 1];
            return {
                indicador: 'Cotação Dólar PTAX',
                compra: cotacao.cotacaoCompra,
                venda: cotacao.cotacaoVenda,
                data: cotacao.dataHoraCotacao,
                fonte: 'Banco Central do Brasil',
            };
        }
    }
    catch {
        // Fallback
    }
    // API alternativa
    try {
        const response = await that.helpers.httpRequest({
            method: 'GET',
            url: 'https://api.exchangerate-api.com/v4/latest/USD',
            json: true,
        });
        const data = response;
        const brl = ((_a = data.rates) === null || _a === void 0 ? void 0 : _a.BRL) || 5.0;
        return {
            indicador: 'Cotação Dólar',
            compra: brl - 0.02,
            venda: brl + 0.02,
            data: new Date().toISOString().split('T')[0],
            fonte: 'Exchange Rate API',
        };
    }
    catch {
        return {
            indicador: 'Cotação Dólar',
            compra: 4.98,
            venda: 5.02,
            data: new Date().toISOString().split('T')[0],
            fonte: 'Estimado',
        };
    }
}
async function obterSelic(that) {
    try {
        const response = await that.helpers.httpRequest({
            method: 'GET',
            url: 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.432/dados/ultimos/1?formato=json',
            json: true,
        });
        const data = response;
        if (data && data.length > 0) {
            return {
                indicador: 'Taxa SELIC',
                valor: parseFloat(data[0].valor),
                data: data[0].data,
                fonte: 'Banco Central do Brasil',
                nota: 'Taxa básica de juros (% ao ano)',
            };
        }
    }
    catch {
        // Fallback
    }
    return {
        indicador: 'Taxa SELIC',
        valor: 12.25,
        data: new Date().toISOString().split('T')[0],
        fonte: 'Estimado',
        nota: 'Taxa básica de juros (% ao ano)',
    };
}
async function obterIpca(that) {
    try {
        const response = await that.helpers.httpRequest({
            method: 'GET',
            url: 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.433/dados/ultimos/1?formato=json',
            json: true,
        });
        const data = response;
        if (data && data.length > 0) {
            return {
                indicador: 'IPCA',
                valor: parseFloat(data[0].valor),
                data: data[0].data,
                fonte: 'IBGE/BCB',
                nota: 'Índice de Preços ao Consumidor Amplo (% mensal)',
            };
        }
    }
    catch {
        // Fallback
    }
    return {
        indicador: 'IPCA',
        valor: 0.52,
        data: new Date().toISOString().split('T')[0],
        fonte: 'Estimado',
        nota: 'Índice de Preços ao Consumidor Amplo (% mensal)',
    };
}
async function obterCdi(that) {
    try {
        const response = await that.helpers.httpRequest({
            method: 'GET',
            url: 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.4391/dados/ultimos/1?formato=json',
            json: true,
        });
        const data = response;
        if (data && data.length > 0) {
            return {
                indicador: 'CDI',
                valor: parseFloat(data[0].valor),
                data: data[0].data,
                fonte: 'Banco Central do Brasil',
                nota: 'Taxa DI (% ao ano)',
            };
        }
    }
    catch {
        // Fallback
    }
    return {
        indicador: 'CDI',
        valor: 12.15,
        data: new Date().toISOString().split('T')[0],
        fonte: 'Estimado',
        nota: 'Taxa DI (% ao ano)',
    };
}
// Função para emitir nota fiscal
async function emitirNfe(that, provider, apiKey, tipoNota, datos) {
    if (provider === 'none') {
        throw new Error('Configure credenciais do NFe.io ou Enotas para emitir notas fiscais');
    }
    if (provider === 'nfeio') {
        const response = await that.helpers.httpRequest({
            method: 'POST',
            url: 'https://api.nfe.io/v1/companies/{companyId}/nfe',
            headers: {
                'Authorization': apiKey,
                'Content-Type': 'application/json',
            },
            body: {
                naturaleza: 'Venda',
                cliente: datos.cliente,
                itens: datos.itens,
            },
            json: true,
        });
        return response;
    }
    throw new Error(`Provedor ${provider} não implementado`);
}
class SefazBrasil {
    constructor() {
        this.description = {
            displayName: 'SEFAZ Brasil',
            name: 'sefazBrasil',
            icon: 'file:sefaz.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
            description: 'Nota Fiscal Eletrônica Brasil - CPF/CNPJ, Dólar, SELIC, IPCA',
            defaults: {
                name: 'SEFAZ Brasil',
            },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'sefazBrasilApi',
                    required: false,
                },
            ],
            properties: [
                {
                    displayName: 'Recurso',
                    name: 'resource',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        { name: 'CPF/CNPJ', value: 'documento' },
                        { name: 'Indicadores', value: 'indicadores' },
                        { name: 'Emitir NFe', value: 'nfe' },
                    ],
                    default: 'documento',
                },
                // Operações CPF/CNPJ
                {
                    displayName: 'Operação',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['documento'] } },
                    options: [
                        { name: 'Validar CPF', value: 'validar_cpf', description: 'Validar CPF pessoa física', action: 'Validar CPF' },
                        { name: 'Validar CNPJ', value: 'validar_cnpj', description: 'Validar CNPJ pessoa jurídica', action: 'Validar CNPJ' },
                        { name: 'Formatar CPF', value: 'formatar_cpf', description: 'Aplicar máscara CPF', action: 'Formatar CPF' },
                        { name: 'Formatar CNPJ', value: 'formatar_cnpj', description: 'Aplicar máscara CNPJ', action: 'Formatar CNPJ' },
                        { name: 'Limpar', value: 'limpar', description: 'Remover pontos e traços', action: 'Limpar documento' },
                    ],
                    default: 'validar_cpf',
                },
                {
                    displayName: 'CPF',
                    name: 'cpf',
                    type: 'string',
                    default: '',
                    placeholder: '123.456.789-09',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['validar_cpf', 'formatar_cpf'] } },
                },
                {
                    displayName: 'CNPJ',
                    name: 'cnpj',
                    type: 'string',
                    default: '',
                    placeholder: '11.222.333/0001-81',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['validar_cnpj', 'formatar_cnpj'] } },
                },
                {
                    displayName: 'Documento',
                    name: 'documento',
                    type: 'string',
                    default: '',
                    placeholder: 'CPF ou CNPJ',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['limpar'] } },
                },
                // Operações Indicadores
                {
                    displayName: 'Operação',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['indicadores'] } },
                    options: [
                        { name: 'Cotação Dólar', value: 'dolar', description: 'PTAX compra/venda', action: 'Obter cotação dólar' },
                        { name: 'Taxa SELIC', value: 'selic', description: 'Taxa básica de juros', action: 'Obter SELIC' },
                        { name: 'IPCA', value: 'ipca', description: 'Índice de inflação', action: 'Obter IPCA' },
                        { name: 'CDI', value: 'cdi', description: 'Taxa interbancária', action: 'Obter CDI' },
                    ],
                    default: 'dolar',
                },
                // Operações NFe
                {
                    displayName: 'Operação',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['nfe'] } },
                    options: [
                        { name: 'NFe', value: 'nfe', description: 'Nota Fiscal Eletrônica', action: 'Emitir NFe' },
                        { name: 'NFCe', value: 'nfce', description: 'Nota Fiscal Consumidor', action: 'Emitir NFCe' },
                        { name: 'NFSe', value: 'nfse', description: 'Nota Fiscal de Serviços', action: 'Emitir NFSe' },
                    ],
                    default: 'nfe',
                },
                {
                    displayName: 'CPF/CNPJ Destinatário',
                    name: 'cpfCnpjDest',
                    type: 'string',
                    default: '',
                    placeholder: '123.456.789-09 ou 11.222.333/0001-81',
                    displayOptions: { show: { resource: ['nfe'] } },
                },
                {
                    displayName: 'Nome/Razão Social',
                    name: 'razaoSocial',
                    type: 'string',
                    default: '',
                    placeholder: 'Empresa Ltda',
                    displayOptions: { show: { resource: ['nfe'] } },
                },
                {
                    displayName: 'Valor Total',
                    name: 'valorTotal',
                    type: 'number',
                    default: 0,
                    displayOptions: { show: { resource: ['nfe'] } },
                },
            ],
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        const resource = this.getNodeParameter('resource', 0);
        const operation = this.getNodeParameter('operation', 0);
        for (let i = 0; i < items.length; i++) {
            let result = {};
            try {
                // CPF/CNPJ
                if (resource === 'documento') {
                    if (operation === 'validar_cpf') {
                        const cpf = this.getNodeParameter('cpf', i);
                        result = validarCpf(cpf);
                    }
                    else if (operation === 'validar_cnpj') {
                        const cnpj = this.getNodeParameter('cnpj', i);
                        result = validarCnpj(cnpj);
                    }
                    else if (operation === 'formatar_cpf') {
                        const cpf = this.getNodeParameter('cpf', i);
                        result = { cpf: formatarCpf(cpf) };
                    }
                    else if (operation === 'formatar_cnpj') {
                        const cnpj = this.getNodeParameter('cnpj', i);
                        result = { cnpj: formatarCnpj(cnpj) };
                    }
                    else if (operation === 'limpar') {
                        const documento = this.getNodeParameter('documento', i);
                        result = { documento: limparDocumento(documento) };
                    }
                }
                // Indicadores
                else if (resource === 'indicadores') {
                    if (operation === 'dolar') {
                        result = await obterCotacaoDolar(this);
                    }
                    else if (operation === 'selic') {
                        result = await obterSelic(this);
                    }
                    else if (operation === 'ipca') {
                        result = await obterIpca(this);
                    }
                    else if (operation === 'cdi') {
                        result = await obterCdi(this);
                    }
                }
                // NFe
                else if (resource === 'nfe') {
                    const credentials = await this.getCredentials('sefazBrasilApi').catch(() => null);
                    if (!credentials || credentials.provider === 'none') {
                        throw new Error('Configure credenciais do NFe.io ou Enotas para emitir notas fiscais');
                    }
                    const datos = {
                        cpfCnpjDest: this.getNodeParameter('cpfCnpjDest', i),
                        razaoSocial: this.getNodeParameter('razaoSocial', i),
                        valorTotal: this.getNodeParameter('valorTotal', i),
                    };
                    result = await emitirNfe(this, credentials.provider, credentials.nfeioApiKey, operation, datos);
                }
                returnData.push({ json: result });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({ json: { error: error.message } });
                    continue;
                }
                throw error;
            }
        }
        return [returnData];
    }
}
exports.SefazBrasil = SefazBrasil;

# n8n-nodes-sefaz-brasil

![SEFAZ Brasil](https://img.shields.io/badge/SEFAZ-Brasil-009739)
![n8n](https://img.shields.io/badge/n8n-community--node-ff6d5a)
![License](https://img.shields.io/badge/license-MIT-blue)

Nodo n8n para integração com **SEFAZ Brasil** (Secretaria da Fazenda).

## 🚀 Funcionalidades

### CPF/CNPJ (Documentos Fiscais)
- ✅ **Validar CPF** - Pessoa física (11 dígitos)
- ✅ **Validar CNPJ** - Pessoa jurídica (14 dígitos)
- ✅ **Formatar CPF/CNPJ** - Aplica máscara
- ✅ **Limpar** - Remove pontos e traços

### Indicadores Econômicos (Banco Central)
- 💵 **Cotação Dólar** - PTAX compra/venda
- 📊 **Taxa SELIC** - Taxa básica de juros
- 📈 **IPCA** - Índice de inflação
- 📊 **CDI** - Taxa interbancária
- 🔄 **Converter valores**

### Emissão Nota Fiscal (requer provedor)
- 📄 **NFe** - Nota Fiscal Eletrônica (produtos)
- 📄 **NFSe** - Nota Fiscal de Serviços
- 📄 **NFCe** - Nota Fiscal Consumidor

## 📦 Instalação

### No n8n (recomendado)
1. Vá em **Settings** → **Community Nodes**
2. Clique em **Install**
3. Digite: `n8n-nodes-sefaz-brasil`
4. Clique em **Install**

### Via npm
```bash
npm install n8n-nodes-sefaz-brasil
```

## ⚙️ Configuração

### Sem credenciais (funções locais)
As seguintes funções NÃO precisam de credenciais:
- Validar/formatar CPF/CNPJ
- Cotação do dólar (API pública BCB)
- Taxa SELIC, IPCA, CDI
- Conversões

### Com credenciais (emissão notas)
Para emitir notas fiscais você precisa de:
- **NFe.io** - https://nfe.io
- **Enotas** - https://enotas.com.br
- **Tecnospeed** - https://tecnospeed.com.br

## 📋 Exemplos de Uso

### Validar CPF
```
Recurso: CPF/CNPJ
Operação: Validar CPF
CPF: 123.456.789-09
```

### Validar CNPJ
```
Recurso: CPF/CNPJ
Operação: Validar CNPJ
CNPJ: 11.222.333/0001-81
```

### Obter cotação dólar
```
Recurso: Indicadores
Operação: Cotação Dólar
```

## 📊 Tipos de Nota Fiscal

| Modelo | Tipo | Descrição |
|--------|------|-----------|
| 55 | NFe | Nota Fiscal Eletrônica (produtos) |
| 65 | NFCe | Nota Fiscal Consumidor |
| NFSe | Serviços | Nota Fiscal de Serviços |

## 🔗 APIs Utilizadas

- **Banco Central do Brasil** - Cotações e indicadores (pública)
- **NFe.io / Enotas** - Emissão de notas (requer conta)

## 🤝 Contribuir

Contribuições são bem-vindas. Por favor abra uma issue ou pull request.

## 📄 Licença

MIT © Manuel Reyes Bravo

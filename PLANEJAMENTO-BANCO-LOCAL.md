# PLANEJAMENTO: Banco de Dados Local e Logica Dinamica de Campos

## MinutasPro - Sistema de Minutas para Cartorio
### Documento de Planejamento para Prova de Conceito (PoC)

---

## SUMARIO EXECUTIVO

Este documento detalha o planejamento para implementar um banco de dados local simplificado e a logica de campos dinamicos no frontend MinutasPro, transformando-o em uma demonstracao de conceito funcional para escrituras de compra e venda de imoveis.

**Objetivos:**
1. Criar um banco de dados local usando IndexedDB para persistencia de dados
2. Implementar logica de exibicao/ocultacao dinamica de campos baseada em selecoes
3. Simular o fluxo completo de criacao de minutas sem necessidade de backend real
4. Permitir testes de usabilidade e validacao do fluxo de trabalho

---

## PARTE 1: ARQUITETURA DO BANCO DE DADOS LOCAL

### 1.1 Tecnologia Escolhida: IndexedDB

**Justificativa:**
- Nativo do navegador (sem dependencias externas)
- Suporta dados estruturados e relacionamentos
- Persistencia entre sessoes
- Capacidade de armazenamento adequada (minimo 50MB)
- API assincrona que nao bloqueia a UI

**Alternativa Considerada:** LocalStorage
- Descartado por limitacao de 5MB e suporte apenas a strings

### 1.2 Estrutura do Banco de Dados

```
MinutasProDB (versao 1)
├── ordens_servico
├── outorgantes
├── outorgados
├── imoveis
├── negocios_juridicos
├── documentos_upload
└── configuracoes
```

### 1.3 Schemas das Tabelas (Object Stores)

#### 1.3.1 Tabela: `ordens_servico`
```javascript
{
  id: autoIncrement,
  protocolo: string (unique, indexed),      // "2024.001234"
  data_criacao: Date,
  data_atualizacao: Date,
  status: string,                           // "rascunho", "em_andamento", "concluida"
  etapa_atual: number,                      // 1-7
  usuario_criador: string,
  observacoes: string
}
```

#### 1.3.2 Tabela: `outorgantes` (Vendedores)
```javascript
{
  id: autoIncrement,
  ordem_servico_id: number (indexed),
  tipo_pessoa: string,                      // "natural" | "juridica"

  // === PESSOA NATURAL ===
  nome: string,
  cpf: string (indexed),
  rg: string,
  orgao_emissor_rg: string,
  estado_emissor_rg: string,
  data_emissao_rg: string,
  nacionalidade: string,
  profissao: string,
  data_nascimento: string,
  data_obito: string,                       // se falecido (espolio)
  cnh: string,
  orgao_emissor_cnh: string,

  // Dados Familiares
  estado_civil: string,                     // "solteiro", "casado", "divorciado", "viuvo", "separado"
  regime_bens_casamento: string,            // "comunhao_parcial", "comunhao_universal", "separacao_total", "participacao_final"
  data_casamento: string,
  data_separacao: string,
  data_divorcio: string,
  data_falecimento_conjuge: string,

  uniao_estavel: boolean,
  regime_bens_uniao: string,
  data_uniao_estavel: string,
  data_extincao_uniao: string,

  nome_conjuge_companheiro: string,
  cpf_conjuge: string,

  // Endereco
  cep: string,
  logradouro: string,
  numero: string,
  complemento: string,
  bairro: string,
  cidade: string,
  estado: string,

  // Contatos
  email: string,
  telefone: string,

  // Certidoes
  cndt_numero: string,
  cndt_data_expedicao: string,
  cndt_hora_expedicao: string,
  cndt_validade: string,

  certidao_uniao_tipo: string,              // "negativa", "positiva_efeitos_negativa", "dispensa"
  certidao_uniao_data_emissao: string,
  certidao_uniao_hora_emissao: string,
  certidao_uniao_validade: string,
  certidao_uniao_codigo_controle: string,

  // === PESSOA JURIDICA ===
  denominacao: string,
  cnpj: string (indexed),
  nire: string,
  capital_social: string,

  // Registro Societario
  numero_registro_contrato: string,
  data_arquivamento_contrato: string,
  junta_comercial_rcpj: string,

  // Certidao
  tipo_certidao_pj: string,                 // "simplificada", "ficha_cadastral", "breve_relato"
  data_expedicao_certidao_pj: string,

  // Representantes (array)
  representantes: [
    {
      id: number,
      tipo_representacao: string,           // "administrador_contrato", "administrador_ata", "procurador"
      nome: string,
      cpf: string,
      rg: string,
      orgao_emissor_rg: string,
      estado_emissor_rg: string,
      data_emissao_rg: string,
      data_nascimento: string,
      nacionalidade: string,
      profissao: string,
      estado_civil: string,

      // Endereco
      cep: string,
      logradouro: string,
      numero: string,
      complemento: string,
      bairro: string,
      cidade: string,
      estado: string,

      // Contatos
      email: string,
      telefone: string,

      // Instrumento da Representacao (se administrador)
      clausula_administracao: string,
      clausula_indica_administrador: string,
      data_ata_administrador: string,
      numero_registro_ata: string,

      // Instrumento da Representacao (se procurador)
      tabelionato_procuracao: string,
      data_procuracao: string,
      livro_procuracao: string,
      paginas_procuracao: string,
      data_expedicao_certidao_procuracao: string
    }
  ],

  // Qualificacao na Escritura (calculado automaticamente)
  qualificacao: string,                     // "alienante", "conjuge_autorizante", "conjuge_nao_participante"
  fracao_alienada: number,                  // porcentagem
  valor_recebido: number
}
```

#### 1.3.3 Tabela: `outorgados` (Compradores)
```javascript
// Mesma estrutura de `outorgantes`, mas com:
{
  // ... todos os campos de outorgantes ...

  // Qualificacao na Escritura
  qualificacao: string,                     // "adquirente", "conjuge_adquirente", "conjuge_nao_participante"
  fracao_adquirida: number,                 // porcentagem
  valor_pago: number
}
```

#### 1.3.4 Tabela: `imoveis`
```javascript
{
  id: autoIncrement,
  ordem_servico_id: number (indexed),

  // Dados do Registro
  numero_matricula: string (indexed),
  numero_registro_imoveis: string,          // "1", "2", ... "18"
  cidade_registro: string,
  estado_registro: string,

  // Cadastro Municipal
  cadastro_municipal_sql: string,
  valor_venal_iptu: number,
  valor_venal_referencia_itbi: number,

  // Tipo do Imovel
  denominacao: string,                      // "lote", "apartamento", "casa", "loja", "galpao", "terreno"

  // Areas
  area_total: number,
  area_privativa: number,                   // para apartamentos
  area_comum: number,                       // para apartamentos
  area_construida: number,                  // para casas/predios
  area_terreno: number,

  // Endereco
  cep: string,
  logradouro: string,
  numero: string,
  complemento: string,
  bairro: string,
  cidade: string,
  estado: string,

  // Descricao
  descricao_matricula: string,

  // Certidao
  data_expedicao_certidao_matricula: string,
  existencia_ressalvas: boolean,
  descricao_ressalvas: string,
  certidao_vencida: boolean,                // calculado: > 30 dias

  // Proprietarios Atuais (array)
  proprietarios: [
    {
      id: number,
      nome: string,
      cpf_cnpj: string,
      fracao_ideal: number,                 // porcentagem
      registro_aquisicao: string,           // "R.4", "R.2"
      data_registro_aquisicao: string,
      titulo_aquisicao: string,             // descricao completa

      // Dados pessoais (extraidos da matricula)
      nacionalidade: string,
      profissao: string,
      rg: string,
      orgao_emissor_rg: string,
      estado_emissor_rg: string,
      estado_civil: string,
      uniao_estavel: boolean,
      regime_bens: string,
      data_casamento: string,               // ou "anterior/posterior Lei 6.515/77"
      nome_conjuge: string,

      // Endereco
      cep: string,
      logradouro: string,
      numero: string,
      complemento: string,
      bairro: string,
      cidade: string
    }
  ],

  // Onus Registrados (array)
  onus: [
    {
      id: number,
      tipo: string,                         // "hipoteca", "penhora", "alienacao_fiduciaria", "usufruto", etc.
      grau: string,                         // "1o_grau", "2o_grau" (para hipotecas)
      registro: string,                     // "R.2", "Av.6"
      data_registro: string,
      descricao: string
    }
  ],

  // Negocio Juridico deste Imovel
  valor_alienacao: number,
  forma_pagamento: string,                  // "avista", "financiamento", "parcelado", "permuta"
  datas_pagamento: [string],                // array de datas
  conta_origem_banco: string,
  conta_origem_agencia: string,
  conta_origem_numero: string,
  conta_destino_banco: string,
  conta_destino_agencia: string,
  conta_destino_numero: string
}
```

#### 1.3.5 Tabela: `negocios_juridicos`
```javascript
{
  id: autoIncrement,
  ordem_servico_id: number (indexed, unique),

  tipo_negociacao: string,                  // "compra_venda", "doacao", "permuta", "dacao_pagamento"
  valor_total: number,
  valor_sinal: number,
  forma_pagamento_geral: string,

  // Alienantes Calculados (baseado nas regras juridicas)
  alienantes: [
    {
      outorgante_id: number,
      nome: string,
      cpf_cnpj: string,
      qualificacao: string,                 // "alienante", "conjuge_autorizante"
      fracao_alienada: number,
      valor_recebido: number
    }
  ],

  // Adquirentes Calculados
  adquirentes: [
    {
      outorgado_id: number,
      nome: string,
      cpf_cnpj: string,
      qualificacao: string,                 // "adquirente", "conjuge_adquirente"
      fracao_adquirida: number,
      valor_pago: number
    }
  ],

  data_prevista_escritura: string,
  observacoes: string
}
```

#### 1.3.6 Tabela: `documentos_upload`
```javascript
{
  id: autoIncrement,
  ordem_servico_id: number (indexed),
  entidade_tipo: string,                    // "outorgante", "outorgado", "imovel"
  entidade_id: number,

  nome_arquivo: string,
  tipo_documento: string,                   // "cnh", "rg", "certidao_casamento", "matricula", etc.
  mime_type: string,
  tamanho: number,
  data_upload: Date,

  // Armazenamento do arquivo (Base64 para simplicidade na PoC)
  conteudo_base64: string,

  // Status de processamento (simulado)
  status_processamento: string,             // "pendente", "processando", "processado", "erro"
  dados_extraidos: object                   // JSON com dados extraidos (simulados)
}
```

#### 1.3.7 Tabela: `configuracoes`
```javascript
{
  id: autoIncrement,
  chave: string (unique),
  valor: any,
  descricao: string
}
```

---

## PARTE 2: CAMADA DE ACESSO A DADOS (DAL)

### 2.1 Estrutura de Arquivos

```
js/
├── database/
│   ├── db-config.js          // Configuracao e inicializacao do IndexedDB
│   ├── db-service.js         // Servico principal com operacoes CRUD genericas
│   ├── ordens-repository.js  // Repositorio de Ordens de Servico
│   ├── pessoas-repository.js // Repositorio de Outorgantes/Outorgados
│   ├── imoveis-repository.js // Repositorio de Imoveis
│   ├── negocios-repository.js// Repositorio de Negocios Juridicos
│   └── documentos-repository.js // Repositorio de Documentos
```

### 2.2 Modulo: `db-config.js`

**Responsabilidades:**
- Abrir conexao com IndexedDB
- Criar/atualizar estrutura do banco (migrations)
- Exportar instancia singleton da conexao
- Tratar erros de conexao

**API Publica:**
```javascript
// Inicializa o banco de dados
async function initDatabase(): Promise<IDBDatabase>

// Obtem conexao ativa
function getConnection(): IDBDatabase

// Fecha conexao
function closeConnection(): void

// Limpa todos os dados (reset)
async function clearAllData(): Promise<void>
```

### 2.3 Modulo: `db-service.js`

**Responsabilidades:**
- Operacoes CRUD genericas para qualquer object store
- Transacoes e tratamento de erros
- Queries com filtros e ordenacao

**API Publica:**
```javascript
// Criar registro
async function create(storeName: string, data: object): Promise<number>

// Ler registro por ID
async function getById(storeName: string, id: number): Promise<object>

// Ler todos os registros
async function getAll(storeName: string): Promise<array>

// Buscar por indice
async function getByIndex(storeName: string, indexName: string, value: any): Promise<array>

// Atualizar registro
async function update(storeName: string, id: number, data: object): Promise<void>

// Deletar registro
async function delete(storeName: string, id: number): Promise<void>

// Deletar por indice
async function deleteByIndex(storeName: string, indexName: string, value: any): Promise<void>
```

### 2.4 Repositorios Especializados

Cada repositorio encapsula a logica de negocio especifica:

#### `ordens-repository.js`
```javascript
async function criarOrdem(protocolo: string): Promise<object>
async function buscarPorProtocolo(protocolo: string): Promise<object>
async function atualizarEtapa(ordemId: number, etapa: number): Promise<void>
async function listarRecentes(limite: number): Promise<array>
async function concluirOrdem(ordemId: number): Promise<void>
```

#### `pessoas-repository.js`
```javascript
async function adicionarOutorgante(ordemId: number, dados: object): Promise<object>
async function adicionarOutorgado(ordemId: number, dados: object): Promise<object>
async function listarOutorgantes(ordemId: number): Promise<array>
async function listarOutorgados(ordemId: number): Promise<array>
async function atualizarPessoa(tipo: string, id: number, dados: object): Promise<void>
async function removerPessoa(tipo: string, id: number): Promise<void>
async function buscarPorCpfCnpj(tipo: string, cpfCnpj: string): Promise<object>
```

#### `imoveis-repository.js`
```javascript
async function adicionarImovel(ordemId: number, dados: object): Promise<object>
async function listarImoveis(ordemId: number): Promise<array>
async function atualizarImovel(id: number, dados: object): Promise<void>
async function removerImovel(id: number): Promise<void>
async function adicionarProprietario(imovelId: number, dados: object): Promise<void>
async function adicionarOnus(imovelId: number, dados: object): Promise<void>
```

#### `negocios-repository.js`
```javascript
async function criarOuAtualizarNegocio(ordemId: number, dados: object): Promise<object>
async function obterNegocio(ordemId: number): Promise<object>
async function calcularQualificacoes(ordemId: number): Promise<object>
```

---

## PARTE 3: LOGICA DE CAMPOS DINAMICOS

### 3.1 Principios de Design

1. **Declarativo:** Regras definidas em JSON/config, nao hardcoded
2. **Reativo:** Mudancas em um campo disparam atualizacoes automaticas
3. **Performatico:** Usar event delegation e batch updates
4. **Acessivel:** Manter estados ARIA atualizados

### 3.2 Estrutura de Arquivos

```
js/
├── dynamic-fields/
│   ├── field-rules.js        // Definicao das regras de campos
│   ├── field-controller.js   // Controlador de visibilidade/estado
│   ├── field-calculator.js   // Calculos automaticos
│   └── field-watcher.js      // Observer de mudancas
```

### 3.3 Modulo: `field-rules.js`

Define todas as regras de exibicao/ocultacao de campos:

```javascript
const FIELD_RULES = {
  // =========================================
  // REGRAS PARA PESSOA NATURAL
  // =========================================

  pessoa_natural: {
    // Estado Civil -> Campos de Casamento
    estado_civil: {
      trigger_field: '[name="estado_civil"]',
      rules: [
        {
          condition: { value: 'casado' },
          show: [
            '[data-field-group="dados_casamento"]',
            '[name="regime_bens_casamento"]',
            '[name="data_casamento"]',
            '[name="nome_conjuge_companheiro"]',
            '[name="cpf_conjuge"]'
          ],
          hide: [
            '[data-field-group="dados_viuvez"]',
            '[data-field-group="dados_divorcio"]'
          ],
          required: ['regime_bens_casamento', 'data_casamento', 'nome_conjuge_companheiro']
        },
        {
          condition: { value: 'divorciado' },
          show: [
            '[data-field-group="dados_divorcio"]',
            '[name="data_divorcio"]'
          ],
          hide: [
            '[data-field-group="dados_casamento"]',
            '[data-field-group="dados_viuvez"]'
          ],
          optional: ['data_separacao']
        },
        {
          condition: { value: 'separado' },
          show: [
            '[data-field-group="dados_separacao"]',
            '[name="data_separacao"]',
            '[name="regime_bens_casamento"]',
            '[name="data_casamento"]',
            '[name="nome_conjuge_companheiro"]'
          ],
          hide: [
            '[data-field-group="dados_viuvez"]',
            '[data-field-group="dados_divorcio"]'
          ]
        },
        {
          condition: { value: 'viuvo' },
          show: [
            '[data-field-group="dados_viuvez"]',
            '[name="data_falecimento_conjuge"]',
            '[name="nome_conjuge_companheiro"]'
          ],
          hide: [
            '[data-field-group="dados_casamento"]',
            '[data-field-group="dados_separacao"]'
          ]
        },
        {
          condition: { value: 'solteiro' },
          hide: [
            '[data-field-group="dados_casamento"]',
            '[data-field-group="dados_separacao"]',
            '[data-field-group="dados_divorcio"]',
            '[data-field-group="dados_viuvez"]'
          ]
        }
      ]
    },

    // Uniao Estavel -> Campos de Uniao
    uniao_estavel: {
      trigger_field: '[name="uniao_estavel"]',
      rules: [
        {
          condition: { value: 'sim', checked: true },
          show: [
            '[data-field-group="dados_uniao_estavel"]',
            '[name="regime_bens_uniao"]',
            '[name="data_uniao_estavel"]',
            '[name="nome_conjuge_companheiro"]'
          ],
          required: ['regime_bens_uniao', 'data_uniao_estavel']
        },
        {
          condition: { value: 'nao', checked: false },
          hide: [
            '[data-field-group="dados_uniao_estavel"]'
          ],
          clear: ['regime_bens_uniao', 'data_uniao_estavel', 'data_extincao_uniao']
        }
      ]
    },

    // Regime de Bens -> Campos especificos
    regime_bens: {
      trigger_field: '[name="regime_bens_casamento"], [name="regime_bens_uniao"]',
      rules: [
        {
          condition: { value: 'separacao_total' },
          show: [
            '[data-info="aviso_separacao_bens"]'
          ],
          set_attribute: {
            '[data-field="conjuge_participante"]': { value: 'nao' }
          }
        },
        {
          condition: { value: 'comunhao_parcial' },
          show: [
            '[data-info="aviso_comunhao_parcial"]'
          ]
        },
        {
          condition: { value: 'comunhao_universal' },
          show: [
            '[data-info="aviso_comunhao_universal"]'
          ],
          set_attribute: {
            '[data-field="conjuge_participante"]': { value: 'sim' }
          }
        }
      ]
    }
  },

  // =========================================
  // REGRAS PARA PESSOA JURIDICA
  // =========================================

  pessoa_juridica: {
    // Tipo de Representacao -> Campos de Instrumento
    tipo_representacao: {
      trigger_field: '[name="tipo_representacao"]',
      rules: [
        {
          condition: { value: 'administrador_contrato' },
          show: [
            '[data-field-group="instrumento_administrador"]',
            '[name="clausula_administracao"]',
            '[name="clausula_indica_administrador"]'
          ],
          hide: [
            '[data-field-group="instrumento_ata"]',
            '[data-field-group="instrumento_procuracao"]'
          ],
          required: ['clausula_administracao', 'clausula_indica_administrador']
        },
        {
          condition: { value: 'administrador_ata' },
          show: [
            '[data-field-group="instrumento_administrador"]',
            '[data-field-group="instrumento_ata"]',
            '[name="data_ata_administrador"]',
            '[name="numero_registro_ata"]'
          ],
          hide: [
            '[data-field-group="instrumento_procuracao"]'
          ],
          required: ['data_ata_administrador']
        },
        {
          condition: { value: 'procurador' },
          show: [
            '[data-field-group="instrumento_procuracao"]',
            '[name="tabelionato_procuracao"]',
            '[name="data_procuracao"]',
            '[name="livro_procuracao"]',
            '[name="paginas_procuracao"]',
            '[name="data_expedicao_certidao_procuracao"]'
          ],
          hide: [
            '[data-field-group="instrumento_administrador"]',
            '[data-field-group="instrumento_ata"]'
          ],
          required: ['tabelionato_procuracao', 'data_procuracao', 'livro_procuracao', 'paginas_procuracao']
        }
      ]
    }
  },

  // =========================================
  // REGRAS PARA IMOVEL
  // =========================================

  imovel: {
    // Denominacao -> Campos de Area
    denominacao: {
      trigger_field: '[name="denominacao"]',
      rules: [
        {
          condition: { value: 'apartamento' },
          show: [
            '[name="area_privativa"]',
            '[name="area_comum"]',
            '[name="area_total"]'
          ],
          hide: [
            '[name="area_construida"]',
            '[name="area_terreno"]'
          ],
          required: ['area_privativa', 'area_total']
        },
        {
          condition: { values: ['casa', 'loja', 'galpao', 'predio'] },
          show: [
            '[name="area_construida"]',
            '[name="area_terreno"]',
            '[name="area_total"]'
          ],
          hide: [
            '[name="area_privativa"]',
            '[name="area_comum"]'
          ],
          required: ['area_construida', 'area_terreno']
        },
        {
          condition: { values: ['lote', 'terreno'] },
          show: [
            '[name="area_terreno"]',
            '[name="area_total"]'
          ],
          hide: [
            '[name="area_privativa"]',
            '[name="area_comum"]',
            '[name="area_construida"]'
          ],
          required: ['area_terreno']
        }
      ]
    },

    // Existencia de Onus -> Secao de Onus
    existencia_onus: {
      trigger_field: '[name="possui_onus"]',
      rules: [
        {
          condition: { value: 'sim', checked: true },
          show: [
            '[data-section="lista_onus"]',
            '[data-action="adicionar_onus"]'
          ]
        },
        {
          condition: { value: 'nao', checked: false },
          hide: [
            '[data-section="lista_onus"]'
          ],
          clear_array: 'onus'
        }
      ]
    }
  },

  // =========================================
  // REGRAS PARA NEGOCIO JURIDICO
  // =========================================

  negocio: {
    // Forma de Pagamento -> Campos especificos
    forma_pagamento: {
      trigger_field: '[name="forma_pagamento"]',
      rules: [
        {
          condition: { value: 'avista' },
          show: [
            '[data-field-group="pagamento_avista"]',
            '[name="data_pagamento"]'
          ],
          hide: [
            '[data-field-group="pagamento_parcelado"]',
            '[data-field-group="pagamento_financiamento"]'
          ],
          set_default: {
            data_pagamento: 'data_escritura' // sera data da escritura
          }
        },
        {
          condition: { value: 'parcelado' },
          show: [
            '[data-field-group="pagamento_parcelado"]',
            '[data-action="adicionar_parcela"]'
          ],
          hide: [
            '[data-field-group="pagamento_avista"]',
            '[data-field-group="pagamento_financiamento"]'
          ]
        },
        {
          condition: { value: 'financiamento' },
          show: [
            '[data-field-group="pagamento_financiamento"]',
            '[name="banco_financiador"]',
            '[name="valor_financiado"]',
            '[name="valor_entrada"]'
          ],
          hide: [
            '[data-field-group="pagamento_avista"]',
            '[data-field-group="pagamento_parcelado"]'
          ],
          required: ['banco_financiador', 'valor_financiado']
        },
        {
          condition: { value: 'permuta' },
          show: [
            '[data-field-group="pagamento_permuta"]',
            '[name="descricao_permuta"]',
            '[name="valor_torna"]'
          ],
          hide: [
            '[data-field-group="pagamento_avista"]',
            '[data-field-group="pagamento_parcelado"]',
            '[data-field-group="pagamento_financiamento"]'
          ]
        }
      ]
    },

    // Tipo de Negociacao -> Ajustes de Interface
    tipo_negociacao: {
      trigger_field: '[name="tipo_negociacao"]',
      rules: [
        {
          condition: { value: 'doacao' },
          set_label: {
            '[data-label="valor_negocio"]': 'Valor estimado do bem',
            '[data-label="alienante"]': 'Doador',
            '[data-label="adquirente"]': 'Donatario'
          },
          hide: [
            '[data-field-group="dados_pagamento"]'
          ]
        },
        {
          condition: { value: 'compra_venda' },
          set_label: {
            '[data-label="valor_negocio"]': 'Valor total do negocio',
            '[data-label="alienante"]': 'Vendedor (Alienante)',
            '[data-label="adquirente"]': 'Comprador (Adquirente)'
          },
          show: [
            '[data-field-group="dados_pagamento"]'
          ]
        },
        {
          condition: { value: 'permuta' },
          set_label: {
            '[data-label="valor_negocio"]': 'Valor dos bens permutados',
            '[data-label="alienante"]': 'Permutante',
            '[data-label="adquirente"]': 'Permutante'
          }
        },
        {
          condition: { value: 'dacao_pagamento' },
          set_label: {
            '[data-label="valor_negocio"]': 'Valor da divida quitada',
            '[data-label="alienante"]': 'Devedor',
            '[data-label="adquirente"]': 'Credor'
          }
        }
      ]
    }
  }
};

export { FIELD_RULES };
```

### 3.4 Modulo: `field-controller.js`

**Responsabilidades:**
- Inicializar watchers nos campos trigger
- Aplicar regras de exibicao/ocultacao
- Gerenciar estados required/optional
- Atualizar atributos ARIA

**API Publica:**
```javascript
class FieldController {
  constructor(container, rules) {}

  // Inicializa os watchers
  init(): void

  // Aplica regras para um campo especifico
  applyRules(fieldName: string, value: any): void

  // Mostra um campo ou grupo
  showField(selector: string): void

  // Oculta um campo ou grupo
  hideField(selector: string): void

  // Define campo como obrigatorio
  setRequired(fieldName: string, required: boolean): void

  // Limpa valor de um campo
  clearField(fieldName: string): void

  // Atualiza label de um campo
  setLabel(selector: string, label: string): void

  // Destroi watchers (cleanup)
  destroy(): void
}
```

### 3.5 Modulo: `field-calculator.js`

Calculos automaticos baseados em regras juridicas:

```javascript
const CALCULATION_RULES = {
  // =========================================
  // CALCULO DE QUALIFICACAO DOS ALIENANTES
  // =========================================

  calcularQualificacaoAlienante: (proprietario, outorgante) => {
    // Regra 1: Pessoa Juridica -> sempre alienante
    if (outorgante.tipo_pessoa === 'juridica') {
      return {
        qualificacao: 'alienante',
        fracao: proprietario.fracao_ideal
      };
    }

    // Regra 2: Solteiro/Divorciado/Viuvo sem uniao estavel -> alienante
    if (['solteiro', 'divorciado', 'viuvo'].includes(outorgante.estado_civil)
        && !outorgante.uniao_estavel) {
      return {
        qualificacao: 'alienante',
        fracao: proprietario.fracao_ideal
      };
    }

    // Regra 3: Casado com comunhao parcial, bem adquirido durante casamento onerosamente
    // -> ambos alienantes (50% cada)
    if (outorgante.estado_civil === 'casado'
        && outorgante.regime_bens_casamento === 'comunhao_parcial'
        && proprietario.titulo_aquisicao_oneroso
        && proprietario.data_aquisicao > outorgante.data_casamento) {
      return {
        qualificacao: 'alienante',
        fracao: proprietario.fracao_ideal / 2,
        conjuge_qualificacao: 'alienante',
        conjuge_fracao: proprietario.fracao_ideal / 2
      };
    }

    // Regra 4: Casado com comunhao parcial, bem adquirido antes casamento ou gratuitamente
    // -> apenas proprietario e alienante, conjuge autoriza
    if (outorgante.estado_civil === 'casado'
        && outorgante.regime_bens_casamento === 'comunhao_parcial'
        && (!proprietario.titulo_aquisicao_oneroso
            || proprietario.data_aquisicao < outorgante.data_casamento)) {
      return {
        qualificacao: 'alienante',
        fracao: proprietario.fracao_ideal,
        conjuge_qualificacao: 'conjuge_autorizante',
        conjuge_fracao: 0
      };
    }

    // Regra 5: Casado com comunhao universal -> ambos alienantes
    if (outorgante.estado_civil === 'casado'
        && outorgante.regime_bens_casamento === 'comunhao_universal') {
      return {
        qualificacao: 'alienante',
        fracao: proprietario.fracao_ideal / 2,
        conjuge_qualificacao: 'alienante',
        conjuge_fracao: proprietario.fracao_ideal / 2
      };
    }

    // Regra 6: Casado com separacao total -> apenas proprietario
    if (outorgante.estado_civil === 'casado'
        && outorgante.regime_bens_casamento === 'separacao_total') {
      return {
        qualificacao: 'alienante',
        fracao: proprietario.fracao_ideal,
        conjuge_qualificacao: 'conjuge_nao_participante',
        conjuge_fracao: 0
      };
    }

    // Regra 7: Uniao estavel -> aplicar mesmas regras de casamento
    if (outorgante.uniao_estavel) {
      // Similar as regras de casamento...
    }

    // Default
    return {
      qualificacao: 'alienante',
      fracao: proprietario.fracao_ideal
    };
  },

  // =========================================
  // CALCULO DE QUALIFICACAO DOS ADQUIRENTES
  // =========================================

  calcularQualificacaoAdquirente: (outorgado, tipoNegocio) => {
    // Regra 1: Pessoa Juridica -> sempre adquirente
    if (outorgado.tipo_pessoa === 'juridica') {
      return { qualificacao: 'adquirente' };
    }

    // Regra 2: Solteiro sem uniao estavel -> adquirente
    if (outorgado.estado_civil === 'solteiro' && !outorgado.uniao_estavel) {
      return { qualificacao: 'adquirente' };
    }

    // Regra 3: Casado com comunhao parcial, aquisicao onerosa -> ambos adquirentes
    if (outorgado.estado_civil === 'casado'
        && outorgado.regime_bens_casamento === 'comunhao_parcial'
        && ['compra_venda', 'permuta', 'dacao_pagamento'].includes(tipoNegocio)) {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'adquirente'
      };
    }

    // Regra 4: Casado com comunhao parcial, doacao -> apenas donatario
    if (outorgado.estado_civil === 'casado'
        && outorgado.regime_bens_casamento === 'comunhao_parcial'
        && tipoNegocio === 'doacao') {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: null // nao participa
      };
    }

    // Regra 5: Casado com comunhao universal -> ambos adquirentes
    if (outorgado.estado_civil === 'casado'
        && outorgado.regime_bens_casamento === 'comunhao_universal') {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'adquirente'
      };
    }

    // Regra 6: Casado com separacao total -> apenas o outorgado
    if (outorgado.estado_civil === 'casado'
        && outorgado.regime_bens_casamento === 'separacao_total') {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'conjuge_nao_participante'
      };
    }

    return { qualificacao: 'adquirente' };
  },

  // =========================================
  // CALCULO DE VALORES
  // =========================================

  calcularValorPorFracao: (valorTotal, fracao) => {
    return (valorTotal * fracao) / 100;
  },

  calcularFracaoIgual: (numeroPartes) => {
    return 100 / numeroPartes;
  },

  // =========================================
  // VALIDACAO DE MATRICULA VENCIDA
  // =========================================

  verificarMatriculaVencida: (dataExpedicao) => {
    const hoje = new Date();
    const expedicao = new Date(dataExpedicao);
    const diffDias = Math.floor((hoje - expedicao) / (1000 * 60 * 60 * 24));
    return diffDias > 30;
  }
};

export { CALCULATION_RULES };
```

### 3.6 Modulo: `field-watcher.js`

Observer pattern para reagir a mudancas:

```javascript
class FieldWatcher {
  constructor() {
    this.observers = new Map();
    this.debounceTimers = new Map();
  }

  // Registra um observer para um campo
  watch(fieldSelector, callback, options = {}) {
    const { debounce = 300, events = ['change', 'input'] } = options;
    // ...
  }

  // Remove um observer
  unwatch(fieldSelector) {
    // ...
  }

  // Notifica observers manualmente
  notify(fieldSelector, value) {
    // ...
  }

  // Destroi todos os observers
  destroy() {
    // ...
  }
}

export { FieldWatcher };
```

---

## PARTE 4: FLUXO DE DADOS E INTEGRACAO

### 4.1 Diagrama de Fluxo

```
[index.html]
    |
    | Criar Ordem de Servico
    v
[upload-outorgantes.html]
    |
    | Upload de Documentos -> Salvar em IndexedDB (documentos_upload)
    | Simular Extracao de Dados
    v
[conferencia-outorgantes.html]
    |
    | Carregar dados extraidos
    | Editar/Completar dados
    | Aplicar regras de campos dinamicos
    | Salvar em IndexedDB (outorgantes)
    v
[upload-outorgados.html]
    |
    | Upload de Documentos
    v
[conferencia-outorgados.html]
    |
    | Mesmo fluxo de conferencia-outorgantes
    | Salvar em IndexedDB (outorgados)
    v
[upload-imovel.html]
    |
    | Upload de Matricula, Contrato, etc.
    v
[conferencia-imovel.html]
    |
    | Carregar dados de imoveis
    | Aplicar regras juridicas para qualificacao
    | Calcular valores automaticamente
    | Salvar em IndexedDB (imoveis, negocios_juridicos)
    v
[Gerar Minuta]
    |
    | Consolidar todos os dados
    | Gerar documento final (simulado)
```

### 4.2 Modulo: `data-sync.js`

Sincroniza dados entre formularios e IndexedDB:

```javascript
class DataSync {
  constructor(ordemId, formContainer) {
    this.ordemId = ordemId;
    this.form = formContainer;
    this.autoSaveInterval = null;
  }

  // Carrega dados do banco para o formulario
  async loadFromDatabase(entityType, entityId) {
    // ...
  }

  // Salva dados do formulario no banco
  async saveToDatabase(entityType, entityId) {
    // ...
  }

  // Inicia auto-save periodico
  startAutoSave(intervalMs = 30000) {
    // ...
  }

  // Para auto-save
  stopAutoSave() {
    // ...
  }

  // Valida dados antes de avancar
  async validateAndProceed(nextPage) {
    // ...
  }
}

export { DataSync };
```

### 4.3 Modulo: `mock-data-extractor.js`

Simula a extracao de dados de documentos:

```javascript
const MOCK_EXTRACTIONS = {
  cnh: {
    nome: 'FULANO DE TAL SILVA',
    cpf: '123.456.789-00',
    rg: '12.345.678-9',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    data_nascimento: '15/03/1985',
    nacionalidade: 'BRASILEIRO',
    cnh: '01234567890',
    orgao_emissor_cnh: 'DETRAN-SP'
  },

  certidao_casamento: {
    estado_civil: 'casado',
    regime_bens_casamento: 'comunhao_parcial',
    data_casamento: '20/06/2010',
    nome_conjuge_companheiro: 'CICLANA DE TAL SILVA'
  },

  matricula_imovel: {
    numero_matricula: '123.456',
    numero_registro_imoveis: '7',
    cidade_registro: 'Sao Paulo',
    estado_registro: 'SP',
    denominacao: 'apartamento',
    area_privativa: 85.00,
    area_comum: 25.00,
    area_total: 110.00,
    logradouro: 'Avenida Paulista',
    numero: '1000',
    complemento: 'Apartamento 101',
    bairro: 'Bela Vista',
    cidade: 'Sao Paulo',
    estado: 'SP',
    cep: '01310-100',
    proprietarios: [
      {
        nome: 'JOAO DA SILVA SANTOS',
        cpf_cnpj: '123.456.789-00',
        fracao_ideal: 100,
        registro_aquisicao: 'R-15',
        titulo_aquisicao: 'Escritura Publica de Compra e Venda'
      }
    ],
    onus: []
  },

  contrato_social: {
    denominacao: 'EMPRESA EXEMPLO LTDA',
    cnpj: '12.345.678/0001-90',
    nire: '35.XXX.XXX.XXX',
    capital_social: 'R$ 100.000,00',
    junta_comercial_rcpj: 'JUCESP - Junta Comercial do Estado de Sao Paulo'
  }
};

class MockDataExtractor {
  // Simula extracao de dados de um documento
  async extractFromDocument(documentType, fileContent) {
    // Simula delay de processamento
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Retorna dados mockados com pequenas variacoes
    return MOCK_EXTRACTIONS[documentType] || {};
  }
}

export { MockDataExtractor, MOCK_EXTRACTIONS };
```

---

## PARTE 5: COMPONENTES DE UI ADICIONAIS

### 5.1 Novos Componentes Necessarios

#### 5.1.1 Select Dropdown Dinamico
```html
<!-- Componente de select com opcoes dinamicas -->
<div class="form-group" data-dynamic-select="estado_civil">
  <label class="form-label">Estado Civil:</label>
  <select class="form-select" name="estado_civil" data-trigger="estado_civil">
    <option value="">Selecione...</option>
    <option value="solteiro">Solteiro(a)</option>
    <option value="casado">Casado(a)</option>
    <option value="divorciado">Divorciado(a)</option>
    <option value="separado">Separado(a) Judicialmente</option>
    <option value="viuvo">Viuvo(a)</option>
  </select>
</div>
```

#### 5.1.2 Campo Condicional Container
```html
<!-- Container de campos condicionais -->
<div class="conditional-fields" data-field-group="dados_casamento" data-visible="false">
  <div class="field-grid field-grid-2">
    <div class="form-group">
      <label class="form-label form-label-required">Regime de Bens:</label>
      <select class="form-select" name="regime_bens_casamento">
        <option value="">Selecione...</option>
        <option value="comunhao_parcial">Comunhao Parcial de Bens</option>
        <option value="comunhao_universal">Comunhao Universal de Bens</option>
        <option value="separacao_total">Separacao Total de Bens</option>
        <option value="participacao_final">Participacao Final nos Aquestos</option>
      </select>
    </div>
    <div class="form-group">
      <label class="form-label form-label-required">Data do Casamento:</label>
      <input type="text" class="form-input" name="data_casamento" data-mask="date">
    </div>
  </div>
</div>
```

#### 5.1.3 Checkbox/Toggle para Uniao Estavel
```html
<!-- Toggle para Uniao Estavel -->
<div class="form-group">
  <label class="form-label">Convive em Uniao Estavel?</label>
  <div class="toggle-group">
    <input type="checkbox" id="uniao_estavel" name="uniao_estavel" class="toggle-input" data-trigger="uniao_estavel">
    <label for="uniao_estavel" class="toggle-label">
      <span class="toggle-text-off">Nao</span>
      <span class="toggle-text-on">Sim</span>
    </label>
  </div>
</div>
```

#### 5.1.4 Alert Informativo Dinamico
```html
<!-- Alert informativo sobre regime de bens -->
<div class="alert alert-info" data-info="aviso_comunhao_parcial" data-visible="false">
  <svg class="alert-icon"><!-- icon --></svg>
  <div class="alert-content">
    <strong>Comunhao Parcial de Bens:</strong>
    Os bens adquiridos onerosamente durante o casamento pertencem ao casal.
    Ambos os conjuges serao partes na escritura.
  </div>
</div>
```

### 5.2 CSS Adicional: `dynamic-fields.css`

```css
/* =========================================
   CAMPOS DINAMICOS - VISIBILIDADE
   ========================================= */

/* Container de campos condicionais */
.conditional-fields {
  overflow: hidden;
  transition:
    max-height var(--transition-normal) ease-out,
    opacity var(--transition-normal) ease-out,
    margin var(--transition-normal) ease-out;
}

.conditional-fields[data-visible="false"] {
  max-height: 0;
  opacity: 0;
  margin: 0;
  pointer-events: none;
}

.conditional-fields[data-visible="true"] {
  max-height: 2000px; /* valor alto suficiente */
  opacity: 1;
  margin-top: var(--space-4);
  pointer-events: auto;
}

/* =========================================
   TOGGLE SWITCH
   ========================================= */

.toggle-group {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.toggle-input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-full);
  background: var(--color-bg-subtle);
  border: 1px solid var(--color-border);
  transition: all var(--transition-fast);
}

.toggle-label:hover {
  background: var(--color-bg-muted);
}

.toggle-text-on,
.toggle-text-off {
  font-size: var(--text-sm);
  font-weight: 500;
  transition: color var(--transition-fast);
}

.toggle-input:not(:checked) + .toggle-label .toggle-text-on {
  color: var(--color-text-muted);
}

.toggle-input:checked + .toggle-label .toggle-text-off {
  color: var(--color-text-muted);
}

.toggle-input:checked + .toggle-label {
  background: hsl(var(--primary) / 0.1);
  border-color: hsl(var(--primary));
}

.toggle-input:checked + .toggle-label .toggle-text-on {
  color: hsl(var(--primary));
}

/* =========================================
   REQUIRED FIELD INDICATOR DINAMICO
   ========================================= */

.form-label[data-required="true"]::after {
  content: ' *';
  color: hsl(var(--destructive));
}

.form-label[data-required="false"]::after {
  content: '';
}

/* =========================================
   DESTAQUE DE MATRICULA VENCIDA
   ========================================= */

.matricula-vencida {
  border-color: hsl(var(--destructive)) !important;
  background-color: hsl(var(--destructive) / 0.05);
}

.matricula-vencida-badge {
  background: hsl(var(--destructive));
  color: white;
  font-size: var(--text-xs);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
  font-weight: 600;
}

/* =========================================
   ANIMACAO DE TRANSICAO DE CAMPOS
   ========================================= */

@keyframes fieldFadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.conditional-fields[data-visible="true"] > * {
  animation: fieldFadeIn var(--transition-normal) ease-out;
}
```

---

## PARTE 6: MODIFICACOES NOS ARQUIVOS HTML

### 6.1 Atributos de Dados Necessarios

Cada campo que participa de logica dinamica precisa de atributos:

```html
<!-- Campo trigger (dispara regras) -->
<select
  name="estado_civil"
  class="form-select"
  data-trigger="estado_civil"
  data-entity="pessoa_natural"
>

<!-- Campo target (afetado por regras) -->
<div
  class="conditional-fields"
  data-field-group="dados_casamento"
  data-depends-on="estado_civil"
  data-show-when="casado,separado"
  data-visible="false"
>

<!-- Campo com required dinamico -->
<input
  type="text"
  name="regime_bens_casamento"
  class="form-input"
  data-dynamic-required="true"
>
```

### 6.2 Estrutura Revisada: `conferencia-outorgantes.html`

Principais alteracoes necessarias:

1. **Adicionar data-attributes em todos os campos trigger**
2. **Criar containers condicionais para grupos de campos**
3. **Adicionar select para estado civil (substituir input)**
4. **Adicionar toggle para uniao estavel**
5. **Adicionar alerts informativos**
6. **Incluir scripts de banco de dados e campos dinamicos**

### 6.3 Estrutura Revisada: `conferencia-imovel.html`

Principais alteracoes necessarias:

1. **Adicionar select para tipo de imovel (denominacao)**
2. **Criar containers condicionais para campos de area**
3. **Adicionar secao de calculo automatico de qualificacoes**
4. **Adicionar destaque visual para matriculas vencidas**
5. **Integrar calculos de valores automaticos**

---

## PARTE 7: PLANO DE IMPLEMENTACAO

### 7.1 Fase 1: Infraestrutura de Banco de Dados

**Arquivos a criar:**
- `js/database/db-config.js`
- `js/database/db-service.js`
- `js/database/ordens-repository.js`
- `js/database/pessoas-repository.js`
- `js/database/imoveis-repository.js`
- `js/database/negocios-repository.js`

**Tarefas:**
1. Implementar inicializacao do IndexedDB
2. Criar todos os object stores com indices
3. Implementar operacoes CRUD genericas
4. Implementar repositorios especializados
5. Testar persistencia e recuperacao de dados

### 7.2 Fase 2: Logica de Campos Dinamicos

**Arquivos a criar:**
- `js/dynamic-fields/field-rules.js`
- `js/dynamic-fields/field-controller.js`
- `js/dynamic-fields/field-calculator.js`
- `js/dynamic-fields/field-watcher.js`

**Arquivos CSS a criar:**
- `assets/css/components/dynamic-fields.css`
- `assets/css/components/toggle.css`

**Tarefas:**
1. Definir todas as regras de campos
2. Implementar FieldController
3. Implementar FieldWatcher
4. Implementar calculos automaticos
5. Adicionar CSS para transicoes e estados

### 7.3 Fase 3: Modificacoes HTML

**Arquivos a modificar:**
- `pages/conferencia-outorgantes.html`
- `pages/conferencia-outorgados.html`
- `pages/conferencia-imovel.html`
- `index.html`

**Tarefas:**
1. Adicionar data-attributes necessarios
2. Converter inputs em selects onde apropriado
3. Criar containers condicionais
4. Adicionar componentes de toggle
5. Adicionar alerts informativos
6. Incluir novos scripts

### 7.4 Fase 4: Integracao e Sincronizacao

**Arquivos a criar:**
- `js/data-sync.js`
- `js/mock-data-extractor.js`

**Tarefas:**
1. Implementar sincronizacao form <-> IndexedDB
2. Implementar auto-save
3. Implementar simulacao de extracao de dados
4. Conectar upload com extracao simulada
5. Testar fluxo completo

### 7.5 Fase 5: Testes e Refinamento

**Tarefas:**
1. Testar todos os cenarios de estado civil
2. Testar cenarios de pessoa juridica
3. Testar calculos de qualificacao
4. Testar persistencia entre paginas
5. Testar responsividade
6. Corrigir bugs identificados

---

## PARTE 8: CENARIOS DE TESTE

### 8.1 Cenarios de Estado Civil

| Cenario | Estado Civil | Uniao Estavel | Campos Visiveis | Campos Obrigatorios |
|---------|-------------|---------------|-----------------|---------------------|
| 1 | Solteiro | Nao | Nenhum adicional | - |
| 2 | Solteiro | Sim | Dados uniao estavel | Regime bens, data uniao, nome companheiro |
| 3 | Casado | - | Dados casamento | Regime bens, data casamento, nome conjuge |
| 4 | Divorciado | Nao | Data divorcio | Data divorcio |
| 5 | Divorciado | Sim | Data divorcio + Dados uniao | Regime bens, data uniao |
| 6 | Viuvo | Nao | Data falecimento | Data falecimento, nome conjuge falecido |
| 7 | Separado | - | Dados separacao/casamento | Regime bens, data casamento, data separacao |

### 8.2 Cenarios de Qualificacao

| Cenario | Estado Civil | Regime | Tipo Aquisicao | Qualificacao Alienante | Qualificacao Conjuge |
|---------|-------------|--------|----------------|------------------------|---------------------|
| 1 | Solteiro | - | - | Alienante 100% | - |
| 2 | Casado | Comunhao Parcial | Onerosa durante casamento | Alienante 50% | Alienante 50% |
| 3 | Casado | Comunhao Parcial | Gratuita/Anterior | Alienante 100% | Conjuge Autorizante |
| 4 | Casado | Comunhao Universal | Qualquer | Alienante 50% | Alienante 50% |
| 5 | Casado | Separacao Total | Qualquer | Alienante 100% | Conjuge Nao Participante |

### 8.3 Cenarios de Tipo de Imovel

| Tipo | Campos de Area Visiveis | Campos Obrigatorios |
|------|------------------------|---------------------|
| Apartamento | Privativa, Comum, Total | Privativa, Total |
| Casa | Construida, Terreno, Total | Construida, Terreno |
| Lote/Terreno | Terreno, Total | Terreno |
| Loja/Galpao | Construida, Terreno, Total | Construida, Terreno |

---

## PARTE 9: DADOS MOCK PARA DEMONSTRACAO

### 9.1 Ordem de Servico Exemplo

```javascript
const ordemExemplo = {
  protocolo: '2024.001234',
  status: 'em_andamento',
  etapa_atual: 7,

  outorgantes: [
    {
      tipo_pessoa: 'natural',
      nome: 'JOAO DA SILVA SANTOS',
      cpf: '123.456.789-00',
      estado_civil: 'casado',
      regime_bens_casamento: 'comunhao_parcial',
      nome_conjuge_companheiro: 'MARIA DA SILVA SANTOS',
      qualificacao: 'alienante',
      fracao_alienada: 50
    },
    {
      tipo_pessoa: 'natural',
      nome: 'MARIA DA SILVA SANTOS',
      cpf: '234.567.890-11',
      estado_civil: 'casado',
      regime_bens_casamento: 'comunhao_parcial',
      nome_conjuge_companheiro: 'JOAO DA SILVA SANTOS',
      qualificacao: 'alienante',
      fracao_alienada: 50
    }
  ],

  outorgados: [
    {
      tipo_pessoa: 'natural',
      nome: 'PEDRO OLIVEIRA COSTA',
      cpf: '456.789.123-00',
      estado_civil: 'solteiro',
      qualificacao: 'adquirente',
      fracao_adquirida: 100
    }
  ],

  imoveis: [
    {
      numero_matricula: '123.456',
      denominacao: 'apartamento',
      valor_alienacao: 850000.00
    }
  ],

  negocio: {
    tipo_negociacao: 'compra_venda',
    valor_total: 850000.00,
    forma_pagamento: 'avista'
  }
};
```

---

## PARTE 10: CONSIDERACOES FINAIS

### 10.1 Limitacoes da PoC

1. **Sem backend real:** Todos os dados sao locais no navegador
2. **Sem autenticacao:** Usuario ficticio fixo
3. **Sem extracao real de documentos:** Dados mockados
4. **Sem geracao real de minuta:** Apenas simulacao do fluxo
5. **Dados nao sincronizam entre dispositivos**

### 10.2 Evolucoes Futuras

1. Integrar com backend real (Node.js/Python)
2. Implementar autenticacao JWT
3. Integrar com servicos de OCR/IA para extracao
4. Gerar documentos PDF reais
5. Sincronizar com banco de dados central
6. Implementar assinatura digital

### 10.3 Metricas de Sucesso da PoC

- [ ] Usuario consegue criar ordem de servico
- [ ] Campos aparecem/ocultam corretamente baseado em selecoes
- [ ] Dados persistem entre paginas do fluxo
- [ ] Calculos de qualificacao funcionam corretamente
- [ ] Fluxo completo pode ser executado do inicio ao fim
- [ ] Interface responsiva e usavel em diferentes dispositivos

---

## APENDICE A: REFERENCIAS

- Documentacao original: `DESENVOLVIMENTO - Documentação.md`
- Codigo Civil Brasileiro (regras de regimes de bens)
- Lei 6.515/77 (divorcio)
- Normas da Corregedoria Geral de Justica de SP

---

## APENDICE B: GLOSSARIO

- **Outorgante:** Parte que transfere o bem (vendedor, doador)
- **Outorgado:** Parte que recebe o bem (comprador, donatario)
- **Alienante:** Quem vende/transfere propriedade
- **Adquirente:** Quem compra/recebe propriedade
- **Conjuge Autorizante:** Conjuge que autoriza a venda mas nao e proprietario
- **Matricula:** Documento de registro do imovel
- **CNDT:** Certidao Negativa de Debitos Trabalhistas
- **ITBI:** Imposto de Transmissao de Bens Imoveis
- **IPTU:** Imposto Predial e Territorial Urbano

---

**Documento gerado em:** Janeiro 2026
**Versao:** 1.0
**Autor:** Claude (Assistente de IA)

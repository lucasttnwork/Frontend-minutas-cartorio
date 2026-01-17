/**
 * MinutasPro - Dados de Seed para Testes
 * @module seed-data
 *
 * Este arquivo contem dados de teste abundantes para todos os cenarios
 * definidos no planejamento (secao 8).
 */

import { initDatabase } from './database/db-config.js';
import { OrdensRepository } from './database/ordens-repository.js';
import { PessoasRepository } from './database/pessoas-repository.js';
import { ImoveisRepository } from './database/imoveis-repository.js';
import { NegociosRepository } from './database/negocios-repository.js';

/**
 * ===========================================
 * CENARIOS DE ESTADO CIVIL (Secao 8.1)
 * ===========================================
 */
const OUTORGANTES_ESTADO_CIVIL = [
  // Cenario 1: Solteiro sem uniao estavel
  {
    tipo_pessoa: 'natural',
    nome: 'LUCAS FERNANDO SILVA',
    cpf: '111.111.111-11',
    rg: '11.111.111-1',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileiro',
    profissao: 'Engenheiro de Software',
    data_nascimento: '10/05/1992',
    estado_civil: 'solteiro',
    cep: '01310-100',
    logradouro: 'Rua Augusta',
    numero: '500',
    bairro: 'Consolacao',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'lucas.silva@email.com',
    telefone: '(11) 91111-1111'
  },
  {
    tipo_pessoa: 'natural',
    nome: 'MARIANA COSTA OLIVEIRA',
    cpf: '111.111.111-12',
    rg: '11.111.111-2',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'RJ',
    nacionalidade: 'Brasileira',
    profissao: 'Medica',
    data_nascimento: '15/08/1988',
    estado_civil: 'solteiro',
    cep: '22041-080',
    logradouro: 'Avenida Atlantica',
    numero: '1500',
    bairro: 'Copacabana',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    email: 'mariana.oliveira@email.com',
    telefone: '(21) 92222-2222'
  },
  {
    tipo_pessoa: 'natural',
    nome: 'RAFAEL HENRIQUE SANTOS',
    cpf: '111.111.111-13',
    rg: '11.111.111-3',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'MG',
    nacionalidade: 'Brasileiro',
    profissao: 'Advogado',
    data_nascimento: '22/03/1985',
    estado_civil: 'solteiro',
    cep: '30130-000',
    logradouro: 'Praca da Liberdade',
    numero: '100',
    bairro: 'Funcionarios',
    cidade: 'Belo Horizonte',
    estado: 'MG',
    email: 'rafael.santos@email.com',
    telefone: '(31) 93333-3333'
  },

  // Cenario 2: Uniao Estavel
  {
    tipo_pessoa: 'natural',
    nome: 'BRUNO ALMEIDA FERREIRA',
    cpf: '222.222.222-21',
    rg: '22.222.222-1',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileiro',
    profissao: 'Arquiteto',
    data_nascimento: '05/11/1987',
    estado_civil: 'uniao_estavel',
    regime_bens_uniao: 'comunhao_parcial',
    data_uniao_estavel: '10/06/2018',
    nome_conjuge_companheiro: 'CAROLINA MENDES LIMA',
    cpf_conjuge: '222.222.222-22',
    cep: '04543-000',
    logradouro: 'Avenida Berrini',
    numero: '800',
    bairro: 'Brooklin',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'bruno.ferreira@email.com',
    telefone: '(11) 94444-4444'
  },
  {
    tipo_pessoa: 'natural',
    nome: 'CAROLINA MENDES LIMA',
    cpf: '222.222.222-22',
    rg: '22.222.222-2',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileira',
    profissao: 'Designer',
    data_nascimento: '18/04/1990',
    estado_civil: 'uniao_estavel',
    regime_bens_uniao: 'comunhao_parcial',
    data_uniao_estavel: '10/06/2018',
    nome_conjuge_companheiro: 'BRUNO ALMEIDA FERREIRA',
    cpf_conjuge: '222.222.222-21',
    cep: '04543-000',
    logradouro: 'Avenida Berrini',
    numero: '800',
    bairro: 'Brooklin',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'carolina.lima@email.com',
    telefone: '(11) 95555-5555'
  },
  {
    tipo_pessoa: 'natural',
    nome: 'PEDRO AUGUSTO RIBEIRO',
    cpf: '222.222.222-23',
    rg: '22.222.222-3',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'RS',
    nacionalidade: 'Brasileiro',
    profissao: 'Empresario',
    data_nascimento: '30/07/1982',
    estado_civil: 'uniao_estavel',
    regime_bens_uniao: 'separacao_total',
    data_uniao_estavel: '01/01/2020',
    nome_conjuge_companheiro: 'ANA BEATRIZ MACHADO',
    cpf_conjuge: '222.222.222-24',
    cep: '90040-000',
    logradouro: 'Rua dos Andradas',
    numero: '1500',
    bairro: 'Centro',
    cidade: 'Porto Alegre',
    estado: 'RS',
    email: 'pedro.ribeiro@email.com',
    telefone: '(51) 96666-6666'
  },

  // Cenario 3: Casado - Comunhao Parcial
  {
    tipo_pessoa: 'natural',
    nome: 'JOAO DA SILVA SANTOS',
    cpf: '333.333.333-31',
    rg: '33.333.333-1',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileiro',
    profissao: 'Engenheiro Civil',
    data_nascimento: '15/03/1985',
    estado_civil: 'casado',
    regime_bens_casamento: 'comunhao_parcial',
    data_casamento: '20/06/2010',
    nome_conjuge_companheiro: 'MARIA DA SILVA SANTOS',
    cpf_conjuge: '333.333.333-32',
    cep: '01310-100',
    logradouro: 'Avenida Paulista',
    numero: '1000',
    complemento: 'Apto 101',
    bairro: 'Bela Vista',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'joao.santos@email.com',
    telefone: '(11) 97777-7777'
  },
  {
    tipo_pessoa: 'natural',
    nome: 'MARIA DA SILVA SANTOS',
    cpf: '333.333.333-32',
    rg: '33.333.333-2',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileira',
    profissao: 'Advogada',
    data_nascimento: '22/07/1987',
    estado_civil: 'casado',
    regime_bens_casamento: 'comunhao_parcial',
    data_casamento: '20/06/2010',
    nome_conjuge_companheiro: 'JOAO DA SILVA SANTOS',
    cpf_conjuge: '333.333.333-31',
    cep: '01310-100',
    logradouro: 'Avenida Paulista',
    numero: '1000',
    complemento: 'Apto 101',
    bairro: 'Bela Vista',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'maria.santos@email.com',
    telefone: '(11) 98888-8888'
  },

  // Cenario 3: Casado - Comunhao Universal
  {
    tipo_pessoa: 'natural',
    nome: 'CARLOS EDUARDO PEREIRA',
    cpf: '333.333.333-33',
    rg: '33.333.333-3',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'PR',
    nacionalidade: 'Brasileiro',
    profissao: 'Medico',
    data_nascimento: '08/12/1975',
    estado_civil: 'casado',
    regime_bens_casamento: 'comunhao_universal',
    data_casamento: '15/03/2000',
    nome_conjuge_companheiro: 'FERNANDA CRISTINA PEREIRA',
    cpf_conjuge: '333.333.333-34',
    cep: '80010-000',
    logradouro: 'Rua XV de Novembro',
    numero: '500',
    bairro: 'Centro',
    cidade: 'Curitiba',
    estado: 'PR',
    email: 'carlos.pereira@email.com',
    telefone: '(41) 99999-1111'
  },

  // Cenario 3: Casado - Separacao Total
  {
    tipo_pessoa: 'natural',
    nome: 'ROBERTO MENDES FILHO',
    cpf: '333.333.333-35',
    rg: '33.333.333-5',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileiro',
    profissao: 'Empresario',
    data_nascimento: '25/09/1970',
    estado_civil: 'casado',
    regime_bens_casamento: 'separacao_total',
    data_casamento: '10/08/2015',
    nome_conjuge_companheiro: 'PATRICIA SOUZA MENDES',
    cpf_conjuge: '333.333.333-36',
    cep: '04551-000',
    logradouro: 'Rua Funchal',
    numero: '200',
    bairro: 'Vila Olimpia',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'roberto.mendes@email.com',
    telefone: '(11) 99999-2222'
  },

  // Cenario 4: Divorciado sem uniao estavel
  {
    tipo_pessoa: 'natural',
    nome: 'MARCOS ANTONIO LIMA',
    cpf: '444.444.444-41',
    rg: '44.444.444-1',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileiro',
    profissao: 'Contador',
    data_nascimento: '12/06/1978',
    estado_civil: 'divorciado',
    data_divorcio: '15/03/2020',
    cep: '01311-000',
    logradouro: 'Rua Augusta',
    numero: '1200',
    bairro: 'Cerqueira Cesar',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'marcos.lima@email.com',
    telefone: '(11) 99999-3333'
  },
  {
    tipo_pessoa: 'natural',
    nome: 'SANDRA REGINA COSTA',
    cpf: '444.444.444-42',
    rg: '44.444.444-2',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'RJ',
    nacionalidade: 'Brasileira',
    profissao: 'Professora',
    data_nascimento: '28/02/1982',
    estado_civil: 'divorciado',
    data_divorcio: '01/07/2019',
    cep: '22071-060',
    logradouro: 'Rua Barata Ribeiro',
    numero: '800',
    bairro: 'Copacabana',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    email: 'sandra.costa@email.com',
    telefone: '(21) 99999-4444'
  },

  // Cenario 5: Uniao Estavel (anteriormente divorciado)
  {
    tipo_pessoa: 'natural',
    nome: 'RICARDO SOUZA NETO',
    cpf: '444.444.444-43',
    rg: '44.444.444-3',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileiro',
    profissao: 'Administrador',
    data_nascimento: '05/10/1975',
    estado_civil: 'uniao_estavel',
    regime_bens_uniao: 'comunhao_parcial',
    data_uniao_estavel: '01/01/2020',
    nome_conjuge_companheiro: 'JULIANA FERREIRA NETO',
    cpf_conjuge: '444.444.444-44',
    cep: '04547-000',
    logradouro: 'Rua Verbo Divino',
    numero: '300',
    bairro: 'Chacara Santo Antonio',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'ricardo.neto@email.com',
    telefone: '(11) 99999-5555'
  },

  // Cenario 6: Viuvo sem uniao estavel
  {
    tipo_pessoa: 'natural',
    nome: 'ANTONIO CARLOS MARTINS',
    cpf: '555.555.555-51',
    rg: '55.555.555-1',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileiro',
    profissao: 'Aposentado',
    data_nascimento: '10/01/1950',
    estado_civil: 'viuvo',
    data_falecimento_conjuge: '15/06/2021',
    nome_conjuge_companheiro: 'MARIA JOSE MARTINS (falecida)',
    cep: '01310-100',
    logradouro: 'Alameda Santos',
    numero: '500',
    bairro: 'Cerqueira Cesar',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'antonio.martins@email.com',
    telefone: '(11) 99999-6666'
  },
  {
    tipo_pessoa: 'natural',
    nome: 'HELENA MARIA RODRIGUES',
    cpf: '555.555.555-52',
    rg: '55.555.555-2',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'MG',
    nacionalidade: 'Brasileira',
    profissao: 'Aposentada',
    data_nascimento: '25/08/1955',
    estado_civil: 'viuvo',
    data_falecimento_conjuge: '01/03/2019',
    nome_conjuge_companheiro: 'JOSE CARLOS RODRIGUES (falecido)',
    cep: '30130-000',
    logradouro: 'Rua da Bahia',
    numero: '1500',
    bairro: 'Centro',
    cidade: 'Belo Horizonte',
    estado: 'MG',
    email: 'helena.rodrigues@email.com',
    telefone: '(31) 99999-7777'
  },

  // Cenario 7: Separado judicialmente
  {
    tipo_pessoa: 'natural',
    nome: 'PAULO HENRIQUE GOMES',
    cpf: '666.666.666-61',
    rg: '66.666.666-1',
    orgao_emissor_rg: 'SSP',
    estado_emissor_rg: 'SP',
    nacionalidade: 'Brasileiro',
    profissao: 'Economista',
    data_nascimento: '18/04/1972',
    estado_civil: 'separado',
    regime_bens_casamento: 'comunhao_parcial',
    data_casamento: '10/05/2000',
    data_separacao: '20/08/2022',
    nome_conjuge_companheiro: 'CLAUDIA REGINA GOMES',
    cpf_conjuge: '666.666.666-62',
    cep: '01452-000',
    logradouro: 'Rua Oscar Freire',
    numero: '1000',
    bairro: 'Jardins',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'paulo.gomes@email.com',
    telefone: '(11) 99999-8888'
  }
];

/**
 * ===========================================
 * CENARIOS DE TIPO DE IMOVEL (Secao 8.3)
 * ===========================================
 */
const IMOVEIS_CENARIOS = [
  // Apartamentos (5 exemplos)
  {
    numero_matricula: '100.001',
    numero_registro_imoveis: '7',
    cidade_registro: 'Sao Paulo',
    estado_registro: 'SP',
    denominacao: 'apartamento',
    area_privativa: 85.0,
    area_comum: 25.0,
    area_total: 110.0,
    cep: '01310-100',
    logradouro: 'Avenida Paulista',
    numero: '1000',
    complemento: 'Apartamento 101',
    bairro: 'Bela Vista',
    cidade: 'Sao Paulo',
    estado: 'SP',
    valor_venal_iptu: 650000,
    valor_alienacao: 850000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '100.002',
    numero_registro_imoveis: '15',
    cidade_registro: 'Sao Paulo',
    estado_registro: 'SP',
    denominacao: 'apartamento',
    area_privativa: 120.0,
    area_comum: 35.0,
    area_total: 155.0,
    cep: '04551-000',
    logradouro: 'Rua Funchal',
    numero: '500',
    complemento: 'Apartamento 1501',
    bairro: 'Vila Olimpia',
    cidade: 'Sao Paulo',
    estado: 'SP',
    valor_venal_iptu: 1200000,
    valor_alienacao: 1500000,
    forma_pagamento: 'financiamento'
  },
  {
    numero_matricula: '100.003',
    numero_registro_imoveis: '3',
    cidade_registro: 'Rio de Janeiro',
    estado_registro: 'RJ',
    denominacao: 'apartamento',
    area_privativa: 200.0,
    area_comum: 50.0,
    area_total: 250.0,
    cep: '22041-080',
    logradouro: 'Avenida Atlantica',
    numero: '2000',
    complemento: 'Cobertura',
    bairro: 'Copacabana',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    valor_venal_iptu: 3500000,
    valor_alienacao: 5000000,
    forma_pagamento: 'parcelado'
  },
  {
    numero_matricula: '100.004',
    numero_registro_imoveis: '10',
    cidade_registro: 'Campinas',
    estado_registro: 'SP',
    denominacao: 'apartamento',
    area_privativa: 65.0,
    area_comum: 15.0,
    area_total: 80.0,
    cep: '13010-000',
    logradouro: 'Avenida Francisco Glicerio',
    numero: '300',
    complemento: 'Apartamento 501',
    bairro: 'Centro',
    cidade: 'Campinas',
    estado: 'SP',
    valor_venal_iptu: 280000,
    valor_alienacao: 380000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '100.005',
    numero_registro_imoveis: '5',
    cidade_registro: 'Curitiba',
    estado_registro: 'PR',
    denominacao: 'apartamento',
    area_privativa: 95.0,
    area_comum: 25.0,
    area_total: 120.0,
    cep: '80010-000',
    logradouro: 'Rua XV de Novembro',
    numero: '700',
    complemento: 'Apartamento 802',
    bairro: 'Centro',
    cidade: 'Curitiba',
    estado: 'PR',
    valor_venal_iptu: 450000,
    valor_alienacao: 580000,
    forma_pagamento: 'financiamento'
  },

  // Casas (5 exemplos)
  {
    numero_matricula: '200.001',
    numero_registro_imoveis: '3',
    cidade_registro: 'Campinas',
    estado_registro: 'SP',
    denominacao: 'casa',
    area_construida: 180.0,
    area_terreno: 300.0,
    area_total: 300.0,
    cep: '13070-000',
    logradouro: 'Rua das Flores',
    numero: '250',
    bairro: 'Jardim America',
    cidade: 'Campinas',
    estado: 'SP',
    valor_venal_iptu: 450000,
    valor_alienacao: 580000,
    forma_pagamento: 'financiamento'
  },
  {
    numero_matricula: '200.002',
    numero_registro_imoveis: '8',
    cidade_registro: 'Sao Paulo',
    estado_registro: 'SP',
    denominacao: 'casa',
    area_construida: 350.0,
    area_terreno: 500.0,
    area_total: 500.0,
    cep: '05423-000',
    logradouro: 'Rua Iguatemi',
    numero: '100',
    bairro: 'Jardim Paulistano',
    cidade: 'Sao Paulo',
    estado: 'SP',
    valor_venal_iptu: 2800000,
    valor_alienacao: 4500000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '200.003',
    numero_registro_imoveis: '2',
    cidade_registro: 'Belo Horizonte',
    estado_registro: 'MG',
    denominacao: 'casa',
    area_construida: 220.0,
    area_terreno: 400.0,
    area_total: 400.0,
    cep: '30130-000',
    logradouro: 'Rua da Serra',
    numero: '500',
    bairro: 'Serra',
    cidade: 'Belo Horizonte',
    estado: 'MG',
    valor_venal_iptu: 650000,
    valor_alienacao: 850000,
    forma_pagamento: 'parcelado'
  },
  {
    numero_matricula: '200.004',
    numero_registro_imoveis: '6',
    cidade_registro: 'Porto Alegre',
    estado_registro: 'RS',
    denominacao: 'casa',
    area_construida: 150.0,
    area_terreno: 250.0,
    area_total: 250.0,
    cep: '90040-000',
    logradouro: 'Rua Duque de Caxias',
    numero: '800',
    bairro: 'Centro Historico',
    cidade: 'Porto Alegre',
    estado: 'RS',
    valor_venal_iptu: 380000,
    valor_alienacao: 520000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '200.005',
    numero_registro_imoveis: '4',
    cidade_registro: 'Ribeirao Preto',
    estado_registro: 'SP',
    denominacao: 'casa',
    area_construida: 280.0,
    area_terreno: 450.0,
    area_total: 450.0,
    cep: '14020-000',
    logradouro: 'Avenida Nove de Julho',
    numero: '1200',
    bairro: 'Jardim Sumare',
    cidade: 'Ribeirao Preto',
    estado: 'SP',
    valor_venal_iptu: 780000,
    valor_alienacao: 980000,
    forma_pagamento: 'financiamento'
  },

  // Lotes/Terrenos (5 exemplos)
  {
    numero_matricula: '300.001',
    numero_registro_imoveis: '1',
    cidade_registro: 'Santos',
    estado_registro: 'SP',
    denominacao: 'lote',
    area_terreno: 500.0,
    area_total: 500.0,
    cep: '11010-000',
    logradouro: 'Rua XV de Novembro',
    numero: '100',
    complemento: 'Lote 15 Quadra B',
    bairro: 'Centro',
    cidade: 'Santos',
    estado: 'SP',
    valor_venal_iptu: 180000,
    valor_alienacao: 250000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '300.002',
    numero_registro_imoveis: '12',
    cidade_registro: 'Alphaville',
    estado_registro: 'SP',
    denominacao: 'lote',
    area_terreno: 800.0,
    area_total: 800.0,
    cep: '06453-000',
    logradouro: 'Alameda das Palmeiras',
    numero: '50',
    bairro: 'Alphaville Residencial',
    cidade: 'Barueri',
    estado: 'SP',
    valor_venal_iptu: 650000,
    valor_alienacao: 850000,
    forma_pagamento: 'parcelado'
  },
  {
    numero_matricula: '300.003',
    numero_registro_imoveis: '9',
    cidade_registro: 'Florianopolis',
    estado_registro: 'SC',
    denominacao: 'terreno',
    area_terreno: 1200.0,
    area_total: 1200.0,
    cep: '88062-000',
    logradouro: 'Rodovia SC-401',
    numero: 'KM 15',
    bairro: 'Jurere Internacional',
    cidade: 'Florianopolis',
    estado: 'SC',
    valor_venal_iptu: 1800000,
    valor_alienacao: 2500000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '300.004',
    numero_registro_imoveis: '7',
    cidade_registro: 'Campinas',
    estado_registro: 'SP',
    denominacao: 'lote',
    area_terreno: 360.0,
    area_total: 360.0,
    cep: '13085-000',
    logradouro: 'Rua das Oliveiras',
    numero: '200',
    bairro: 'Jardim das Oliveiras',
    cidade: 'Campinas',
    estado: 'SP',
    valor_venal_iptu: 120000,
    valor_alienacao: 180000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '300.005',
    numero_registro_imoveis: '11',
    cidade_registro: 'Sao Paulo',
    estado_registro: 'SP',
    denominacao: 'terreno',
    area_terreno: 2000.0,
    area_total: 2000.0,
    cep: '04661-000',
    logradouro: 'Estrada do Campo Limpo',
    numero: '5000',
    bairro: 'Campo Limpo',
    cidade: 'Sao Paulo',
    estado: 'SP',
    valor_venal_iptu: 850000,
    valor_alienacao: 1200000,
    forma_pagamento: 'parcelado'
  },

  // Lojas (5 exemplos)
  {
    numero_matricula: '400.001',
    numero_registro_imoveis: '7',
    cidade_registro: 'Sao Paulo',
    estado_registro: 'SP',
    denominacao: 'loja',
    area_construida: 150.0,
    area_terreno: 200.0,
    area_total: 200.0,
    cep: '01310-000',
    logradouro: 'Rua Augusta',
    numero: '1500',
    bairro: 'Consolacao',
    cidade: 'Sao Paulo',
    estado: 'SP',
    valor_venal_iptu: 850000,
    valor_alienacao: 1200000,
    forma_pagamento: 'financiamento'
  },
  {
    numero_matricula: '400.002',
    numero_registro_imoveis: '15',
    cidade_registro: 'Sao Paulo',
    estado_registro: 'SP',
    denominacao: 'loja',
    area_construida: 80.0,
    area_terreno: 100.0,
    area_total: 100.0,
    cep: '04551-060',
    logradouro: 'Avenida Engenheiro Luis Carlos Berrini',
    numero: '1000',
    bairro: 'Brooklin',
    cidade: 'Sao Paulo',
    estado: 'SP',
    valor_venal_iptu: 580000,
    valor_alienacao: 780000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '400.003',
    numero_registro_imoveis: '3',
    cidade_registro: 'Rio de Janeiro',
    estado_registro: 'RJ',
    denominacao: 'loja',
    area_construida: 200.0,
    area_terreno: 250.0,
    area_total: 250.0,
    cep: '20040-020',
    logradouro: 'Avenida Rio Branco',
    numero: '500',
    bairro: 'Centro',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    valor_venal_iptu: 1500000,
    valor_alienacao: 2200000,
    forma_pagamento: 'parcelado'
  },
  {
    numero_matricula: '400.004',
    numero_registro_imoveis: '5',
    cidade_registro: 'Curitiba',
    estado_registro: 'PR',
    denominacao: 'loja',
    area_construida: 120.0,
    area_terreno: 150.0,
    area_total: 150.0,
    cep: '80010-000',
    logradouro: 'Rua XV de Novembro',
    numero: '300',
    bairro: 'Centro',
    cidade: 'Curitiba',
    estado: 'PR',
    valor_venal_iptu: 420000,
    valor_alienacao: 580000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '400.005',
    numero_registro_imoveis: '8',
    cidade_registro: 'Salvador',
    estado_registro: 'BA',
    denominacao: 'loja',
    area_construida: 180.0,
    area_terreno: 220.0,
    area_total: 220.0,
    cep: '40020-000',
    logradouro: 'Avenida Sete de Setembro',
    numero: '800',
    bairro: 'Centro',
    cidade: 'Salvador',
    estado: 'BA',
    valor_venal_iptu: 380000,
    valor_alienacao: 520000,
    forma_pagamento: 'financiamento'
  },

  // Galpoes (5 exemplos)
  {
    numero_matricula: '500.001',
    numero_registro_imoveis: '2',
    cidade_registro: 'Guarulhos',
    estado_registro: 'SP',
    denominacao: 'galpao',
    area_construida: 2000.0,
    area_terreno: 5000.0,
    area_total: 5000.0,
    cep: '07190-000',
    logradouro: 'Rodovia Presidente Dutra',
    numero: 'KM 220',
    bairro: 'Cumbica',
    cidade: 'Guarulhos',
    estado: 'SP',
    valor_venal_iptu: 3500000,
    valor_alienacao: 5000000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '500.002',
    numero_registro_imoveis: '6',
    cidade_registro: 'Osasco',
    estado_registro: 'SP',
    denominacao: 'galpao',
    area_construida: 1500.0,
    area_terreno: 3000.0,
    area_total: 3000.0,
    cep: '06290-000',
    logradouro: 'Avenida dos Autonomistas',
    numero: '2500',
    bairro: 'Industrial',
    cidade: 'Osasco',
    estado: 'SP',
    valor_venal_iptu: 2200000,
    valor_alienacao: 3200000,
    forma_pagamento: 'financiamento'
  },
  {
    numero_matricula: '500.003',
    numero_registro_imoveis: '4',
    cidade_registro: 'Campinas',
    estado_registro: 'SP',
    denominacao: 'galpao',
    area_construida: 3500.0,
    area_terreno: 8000.0,
    area_total: 8000.0,
    cep: '13054-000',
    logradouro: 'Rodovia Anhanguera',
    numero: 'KM 100',
    bairro: 'Distrito Industrial',
    cidade: 'Campinas',
    estado: 'SP',
    valor_venal_iptu: 5500000,
    valor_alienacao: 7500000,
    forma_pagamento: 'parcelado'
  },
  {
    numero_matricula: '500.004',
    numero_registro_imoveis: '9',
    cidade_registro: 'Joinville',
    estado_registro: 'SC',
    denominacao: 'galpao',
    area_construida: 1200.0,
    area_terreno: 2500.0,
    area_total: 2500.0,
    cep: '89219-000',
    logradouro: 'Rua Dona Francisca',
    numero: '5000',
    bairro: 'Zona Industrial Norte',
    cidade: 'Joinville',
    estado: 'SC',
    valor_venal_iptu: 1800000,
    valor_alienacao: 2500000,
    forma_pagamento: 'avista'
  },
  {
    numero_matricula: '500.005',
    numero_registro_imoveis: '11',
    cidade_registro: 'Manaus',
    estado_registro: 'AM',
    denominacao: 'galpao',
    area_construida: 5000.0,
    area_terreno: 12000.0,
    area_total: 12000.0,
    cep: '69075-000',
    logradouro: 'Avenida Buriti',
    numero: '1000',
    bairro: 'Distrito Industrial',
    cidade: 'Manaus',
    estado: 'AM',
    valor_venal_iptu: 8500000,
    valor_alienacao: 12000000,
    forma_pagamento: 'financiamento'
  }
];

/**
 * ===========================================
 * PESSOAS JURIDICAS
 * ===========================================
 */
const PESSOAS_JURIDICAS = [
  {
    tipo_pessoa: 'juridica',
    denominacao: 'CONSTRUTORA XYZ LTDA',
    cnpj: '12.345.678/0001-90',
    nire: '35.XXX.XXX.XXX',
    capital_social: 'R$ 500.000,00',
    numero_registro_contrato: '123456789',
    data_arquivamento_contrato: '15/01/2015',
    junta_comercial_rcpj: 'JUCESP',
    tipo_certidao_pj: 'simplificada',
    cep: '04543-000',
    logradouro: 'Avenida Berrini',
    numero: '500',
    complemento: '10o andar',
    bairro: 'Brooklin',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'contato@construtoraxyz.com.br',
    telefone: '(11) 3333-4444',
    representantes: [
      {
        id: 1,
        tipo_representacao: 'administrador_contrato',
        nome: 'CARLOS ALBERTO SOUZA',
        cpf: '678.901.234-55',
        clausula_administracao: '10a',
        clausula_indica_administrador: '10a, paragrafo 1o'
      }
    ]
  },
  {
    tipo_pessoa: 'juridica',
    denominacao: 'INCORPORADORA ABC S.A.',
    cnpj: '23.456.789/0001-01',
    nire: '35.YYY.YYY.YYY',
    capital_social: 'R$ 2.000.000,00',
    numero_registro_contrato: '987654321',
    data_arquivamento_contrato: '20/06/2018',
    junta_comercial_rcpj: 'JUCESP',
    tipo_certidao_pj: 'ficha_cadastral',
    cep: '01310-100',
    logradouro: 'Avenida Paulista',
    numero: '2000',
    complemento: '15o andar',
    bairro: 'Bela Vista',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'contato@incorporadoraabc.com.br',
    telefone: '(11) 4444-5555',
    representantes: [
      {
        id: 1,
        tipo_representacao: 'administrador_ata',
        nome: 'ROBERTO MENDES FILHO',
        cpf: '789.012.345-66',
        data_ata_administrador: '01/03/2023',
        numero_registro_ata: '456789'
      }
    ]
  },
  {
    tipo_pessoa: 'juridica',
    denominacao: 'IMOBILIARIA CENTRAL LTDA',
    cnpj: '34.567.890/0001-12',
    nire: '35.ZZZ.ZZZ.ZZZ',
    capital_social: 'R$ 300.000,00',
    numero_registro_contrato: '456789123',
    data_arquivamento_contrato: '10/03/2020',
    junta_comercial_rcpj: 'JUCESP',
    tipo_certidao_pj: 'simplificada',
    cep: '04551-060',
    logradouro: 'Rua Funchal',
    numero: '300',
    complemento: '5o andar',
    bairro: 'Vila Olimpia',
    cidade: 'Sao Paulo',
    estado: 'SP',
    email: 'contato@imobiliariacentral.com.br',
    telefone: '(11) 5555-6666',
    representantes: [
      {
        id: 1,
        tipo_representacao: 'procurador',
        nome: 'MARIA APARECIDA LIMA',
        cpf: '890.123.456-77',
        tabelionato_procuracao: '15o Tabeliao de Notas de Sao Paulo',
        data_procuracao: '15/01/2024',
        livro_procuracao: '1500',
        paginas_procuracao: '100-102'
      }
    ]
  }
];

/**
 * Funcao para popular o banco com todos os dados de seed
 */
async function seedAllData() {
  console.log('Iniciando seed de dados...');

  await initDatabase();

  // Cria 10 ordens de servico completas
  const ordens = [];

  for (let i = 1; i <= 10; i++) {
    const protocolo = `2024.${String(i).padStart(6, '0')}`;
    const status = i <= 3 ? 'concluida' : i <= 7 ? 'em_andamento' : 'rascunho';
    const etapa = status === 'concluida' ? 7 : status === 'em_andamento' ? Math.floor(Math.random() * 5) + 2 : 1;

    const ordem = await OrdensRepository.criarOrdem(protocolo, {
      status,
      etapa_atual: etapa,
      observacoes: `Ordem de servico ${i} - Teste automatico`
    });

    ordens.push(ordem);
    console.log(`Ordem ${protocolo} criada`);

    // Adiciona outorgantes
    const numOutorgantes = Math.min(2, Math.floor(i / 3) + 1);
    for (let j = 0; j < numOutorgantes; j++) {
      const outorganteIndex = ((i - 1) * 2 + j) % OUTORGANTES_ESTADO_CIVIL.length;
      const outorgante = OUTORGANTES_ESTADO_CIVIL[outorganteIndex];
      await PessoasRepository.adicionarOutorgante(ordem.id, { ...outorgante });
    }

    // Adiciona outorgados
    const numOutorgados = Math.floor(Math.random() * 2) + 1;
    for (let j = 0; j < numOutorgados; j++) {
      const outorgadoIndex = (i + j) % OUTORGANTES_ESTADO_CIVIL.length;
      const outorgado = OUTORGANTES_ESTADO_CIVIL[outorgadoIndex];
      await PessoasRepository.adicionarOutorgado(ordem.id, { ...outorgado });
    }

    // Adiciona imovel
    const imovelIndex = (i - 1) % IMOVEIS_CENARIOS.length;
    const imovel = IMOVEIS_CENARIOS[imovelIndex];
    await ImoveisRepository.adicionarImovel(ordem.id, {
      ...imovel,
      data_expedicao_certidao_matricula: new Date().toISOString().split('T')[0]
    });

    // Adiciona negocio juridico
    await NegociosRepository.criarOuAtualizarNegocio(ordem.id, {
      tipo_negociacao: i % 4 === 0 ? 'doacao' : 'compra_venda',
      valor_total: imovel.valor_alienacao,
      forma_pagamento_geral: imovel.forma_pagamento
    });
  }

  // Adiciona pessoas juridicas como outorgantes em algumas ordens
  for (let i = 0; i < PESSOAS_JURIDICAS.length && i < 3; i++) {
    const pj = PESSOAS_JURIDICAS[i];
    const ordemId = ordens[i + 5]?.id;
    if (ordemId) {
      await PessoasRepository.adicionarOutorgante(ordemId, { ...pj });
    }
  }

  console.log('Seed de dados concluido!');
  console.log(`Total de ordens: ${ordens.length}`);

  return ordens;
}

// Exportar para uso global
window.seedAllData = seedAllData;
window.OUTORGANTES_ESTADO_CIVIL = OUTORGANTES_ESTADO_CIVIL;
window.IMOVEIS_CENARIOS = IMOVEIS_CENARIOS;
window.PESSOAS_JURIDICAS = PESSOAS_JURIDICAS;

// Export ES6
export {
  seedAllData,
  OUTORGANTES_ESTADO_CIVIL,
  IMOVEIS_CENARIOS,
  PESSOAS_JURIDICAS
};

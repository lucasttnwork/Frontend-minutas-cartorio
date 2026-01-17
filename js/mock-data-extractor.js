/**
 * MinutasPro - Extrator de Dados Mock (Simulacao)
 * @module mock-data-extractor
 */

/**
 * Dados mockados para extracao de documentos
 */
const MOCK_EXTRACTIONS = {
  // CNH
  cnh: [
    {
      nome: 'JOAO DA SILVA SANTOS',
      cpf: '123.456.789-00',
      rg: '12.345.678-9',
      orgao_emissor_rg: 'SSP',
      estado_emissor_rg: 'SP',
      data_nascimento: '15/03/1985',
      nacionalidade: 'Brasileiro',
      cnh: '01234567890',
      orgao_emissor_cnh: 'DETRAN-SP'
    },
    {
      nome: 'MARIA DA SILVA SANTOS',
      cpf: '234.567.890-11',
      rg: '23.456.789-0',
      orgao_emissor_rg: 'SSP',
      estado_emissor_rg: 'SP',
      data_nascimento: '22/07/1987',
      nacionalidade: 'Brasileira',
      cnh: '09876543210',
      orgao_emissor_cnh: 'DETRAN-SP'
    },
    {
      nome: 'PEDRO OLIVEIRA COSTA',
      cpf: '456.789.123-00',
      rg: '34.567.890-1',
      orgao_emissor_rg: 'SSP',
      estado_emissor_rg: 'RJ',
      data_nascimento: '10/11/1990',
      nacionalidade: 'Brasileiro',
      cnh: '11223344556',
      orgao_emissor_cnh: 'DETRAN-RJ'
    }
  ],

  // Certidao de Casamento
  certidao_casamento: [
    {
      estado_civil: 'casado',
      regime_bens_casamento: 'comunhao_parcial',
      data_casamento: '20/06/2010',
      nome_conjuge_companheiro: 'MARIA DA SILVA SANTOS',
      cpf_conjuge: '234.567.890-11'
    },
    {
      estado_civil: 'casado',
      regime_bens_casamento: 'comunhao_universal',
      data_casamento: '15/03/2005',
      nome_conjuge_companheiro: 'ANA PAULA FERREIRA',
      cpf_conjuge: '345.678.901-22'
    },
    {
      estado_civil: 'casado',
      regime_bens_casamento: 'separacao_total',
      data_casamento: '01/12/2015',
      nome_conjuge_companheiro: 'CARLOS EDUARDO LIMA',
      cpf_conjuge: '456.789.012-33'
    }
  ],

  // Matricula do Imovel
  matricula: [
    {
      numero_matricula: '123.456',
      numero_registro_imoveis: '7',
      cidade_registro: 'Sao Paulo',
      estado_registro: 'SP',
      denominacao: 'apartamento',
      area_privativa: 85.0,
      area_comum: 25.0,
      area_total: 110.0,
      logradouro: 'Avenida Paulista',
      numero: '1000',
      complemento: 'Apartamento 101',
      bairro: 'Bela Vista',
      cidade: 'Sao Paulo',
      estado: 'SP',
      cep: '01310-100',
      data_expedicao_certidao_matricula: new Date().toISOString().split('T')[0],
      proprietarios: [
        {
          id: 1,
          nome: 'JOAO DA SILVA SANTOS',
          cpf_cnpj: '123.456.789-00',
          fracao_ideal: 50,
          registro_aquisicao: 'R-15',
          data_registro_aquisicao: '10/05/2015',
          titulo_aquisicao: 'Escritura Publica de Compra e Venda lavrada no 15o Tabeliao de Notas',
          titulo_aquisicao_oneroso: true,
          estado_civil: 'casado',
          regime_bens: 'comunhao_parcial',
          nome_conjuge: 'MARIA DA SILVA SANTOS'
        },
        {
          id: 2,
          nome: 'MARIA DA SILVA SANTOS',
          cpf_cnpj: '234.567.890-11',
          fracao_ideal: 50,
          registro_aquisicao: 'R-15',
          data_registro_aquisicao: '10/05/2015',
          titulo_aquisicao: 'Escritura Publica de Compra e Venda lavrada no 15o Tabeliao de Notas',
          titulo_aquisicao_oneroso: true,
          estado_civil: 'casado',
          regime_bens: 'comunhao_parcial',
          nome_conjuge: 'JOAO DA SILVA SANTOS'
        }
      ],
      onus: []
    },
    {
      numero_matricula: '234.567',
      numero_registro_imoveis: '3',
      cidade_registro: 'Campinas',
      estado_registro: 'SP',
      denominacao: 'casa',
      area_construida: 180.0,
      area_terreno: 300.0,
      area_total: 300.0,
      logradouro: 'Rua das Flores',
      numero: '250',
      complemento: '',
      bairro: 'Jardim America',
      cidade: 'Campinas',
      estado: 'SP',
      cep: '13070-000',
      data_expedicao_certidao_matricula: new Date().toISOString().split('T')[0],
      proprietarios: [
        {
          id: 1,
          nome: 'ANTONIO CARLOS PEREIRA',
          cpf_cnpj: '567.890.123-44',
          fracao_ideal: 100,
          registro_aquisicao: 'R-8',
          data_registro_aquisicao: '22/08/2018',
          titulo_aquisicao: 'Escritura Publica de Compra e Venda',
          titulo_aquisicao_oneroso: true,
          estado_civil: 'solteiro'
        }
      ],
      onus: []
    },
    {
      numero_matricula: '345.678',
      numero_registro_imoveis: '1',
      cidade_registro: 'Santos',
      estado_registro: 'SP',
      denominacao: 'lote',
      area_terreno: 500.0,
      area_total: 500.0,
      logradouro: 'Rua XV de Novembro',
      numero: '100',
      complemento: 'Lote 15 Quadra B',
      bairro: 'Centro',
      cidade: 'Santos',
      estado: 'SP',
      cep: '11010-000',
      data_expedicao_certidao_matricula: new Date().toISOString().split('T')[0],
      proprietarios: [
        {
          id: 1,
          nome: 'CONSTRUTORA XYZ LTDA',
          cpf_cnpj: '12.345.678/0001-90',
          fracao_ideal: 100,
          registro_aquisicao: 'R-3',
          data_registro_aquisicao: '05/02/2020',
          titulo_aquisicao: 'Escritura Publica de Compra e Venda',
          titulo_aquisicao_oneroso: true
        }
      ],
      onus: [
        {
          id: 1,
          tipo: 'hipoteca',
          grau: '1o_grau',
          registro: 'R-4',
          data_registro: '05/02/2020',
          descricao: 'Hipoteca em favor do Banco XYZ S.A.'
        }
      ]
    }
  ],

  // Contrato Social
  contrato_social: [
    {
      tipo_pessoa: 'juridica',
      denominacao: 'EMPRESA EXEMPLO LTDA',
      cnpj: '12.345.678/0001-90',
      nire: '35.XXX.XXX.XXX',
      capital_social: 'R$ 100.000,00',
      numero_registro_contrato: '123456789',
      data_arquivamento_contrato: '15/01/2015',
      junta_comercial_rcpj: 'JUCESP - Junta Comercial do Estado de Sao Paulo',
      representantes: [
        {
          id: 1,
          tipo_representacao: 'administrador_contrato',
          nome: 'CARLOS ALBERTO SOUZA',
          cpf: '678.901.234-55',
          rg: '45.678.901-2',
          orgao_emissor_rg: 'SSP',
          estado_emissor_rg: 'SP',
          data_nascimento: '05/09/1975',
          nacionalidade: 'Brasileiro',
          profissao: 'Empresario',
          estado_civil: 'casado',
          clausula_administracao: '10a',
          clausula_indica_administrador: '10a, paragrafo 1o'
        }
      ]
    },
    {
      tipo_pessoa: 'juridica',
      denominacao: 'COMERCIO ABC S.A.',
      cnpj: '23.456.789/0001-01',
      nire: '35.YYY.YYY.YYY',
      capital_social: 'R$ 500.000,00',
      numero_registro_contrato: '987654321',
      data_arquivamento_contrato: '20/06/2018',
      junta_comercial_rcpj: 'JUCESP - Junta Comercial do Estado de Sao Paulo',
      representantes: [
        {
          id: 1,
          tipo_representacao: 'administrador_ata',
          nome: 'ROBERTO MENDES FILHO',
          cpf: '789.012.345-66',
          rg: '56.789.012-3',
          orgao_emissor_rg: 'SSP',
          estado_emissor_rg: 'SP',
          data_nascimento: '12/04/1980',
          nacionalidade: 'Brasileiro',
          profissao: 'Administrador',
          estado_civil: 'divorciado',
          data_ata_administrador: '01/03/2023',
          numero_registro_ata: '456789'
        }
      ]
    }
  ],

  // CNDT
  cndt: [
    {
      cndt_numero: 'XXXXX-XXXXX-XXXXX',
      cndt_data_expedicao: new Date().toISOString().split('T')[0],
      cndt_hora_expedicao: '14:30',
      cndt_validade: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    }
  ],

  // Certidao da Justica Federal
  certidao_uniao_federal: [
    {
      certidao_uniao_tipo: 'negativa',
      certidao_uniao_data_emissao: new Date().toISOString().split('T')[0],
      certidao_uniao_hora_emissao: '10:15',
      certidao_uniao_validade: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      certidao_uniao_codigo_controle: 'AAAA.BBBB.CCCC.DDDD'
    },
    {
      certidao_uniao_tipo: 'positiva_efeitos_negativa',
      certidao_uniao_data_emissao: new Date().toISOString().split('T')[0],
      certidao_uniao_hora_emissao: '15:45',
      certidao_uniao_validade: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      certidao_uniao_codigo_controle: 'EEEE.FFFF.GGGG.HHHH'
    }
  ]
};

/**
 * Classe para simular extracao de dados de documentos
 */
class MockDataExtractor {
  /**
   * Simula extracao de dados de um documento
   * @param {string} documentType - Tipo do documento
   * @param {File|string} fileContent - Arquivo ou conteudo (ignorado na simulacao)
   * @returns {Promise<object>} Dados extraidos
   */
  async extractFromDocument(documentType, fileContent = null) {
    // Simula delay de processamento (1-3 segundos)
    const delay = 1000 + Math.random() * 2000;
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Obtem dados mockados
    const mockData = MOCK_EXTRACTIONS[documentType];

    if (!mockData) {
      console.warn(`Tipo de documento sem dados mock: ${documentType}`);
      return {};
    }

    // Retorna um item aleatorio se for array
    if (Array.isArray(mockData)) {
      const randomIndex = Math.floor(Math.random() * mockData.length);
      return { ...mockData[randomIndex] };
    }

    return { ...mockData };
  }

  /**
   * Simula extracao com progresso
   * @param {string} documentType - Tipo do documento
   * @param {function} onProgress - Callback de progresso
   * @returns {Promise<object>} Dados extraidos
   */
  async extractWithProgress(documentType, onProgress) {
    const steps = ['Enviando documento...', 'Processando OCR...', 'Extraindo dados...', 'Validando...'];

    for (let i = 0; i < steps.length; i++) {
      onProgress({
        step: i + 1,
        totalSteps: steps.length,
        message: steps[i],
        progress: ((i + 1) / steps.length) * 100
      });

      await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 500));
    }

    return this.extractFromDocument(documentType);
  }

  /**
   * Valida se um tipo de documento e suportado
   * @param {string} documentType - Tipo do documento
   * @returns {boolean} True se suportado
   */
  isSupported(documentType) {
    return MOCK_EXTRACTIONS.hasOwnProperty(documentType);
  }

  /**
   * Lista tipos de documento suportados
   * @returns {array} Lista de tipos
   */
  getSupportedTypes() {
    return Object.keys(MOCK_EXTRACTIONS);
  }
}

/**
 * Dados mock completos para popular o banco inicialmente
 */
const MOCK_DATA_SETS = {
  // Ordens de servico completas
  ordens: [
    {
      protocolo: '2024.000001',
      status: 'em_andamento',
      etapa_atual: 5,
      usuario_criador: 'usuario_demo',
      observacoes: 'Compra e venda de apartamento - Avenida Paulista'
    },
    {
      protocolo: '2024.000002',
      status: 'rascunho',
      etapa_atual: 2,
      usuario_criador: 'usuario_demo',
      observacoes: 'Venda de casa em Campinas'
    },
    {
      protocolo: '2024.000003',
      status: 'concluida',
      etapa_atual: 7,
      usuario_criador: 'usuario_demo',
      observacoes: 'Doacao de lote'
    }
  ],

  // Outorgantes (vendedores)
  outorgantes: [
    // Ordem 1 - Casal casado comunhao parcial
    {
      ordem_index: 0,
      tipo_pessoa: 'natural',
      nome: 'JOAO DA SILVA SANTOS',
      cpf: '123.456.789-00',
      rg: '12.345.678-9',
      orgao_emissor_rg: 'SSP',
      estado_emissor_rg: 'SP',
      data_emissao_rg: '10/05/2015',
      nacionalidade: 'Brasileiro',
      profissao: 'Engenheiro',
      data_nascimento: '15/03/1985',
      estado_civil: 'casado',
      regime_bens_casamento: 'comunhao_parcial',
      data_casamento: '20/06/2010',
      nome_conjuge_companheiro: 'MARIA DA SILVA SANTOS',
      cpf_conjuge: '234.567.890-11',
      cep: '01310-100',
      logradouro: 'Avenida Paulista',
      numero: '1000',
      complemento: 'Apto 101',
      bairro: 'Bela Vista',
      cidade: 'Sao Paulo',
      estado: 'SP',
      email: 'joao.santos@email.com',
      telefone: '(11) 99999-1111'
    },
    {
      ordem_index: 0,
      tipo_pessoa: 'natural',
      nome: 'MARIA DA SILVA SANTOS',
      cpf: '234.567.890-11',
      rg: '23.456.789-0',
      orgao_emissor_rg: 'SSP',
      estado_emissor_rg: 'SP',
      data_emissao_rg: '15/08/2016',
      nacionalidade: 'Brasileira',
      profissao: 'Advogada',
      data_nascimento: '22/07/1987',
      estado_civil: 'casado',
      regime_bens_casamento: 'comunhao_parcial',
      data_casamento: '20/06/2010',
      nome_conjuge_companheiro: 'JOAO DA SILVA SANTOS',
      cpf_conjuge: '123.456.789-00',
      cep: '01310-100',
      logradouro: 'Avenida Paulista',
      numero: '1000',
      complemento: 'Apto 101',
      bairro: 'Bela Vista',
      cidade: 'Sao Paulo',
      estado: 'SP',
      email: 'maria.santos@email.com',
      telefone: '(11) 99999-2222'
    },
    // Ordem 2 - Solteiro
    {
      ordem_index: 1,
      tipo_pessoa: 'natural',
      nome: 'ANTONIO CARLOS PEREIRA',
      cpf: '567.890.123-44',
      rg: '45.678.901-2',
      orgao_emissor_rg: 'SSP',
      estado_emissor_rg: 'SP',
      data_emissao_rg: '20/03/2018',
      nacionalidade: 'Brasileiro',
      profissao: 'Medico',
      data_nascimento: '10/11/1975',
      estado_civil: 'solteiro',
      cep: '13070-000',
      logradouro: 'Rua das Flores',
      numero: '250',
      complemento: '',
      bairro: 'Jardim America',
      cidade: 'Campinas',
      estado: 'SP',
      email: 'antonio.pereira@email.com',
      telefone: '(19) 98888-3333'
    },
    // Ordem 3 - Pessoa Juridica
    {
      ordem_index: 2,
      tipo_pessoa: 'juridica',
      denominacao: 'CONSTRUTORA XYZ LTDA',
      cnpj: '12.345.678/0001-90',
      nire: '35.XXX.XXX.XXX',
      capital_social: 'R$ 100.000,00',
      numero_registro_contrato: '123456789',
      data_arquivamento_contrato: '15/01/2015',
      junta_comercial_rcpj: 'JUCESP',
      tipo_certidao_pj: 'simplificada',
      data_expedicao_certidao_pj: '01/01/2024',
      cep: '04543-000',
      logradouro: 'Avenida Engenheiro Luis Carlos Berrini',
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
          rg: '56.789.012-3',
          orgao_emissor_rg: 'SSP',
          estado_emissor_rg: 'SP',
          nacionalidade: 'Brasileiro',
          profissao: 'Empresario',
          estado_civil: 'casado',
          clausula_administracao: '10a',
          clausula_indica_administrador: '10a, paragrafo 1o'
        }
      ]
    }
  ],

  // Outorgados (compradores)
  outorgados: [
    // Ordem 1
    {
      ordem_index: 0,
      tipo_pessoa: 'natural',
      nome: 'PEDRO OLIVEIRA COSTA',
      cpf: '456.789.123-00',
      rg: '34.567.890-1',
      orgao_emissor_rg: 'SSP',
      estado_emissor_rg: 'RJ',
      data_emissao_rg: '05/12/2019',
      nacionalidade: 'Brasileiro',
      profissao: 'Empresario',
      data_nascimento: '10/11/1990',
      estado_civil: 'solteiro',
      cep: '04551-000',
      logradouro: 'Rua Funchal',
      numero: '400',
      complemento: '',
      bairro: 'Vila Olimpia',
      cidade: 'Sao Paulo',
      estado: 'SP',
      email: 'pedro.costa@email.com',
      telefone: '(11) 97777-5555'
    },
    // Ordem 2
    {
      ordem_index: 1,
      tipo_pessoa: 'natural',
      nome: 'FERNANDA LIMA SOUZA',
      cpf: '890.123.456-77',
      rg: '67.890.123-4',
      orgao_emissor_rg: 'SSP',
      estado_emissor_rg: 'SP',
      nacionalidade: 'Brasileira',
      profissao: 'Arquiteta',
      data_nascimento: '25/04/1988',
      estado_civil: 'casado',
      regime_bens_casamento: 'comunhao_universal',
      data_casamento: '15/03/2015',
      nome_conjuge_companheiro: 'RODRIGO SOUZA LIMA',
      cpf_conjuge: '901.234.567-88',
      cep: '13040-000',
      logradouro: 'Rua Barao de Jaguara',
      numero: '800',
      bairro: 'Centro',
      cidade: 'Campinas',
      estado: 'SP',
      email: 'fernanda.lima@email.com',
      telefone: '(19) 96666-7777'
    },
    // Ordem 3
    {
      ordem_index: 2,
      tipo_pessoa: 'natural',
      nome: 'LUCAS MENDES FILHO',
      cpf: '012.345.678-99',
      rg: '78.901.234-5',
      orgao_emissor_rg: 'SSP',
      estado_emissor_rg: 'SP',
      nacionalidade: 'Brasileiro',
      profissao: 'Investidor',
      data_nascimento: '30/08/1982',
      estado_civil: 'divorciado',
      data_divorcio: '10/06/2020',
      cep: '11010-000',
      logradouro: 'Avenida Ana Costa',
      numero: '150',
      bairro: 'Gonzaga',
      cidade: 'Santos',
      estado: 'SP',
      email: 'lucas.mendes@email.com',
      telefone: '(13) 95555-8888'
    }
  ],

  // Imoveis
  imoveis: [
    // Ordem 1 - Apartamento
    {
      ordem_index: 0,
      numero_matricula: '123.456',
      numero_registro_imoveis: '7',
      cidade_registro: 'Sao Paulo',
      estado_registro: 'SP',
      cadastro_municipal_sql: '000.000.0000-0',
      valor_venal_iptu: 650000,
      valor_venal_referencia_itbi: 720000,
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
      descricao_matricula:
        'Apartamento no 101, no 1o andar do Edificio Paulista Tower, com area privativa de 85,00m2',
      data_expedicao_certidao_matricula: new Date().toISOString().split('T')[0],
      existencia_ressalvas: false,
      certidao_vencida: false,
      valor_alienacao: 850000,
      forma_pagamento: 'avista',
      proprietarios: [
        {
          id: 1,
          nome: 'JOAO DA SILVA SANTOS',
          cpf_cnpj: '123.456.789-00',
          fracao_ideal: 50,
          registro_aquisicao: 'R-15',
          data_registro_aquisicao: '10/05/2015',
          titulo_aquisicao: 'Escritura Publica de Compra e Venda',
          titulo_aquisicao_oneroso: true
        },
        {
          id: 2,
          nome: 'MARIA DA SILVA SANTOS',
          cpf_cnpj: '234.567.890-11',
          fracao_ideal: 50,
          registro_aquisicao: 'R-15',
          data_registro_aquisicao: '10/05/2015',
          titulo_aquisicao: 'Escritura Publica de Compra e Venda',
          titulo_aquisicao_oneroso: true
        }
      ],
      onus: []
    },
    // Ordem 2 - Casa
    {
      ordem_index: 1,
      numero_matricula: '234.567',
      numero_registro_imoveis: '3',
      cidade_registro: 'Campinas',
      estado_registro: 'SP',
      cadastro_municipal_sql: '111.111.1111-1',
      valor_venal_iptu: 450000,
      valor_venal_referencia_itbi: 520000,
      denominacao: 'casa',
      area_construida: 180.0,
      area_terreno: 300.0,
      area_total: 300.0,
      cep: '13070-000',
      logradouro: 'Rua das Flores',
      numero: '250',
      complemento: '',
      bairro: 'Jardim America',
      cidade: 'Campinas',
      estado: 'SP',
      descricao_matricula: 'Casa residencial terrea com 180,00m2 de area construida em terreno de 300,00m2',
      data_expedicao_certidao_matricula: new Date().toISOString().split('T')[0],
      existencia_ressalvas: false,
      certidao_vencida: false,
      valor_alienacao: 580000,
      forma_pagamento: 'financiamento',
      proprietarios: [
        {
          id: 1,
          nome: 'ANTONIO CARLOS PEREIRA',
          cpf_cnpj: '567.890.123-44',
          fracao_ideal: 100,
          registro_aquisicao: 'R-8',
          data_registro_aquisicao: '22/08/2018',
          titulo_aquisicao: 'Escritura Publica de Compra e Venda',
          titulo_aquisicao_oneroso: true
        }
      ],
      onus: []
    },
    // Ordem 3 - Lote
    {
      ordem_index: 2,
      numero_matricula: '345.678',
      numero_registro_imoveis: '1',
      cidade_registro: 'Santos',
      estado_registro: 'SP',
      cadastro_municipal_sql: '222.222.2222-2',
      valor_venal_iptu: 180000,
      valor_venal_referencia_itbi: 200000,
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
      descricao_matricula: 'Lote de terreno urbano com area de 500,00m2',
      data_expedicao_certidao_matricula: new Date().toISOString().split('T')[0],
      existencia_ressalvas: false,
      certidao_vencida: false,
      valor_alienacao: 250000,
      forma_pagamento: 'avista',
      proprietarios: [
        {
          id: 1,
          nome: 'CONSTRUTORA XYZ LTDA',
          cpf_cnpj: '12.345.678/0001-90',
          fracao_ideal: 100,
          registro_aquisicao: 'R-3',
          data_registro_aquisicao: '05/02/2020',
          titulo_aquisicao: 'Escritura Publica de Compra e Venda',
          titulo_aquisicao_oneroso: true
        }
      ],
      onus: []
    }
  ],

  // Negocios juridicos
  negocios: [
    {
      ordem_index: 0,
      tipo_negociacao: 'compra_venda',
      valor_total: 850000,
      forma_pagamento_geral: 'avista',
      data_prevista_escritura: '20/02/2024'
    },
    {
      ordem_index: 1,
      tipo_negociacao: 'compra_venda',
      valor_total: 580000,
      forma_pagamento_geral: 'financiamento',
      data_prevista_escritura: '15/03/2024'
    },
    {
      ordem_index: 2,
      tipo_negociacao: 'doacao',
      valor_total: 250000,
      forma_pagamento_geral: '',
      data_prevista_escritura: '10/01/2024'
    }
  ]
};

/**
 * Popula o banco com dados mock
 */
async function populateMockData() {
  const { initDatabase } = await import('./database/db-config.js');
  const { OrdensRepository } = await import('./database/ordens-repository.js');
  const { PessoasRepository } = await import('./database/pessoas-repository.js');
  const { ImoveisRepository } = await import('./database/imoveis-repository.js');
  const { NegociosRepository } = await import('./database/negocios-repository.js');

  await initDatabase();

  const ordemIds = [];

  // Cria ordens
  for (const ordemData of MOCK_DATA_SETS.ordens) {
    const ordem = await OrdensRepository.criarOrdem(ordemData.protocolo, ordemData);
    ordemIds.push(ordem.id);
  }

  // Cria outorgantes
  for (const outorgante of MOCK_DATA_SETS.outorgantes) {
    const ordemId = ordemIds[outorgante.ordem_index];
    const { ordem_index, ...dados } = outorgante;
    await PessoasRepository.adicionarOutorgante(ordemId, dados);
  }

  // Cria outorgados
  for (const outorgado of MOCK_DATA_SETS.outorgados) {
    const ordemId = ordemIds[outorgado.ordem_index];
    const { ordem_index, ...dados } = outorgado;
    await PessoasRepository.adicionarOutorgado(ordemId, dados);
  }

  // Cria imoveis
  for (const imovel of MOCK_DATA_SETS.imoveis) {
    const ordemId = ordemIds[imovel.ordem_index];
    const { ordem_index, ...dados } = imovel;
    await ImoveisRepository.adicionarImovel(ordemId, dados);
  }

  // Cria negocios
  for (const negocio of MOCK_DATA_SETS.negocios) {
    const ordemId = ordemIds[negocio.ordem_index];
    const { ordem_index, ...dados } = negocio;
    await NegociosRepository.criarOuAtualizarNegocio(ordemId, dados);
  }

  console.log('Dados mock populados com sucesso!');
  console.log(`Ordens criadas: ${ordemIds.length}`);

  return ordemIds;
}

// Exportar para uso global
window.MockDataExtractor = MockDataExtractor;
window.MOCK_EXTRACTIONS = MOCK_EXTRACTIONS;
window.MOCK_DATA_SETS = MOCK_DATA_SETS;
window.populateMockData = populateMockData;

// Export ES6
export { MockDataExtractor, MOCK_EXTRACTIONS, MOCK_DATA_SETS, populateMockData };

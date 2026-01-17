/**
 * MinutasPro - Repositorio de Imoveis
 * @module database/imoveis-repository
 */

import { DBService } from './db-service.js';

const STORE_NAME = 'imoveis';

/**
 * Repositorio para operacoes com Imoveis
 */
class ImoveisRepository {
  /**
   * Cria template vazio de imovel
   * @returns {object} Template de imovel
   */
  static templateImovel() {
    return {
      // Dados do Registro
      numero_matricula: '',
      numero_registro_imoveis: '',
      cidade_registro: '',
      estado_registro: '',

      // Cadastro Municipal
      cadastro_municipal_sql: '',
      valor_venal_iptu: 0,
      valor_venal_referencia_itbi: 0,

      // Tipo do Imovel
      denominacao: '',

      // Areas
      area_total: 0,
      area_privativa: 0,
      area_comum: 0,
      area_construida: 0,
      area_terreno: 0,

      // Endereco
      cep: '',
      logradouro: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      estado: '',

      // Descricao
      descricao_matricula: '',

      // Certidao
      data_expedicao_certidao_matricula: '',
      existencia_ressalvas: false,
      descricao_ressalvas: '',
      certidao_vencida: false,

      // Proprietarios
      proprietarios: [],

      // Onus
      onus: [],

      // Negocio deste Imovel
      valor_alienacao: 0,
      forma_pagamento: '',
      datas_pagamento: [],
      conta_origem_banco: '',
      conta_origem_agencia: '',
      conta_origem_numero: '',
      conta_destino_banco: '',
      conta_destino_agencia: '',
      conta_destino_numero: ''
    };
  }

  /**
   * Cria template de proprietario
   * @returns {object} Template de proprietario
   */
  static templateProprietario() {
    return {
      id: Date.now(),
      nome: '',
      cpf_cnpj: '',
      fracao_ideal: 0,
      registro_aquisicao: '',
      data_registro_aquisicao: '',
      titulo_aquisicao: '',
      titulo_aquisicao_oneroso: true,

      // Dados pessoais
      nacionalidade: '',
      profissao: '',
      rg: '',
      orgao_emissor_rg: '',
      estado_emissor_rg: '',
      estado_civil: '',
      regime_bens: '',
      data_casamento: '',
      nome_conjuge: '',

      // Endereco
      cep: '',
      logradouro: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: ''
    };
  }

  /**
   * Cria template de onus
   * @returns {object} Template de onus
   */
  static templateOnus() {
    return {
      id: Date.now(),
      tipo: '',
      grau: '',
      registro: '',
      data_registro: '',
      descricao: ''
    };
  }

  /**
   * Adiciona um imovel a uma ordem
   * @param {number} ordemId - ID da ordem de servico
   * @param {object} dados - Dados do imovel
   * @returns {Promise<object>} Imovel criado com ID
   */
  static async adicionarImovel(ordemId, dados = {}) {
    const imovel = {
      ...this.templateImovel(),
      ...dados,
      ordem_servico_id: ordemId
    };

    const id = await DBService.create(STORE_NAME, imovel);
    return { ...imovel, id };
  }

  /**
   * Lista todos os imoveis de uma ordem
   * @param {number} ordemId - ID da ordem de servico
   * @returns {Promise<array>} Lista de imoveis
   */
  static async listarImoveis(ordemId) {
    return await DBService.getByIndex(STORE_NAME, 'ordem_servico_id', ordemId);
  }

  /**
   * Busca um imovel por ID
   * @param {number} id - ID do imovel
   * @returns {Promise<object|null>} Imovel encontrado ou null
   */
  static async buscarPorId(id) {
    return await DBService.getById(STORE_NAME, id);
  }

  /**
   * Busca imovel por numero de matricula
   * @param {string} matricula - Numero da matricula
   * @returns {Promise<object|null>} Imovel encontrado ou null
   */
  static async buscarPorMatricula(matricula) {
    return await DBService.getOneByIndex(STORE_NAME, 'numero_matricula', matricula);
  }

  /**
   * Atualiza dados de um imovel
   * @param {number} id - ID do imovel
   * @param {object} dados - Dados atualizados
   * @returns {Promise<void>}
   */
  static async atualizarImovel(id, dados) {
    // Verifica se matricula esta vencida
    if (dados.data_expedicao_certidao_matricula) {
      dados.certidao_vencida = this.verificarMatriculaVencida(dados.data_expedicao_certidao_matricula);
    }

    await DBService.update(STORE_NAME, id, dados);
  }

  /**
   * Remove um imovel
   * @param {number} id - ID do imovel
   * @returns {Promise<void>}
   */
  static async removerImovel(id) {
    await DBService.delete(STORE_NAME, id);
  }

  /**
   * Remove todos os imoveis de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<number>} Numero de imoveis removidos
   */
  static async removerTodosDaOrdem(ordemId) {
    return await DBService.deleteByIndex(STORE_NAME, 'ordem_servico_id', ordemId);
  }

  /**
   * Adiciona um proprietario a um imovel
   * @param {number} imovelId - ID do imovel
   * @param {object} dadosProprietario - Dados do proprietario
   * @returns {Promise<object>} Proprietario adicionado
   */
  static async adicionarProprietario(imovelId, dadosProprietario = {}) {
    const imovel = await this.buscarPorId(imovelId);
    if (!imovel) throw new Error('Imovel nao encontrado');

    const proprietario = {
      ...this.templateProprietario(),
      ...dadosProprietario,
      id: Date.now()
    };

    const proprietarios = imovel.proprietarios || [];
    proprietarios.push(proprietario);

    await this.atualizarImovel(imovelId, { proprietarios });

    return proprietario;
  }

  /**
   * Atualiza um proprietario
   * @param {number} imovelId - ID do imovel
   * @param {number} proprietarioId - ID do proprietario
   * @param {object} dados - Dados atualizados
   * @returns {Promise<void>}
   */
  static async atualizarProprietario(imovelId, proprietarioId, dados) {
    const imovel = await this.buscarPorId(imovelId);
    if (!imovel) throw new Error('Imovel nao encontrado');

    const proprietarios = imovel.proprietarios || [];
    const index = proprietarios.findIndex((p) => p.id === proprietarioId);

    if (index === -1) throw new Error('Proprietario nao encontrado');

    proprietarios[index] = { ...proprietarios[index], ...dados };

    await this.atualizarImovel(imovelId, { proprietarios });
  }

  /**
   * Remove um proprietario
   * @param {number} imovelId - ID do imovel
   * @param {number} proprietarioId - ID do proprietario
   * @returns {Promise<void>}
   */
  static async removerProprietario(imovelId, proprietarioId) {
    const imovel = await this.buscarPorId(imovelId);
    if (!imovel) throw new Error('Imovel nao encontrado');

    const proprietarios = (imovel.proprietarios || []).filter((p) => p.id !== proprietarioId);

    await this.atualizarImovel(imovelId, { proprietarios });
  }

  /**
   * Adiciona um onus a um imovel
   * @param {number} imovelId - ID do imovel
   * @param {object} dadosOnus - Dados do onus
   * @returns {Promise<object>} Onus adicionado
   */
  static async adicionarOnus(imovelId, dadosOnus = {}) {
    const imovel = await this.buscarPorId(imovelId);
    if (!imovel) throw new Error('Imovel nao encontrado');

    const novoOnus = {
      ...this.templateOnus(),
      ...dadosOnus,
      id: Date.now()
    };

    const onus = imovel.onus || [];
    onus.push(novoOnus);

    await this.atualizarImovel(imovelId, { onus });

    return novoOnus;
  }

  /**
   * Atualiza um onus
   * @param {number} imovelId - ID do imovel
   * @param {number} onusId - ID do onus
   * @param {object} dados - Dados atualizados
   * @returns {Promise<void>}
   */
  static async atualizarOnus(imovelId, onusId, dados) {
    const imovel = await this.buscarPorId(imovelId);
    if (!imovel) throw new Error('Imovel nao encontrado');

    const onusList = imovel.onus || [];
    const index = onusList.findIndex((o) => o.id === onusId);

    if (index === -1) throw new Error('Onus nao encontrado');

    onusList[index] = { ...onusList[index], ...dados };

    await this.atualizarImovel(imovelId, { onus: onusList });
  }

  /**
   * Remove um onus
   * @param {number} imovelId - ID do imovel
   * @param {number} onusId - ID do onus
   * @returns {Promise<void>}
   */
  static async removerOnus(imovelId, onusId) {
    const imovel = await this.buscarPorId(imovelId);
    if (!imovel) throw new Error('Imovel nao encontrado');

    const onus = (imovel.onus || []).filter((o) => o.id !== onusId);

    await this.atualizarImovel(imovelId, { onus });
  }

  /**
   * Verifica se a matricula esta vencida (mais de 30 dias)
   * @param {string} dataExpedicao - Data de expedicao da certidao
   * @returns {boolean} True se vencida
   */
  static verificarMatriculaVencida(dataExpedicao) {
    if (!dataExpedicao) return false;

    const hoje = new Date();
    let expedicao;

    // Tenta parsear data no formato DD/MM/YYYY ou YYYY-MM-DD
    if (dataExpedicao.includes('/')) {
      const [dia, mes, ano] = dataExpedicao.split('/');
      expedicao = new Date(ano, mes - 1, dia);
    } else {
      expedicao = new Date(dataExpedicao);
    }

    const diffDias = Math.floor((hoje - expedicao) / (1000 * 60 * 60 * 24));
    return diffDias > 30;
  }

  /**
   * Conta imoveis de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<number>} Numero de imoveis
   */
  static async contarImoveis(ordemId) {
    return await DBService.countByIndex(STORE_NAME, 'ordem_servico_id', ordemId);
  }

  /**
   * Calcula valor total dos imoveis de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<number>} Valor total
   */
  static async calcularValorTotal(ordemId) {
    const imoveis = await this.listarImoveis(ordemId);
    return imoveis.reduce((total, imovel) => total + (imovel.valor_alienacao || 0), 0);
  }
}

// Exportar para uso global
window.ImoveisRepository = ImoveisRepository;

// Export ES6
export { ImoveisRepository };

/**
 * MinutasPro - Repositorio de Pessoas (Outorgantes e Outorgados)
 * @module database/pessoas-repository
 */

import { DBService } from './db-service.js';

const STORE_OUTORGANTES = 'outorgantes';
const STORE_OUTORGADOS = 'outorgados';

/**
 * Repositorio para operacoes com Outorgantes e Outorgados
 */
class PessoasRepository {
  /**
   * Obtem o nome do store baseado no tipo
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @returns {string} Nome do store
   */
  static getStoreName(tipo) {
    return tipo === 'outorgante' ? STORE_OUTORGANTES : STORE_OUTORGADOS;
  }

  /**
   * Cria template vazio de pessoa natural
   * @returns {object} Template de pessoa natural
   */
  static templatePessoaNatural() {
    return {
      tipo_pessoa: 'natural',
      nome: '',
      cpf: '',
      rg: '',
      orgao_emissor_rg: '',
      estado_emissor_rg: '',
      data_emissao_rg: '',
      nacionalidade: 'Brasileiro(a)',
      profissao: '',
      data_nascimento: '',
      data_obito: '',
      cnh: '',
      orgao_emissor_cnh: '',

      // Dados Familiares
      estado_civil: '',
      regime_bens_casamento: '',
      data_casamento: '',
      data_separacao: '',
      data_divorcio: '',
      data_falecimento_conjuge: '',

      regime_bens_uniao: '',
      data_uniao_estavel: '',
      data_extincao_uniao: '',

      nome_conjuge_companheiro: '',
      cpf_conjuge: '',

      // Endereco
      cep: '',
      logradouro: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      estado: '',

      // Contatos
      email: '',
      telefone: '',

      // Certidoes
      cndt_numero: '',
      cndt_data_expedicao: '',
      cndt_hora_expedicao: '',
      cndt_validade: '',

      certidao_uniao_tipo: '',
      certidao_uniao_data_emissao: '',
      certidao_uniao_hora_emissao: '',
      certidao_uniao_validade: '',
      certidao_uniao_codigo_controle: '',

      // Qualificacao
      qualificacao: '',
      fracao_alienada: 0,
      fracao_adquirida: 0,
      valor_recebido: 0,
      valor_pago: 0
    };
  }

  /**
   * Cria template vazio de pessoa juridica
   * @returns {object} Template de pessoa juridica
   */
  static templatePessoaJuridica() {
    return {
      tipo_pessoa: 'juridica',
      denominacao: '',
      cnpj: '',
      nire: '',
      capital_social: '',

      // Registro Societario
      numero_registro_contrato: '',
      data_arquivamento_contrato: '',
      junta_comercial_rcpj: '',

      // Certidao
      tipo_certidao_pj: '',
      data_expedicao_certidao_pj: '',

      // Endereco
      cep: '',
      logradouro: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      estado: '',

      // Contatos
      email: '',
      telefone: '',

      // Representantes
      representantes: [],

      // Qualificacao
      qualificacao: '',
      fracao_alienada: 0,
      fracao_adquirida: 0,
      valor_recebido: 0,
      valor_pago: 0
    };
  }

  /**
   * Cria template de representante
   * @returns {object} Template de representante
   */
  static templateRepresentante() {
    return {
      id: Date.now(),
      tipo_representacao: '',
      nome: '',
      cpf: '',
      rg: '',
      orgao_emissor_rg: '',
      estado_emissor_rg: '',
      data_emissao_rg: '',
      data_nascimento: '',
      nacionalidade: 'Brasileiro(a)',
      profissao: '',
      estado_civil: '',

      // Endereco
      cep: '',
      logradouro: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      estado: '',

      // Contatos
      email: '',
      telefone: '',

      // Instrumento (administrador)
      clausula_administracao: '',
      clausula_indica_administrador: '',
      data_ata_administrador: '',
      numero_registro_ata: '',

      // Instrumento (procurador)
      tabelionato_procuracao: '',
      data_procuracao: '',
      livro_procuracao: '',
      paginas_procuracao: '',
      data_expedicao_certidao_procuracao: ''
    };
  }

  /**
   * Adiciona um outorgante a uma ordem
   * @param {number} ordemId - ID da ordem de servico
   * @param {object} dados - Dados do outorgante
   * @returns {Promise<object>} Outorgante criado com ID
   */
  static async adicionarOutorgante(ordemId, dados = {}) {
    const template =
      dados.tipo_pessoa === 'juridica' ? this.templatePessoaJuridica() : this.templatePessoaNatural();

    const outorgante = {
      ...template,
      ...dados,
      ordem_servico_id: ordemId
    };

    const id = await DBService.create(STORE_OUTORGANTES, outorgante);
    return { ...outorgante, id };
  }

  /**
   * Adiciona um outorgado a uma ordem
   * @param {number} ordemId - ID da ordem de servico
   * @param {object} dados - Dados do outorgado
   * @returns {Promise<object>} Outorgado criado com ID
   */
  static async adicionarOutorgado(ordemId, dados = {}) {
    const template =
      dados.tipo_pessoa === 'juridica' ? this.templatePessoaJuridica() : this.templatePessoaNatural();

    const outorgado = {
      ...template,
      ...dados,
      ordem_servico_id: ordemId
    };

    const id = await DBService.create(STORE_OUTORGADOS, outorgado);
    return { ...outorgado, id };
  }

  /**
   * Lista todos os outorgantes de uma ordem
   * @param {number} ordemId - ID da ordem de servico
   * @returns {Promise<array>} Lista de outorgantes
   */
  static async listarOutorgantes(ordemId) {
    return await DBService.getByIndex(STORE_OUTORGANTES, 'ordem_servico_id', ordemId);
  }

  /**
   * Lista todos os outorgados de uma ordem
   * @param {number} ordemId - ID da ordem de servico
   * @returns {Promise<array>} Lista de outorgados
   */
  static async listarOutorgados(ordemId) {
    return await DBService.getByIndex(STORE_OUTORGADOS, 'ordem_servico_id', ordemId);
  }

  /**
   * Busca uma pessoa por ID
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @param {number} id - ID da pessoa
   * @returns {Promise<object|null>} Pessoa encontrada ou null
   */
  static async buscarPorId(tipo, id) {
    const storeName = this.getStoreName(tipo);
    return await DBService.getById(storeName, id);
  }

  /**
   * Busca pessoa por CPF
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @param {string} cpf - CPF a buscar
   * @returns {Promise<object|null>} Pessoa encontrada ou null
   */
  static async buscarPorCpf(tipo, cpf) {
    const storeName = this.getStoreName(tipo);
    return await DBService.getOneByIndex(storeName, 'cpf', cpf);
  }

  /**
   * Busca pessoa por CNPJ
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @param {string} cnpj - CNPJ a buscar
   * @returns {Promise<object|null>} Pessoa encontrada ou null
   */
  static async buscarPorCnpj(tipo, cnpj) {
    const storeName = this.getStoreName(tipo);
    return await DBService.getOneByIndex(storeName, 'cnpj', cnpj);
  }

  /**
   * Busca pessoa por CPF ou CNPJ
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @param {string} cpfCnpj - CPF ou CNPJ a buscar
   * @returns {Promise<object|null>} Pessoa encontrada ou null
   */
  static async buscarPorCpfCnpj(tipo, cpfCnpj) {
    // Tenta CPF primeiro
    let pessoa = await this.buscarPorCpf(tipo, cpfCnpj);
    if (!pessoa) {
      // Tenta CNPJ
      pessoa = await this.buscarPorCnpj(tipo, cpfCnpj);
    }
    return pessoa;
  }

  /**
   * Atualiza dados de uma pessoa
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @param {number} id - ID da pessoa
   * @param {object} dados - Dados atualizados
   * @returns {Promise<void>}
   */
  static async atualizarPessoa(tipo, id, dados) {
    const storeName = this.getStoreName(tipo);
    await DBService.update(storeName, id, dados);
  }

  /**
   * Remove uma pessoa
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @param {number} id - ID da pessoa
   * @returns {Promise<void>}
   */
  static async removerPessoa(tipo, id) {
    const storeName = this.getStoreName(tipo);
    await DBService.delete(storeName, id);
  }

  /**
   * Remove todas as pessoas de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<void>}
   */
  static async removerTodosDaOrdem(ordemId) {
    await DBService.deleteByIndex(STORE_OUTORGANTES, 'ordem_servico_id', ordemId);
    await DBService.deleteByIndex(STORE_OUTORGADOS, 'ordem_servico_id', ordemId);
  }

  /**
   * Adiciona um representante a uma pessoa juridica
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @param {number} pessoaId - ID da pessoa juridica
   * @param {object} dadosRepresentante - Dados do representante
   * @returns {Promise<object>} Representante adicionado
   */
  static async adicionarRepresentante(tipo, pessoaId, dadosRepresentante = {}) {
    const pessoa = await this.buscarPorId(tipo, pessoaId);
    if (!pessoa || pessoa.tipo_pessoa !== 'juridica') {
      throw new Error('Pessoa nao encontrada ou nao e juridica');
    }

    const representante = {
      ...this.templateRepresentante(),
      ...dadosRepresentante,
      id: Date.now()
    };

    const representantes = pessoa.representantes || [];
    representantes.push(representante);

    await this.atualizarPessoa(tipo, pessoaId, { representantes });

    return representante;
  }

  /**
   * Atualiza um representante
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @param {number} pessoaId - ID da pessoa juridica
   * @param {number} representanteId - ID do representante
   * @param {object} dados - Dados atualizados
   * @returns {Promise<void>}
   */
  static async atualizarRepresentante(tipo, pessoaId, representanteId, dados) {
    const pessoa = await this.buscarPorId(tipo, pessoaId);
    if (!pessoa) throw new Error('Pessoa nao encontrada');

    const representantes = pessoa.representantes || [];
    const index = representantes.findIndex((r) => r.id === representanteId);

    if (index === -1) throw new Error('Representante nao encontrado');

    representantes[index] = { ...representantes[index], ...dados };

    await this.atualizarPessoa(tipo, pessoaId, { representantes });
  }

  /**
   * Remove um representante
   * @param {string} tipo - 'outorgante' ou 'outorgado'
   * @param {number} pessoaId - ID da pessoa juridica
   * @param {number} representanteId - ID do representante
   * @returns {Promise<void>}
   */
  static async removerRepresentante(tipo, pessoaId, representanteId) {
    const pessoa = await this.buscarPorId(tipo, pessoaId);
    if (!pessoa) throw new Error('Pessoa nao encontrada');

    const representantes = (pessoa.representantes || []).filter((r) => r.id !== representanteId);

    await this.atualizarPessoa(tipo, pessoaId, { representantes });
  }

  /**
   * Conta pessoas de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<object>} Contagem de outorgantes e outorgados
   */
  static async contarPessoas(ordemId) {
    const outorgantes = await DBService.countByIndex(STORE_OUTORGANTES, 'ordem_servico_id', ordemId);
    const outorgados = await DBService.countByIndex(STORE_OUTORGADOS, 'ordem_servico_id', ordemId);

    return { outorgantes, outorgados };
  }
}

// Exportar para uso global
window.PessoasRepository = PessoasRepository;

// Export ES6
export { PessoasRepository };

/**
 * MinutasPro - Repositorio de Ordens de Servico
 * @module database/ordens-repository
 */

import { DBService } from './db-service.js';

const STORE_NAME = 'ordens_servico';

/**
 * Repositorio para operacoes com Ordens de Servico
 */
class OrdensRepository {
  /**
   * Gera um novo numero de protocolo
   * @returns {Promise<string>} Protocolo no formato YYYY.NNNNNN
   */
  static async gerarProtocolo() {
    const ano = new Date().getFullYear();
    const count = await DBService.count(STORE_NAME);
    const numero = String(count + 1).padStart(6, '0');
    return `${ano}.${numero}`;
  }

  /**
   * Cria uma nova ordem de servico
   * @param {string} protocolo - Numero do protocolo (opcional, sera gerado se nao informado)
   * @param {object} dados - Dados adicionais da ordem
   * @returns {Promise<object>} Ordem criada com ID
   */
  static async criarOrdem(protocolo = null, dados = {}) {
    const novoProtocolo = protocolo || (await this.gerarProtocolo());

    const ordem = {
      protocolo: novoProtocolo,
      data_criacao: new Date().toISOString(),
      data_atualizacao: new Date().toISOString(),
      status: 'rascunho',
      etapa_atual: 1,
      usuario_criador: dados.usuario_criador || 'usuario_demo',
      observacoes: dados.observacoes || '',
      ...dados
    };

    const id = await DBService.create(STORE_NAME, ordem);

    return { ...ordem, id };
  }

  /**
   * Busca uma ordem por protocolo
   * @param {string} protocolo - Numero do protocolo
   * @returns {Promise<object|null>} Ordem encontrada ou null
   */
  static async buscarPorProtocolo(protocolo) {
    return await DBService.getOneByIndex(STORE_NAME, 'protocolo', protocolo);
  }

  /**
   * Busca uma ordem por ID
   * @param {number} id - ID da ordem
   * @returns {Promise<object|null>} Ordem encontrada ou null
   */
  static async buscarPorId(id) {
    return await DBService.getById(STORE_NAME, id);
  }

  /**
   * Lista todas as ordens
   * @returns {Promise<array>} Lista de ordens
   */
  static async listarTodas() {
    return await DBService.getAllSorted(STORE_NAME, 'data_criacao', 'desc');
  }

  /**
   * Lista as ordens mais recentes
   * @param {number} limite - Numero maximo de ordens
   * @returns {Promise<array>} Lista de ordens recentes
   */
  static async listarRecentes(limite = 10) {
    const todas = await this.listarTodas();
    return todas.slice(0, limite);
  }

  /**
   * Lista ordens por status
   * @param {string} status - Status a filtrar
   * @returns {Promise<array>} Lista de ordens com o status
   */
  static async listarPorStatus(status) {
    return await DBService.getByIndex(STORE_NAME, 'status', status);
  }

  /**
   * Atualiza a etapa atual de uma ordem
   * @param {number} ordemId - ID da ordem
   * @param {number} etapa - Nova etapa (1-7)
   * @returns {Promise<void>}
   */
  static async atualizarEtapa(ordemId, etapa) {
    await DBService.update(STORE_NAME, ordemId, {
      etapa_atual: etapa,
      status: etapa === 1 ? 'rascunho' : 'em_andamento'
    });
  }

  /**
   * Atualiza o status de uma ordem
   * @param {number} ordemId - ID da ordem
   * @param {string} status - Novo status
   * @returns {Promise<void>}
   */
  static async atualizarStatus(ordemId, status) {
    await DBService.update(STORE_NAME, ordemId, { status });
  }

  /**
   * Atualiza dados de uma ordem
   * @param {number} ordemId - ID da ordem
   * @param {object} dados - Dados a atualizar
   * @returns {Promise<void>}
   */
  static async atualizar(ordemId, dados) {
    await DBService.update(STORE_NAME, ordemId, dados);
  }

  /**
   * Marca uma ordem como concluida
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<void>}
   */
  static async concluirOrdem(ordemId) {
    await DBService.update(STORE_NAME, ordemId, {
      status: 'concluida',
      etapa_atual: 7,
      data_conclusao: new Date().toISOString()
    });
  }

  /**
   * Deleta uma ordem de servico
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<void>}
   */
  static async deletar(ordemId) {
    await DBService.delete(STORE_NAME, ordemId);
  }

  /**
   * Obtem estatisticas das ordens
   * @returns {Promise<object>} Estatisticas
   */
  static async obterEstatisticas() {
    const todas = await this.listarTodas();

    return {
      total: todas.length,
      rascunho: todas.filter((o) => o.status === 'rascunho').length,
      em_andamento: todas.filter((o) => o.status === 'em_andamento').length,
      concluida: todas.filter((o) => o.status === 'concluida').length
    };
  }

  /**
   * Obtem a ordem de servico atual (armazenada em sessionStorage)
   * @returns {Promise<object|null>} Ordem atual ou null
   */
  static async obterOrdemAtual() {
    const ordemIdStr = sessionStorage.getItem('ordem_servico_atual');
    if (!ordemIdStr) return null;

    const ordemId = parseInt(ordemIdStr, 10);
    return await this.buscarPorId(ordemId);
  }

  /**
   * Define a ordem de servico atual
   * @param {number} ordemId - ID da ordem
   */
  static definirOrdemAtual(ordemId) {
    sessionStorage.setItem('ordem_servico_atual', String(ordemId));
  }

  /**
   * Limpa a ordem de servico atual
   */
  static limparOrdemAtual() {
    sessionStorage.removeItem('ordem_servico_atual');
  }
}

// Exportar para uso global
window.OrdensRepository = OrdensRepository;

// Export ES6
export { OrdensRepository };

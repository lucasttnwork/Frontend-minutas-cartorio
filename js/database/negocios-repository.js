/**
 * MinutasPro - Repositorio de Negocios Juridicos
 * @module database/negocios-repository
 */

import { DBService } from './db-service.js';
import { PessoasRepository } from './pessoas-repository.js';
import { ImoveisRepository } from './imoveis-repository.js';

const STORE_NAME = 'negocios_juridicos';

/**
 * Repositorio para operacoes com Negocios Juridicos
 */
class NegociosRepository {
  /**
   * Cria template vazio de negocio juridico
   * @returns {object} Template de negocio juridico
   */
  static templateNegocio() {
    return {
      tipo_negociacao: 'compra_venda',
      valor_total: 0,
      valor_sinal: 0,
      forma_pagamento_geral: '',

      // Alienantes calculados
      alienantes: [],

      // Adquirentes calculados
      adquirentes: [],

      data_prevista_escritura: '',
      observacoes: ''
    };
  }

  /**
   * Cria ou atualiza o negocio juridico de uma ordem
   * @param {number} ordemId - ID da ordem de servico
   * @param {object} dados - Dados do negocio
   * @returns {Promise<object>} Negocio criado/atualizado
   */
  static async criarOuAtualizarNegocio(ordemId, dados = {}) {
    // Verifica se ja existe negocio para esta ordem
    const existente = await this.obterNegocio(ordemId);

    const negocio = {
      ...this.templateNegocio(),
      ...existente,
      ...dados,
      ordem_servico_id: ordemId
    };

    if (existente) {
      await DBService.update(STORE_NAME, existente.id, negocio);
      return { ...negocio, id: existente.id };
    } else {
      const id = await DBService.create(STORE_NAME, negocio);
      return { ...negocio, id };
    }
  }

  /**
   * Obtem o negocio juridico de uma ordem
   * @param {number} ordemId - ID da ordem de servico
   * @returns {Promise<object|null>} Negocio encontrado ou null
   */
  static async obterNegocio(ordemId) {
    return await DBService.getOneByIndex(STORE_NAME, 'ordem_servico_id', ordemId);
  }

  /**
   * Atualiza dados de um negocio
   * @param {number} ordemId - ID da ordem
   * @param {object} dados - Dados atualizados
   * @returns {Promise<void>}
   */
  static async atualizarNegocio(ordemId, dados) {
    const negocio = await this.obterNegocio(ordemId);
    if (!negocio) throw new Error('Negocio nao encontrado');

    await DBService.update(STORE_NAME, negocio.id, dados);
  }

  /**
   * Remove o negocio de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<void>}
   */
  static async removerNegocio(ordemId) {
    const negocio = await this.obterNegocio(ordemId);
    if (negocio) {
      await DBService.delete(STORE_NAME, negocio.id);
    }
  }

  /**
   * Calcula qualificacoes de todos os participantes
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<object>} Alienantes e adquirentes calculados
   */
  static async calcularQualificacoes(ordemId) {
    const outorgantes = await PessoasRepository.listarOutorgantes(ordemId);
    const outorgados = await PessoasRepository.listarOutorgados(ordemId);
    const imoveis = await ImoveisRepository.listarImoveis(ordemId);
    const negocio = await this.obterNegocio(ordemId);

    const tipoNegocio = negocio?.tipo_negociacao || 'compra_venda';
    const valorTotal = negocio?.valor_total || imoveis.reduce((t, i) => t + (i.valor_alienacao || 0), 0);

    // Calcula qualificacoes dos alienantes
    const alienantes = this.calcularAlienantes(outorgantes, imoveis, valorTotal);

    // Calcula qualificacoes dos adquirentes
    const adquirentes = this.calcularAdquirentes(outorgados, tipoNegocio, valorTotal);

    // Atualiza o negocio com os calculos
    await this.criarOuAtualizarNegocio(ordemId, {
      alienantes,
      adquirentes,
      valor_total: valorTotal
    });

    return { alienantes, adquirentes };
  }

  /**
   * Calcula qualificacoes dos alienantes
   * @param {array} outorgantes - Lista de outorgantes
   * @param {array} imoveis - Lista de imoveis
   * @param {number} valorTotal - Valor total do negocio
   * @returns {array} Lista de alienantes com qualificacoes
   */
  static calcularAlienantes(outorgantes, imoveis, valorTotal) {
    const alienantes = [];

    // Obtem proprietarios dos imoveis
    const proprietarios = [];
    imoveis.forEach((imovel) => {
      (imovel.proprietarios || []).forEach((prop) => {
        proprietarios.push({
          ...prop,
          imovel_id: imovel.id,
          valor_imovel: imovel.valor_alienacao || 0
        });
      });
    });

    outorgantes.forEach((outorgante) => {
      // Busca o proprietario correspondente
      const proprietario = proprietarios.find(
        (p) =>
          p.cpf_cnpj === outorgante.cpf ||
          p.cpf_cnpj === outorgante.cnpj ||
          p.nome?.toUpperCase() === outorgante.nome?.toUpperCase()
      );

      const qualificacao = this.calcularQualificacaoAlienante(outorgante, proprietario);

      // Adiciona o alienante principal
      alienantes.push({
        outorgante_id: outorgante.id,
        nome: outorgante.nome || outorgante.denominacao,
        cpf_cnpj: outorgante.cpf || outorgante.cnpj,
        qualificacao: qualificacao.qualificacao,
        fracao_alienada: qualificacao.fracao,
        valor_recebido: this.calcularValorPorFracao(valorTotal, qualificacao.fracao)
      });

      // Se tem conjuge participante
      if (qualificacao.conjuge_qualificacao && outorgante.nome_conjuge_companheiro) {
        alienantes.push({
          outorgante_id: outorgante.id,
          nome: outorgante.nome_conjuge_companheiro,
          cpf_cnpj: outorgante.cpf_conjuge,
          qualificacao: qualificacao.conjuge_qualificacao,
          fracao_alienada: qualificacao.conjuge_fracao,
          valor_recebido: this.calcularValorPorFracao(valorTotal, qualificacao.conjuge_fracao),
          eh_conjuge: true
        });
      }
    });

    return alienantes;
  }

  /**
   * Calcula qualificacao de um alienante
   * @param {object} outorgante - Dados do outorgante
   * @param {object} proprietario - Dados do proprietario na matricula
   * @returns {object} Qualificacao calculada
   */
  static calcularQualificacaoAlienante(outorgante, proprietario) {
    const fracaoIdeal = proprietario?.fracao_ideal || 100;

    // Pessoa Juridica -> sempre alienante
    if (outorgante.tipo_pessoa === 'juridica') {
      return {
        qualificacao: 'alienante',
        fracao: fracaoIdeal
      };
    }

    // Solteiro/Divorciado/Viuvo sem uniao estavel -> alienante
    if (
      ['solteiro', 'divorciado', 'viuvo'].includes(outorgante.estado_civil) &&
      !outorgante.uniao_estavel
    ) {
      return {
        qualificacao: 'alienante',
        fracao: fracaoIdeal
      };
    }

    // Casado com comunhao universal -> ambos alienantes
    if (
      outorgante.estado_civil === 'casado' &&
      outorgante.regime_bens_casamento === 'comunhao_universal'
    ) {
      return {
        qualificacao: 'alienante',
        fracao: fracaoIdeal / 2,
        conjuge_qualificacao: 'alienante',
        conjuge_fracao: fracaoIdeal / 2
      };
    }

    // Casado com separacao total -> apenas proprietario
    if (
      outorgante.estado_civil === 'casado' &&
      outorgante.regime_bens_casamento === 'separacao_total'
    ) {
      return {
        qualificacao: 'alienante',
        fracao: fracaoIdeal,
        conjuge_qualificacao: 'conjuge_nao_participante',
        conjuge_fracao: 0
      };
    }

    // Casado com comunhao parcial
    if (
      outorgante.estado_civil === 'casado' &&
      outorgante.regime_bens_casamento === 'comunhao_parcial'
    ) {
      // Verifica se bem foi adquirido durante casamento onerosamente
      const aquisicaoOnerosa = proprietario?.titulo_aquisicao_oneroso !== false;
      const aquisicaoDuranteCasamento = this.verificarAquisicaoDuranteCasamento(
        proprietario?.data_registro_aquisicao,
        outorgante.data_casamento
      );

      if (aquisicaoOnerosa && aquisicaoDuranteCasamento) {
        // Bem comum -> ambos alienantes
        return {
          qualificacao: 'alienante',
          fracao: fracaoIdeal / 2,
          conjuge_qualificacao: 'alienante',
          conjuge_fracao: fracaoIdeal / 2
        };
      } else {
        // Bem particular -> conjuge apenas autoriza
        return {
          qualificacao: 'alienante',
          fracao: fracaoIdeal,
          conjuge_qualificacao: 'conjuge_autorizante',
          conjuge_fracao: 0
        };
      }
    }

    // Uniao estavel -> mesmas regras de casamento
    if (outorgante.uniao_estavel) {
      const regime = outorgante.regime_bens_uniao || 'comunhao_parcial';

      if (regime === 'comunhao_universal') {
        return {
          qualificacao: 'alienante',
          fracao: fracaoIdeal / 2,
          conjuge_qualificacao: 'alienante',
          conjuge_fracao: fracaoIdeal / 2
        };
      } else if (regime === 'separacao_total') {
        return {
          qualificacao: 'alienante',
          fracao: fracaoIdeal,
          conjuge_qualificacao: 'conjuge_nao_participante',
          conjuge_fracao: 0
        };
      } else {
        // Comunhao parcial (default para uniao estavel)
        return {
          qualificacao: 'alienante',
          fracao: fracaoIdeal / 2,
          conjuge_qualificacao: 'alienante',
          conjuge_fracao: fracaoIdeal / 2
        };
      }
    }

    // Default
    return {
      qualificacao: 'alienante',
      fracao: fracaoIdeal
    };
  }

  /**
   * Calcula qualificacoes dos adquirentes
   * @param {array} outorgados - Lista de outorgados
   * @param {string} tipoNegocio - Tipo de negociacao
   * @param {number} valorTotal - Valor total
   * @returns {array} Lista de adquirentes com qualificacoes
   */
  static calcularAdquirentes(outorgados, tipoNegocio, valorTotal) {
    const adquirentes = [];
    const totalOutorgados = outorgados.length || 1;

    outorgados.forEach((outorgado) => {
      const qualificacao = this.calcularQualificacaoAdquirente(outorgado, tipoNegocio);
      const fracaoBase = outorgado.fracao_adquirida || 100 / totalOutorgados;

      // Adiciona o adquirente principal
      adquirentes.push({
        outorgado_id: outorgado.id,
        nome: outorgado.nome || outorgado.denominacao,
        cpf_cnpj: outorgado.cpf || outorgado.cnpj,
        qualificacao: qualificacao.qualificacao,
        fracao_adquirida: qualificacao.conjuge_qualificacao ? fracaoBase / 2 : fracaoBase,
        valor_pago: this.calcularValorPorFracao(
          valorTotal,
          qualificacao.conjuge_qualificacao ? fracaoBase / 2 : fracaoBase
        )
      });

      // Se conjuge tambem adquire
      if (qualificacao.conjuge_qualificacao === 'adquirente' && outorgado.nome_conjuge_companheiro) {
        adquirentes.push({
          outorgado_id: outorgado.id,
          nome: outorgado.nome_conjuge_companheiro,
          cpf_cnpj: outorgado.cpf_conjuge,
          qualificacao: 'adquirente',
          fracao_adquirida: fracaoBase / 2,
          valor_pago: this.calcularValorPorFracao(valorTotal, fracaoBase / 2),
          eh_conjuge: true
        });
      }
    });

    return adquirentes;
  }

  /**
   * Calcula qualificacao de um adquirente
   * @param {object} outorgado - Dados do outorgado
   * @param {string} tipoNegocio - Tipo de negociacao
   * @returns {object} Qualificacao calculada
   */
  static calcularQualificacaoAdquirente(outorgado, tipoNegocio) {
    // Pessoa Juridica -> sempre adquirente sozinha
    if (outorgado.tipo_pessoa === 'juridica') {
      return { qualificacao: 'adquirente' };
    }

    // Solteiro sem uniao estavel -> adquirente
    if (outorgado.estado_civil === 'solteiro' && !outorgado.uniao_estavel) {
      return { qualificacao: 'adquirente' };
    }

    // Divorciado/Viuvo sem uniao estavel -> adquirente
    if (['divorciado', 'viuvo'].includes(outorgado.estado_civil) && !outorgado.uniao_estavel) {
      return { qualificacao: 'adquirente' };
    }

    // Casado com comunhao universal -> ambos adquirentes
    if (
      outorgado.estado_civil === 'casado' &&
      outorgado.regime_bens_casamento === 'comunhao_universal'
    ) {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'adquirente'
      };
    }

    // Casado com separacao total -> apenas outorgado
    if (
      outorgado.estado_civil === 'casado' &&
      outorgado.regime_bens_casamento === 'separacao_total'
    ) {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'conjuge_nao_participante'
      };
    }

    // Casado com comunhao parcial
    if (
      outorgado.estado_civil === 'casado' &&
      outorgado.regime_bens_casamento === 'comunhao_parcial'
    ) {
      // Doacao -> apenas donatario
      if (tipoNegocio === 'doacao') {
        return {
          qualificacao: 'adquirente',
          conjuge_qualificacao: null
        };
      }
      // Compra/Permuta/Dacao -> ambos adquirentes
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'adquirente'
      };
    }

    // Uniao estavel -> mesmas regras de casamento com comunhao parcial
    if (outorgado.uniao_estavel) {
      const regime = outorgado.regime_bens_uniao || 'comunhao_parcial';

      if (regime === 'separacao_total') {
        return {
          qualificacao: 'adquirente',
          conjuge_qualificacao: 'conjuge_nao_participante'
        };
      }

      if (tipoNegocio === 'doacao') {
        return {
          qualificacao: 'adquirente',
          conjuge_qualificacao: null
        };
      }

      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'adquirente'
      };
    }

    // Default
    return { qualificacao: 'adquirente' };
  }

  /**
   * Verifica se aquisicao foi durante o casamento
   * @param {string} dataAquisicao - Data da aquisicao
   * @param {string} dataCasamento - Data do casamento
   * @returns {boolean} True se foi durante casamento
   */
  static verificarAquisicaoDuranteCasamento(dataAquisicao, dataCasamento) {
    if (!dataAquisicao || !dataCasamento) return true; // Assume durante casamento se nao informado

    const parseDate = (dateStr) => {
      if (!dateStr) return null;
      if (dateStr.includes('/')) {
        const [dia, mes, ano] = dateStr.split('/');
        return new Date(ano, mes - 1, dia);
      }
      return new Date(dateStr);
    };

    const aquisicao = parseDate(dataAquisicao);
    const casamento = parseDate(dataCasamento);

    if (!aquisicao || !casamento) return true;

    return aquisicao >= casamento;
  }

  /**
   * Calcula valor por fracao
   * @param {number} valorTotal - Valor total
   * @param {number} fracao - Fracao (porcentagem)
   * @returns {number} Valor calculado
   */
  static calcularValorPorFracao(valorTotal, fracao) {
    return (valorTotal * fracao) / 100;
  }

  /**
   * Obtem resumo do negocio para exibicao
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<object>} Resumo do negocio
   */
  static async obterResumo(ordemId) {
    const negocio = await this.obterNegocio(ordemId);
    const imoveis = await ImoveisRepository.listarImoveis(ordemId);

    if (!negocio) {
      return {
        tipo_negociacao: 'compra_venda',
        valor_total: imoveis.reduce((t, i) => t + (i.valor_alienacao || 0), 0),
        alienantes: [],
        adquirentes: [],
        imoveis: imoveis.length
      };
    }

    return {
      ...negocio,
      imoveis: imoveis.length
    };
  }
}

// Exportar para uso global
window.NegociosRepository = NegociosRepository;

// Export ES6
export { NegociosRepository };

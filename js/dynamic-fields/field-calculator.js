/**
 * MinutasPro - Calculadora de Campos
 * @module dynamic-fields/field-calculator
 */

/**
 * Regras de calculo automatico
 */
const CALCULATION_RULES = {
  // =========================================
  // CALCULO DE QUALIFICACAO DOS ALIENANTES
  // =========================================

  /**
   * Calcula qualificacao de um alienante baseado em regras juridicas
   * @param {object} proprietario - Dados do proprietario na matricula
   * @param {object} outorgante - Dados do outorgante
   * @returns {object} Qualificacao calculada
   */
  calcularQualificacaoAlienante: (proprietario, outorgante) => {
    const fracaoIdeal = proprietario?.fracao_ideal || 100;

    // Regra 1: Pessoa Juridica -> sempre alienante
    if (outorgante.tipo_pessoa === 'juridica') {
      return {
        qualificacao: 'alienante',
        fracao: fracaoIdeal
      };
    }

    // Regra 2: Solteiro/Divorciado/Viuvo sem uniao estavel -> alienante
    if (
      ['solteiro', 'divorciado', 'viuvo'].includes(outorgante.estado_civil) &&
      !outorgante.uniao_estavel
    ) {
      return {
        qualificacao: 'alienante',
        fracao: fracaoIdeal
      };
    }

    // Regra 3: Casado com comunhao parcial, bem adquirido durante casamento onerosamente
    if (
      outorgante.estado_civil === 'casado' &&
      outorgante.regime_bens_casamento === 'comunhao_parcial' &&
      proprietario?.titulo_aquisicao_oneroso !== false &&
      CALCULATION_RULES.verificarAquisicaoDuranteCasamento(
        proprietario?.data_registro_aquisicao,
        outorgante.data_casamento
      )
    ) {
      return {
        qualificacao: 'alienante',
        fracao: fracaoIdeal / 2,
        conjuge_qualificacao: 'alienante',
        conjuge_fracao: fracaoIdeal / 2
      };
    }

    // Regra 4: Casado com comunhao parcial, bem adquirido antes casamento ou gratuitamente
    if (
      outorgante.estado_civil === 'casado' &&
      outorgante.regime_bens_casamento === 'comunhao_parcial' &&
      (proprietario?.titulo_aquisicao_oneroso === false ||
        !CALCULATION_RULES.verificarAquisicaoDuranteCasamento(
          proprietario?.data_registro_aquisicao,
          outorgante.data_casamento
        ))
    ) {
      return {
        qualificacao: 'alienante',
        fracao: fracaoIdeal,
        conjuge_qualificacao: 'conjuge_autorizante',
        conjuge_fracao: 0
      };
    }

    // Regra 5: Casado com comunhao universal -> ambos alienantes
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

    // Regra 6: Casado com separacao total -> apenas proprietario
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

    // Regra 7: Casado com participacao final nos aquestos
    if (
      outorgante.estado_civil === 'casado' &&
      outorgante.regime_bens_casamento === 'participacao_final'
    ) {
      return {
        qualificacao: 'alienante',
        fracao: fracaoIdeal,
        conjuge_qualificacao: 'conjuge_autorizante',
        conjuge_fracao: 0
      };
    }

    // Regra 8: Uniao estavel -> aplicar mesmas regras de casamento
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
        // Comunhao parcial (default)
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
  },

  // =========================================
  // CALCULO DE QUALIFICACAO DOS ADQUIRENTES
  // =========================================

  /**
   * Calcula qualificacao de um adquirente
   * @param {object} outorgado - Dados do outorgado
   * @param {string} tipoNegocio - Tipo de negociacao
   * @returns {object} Qualificacao calculada
   */
  calcularQualificacaoAdquirente: (outorgado, tipoNegocio) => {
    // Regra 1: Pessoa Juridica -> sempre adquirente
    if (outorgado.tipo_pessoa === 'juridica') {
      return { qualificacao: 'adquirente' };
    }

    // Regra 2: Solteiro sem uniao estavel -> adquirente
    if (outorgado.estado_civil === 'solteiro' && !outorgado.uniao_estavel) {
      return { qualificacao: 'adquirente' };
    }

    // Regra 3: Divorciado/Viuvo sem uniao estavel -> adquirente
    if (['divorciado', 'viuvo'].includes(outorgado.estado_civil) && !outorgado.uniao_estavel) {
      return { qualificacao: 'adquirente' };
    }

    // Regra 4: Casado com comunhao parcial, aquisicao onerosa -> ambos adquirentes
    if (
      outorgado.estado_civil === 'casado' &&
      outorgado.regime_bens_casamento === 'comunhao_parcial' &&
      ['compra_venda', 'permuta', 'dacao_pagamento'].includes(tipoNegocio)
    ) {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'adquirente'
      };
    }

    // Regra 5: Casado com comunhao parcial, doacao -> apenas donatario
    if (
      outorgado.estado_civil === 'casado' &&
      outorgado.regime_bens_casamento === 'comunhao_parcial' &&
      tipoNegocio === 'doacao'
    ) {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: null
      };
    }

    // Regra 6: Casado com comunhao universal -> ambos adquirentes
    if (
      outorgado.estado_civil === 'casado' &&
      outorgado.regime_bens_casamento === 'comunhao_universal'
    ) {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'adquirente'
      };
    }

    // Regra 7: Casado com separacao total -> apenas o outorgado
    if (
      outorgado.estado_civil === 'casado' &&
      outorgado.regime_bens_casamento === 'separacao_total'
    ) {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'conjuge_nao_participante'
      };
    }

    // Regra 8: Casado com participacao final -> ambos adquirentes em compras
    if (
      outorgado.estado_civil === 'casado' &&
      outorgado.regime_bens_casamento === 'participacao_final' &&
      ['compra_venda', 'permuta', 'dacao_pagamento'].includes(tipoNegocio)
    ) {
      return {
        qualificacao: 'adquirente',
        conjuge_qualificacao: 'adquirente'
      };
    }

    // Regra 9: Uniao estavel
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

    return { qualificacao: 'adquirente' };
  },

  // =========================================
  // CALCULOS DE VALORES
  // =========================================

  /**
   * Calcula valor por fracao
   * @param {number} valorTotal - Valor total
   * @param {number} fracao - Fracao (porcentagem)
   * @returns {number} Valor calculado
   */
  calcularValorPorFracao: (valorTotal, fracao) => {
    return (valorTotal * fracao) / 100;
  },

  /**
   * Calcula fracao igual entre partes
   * @param {number} numeroPartes - Numero de partes
   * @returns {number} Fracao por parte
   */
  calcularFracaoIgual: (numeroPartes) => {
    if (numeroPartes <= 0) return 0;
    return 100 / numeroPartes;
  },

  /**
   * Formata valor para moeda brasileira
   * @param {number} valor - Valor numerico
   * @returns {string} Valor formatado
   */
  formatarMoeda: (valor) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor || 0);
  },

  /**
   * Converte string de moeda para numero
   * @param {string} valorStr - String de valor
   * @returns {number} Valor numerico
   */
  parseMoeda: (valorStr) => {
    if (typeof valorStr === 'number') return valorStr;
    if (!valorStr) return 0;

    return parseFloat(
      valorStr
        .replace(/[R$\s]/g, '')
        .replace(/\./g, '')
        .replace(',', '.')
    );
  },

  // =========================================
  // VALIDACOES
  // =========================================

  /**
   * Verifica se matricula esta vencida (mais de 30 dias)
   * @param {string} dataExpedicao - Data de expedicao
   * @returns {boolean} True se vencida
   */
  verificarMatriculaVencida: (dataExpedicao) => {
    if (!dataExpedicao) return false;

    const hoje = new Date();
    const expedicao = CALCULATION_RULES.parseDate(dataExpedicao);

    if (!expedicao) return false;

    const diffDias = Math.floor((hoje - expedicao) / (1000 * 60 * 60 * 24));
    return diffDias > 30;
  },

  /**
   * Verifica se aquisicao foi durante o casamento
   * @param {string} dataAquisicao - Data da aquisicao
   * @param {string} dataCasamento - Data do casamento
   * @returns {boolean} True se foi durante casamento
   */
  verificarAquisicaoDuranteCasamento: (dataAquisicao, dataCasamento) => {
    if (!dataAquisicao || !dataCasamento) return true;

    const aquisicao = CALCULATION_RULES.parseDate(dataAquisicao);
    const casamento = CALCULATION_RULES.parseDate(dataCasamento);

    if (!aquisicao || !casamento) return true;

    return aquisicao >= casamento;
  },

  /**
   * Calcula dias ate vencimento da certidao
   * @param {string} dataExpedicao - Data de expedicao
   * @param {number} diasValidade - Dias de validade (padrao 30)
   * @returns {number} Dias restantes (negativo se vencida)
   */
  calcularDiasVencimento: (dataExpedicao, diasValidade = 30) => {
    if (!dataExpedicao) return null;

    const expedicao = CALCULATION_RULES.parseDate(dataExpedicao);
    if (!expedicao) return null;

    const vencimento = new Date(expedicao);
    vencimento.setDate(vencimento.getDate() + diasValidade);

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    return Math.floor((vencimento - hoje) / (1000 * 60 * 60 * 24));
  },

  // =========================================
  // UTILITARIOS
  // =========================================

  /**
   * Parse de data flexivel (DD/MM/YYYY ou YYYY-MM-DD)
   * @param {string} dateStr - String de data
   * @returns {Date|null} Objeto Date ou null
   */
  parseDate: (dateStr) => {
    if (!dateStr) return null;

    if (dateStr.includes('/')) {
      const [dia, mes, ano] = dateStr.split('/');
      return new Date(ano, mes - 1, dia);
    }

    return new Date(dateStr);
  },

  /**
   * Formata data para DD/MM/YYYY
   * @param {Date|string} date - Data
   * @returns {string} Data formatada
   */
  formatDate: (date) => {
    if (!date) return '';

    const d = typeof date === 'string' ? new Date(date) : date;

    const dia = String(d.getDate()).padStart(2, '0');
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const ano = d.getFullYear();

    return `${dia}/${mes}/${ano}`;
  },

  /**
   * Gera texto de qualificacao completa
   * @param {object} pessoa - Dados da pessoa
   * @returns {string} Texto de qualificacao
   */
  gerarTextoQualificacao: (pessoa) => {
    const partes = [];

    // Nome
    partes.push(pessoa.nome || pessoa.denominacao);

    // Nacionalidade
    if (pessoa.nacionalidade) {
      partes.push(pessoa.nacionalidade.toLowerCase());
    }

    // Estado civil
    if (pessoa.estado_civil) {
      const estadosCivis = {
        solteiro: 'solteiro(a)',
        casado: 'casado(a)',
        divorciado: 'divorciado(a)',
        viuvo: 'viuvo(a)',
        separado: 'separado(a) judicialmente'
      };
      partes.push(estadosCivis[pessoa.estado_civil] || pessoa.estado_civil);
    }

    // Regime de bens (se casado)
    if (pessoa.estado_civil === 'casado' && pessoa.regime_bens_casamento) {
      const regimes = {
        comunhao_parcial: 'pelo regime da comunhao parcial de bens',
        comunhao_universal: 'pelo regime da comunhao universal de bens',
        separacao_total: 'pelo regime da separacao total de bens',
        participacao_final: 'pelo regime da participacao final nos aquestos'
      };
      partes.push(regimes[pessoa.regime_bens_casamento] || '');
    }

    // Profissao
    if (pessoa.profissao) {
      partes.push(pessoa.profissao.toLowerCase());
    }

    // CPF
    if (pessoa.cpf) {
      partes.push(`inscrito(a) no CPF sob o no ${pessoa.cpf}`);
    }

    // RG
    if (pessoa.rg) {
      let rgTexto = `portador(a) do RG no ${pessoa.rg}`;
      if (pessoa.orgao_emissor_rg) {
        rgTexto += ` ${pessoa.orgao_emissor_rg}`;
      }
      if (pessoa.estado_emissor_rg) {
        rgTexto += `/${pessoa.estado_emissor_rg}`;
      }
      partes.push(rgTexto);
    }

    return partes.filter(Boolean).join(', ');
  }
};

/**
 * Classe calculadora para uso em formularios
 */
class FieldCalculator {
  constructor(container) {
    this.container = container;
  }

  /**
   * Calcula e atualiza campo de valor total
   * @param {string} sourceFieldName - Nome do campo fonte
   * @param {string} targetFieldName - Nome do campo destino
   */
  bindSum(sourceFieldName, targetFieldName) {
    const sources = this.container.querySelectorAll(`[name="${sourceFieldName}"]`);
    const target = this.container.querySelector(`[name="${targetFieldName}"]`);

    if (!target) return;

    const calcular = () => {
      let total = 0;
      sources.forEach((source) => {
        total += CALCULATION_RULES.parseMoeda(source.value);
      });
      target.value = CALCULATION_RULES.formatarMoeda(total);
    };

    sources.forEach((source) => {
      source.addEventListener('input', calcular);
      source.addEventListener('change', calcular);
    });
  }

  /**
   * Calcula qualificacao automaticamente
   */
  calcularQualificacoes() {
    // Implementar integracao com formulario
  }
}

// Exportar para uso global
window.CALCULATION_RULES = CALCULATION_RULES;
window.FieldCalculator = FieldCalculator;

// Export ES6
export { CALCULATION_RULES, FieldCalculator };

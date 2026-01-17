/**
 * MinutasPro - Regras de Campos Dinamicos
 * @module dynamic-fields/field-rules
 */

/**
 * Regras de exibicao/ocultacao de campos
 */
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
            '[data-field-group="dados_divorcio"]',
            '[data-field-group="dados_separacao"]',
            '[data-field-group="dados_uniao_estavel"]'
          ],
          required: ['regime_bens_casamento', 'data_casamento', 'nome_conjuge_companheiro']
        },
        {
          condition: { value: 'uniao_estavel' },
          show: [
            '[data-field-group="dados_uniao_estavel"]',
            '[name="regime_bens_uniao"]',
            '[name="data_uniao_estavel"]',
            '[name="nome_conjuge_companheiro"]'
          ],
          hide: [
            '[data-field-group="dados_casamento"]',
            '[data-field-group="dados_viuvez"]',
            '[data-field-group="dados_divorcio"]',
            '[data-field-group="dados_separacao"]'
          ],
          required: ['regime_bens_uniao', 'data_uniao_estavel', 'nome_conjuge_companheiro']
        },
        {
          condition: { value: 'divorciado' },
          show: ['[data-field-group="dados_divorcio"]', '[name="data_divorcio"]'],
          hide: [
            '[data-field-group="dados_casamento"]',
            '[data-field-group="dados_viuvez"]',
            '[data-field-group="dados_separacao"]',
            '[data-field-group="dados_uniao_estavel"]'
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
            '[data-field-group="dados_divorcio"]',
            '[data-field-group="dados_uniao_estavel"]'
          ],
          required: ['data_separacao', 'regime_bens_casamento']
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
            '[data-field-group="dados_separacao"]',
            '[data-field-group="dados_divorcio"]',
            '[data-field-group="dados_uniao_estavel"]'
          ],
          required: ['data_falecimento_conjuge', 'nome_conjuge_companheiro']
        },
        {
          condition: { value: 'solteiro' },
          hide: [
            '[data-field-group="dados_casamento"]',
            '[data-field-group="dados_separacao"]',
            '[data-field-group="dados_divorcio"]',
            '[data-field-group="dados_viuvez"]',
            '[data-field-group="dados_uniao_estavel"]'
          ],
          clear: [
            'regime_bens_casamento',
            'data_casamento',
            'nome_conjuge_companheiro',
            'cpf_conjuge',
            'data_separacao',
            'data_divorcio',
            'data_falecimento_conjuge',
            'regime_bens_uniao',
            'data_uniao_estavel',
            'data_extincao_uniao'
          ]
        }
      ]
    },

    // Regime de Bens -> Alertas informativos
    regime_bens: {
      trigger_field: '[name="regime_bens_casamento"], [name="regime_bens_uniao"]',
      rules: [
        {
          condition: { value: 'separacao_total' },
          show: ['[data-info="aviso_separacao_bens"]'],
          hide: ['[data-info="aviso_comunhao_parcial"]', '[data-info="aviso_comunhao_universal"]']
        },
        {
          condition: { value: 'comunhao_parcial' },
          show: ['[data-info="aviso_comunhao_parcial"]'],
          hide: ['[data-info="aviso_separacao_bens"]', '[data-info="aviso_comunhao_universal"]']
        },
        {
          condition: { value: 'comunhao_universal' },
          show: ['[data-info="aviso_comunhao_universal"]'],
          hide: ['[data-info="aviso_separacao_bens"]', '[data-info="aviso_comunhao_parcial"]']
        },
        {
          condition: { value: 'participacao_final' },
          hide: [
            '[data-info="aviso_separacao_bens"]',
            '[data-info="aviso_comunhao_parcial"]',
            '[data-info="aviso_comunhao_universal"]'
          ]
        }
      ]
    },

    // Tipo de Pessoa -> Secoes diferentes
    tipo_pessoa: {
      trigger_field: '[name="tipo_pessoa"]',
      rules: [
        {
          condition: { value: 'natural' },
          show: ['[data-section="pessoa_natural"]'],
          hide: ['[data-section="pessoa_juridica"]']
        },
        {
          condition: { value: 'juridica' },
          show: ['[data-section="pessoa_juridica"]'],
          hide: ['[data-section="pessoa_natural"]']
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
          hide: ['[data-field-group="instrumento_ata"]', '[data-field-group="instrumento_procuracao"]'],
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
          hide: ['[data-field-group="instrumento_procuracao"]'],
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
          hide: ['[data-field-group="instrumento_administrador"]', '[data-field-group="instrumento_ata"]'],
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
          show: ['[name="area_privativa"]', '[name="area_comum"]', '[name="area_total"]'],
          hide: ['[name="area_construida"]', '[name="area_terreno"]'],
          required: ['area_privativa', 'area_total']
        },
        {
          condition: { values: ['casa', 'loja', 'galpao', 'predio'] },
          show: ['[name="area_construida"]', '[name="area_terreno"]', '[name="area_total"]'],
          hide: ['[name="area_privativa"]', '[name="area_comum"]'],
          required: ['area_construida', 'area_terreno']
        },
        {
          condition: { values: ['lote', 'terreno'] },
          show: ['[name="area_terreno"]', '[name="area_total"]'],
          hide: ['[name="area_privativa"]', '[name="area_comum"]', '[name="area_construida"]'],
          required: ['area_terreno']
        }
      ]
    },

    // Existencia de Onus -> Secao de Onus
    existencia_onus: {
      trigger_field: '[name="possui_onus"]',
      rules: [
        {
          condition: { checked: true },
          show: ['[data-section="lista_onus"]', '[data-action="adicionar_onus"]']
        },
        {
          condition: { checked: false },
          hide: ['[data-section="lista_onus"]'],
          clear_array: 'onus'
        }
      ]
    },

    // Existencia de Ressalvas
    existencia_ressalvas: {
      trigger_field: '[name="existencia_ressalvas"]',
      rules: [
        {
          condition: { checked: true },
          show: ['[name="descricao_ressalvas"]'],
          required: ['descricao_ressalvas']
        },
        {
          condition: { checked: false },
          hide: ['[name="descricao_ressalvas"]'],
          clear: ['descricao_ressalvas']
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
          show: ['[data-field-group="pagamento_avista"]', '[name="data_pagamento"]'],
          hide: [
            '[data-field-group="pagamento_parcelado"]',
            '[data-field-group="pagamento_financiamento"]',
            '[data-field-group="pagamento_permuta"]'
          ]
        },
        {
          condition: { value: 'parcelado' },
          show: ['[data-field-group="pagamento_parcelado"]', '[data-action="adicionar_parcela"]'],
          hide: [
            '[data-field-group="pagamento_avista"]',
            '[data-field-group="pagamento_financiamento"]',
            '[data-field-group="pagamento_permuta"]'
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
            '[data-field-group="pagamento_parcelado"]',
            '[data-field-group="pagamento_permuta"]'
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

    // Tipo de Negociacao -> Labels dinamicos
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
          hide: ['[data-field-group="dados_pagamento"]']
        },
        {
          condition: { value: 'compra_venda' },
          set_label: {
            '[data-label="valor_negocio"]': 'Valor total do negocio',
            '[data-label="alienante"]': 'Vendedor (Alienante)',
            '[data-label="adquirente"]': 'Comprador (Adquirente)'
          },
          show: ['[data-field-group="dados_pagamento"]']
        },
        {
          condition: { value: 'permuta' },
          set_label: {
            '[data-label="valor_negocio"]': 'Valor dos bens permutados',
            '[data-label="alienante"]': 'Permutante',
            '[data-label="adquirente"]': 'Permutante'
          },
          show: ['[data-field-group="dados_pagamento"]']
        },
        {
          condition: { value: 'dacao_pagamento' },
          set_label: {
            '[data-label="valor_negocio"]': 'Valor da divida quitada',
            '[data-label="alienante"]': 'Devedor',
            '[data-label="adquirente"]': 'Credor'
          },
          show: ['[data-field-group="dados_pagamento"]']
        }
      ]
    }
  }
};

/**
 * Obtem regras para uma categoria especifica
 * @param {string} categoria - Nome da categoria
 * @returns {object} Regras da categoria
 */
function getRulesByCategory(categoria) {
  return FIELD_RULES[categoria] || {};
}

/**
 * Obtem regra especifica
 * @param {string} categoria - Nome da categoria
 * @param {string} campo - Nome do campo
 * @returns {object|null} Regra do campo
 */
function getRule(categoria, campo) {
  const rules = FIELD_RULES[categoria];
  return rules ? rules[campo] : null;
}

/**
 * Lista todos os campos trigger
 * @returns {array} Lista de seletores de campos trigger
 */
function getAllTriggerFields() {
  const triggers = [];

  Object.values(FIELD_RULES).forEach((categoria) => {
    Object.values(categoria).forEach((regra) => {
      if (regra.trigger_field) {
        triggers.push(regra.trigger_field);
      }
    });
  });

  return [...new Set(triggers)];
}

// Exportar para uso global
window.FIELD_RULES = FIELD_RULES;
window.getRulesByCategory = getRulesByCategory;
window.getRule = getRule;
window.getAllTriggerFields = getAllTriggerFields;

// Export ES6
export { FIELD_RULES, getRulesByCategory, getRule, getAllTriggerFields };

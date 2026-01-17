/**
 * Dados Familiares - Componente de secao
 * Sistema de Minutas para Cartorio
 *
 * Template para a secao de dados familiares com campos condicionais
 * baseados no estado civil selecionado
 */

import {
  createInput,
  createSelect,
  createFieldGrid,
  createConditionalFields,
  createAlert,
  ESTADO_CIVIL_OPTIONS,
  REGIME_BENS_OPTIONS,
  REGIME_BENS_UE_OPTIONS
} from '../form-fields.js';
import { createSectionCard } from '../section-card.js';

/**
 * Cria os campos condicionais para estado civil "Casado"
 * @param {Object} dados - Dados pre-preenchidos
 * @returns {string} HTML dos campos condicionais
 */
function createCamposCasamento(dados = {}) {
  const content = `
    ${createInput({
      name: 'nome_conjuge_companheiro',
      label: 'Nome do Conjuge',
      value: dados.nome_conjuge_companheiro || ''
    })}
    ${createFieldGrid(2, `
      ${createSelect({
        name: 'regime_bens_casamento',
        label: 'Regime de Bens',
        value: dados.regime_bens_casamento || '',
        options: REGIME_BENS_OPTIONS,
        trigger: 'regime_bens',
        required: true
      })}
      ${createInput({
        name: 'data_casamento',
        label: 'Data do Casamento',
        value: dados.data_casamento || '',
        placeholder: 'DD/MM/AAAA',
        required: true
      })}
    `)}
    ${createInput({
      name: 'cpf_conjuge',
      label: 'CPF do Conjuge',
      value: dados.cpf_conjuge || '',
      placeholder: '000.000.000-00'
    })}

    ${createAlert({
      type: 'info',
      dataInfo: 'aviso_comunhao_parcial',
      visible: false,
      content: '<strong>Comunhao Parcial de Bens:</strong> Os bens adquiridos onerosamente durante o casamento pertencem ao casal. Ambos os conjuges serao partes na escritura.'
    })}
    ${createAlert({
      type: 'info',
      dataInfo: 'aviso_comunhao_universal',
      visible: false,
      content: '<strong>Comunhao Universal de Bens:</strong> Todos os bens pertencem ao casal. Ambos os conjuges serao partes na escritura como alienantes.'
    })}
    ${createAlert({
      type: 'info',
      dataInfo: 'aviso_separacao_bens',
      visible: false,
      content: '<strong>Separacao Total de Bens:</strong> Cada conjuge mantem seus bens individuais. O conjuge nao proprietario nao participara da escritura.'
    })}
  `;

  return createConditionalFields({
    fieldGroup: 'dados_casamento',
    visible: false,
    content
  });
}

/**
 * Cria os campos condicionais para estado civil "Uniao Estavel"
 * @param {Object} dados - Dados pre-preenchidos
 * @returns {string} HTML dos campos condicionais
 */
function createCamposUniaoEstavel(dados = {}) {
  const content = `
    ${createInput({
      name: 'nome_conjuge_companheiro',
      label: 'Nome do Companheiro(a)',
      value: dados.nome_conjuge_companheiro || ''
    })}
    ${createFieldGrid(2, `
      ${createSelect({
        name: 'regime_bens_uniao',
        label: 'Regime de Bens da Uniao',
        value: dados.regime_bens_uniao || '',
        options: REGIME_BENS_UE_OPTIONS,
        trigger: 'regime_bens',
        required: true
      })}
      ${createInput({
        name: 'data_uniao_estavel',
        label: 'Data da Uniao Estavel',
        value: dados.data_uniao_estavel || '',
        placeholder: 'DD/MM/AAAA',
        required: true
      })}
    `)}
    ${createInput({
      name: 'cpf_conjuge',
      label: 'CPF do Companheiro(a)',
      value: dados.cpf_conjuge || '',
      placeholder: '000.000.000-00'
    })}
  `;

  return createConditionalFields({
    fieldGroup: 'dados_uniao_estavel',
    visible: false,
    content
  });
}

/**
 * Cria os campos condicionais para estado civil "Separado"
 * @param {Object} dados - Dados pre-preenchidos
 * @returns {string} HTML dos campos condicionais
 */
function createCamposSeparacao(dados = {}) {
  const content = `
    ${createInput({
      name: 'nome_conjuge_companheiro',
      label: 'Nome do Ex-Conjuge',
      value: dados.nome_conjuge_companheiro || ''
    })}
    ${createInput({
      name: 'data_separacao',
      label: 'Data da Separacao',
      value: dados.data_separacao || '',
      placeholder: 'DD/MM/AAAA',
      required: true
    })}
  `;

  return createConditionalFields({
    fieldGroup: 'dados_separacao',
    visible: false,
    content
  });
}

/**
 * Cria os campos condicionais para estado civil "Divorciado"
 * @param {Object} dados - Dados pre-preenchidos
 * @returns {string} HTML dos campos condicionais
 */
function createCamposDivorcio(dados = {}) {
  const content = `
    ${createInput({
      name: 'nome_conjuge_companheiro',
      label: 'Nome do Ex-Conjuge',
      value: dados.nome_conjuge_companheiro || ''
    })}
    ${createInput({
      name: 'data_divorcio',
      label: 'Data do Divorcio',
      value: dados.data_divorcio || '',
      placeholder: 'DD/MM/AAAA',
      required: true
    })}
  `;

  return createConditionalFields({
    fieldGroup: 'dados_divorcio',
    visible: false,
    content
  });
}

/**
 * Cria os campos condicionais para estado civil "Viuvo"
 * @param {Object} dados - Dados pre-preenchidos
 * @returns {string} HTML dos campos condicionais
 */
function createCamposViuvez(dados = {}) {
  const content = `
    ${createInput({
      name: 'nome_conjuge_companheiro',
      label: 'Nome do Conjuge Falecido',
      value: dados.nome_conjuge_companheiro || ''
    })}
    ${createInput({
      name: 'data_falecimento_conjuge',
      label: 'Data de Falecimento do Conjuge',
      value: dados.data_falecimento_conjuge || '',
      placeholder: 'DD/MM/AAAA',
      required: true
    })}
  `;

  return createConditionalFields({
    fieldGroup: 'dados_viuvez',
    visible: false,
    content
  });
}

/**
 * Cria a secao completa de dados familiares
 * @param {Object} dados - Dados da pessoa
 * @returns {string} HTML da secao
 */
export function createDadosFamiliares(dados = {}) {
  const content = `
    ${createSelect({
      name: 'estado_civil',
      label: 'Estado Civil',
      value: dados.estado_civil || '',
      options: ESTADO_CIVIL_OPTIONS,
      trigger: 'estado_civil'
    })}

    ${createCamposCasamento(dados)}
    ${createCamposUniaoEstavel(dados)}
    ${createCamposSeparacao(dados)}
    ${createCamposDivorcio(dados)}
    ${createCamposViuvez(dados)}
  `;

  return createSectionCard({
    title: 'Dados Familiares',
    content
  });
}

/**
 * Lista de todos os campos de dados familiares para extracao
 */
export const DADOS_FAMILIARES_FIELDS = [
  'estado_civil',
  'nome_conjuge_companheiro',
  'regime_bens_casamento',
  'regime_bens_uniao',
  'data_casamento',
  'data_uniao_estavel',
  'data_separacao',
  'data_divorcio',
  'data_falecimento_conjuge',
  'cpf_conjuge'
];

/**
 * Extrai os dados familiares de um formulario
 * @param {HTMLElement} container - Container com os campos
 * @returns {Object} Dados extraidos
 */
export function extractDadosFamiliares(container) {
  const data = {};
  DADOS_FAMILIARES_FIELDS.forEach(fieldName => {
    const input = container.querySelector(`[name="${fieldName}"]`);
    if (input) {
      data[fieldName] = input.value;
    }
  });
  return data;
}

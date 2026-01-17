/**
 * Dados Individuais - Componente de secao
 * Sistema de Minutas para Cartorio
 *
 * Template para a secao de dados individuais de pessoa natural
 */

import { createInput, createFieldGrid } from '../form-fields.js';
import { createSectionCard } from '../section-card.js';

/**
 * Configuracao padrao dos campos de dados individuais
 */
export const DADOS_INDIVIDUAIS_FIELDS = [
  { name: 'nome', label: 'Nome', placeholder: 'Nome completo' },
  { name: 'cpf', label: 'CPF', placeholder: '000.000.000-00' },
  { name: 'rg', label: 'RG', placeholder: '00.000.000' },
  { name: 'orgao_emissor_rg', label: 'Orgao Emissor do RG', placeholder: 'SSP' },
  { name: 'estado_emissor_rg', label: 'Estado Emissor do RG', placeholder: 'SP' },
  { name: 'data_emissao_rg', label: 'Data de Emissao do RG', placeholder: 'DD/MM/AAAA' },
  { name: 'nacionalidade', label: 'Nacionalidade', placeholder: 'BRASILEIRO(A)' },
  { name: 'profissao', label: 'Profissao', placeholder: 'Profissao' },
  { name: 'data_nascimento', label: 'Data de Nascimento', placeholder: 'DD/MM/AAAA' },
  { name: 'data_obito', label: 'Data do Obito', placeholder: 'DD/MM/AAAA' },
  { name: 'cnh', label: 'CNH', placeholder: '00000000000' },
  { name: 'orgao_emissor_cnh', label: 'Orgao Emissor da CNH', placeholder: 'DETRAN-SP' }
];

/**
 * Cria a secao de dados individuais
 * @param {Object} dados - Dados da pessoa
 * @returns {string} HTML da secao
 */
export function createDadosIndividuais(dados = {}) {
  const fieldsHtml = DADOS_INDIVIDUAIS_FIELDS.map(field =>
    createInput({
      ...field,
      value: dados[field.name] || ''
    })
  ).join('');

  return createSectionCard({
    title: 'Dados Individuais',
    content: fieldsHtml
  });
}

/**
 * Extrai os dados individuais de um formulario
 * @param {HTMLElement} container - Container com os campos
 * @returns {Object} Dados extraidos
 */
export function extractDadosIndividuais(container) {
  const data = {};
  DADOS_INDIVIDUAIS_FIELDS.forEach(field => {
    const input = container.querySelector(`[name="${field.name}"]`);
    if (input) {
      data[field.name] = input.value;
    }
  });
  return data;
}

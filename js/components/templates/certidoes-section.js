/**
 * Certidoes Section - Componente de secao
 * Sistema de Minutas para Cartorio
 *
 * Template para a secao de certidoes (CNDT e Certidao da Uniao)
 */

import { createInput, createFieldGrid } from '../form-fields.js';
import { getIcon } from '../icons.js';

/**
 * Configuracao dos campos de CNDT
 */
export const CNDT_FIELDS = [
  { name: 'numero_cndt', label: 'Numero da CNDT', placeholder: 'Numero' },
  { name: 'data_expedicao_cndt', label: 'Data de Expedicao da CNDT', placeholder: 'DD/MM/AAAA' },
  { name: 'hora_expedicao_cndt', label: 'Hora de Expedicao da CNDT', placeholder: 'HH:MM' }
];

/**
 * Configuracao dos campos de Certidao da Uniao
 */
export const CERTIDAO_UNIAO_FIELDS = [
  { name: 'certidao_uniao', label: 'Certidao da Uniao', placeholder: 'Tipo' },
  { name: 'data_emissao_certidao', label: 'Data de Emissao', placeholder: 'DD/MM/AAAA' },
  { name: 'hora_emissao_certidao', label: 'Hora de Emissao', placeholder: 'HH:MM' },
  { name: 'validade_certidao', label: 'Validade da Certidao', placeholder: 'DD/MM/AAAA' },
  { name: 'codigo_controle_certidao', label: 'Codigo de Controle', placeholder: 'Codigo' }
];

/**
 * Cria um card de certidao
 * @param {Object} config - Configuracao do card
 * @param {string} config.title - Titulo da certidao
 * @param {string} config.icon - Nome do icone (document ou documentText)
 * @param {string} config.content - Conteudo HTML
 * @returns {string} HTML do card
 */
export function createCertidaoCard({ title, icon = 'document', content }) {
  return `
    <div class="certidao-card">
      <h4 class="certidao-card-title">
        ${getIcon(icon, 16)}
        ${title}
      </h4>
      ${content}
    </div>
  `;
}

/**
 * Cria o card de CNDT
 * @param {Object} dados - Dados da CNDT
 * @returns {string} HTML do card
 */
export function createCNDTCard(dados = {}) {
  const content = CNDT_FIELDS.map(field =>
    createInput({
      ...field,
      value: dados[field.name] || ''
    })
  ).join('');

  return createCertidaoCard({
    title: 'CNDT',
    icon: 'document',
    content
  });
}

/**
 * Cria o card de Certidao da Uniao
 * @param {Object} dados - Dados da certidao
 * @returns {string} HTML do card
 */
export function createCertidaoUniaoCard(dados = {}) {
  const content = `
    ${createFieldGrid(2, `
      ${createInput({
        name: 'certidao_uniao',
        label: 'Certidao da Uniao',
        value: dados.certidao_uniao || '',
        placeholder: 'POSITIVA COM EFEITOS DE NEGATIVA'
      })}
      ${createInput({
        name: 'data_emissao_certidao',
        label: 'Data de Emissao',
        value: dados.data_emissao_certidao || '',
        placeholder: 'DD/MM/AAAA'
      })}
    `)}
    ${createFieldGrid(2, `
      ${createInput({
        name: 'hora_emissao_certidao',
        label: 'Hora de Emissao',
        value: dados.hora_emissao_certidao || '',
        placeholder: 'HH:MM'
      })}
      ${createInput({
        name: 'validade_certidao',
        label: 'Validade da Certidao',
        value: dados.validade_certidao || '',
        placeholder: 'DD/MM/AAAA'
      })}
    `)}
    ${createInput({
      name: 'codigo_controle_certidao',
      label: 'Codigo de Controle',
      value: dados.codigo_controle_certidao || '',
      placeholder: 'Codigo'
    })}
  `;

  return createCertidaoCard({
    title: 'Certidao da Uniao',
    icon: 'documentText',
    content
  });
}

/**
 * Cria a secao completa de certidoes
 * @param {Object} dados - Dados das certidoes
 * @returns {string} HTML da secao
 */
export function createCertidoesSection(dados = {}) {
  return `
    <div class="certidoes-section">
      ${createCNDTCard(dados)}
      ${createCertidaoUniaoCard(dados)}
    </div>
  `;
}

/**
 * Extrai os dados de certidoes de um formulario
 * @param {HTMLElement} container - Container com os campos
 * @returns {Object} Dados extraidos
 */
export function extractCertidoes(container) {
  const data = {};
  const allFields = [...CNDT_FIELDS, ...CERTIDAO_UNIAO_FIELDS];

  allFields.forEach(field => {
    const input = container.querySelector(`[name="${field.name}"]`);
    if (input) {
      data[field.name] = input.value;
    }
  });

  return data;
}

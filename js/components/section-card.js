/**
 * Section Card - Componente de card de secao
 * Sistema de Minutas para Cartorio
 *
 * Template reutilizavel para cards de secao com titulo e campos
 */

import { createInput, createSelect, createFieldGrid } from './form-fields.js';

/**
 * Cria um card de secao
 * @param {Object} config - Configuracao do card
 * @param {string} config.title - Titulo da secao
 * @param {string} config.content - Conteudo HTML interno
 * @param {string} config.className - Classes CSS adicionais
 * @returns {string} HTML do card
 */
export function createSectionCard({ title, content, className = '' }) {
  return `
    <div class="section-card ${className}">
      <h3 class="section-card-title">${title}</h3>
      ${content}
    </div>
  `;
}

/**
 * Cria um card de secao a partir de uma lista de campos
 * @param {Object} config - Configuracao do card
 * @param {string} config.title - Titulo da secao
 * @param {Array} config.fields - Array de configuracoes de campos
 * @param {string} config.className - Classes CSS adicionais
 * @returns {string} HTML do card
 */
export function createSectionCardFromFields({ title, fields, className = '' }) {
  const fieldsHtml = fields.map(field => {
    if (field.type === 'select') {
      return createSelect(field);
    }
    if (field.type === 'grid') {
      const gridContent = field.fields.map(f =>
        f.type === 'select' ? createSelect(f) : createInput(f)
      ).join('');
      return createFieldGrid(field.columns, gridContent);
    }
    return createInput(field);
  }).join('');

  return createSectionCard({ title, content: fieldsHtml, className });
}

/**
 * Cria uma coluna de section cards empilhados
 * @param {string} content - Conteudo HTML dos cards
 * @returns {string} HTML da coluna
 */
export function createSectionCardColumn(content) {
  return `<div class="section-card-column">${content}</div>`;
}

/**
 * Cria o layout de duas colunas para conferencia
 * @param {string} leftContent - Conteudo da coluna esquerda
 * @param {string} rightContent - Conteudo da coluna direita
 * @returns {string} HTML do layout
 */
export function createTwoColumnLayout(leftContent, rightContent) {
  return `
    <div class="conferencia-two-column-layout">
      ${createSectionCardColumn(leftContent)}
      ${createSectionCardColumn(rightContent)}
    </div>
  `;
}

/**
 * Contatos - Componente de secao
 * Sistema de Minutas para Cartorio
 *
 * Template para a secao de contatos (email e telefone)
 */

import { createInput, createFieldGrid } from '../form-fields.js';
import { createSectionCard } from '../section-card.js';

/**
 * Configuracao padrao dos campos de contatos
 */
export const CONTATOS_FIELDS = [
  { name: 'email', label: 'E-mail', placeholder: 'email@exemplo.com', type: 'email' },
  { name: 'telefone', label: 'Telefone', placeholder: '+55 (00) 00000-0000', type: 'tel' }
];

/**
 * Cria a secao de contatos
 * @param {Object} dados - Dados de contato
 * @returns {string} HTML da secao
 */
export function createContatos(dados = {}) {
  const content = createFieldGrid(2, `
    ${createInput({
      name: 'email',
      label: 'E-mail',
      value: dados.email || '',
      placeholder: 'email@exemplo.com',
      type: 'email'
    })}
    ${createInput({
      name: 'telefone',
      label: 'Telefone',
      value: dados.telefone || '',
      placeholder: '+55 (00) 00000-0000',
      type: 'tel'
    })}
  `);

  return createSectionCard({
    title: 'Contatos',
    content
  });
}

/**
 * Extrai os dados de contatos de um formulario
 * @param {HTMLElement} container - Container com os campos
 * @returns {Object} Dados extraidos
 */
export function extractContatos(container) {
  const data = {};
  CONTATOS_FIELDS.forEach(field => {
    const input = container.querySelector(`[name="${field.name}"]`);
    if (input) {
      data[field.name] = input.value;
    }
  });
  return data;
}

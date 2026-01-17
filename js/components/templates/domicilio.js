/**
 * Domicilio - Componente de secao
 * Sistema de Minutas para Cartorio
 *
 * Template para a secao de domicilio/endereco
 */

import { createInput, createFieldGrid } from '../form-fields.js';
import { createSectionCard } from '../section-card.js';

/**
 * Configuracao padrao dos campos de domicilio
 */
export const DOMICILIO_FIELDS = [
  { name: 'logradouro', label: 'Logradouro', placeholder: 'Rua, Avenida...' },
  { name: 'numero', label: 'Numero', placeholder: 'N' },
  { name: 'complemento', label: 'Complemento', placeholder: 'Apto, Sala...' },
  { name: 'bairro', label: 'Bairro', placeholder: 'Bairro' },
  { name: 'cidade', label: 'Cidade', placeholder: 'Cidade' },
  { name: 'estado', label: 'Estado', placeholder: 'UF' },
  { name: 'cep', label: 'CEP', placeholder: '00000-000' }
];

/**
 * Cria a secao de domicilio
 * @param {Object} dados - Dados de endereco
 * @returns {string} HTML da secao
 */
export function createDomicilio(dados = {}) {
  const content = `
    ${createFieldGrid(2, `
      ${createInput({
        name: 'logradouro',
        label: 'Logradouro',
        value: dados.logradouro || '',
        placeholder: 'Rua, Avenida...'
      })}
      ${createInput({
        name: 'numero',
        label: 'Numero',
        value: dados.numero || '',
        placeholder: 'N'
      })}
    `)}
    ${createFieldGrid(2, `
      ${createInput({
        name: 'complemento',
        label: 'Complemento',
        value: dados.complemento || '',
        placeholder: 'Apto, Sala...'
      })}
      ${createInput({
        name: 'bairro',
        label: 'Bairro',
        value: dados.bairro || '',
        placeholder: 'Bairro'
      })}
    `)}
    ${createFieldGrid(2, `
      ${createInput({
        name: 'cidade',
        label: 'Cidade',
        value: dados.cidade || '',
        placeholder: 'Cidade'
      })}
      ${createInput({
        name: 'estado',
        label: 'Estado',
        value: dados.estado || '',
        placeholder: 'UF'
      })}
    `)}
    ${createInput({
      name: 'cep',
      label: 'CEP',
      value: dados.cep || '',
      placeholder: '00000-000'
    })}
  `;

  return createSectionCard({
    title: 'Domicilio',
    content
  });
}

/**
 * Extrai os dados de domicilio de um formulario
 * @param {HTMLElement} container - Container com os campos
 * @returns {Object} Dados extraidos
 */
export function extractDomicilio(container) {
  const data = {};
  DOMICILIO_FIELDS.forEach(field => {
    const input = container.querySelector(`[name="${field.name}"]`);
    if (input) {
      data[field.name] = input.value;
    }
  });
  return data;
}

/**
 * Pessoa Natural - Componente de composicao
 * Sistema de Minutas para Cartorio
 *
 * Template completo para a aba de pessoa natural nas paginas de conferencia
 * Compoe todos os sub-componentes em uma estrutura coesa
 */

import { createTwoColumnLayout, createSectionCardColumn } from '../section-card.js';
import { createDadosIndividuais, extractDadosIndividuais } from './dados-individuais.js';
import { createDadosFamiliares, extractDadosFamiliares } from './dados-familiares.js';
import { createDomicilio, extractDomicilio } from './domicilio.js';
import { createContatos, extractContatos } from './contatos.js';
import { createCertidoesSection, extractCertidoes } from './certidoes-section.js';
import { getIcon } from '../icons.js';

/**
 * Cria o botao de adicionar pessoa
 * @param {string} tipo - 'outorgante' ou 'outorgado'
 * @returns {string} HTML do botao
 */
export function createAddPersonButton(tipo) {
  const label = tipo === 'outorgante' ? 'outorgante' : 'outorgado';

  return `
    <button class="add-person-btn" style="margin-top: var(--space-5);">
      ${getIcon('personAdd', 18)}
      Adicionar outro ${label} (Pessoa Natural)
    </button>
  `;
}

/**
 * Cria a estrutura completa da aba de pessoa natural
 * @param {Object} config - Configuracao
 * @param {Object} config.dados - Dados da pessoa (opcional, para pre-preenchimento)
 * @param {string} config.tipo - 'outorgante' ou 'outorgado'
 * @returns {string} HTML completo da aba
 */
export function createPessoaNaturalTab({ dados = {}, tipo = 'outorgante' }) {
  // Coluna esquerda: Dados Individuais
  const leftColumn = createDadosIndividuais(dados);

  // Coluna direita: Dados Familiares + Domicilio + Contatos
  const rightColumn = `
    ${createDadosFamiliares(dados)}
    ${createDomicilio(dados)}
    ${createContatos(dados)}
  `;

  // Layout de duas colunas
  const twoColumnLayout = createTwoColumnLayout(leftColumn, rightColumn);

  // Secao de certidoes
  const certidoesSection = createCertidoesSection(dados);

  // Botao de adicionar
  const addButton = createAddPersonButton(tipo);

  return `
    ${twoColumnLayout}
    ${certidoesSection}
    ${addButton}
  `;
}

/**
 * Renderiza a aba de pessoa natural em um container
 * @param {HTMLElement} container - Elemento container
 * @param {Object} config - Configuracao
 */
export function renderPessoaNaturalTab(container, config = {}) {
  if (!container) {
    console.error('Container not found for pessoa natural tab');
    return;
  }

  container.innerHTML = createPessoaNaturalTab(config);
}

/**
 * Extrai todos os dados de pessoa natural de um formulario
 * @param {HTMLElement} container - Container com os campos
 * @returns {Object} Todos os dados extraidos
 */
export function extractPessoaNatural(container) {
  return {
    ...extractDadosIndividuais(container),
    ...extractDadosFamiliares(container),
    ...extractDomicilio(container),
    ...extractContatos(container),
    ...extractCertidoes(container)
  };
}

/**
 * Form Fields - Componentes de campos de formulario
 * Sistema de Minutas para Cartorio
 *
 * Templates reutilizaveis para campos de formulario
 */

/**
 * Cria um campo de input de texto
 * @param {Object} config - Configuracao do campo
 * @param {string} config.label - Label do campo
 * @param {string} config.name - Nome/ID do campo
 * @param {string} config.value - Valor inicial
 * @param {string} config.placeholder - Placeholder
 * @param {string} config.type - Tipo do input (text, email, tel, etc)
 * @param {boolean} config.required - Se o campo e obrigatorio
 * @param {string} config.className - Classes CSS adicionais
 * @returns {string} HTML do campo
 */
export function createInput({
  label,
  name,
  value = '',
  placeholder = '',
  type = 'text',
  required = false,
  className = ''
}) {
  const requiredClass = required ? 'form-label-required' : '';

  return `
    <div class="form-group ${className}">
      <label class="form-label ${requiredClass}">${label}</label>
      <input
        type="${type}"
        class="form-input"
        name="${name}"
        value="${escapeHtml(value)}"
        placeholder="${placeholder}"
        ${required ? 'required' : ''}
      >
    </div>
  `;
}

/**
 * Cria um campo de select
 * @param {Object} config - Configuracao do campo
 * @param {string} config.label - Label do campo
 * @param {string} config.name - Nome/ID do campo
 * @param {string} config.value - Valor selecionado
 * @param {Array} config.options - Array de opcoes [{value, label}]
 * @param {string} config.trigger - Data-trigger para campos condicionais
 * @param {boolean} config.required - Se o campo e obrigatorio
 * @param {string} config.className - Classes CSS adicionais
 * @returns {string} HTML do campo
 */
export function createSelect({
  label,
  name,
  value = '',
  options = [],
  trigger = '',
  required = false,
  className = ''
}) {
  const requiredClass = required ? 'form-label-required' : '';
  const triggerAttr = trigger ? `data-trigger="${trigger}"` : '';

  const optionsHtml = options.map(opt => {
    const selected = opt.value === value ? 'selected' : '';
    return `<option value="${opt.value}" ${selected}>${opt.label}</option>`;
  }).join('');

  return `
    <div class="form-group ${className}">
      <label class="form-label ${requiredClass}">${label}</label>
      <select class="form-select" name="${name}" ${triggerAttr} ${required ? 'required' : ''}>
        <option value="">Selecione...</option>
        ${optionsHtml}
      </select>
    </div>
  `;
}

/**
 * Cria um grid de campos
 * @param {number} columns - Numero de colunas (2, 3 ou 4)
 * @param {string} content - Conteudo HTML dos campos
 * @returns {string} HTML do grid
 */
export function createFieldGrid(columns, content) {
  return `<div class="field-grid field-grid-${columns}">${content}</div>`;
}

/**
 * Cria um grupo de campos condicionais
 * @param {Object} config - Configuracao
 * @param {string} config.fieldGroup - Nome do grupo de campos
 * @param {boolean} config.visible - Se esta visivel inicialmente
 * @param {string} config.content - Conteudo HTML interno
 * @returns {string} HTML do grupo condicional
 */
export function createConditionalFields({ fieldGroup, visible = false, content }) {
  return `
    <div class="conditional-fields" data-field-group="${fieldGroup}" data-visible="${visible}">
      ${content}
    </div>
  `;
}

/**
 * Cria um alerta informativo
 * @param {Object} config - Configuracao
 * @param {string} config.type - Tipo do alerta (info, warning, success, error)
 * @param {string} config.dataInfo - Identificador do alerta para controle de visibilidade
 * @param {boolean} config.visible - Se esta visivel inicialmente
 * @param {string} config.content - Conteudo HTML do alerta
 * @returns {string} HTML do alerta
 */
export function createAlert({ type = 'info', dataInfo = '', visible = false, content }) {
  const dataAttrs = dataInfo ? `data-info="${dataInfo}" data-visible="${visible}"` : '';

  return `
    <div class="alert alert-${type} ${dataInfo ? 'alert-regime-bens' : ''}" ${dataAttrs}>
      ${content}
    </div>
  `;
}

/**
 * Escapa caracteres HTML para prevenir XSS
 * @param {string} text - Texto a ser escapado
 * @returns {string} Texto escapado
 */
export function escapeHtml(text) {
  if (text === null || text === undefined) return '';

  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Opcoes padrao para estado civil
 */
export const ESTADO_CIVIL_OPTIONS = [
  { value: 'solteiro', label: 'Solteiro(a)' },
  { value: 'casado', label: 'Casado(a)' },
  { value: 'uniao_estavel', label: 'Uniao Estavel' },
  { value: 'divorciado', label: 'Divorciado(a)' },
  { value: 'separado', label: 'Separado(a) Judicialmente' },
  { value: 'viuvo', label: 'Viuvo(a)' }
];

/**
 * Opcoes padrao para regime de bens
 */
export const REGIME_BENS_OPTIONS = [
  { value: 'comunhao_parcial', label: 'Comunhao Parcial de Bens' },
  { value: 'comunhao_universal', label: 'Comunhao Universal de Bens' },
  { value: 'separacao_total', label: 'Separacao Total de Bens' },
  { value: 'participacao_final', label: 'Participacao Final nos Aquestos' }
];

/**
 * Opcoes de regime de bens para uniao estavel (sem participacao final)
 */
export const REGIME_BENS_UE_OPTIONS = [
  { value: 'comunhao_parcial', label: 'Comunhao Parcial de Bens' },
  { value: 'comunhao_universal', label: 'Comunhao Universal de Bens' },
  { value: 'separacao_total', label: 'Separacao Total de Bens' }
];

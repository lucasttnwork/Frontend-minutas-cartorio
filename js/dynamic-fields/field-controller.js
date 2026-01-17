/**
 * MinutasPro - Controlador de Campos Dinamicos
 * @module dynamic-fields/field-controller
 */

import { FIELD_RULES, getRulesByCategory, getRule } from './field-rules.js';

/**
 * Controlador de visibilidade e estado de campos
 */
class FieldController {
  /**
   * @param {HTMLElement} container - Container do formulario
   * @param {string} categoria - Categoria de regras ('pessoa_natural', 'pessoa_juridica', 'imovel', 'negocio')
   */
  constructor(container, categoria = null) {
    this.container = container;
    this.categoria = categoria;
    this.watchers = new Map();
    this.initialized = false;
  }

  /**
   * Inicializa os watchers para todos os campos trigger
   */
  init() {
    if (this.initialized) return;

    const categoriasParaUsar = this.categoria
      ? [this.categoria]
      : Object.keys(FIELD_RULES);

    categoriasParaUsar.forEach((cat) => {
      const regras = getRulesByCategory(cat);

      Object.entries(regras).forEach(([nome, regra]) => {
        this.setupTrigger(regra, cat, nome);
      });
    });

    // Aplica estado inicial
    this.applyInitialState();

    this.initialized = true;
    console.log('FieldController inicializado');
  }

  /**
   * Configura um trigger de campo
   * @param {object} regra - Regra do campo
   * @param {string} categoria - Categoria da regra
   * @param {string} nome - Nome do campo
   */
  setupTrigger(regra, categoria, nome) {
    const triggerSelector = regra.trigger_field;
    if (!triggerSelector) return;

    const triggers = this.container.querySelectorAll(triggerSelector);

    triggers.forEach((trigger) => {
      const handler = (event) => {
        this.handleTriggerChange(trigger, regra, categoria, nome);
      };

      // Eventos baseados no tipo de input
      const eventos = trigger.type === 'checkbox' ? ['change'] : ['change', 'input'];

      eventos.forEach((evento) => {
        trigger.addEventListener(evento, handler);
      });

      // Armazena para cleanup
      this.watchers.set(trigger, { handler, eventos });
    });
  }

  /**
   * Manipula mudanca em um campo trigger
   * @param {HTMLElement} trigger - Elemento trigger
   * @param {object} regra - Regra aplicavel
   * @param {string} categoria - Categoria
   * @param {string} nome - Nome do campo
   */
  handleTriggerChange(trigger, regra, categoria, nome) {
    const value = trigger.type === 'checkbox' ? trigger.checked : trigger.value;

    regra.rules.forEach((rule) => {
      if (this.checkCondition(rule.condition, value, trigger)) {
        this.applyRule(rule);
      }
    });
  }

  /**
   * Verifica se uma condicao e atendida
   * @param {object} condition - Condicao a verificar
   * @param {any} value - Valor atual
   * @param {HTMLElement} trigger - Elemento trigger
   * @returns {boolean} True se condicao atendida
   */
  checkCondition(condition, value, trigger) {
    // Condicao por valor unico
    if (condition.value !== undefined) {
      return value === condition.value;
    }

    // Condicao por multiplos valores
    if (condition.values !== undefined) {
      return condition.values.includes(value);
    }

    // Condicao por checkbox
    if (condition.checked !== undefined) {
      return trigger.type === 'checkbox' && trigger.checked === condition.checked;
    }

    return false;
  }

  /**
   * Aplica uma regra
   * @param {object} rule - Regra a aplicar
   */
  applyRule(rule) {
    // Mostrar elementos
    if (rule.show) {
      rule.show.forEach((selector) => this.showField(selector));
    }

    // Ocultar elementos
    if (rule.hide) {
      rule.hide.forEach((selector) => this.hideField(selector));
    }

    // Definir campos obrigatorios
    if (rule.required) {
      rule.required.forEach((fieldName) => this.setRequired(fieldName, true));
    }

    // Definir campos opcionais
    if (rule.optional) {
      rule.optional.forEach((fieldName) => this.setRequired(fieldName, false));
    }

    // Limpar campos
    if (rule.clear) {
      rule.clear.forEach((fieldName) => this.clearField(fieldName));
    }

    // Limpar array
    if (rule.clear_array) {
      this.clearArray(rule.clear_array);
    }

    // Definir labels
    if (rule.set_label) {
      Object.entries(rule.set_label).forEach(([selector, label]) => {
        this.setLabel(selector, label);
      });
    }

    // Definir atributos
    if (rule.set_attribute) {
      Object.entries(rule.set_attribute).forEach(([selector, attrs]) => {
        this.setAttributes(selector, attrs);
      });
    }

    // Definir valores padrao
    if (rule.set_default) {
      Object.entries(rule.set_default).forEach(([fieldName, value]) => {
        this.setDefaultValue(fieldName, value);
      });
    }
  }

  /**
   * Mostra um campo ou grupo
   * @param {string} selector - Seletor CSS
   */
  showField(selector) {
    const elements = this.container.querySelectorAll(selector);

    elements.forEach((el) => {
      el.setAttribute('data-visible', 'true');
      el.classList.remove('field-hidden');
      el.classList.add('field-visible');
      el.removeAttribute('hidden');

      // Atualiza ARIA
      el.setAttribute('aria-hidden', 'false');

      // Habilita inputs dentro
      const inputs = el.querySelectorAll('input, select, textarea');
      inputs.forEach((input) => {
        input.removeAttribute('disabled');
        input.removeAttribute('tabindex');
      });
    });
  }

  /**
   * Oculta um campo ou grupo
   * @param {string} selector - Seletor CSS
   */
  hideField(selector) {
    const elements = this.container.querySelectorAll(selector);

    elements.forEach((el) => {
      el.setAttribute('data-visible', 'false');
      el.classList.remove('field-visible');
      el.classList.add('field-hidden');

      // Atualiza ARIA
      el.setAttribute('aria-hidden', 'true');

      // Desabilita inputs dentro (opcional, para evitar envio de dados)
      const inputs = el.querySelectorAll('input, select, textarea');
      inputs.forEach((input) => {
        input.setAttribute('tabindex', '-1');
      });
    });
  }

  /**
   * Define se um campo e obrigatorio
   * @param {string} fieldName - Nome do campo
   * @param {boolean} required - Se e obrigatorio
   */
  setRequired(fieldName, required) {
    const field = this.container.querySelector(`[name="${fieldName}"]`);
    if (!field) return;

    if (required) {
      field.setAttribute('required', 'required');
      field.setAttribute('data-required', 'true');
    } else {
      field.removeAttribute('required');
      field.setAttribute('data-required', 'false');
    }

    // Atualiza label
    const label = this.container.querySelector(`label[for="${field.id}"]`);
    if (label) {
      label.setAttribute('data-required', required ? 'true' : 'false');
    }
  }

  /**
   * Limpa o valor de um campo
   * @param {string} fieldName - Nome do campo
   */
  clearField(fieldName) {
    const field = this.container.querySelector(`[name="${fieldName}"]`);
    if (!field) return;

    if (field.type === 'checkbox') {
      field.checked = false;
    } else if (field.type === 'radio') {
      const radios = this.container.querySelectorAll(`[name="${fieldName}"]`);
      radios.forEach((radio) => (radio.checked = false));
    } else {
      field.value = '';
    }

    // Dispara evento de change para atualizar outros dependentes
    field.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /**
   * Limpa um array (para campos dinamicos como onus)
   * @param {string} arrayName - Nome do array
   */
  clearArray(arrayName) {
    const container = this.container.querySelector(`[data-array="${arrayName}"]`);
    if (container) {
      container.innerHTML = '';
    }
  }

  /**
   * Define o texto de um label
   * @param {string} selector - Seletor do label
   * @param {string} text - Novo texto
   */
  setLabel(selector, text) {
    const labels = this.container.querySelectorAll(selector);
    labels.forEach((label) => {
      label.textContent = text;
    });
  }

  /**
   * Define atributos em elementos
   * @param {string} selector - Seletor CSS
   * @param {object} attrs - Atributos a definir
   */
  setAttributes(selector, attrs) {
    const elements = this.container.querySelectorAll(selector);
    elements.forEach((el) => {
      Object.entries(attrs).forEach(([attr, value]) => {
        if (attr === 'value' && el.tagName === 'INPUT') {
          el.value = value;
        } else {
          el.setAttribute(attr, value);
        }
      });
    });
  }

  /**
   * Define valor padrao de um campo
   * @param {string} fieldName - Nome do campo
   * @param {any} value - Valor padrao
   */
  setDefaultValue(fieldName, value) {
    const field = this.container.querySelector(`[name="${fieldName}"]`);
    if (!field || field.value) return; // Nao sobrescreve se ja tem valor

    field.value = value;
  }

  /**
   * Aplica estado inicial baseado nos valores atuais dos campos
   */
  applyInitialState() {
    const categoriasParaUsar = this.categoria
      ? [this.categoria]
      : Object.keys(FIELD_RULES);

    categoriasParaUsar.forEach((cat) => {
      const regras = getRulesByCategory(cat);

      Object.entries(regras).forEach(([nome, regra]) => {
        const triggers = this.container.querySelectorAll(regra.trigger_field);

        triggers.forEach((trigger) => {
          // Dispara a logica para o valor atual
          this.handleTriggerChange(trigger, regra, cat, nome);
        });
      });
    });
  }

  /**
   * Reaplica todas as regras
   */
  refresh() {
    this.applyInitialState();
  }

  /**
   * Destroi watchers e limpa recursos
   */
  destroy() {
    this.watchers.forEach(({ handler, eventos }, trigger) => {
      eventos.forEach((evento) => {
        trigger.removeEventListener(evento, handler);
      });
    });

    this.watchers.clear();
    this.initialized = false;
    console.log('FieldController destruido');
  }

  /**
   * Verifica se um campo esta visivel
   * @param {string} selector - Seletor do campo
   * @returns {boolean} True se visivel
   */
  isFieldVisible(selector) {
    const element = this.container.querySelector(selector);
    if (!element) return false;

    return element.getAttribute('data-visible') !== 'false';
  }

  /**
   * Obtem todos os campos visiveis e obrigatorios
   * @returns {array} Lista de campos
   */
  getVisibleRequiredFields() {
    const fields = [];

    this.container.querySelectorAll('[data-required="true"]').forEach((field) => {
      const group = field.closest('[data-field-group]') || field.closest('.conditional-fields');

      if (!group || group.getAttribute('data-visible') !== 'false') {
        fields.push(field);
      }
    });

    return fields;
  }

  /**
   * Valida todos os campos visiveis obrigatorios
   * @returns {object} Resultado da validacao {valid, errors}
   */
  validateVisibleRequired() {
    const fields = this.getVisibleRequiredFields();
    const errors = [];

    fields.forEach((field) => {
      const value = field.type === 'checkbox' ? field.checked : field.value;

      if (!value || (typeof value === 'string' && !value.trim())) {
        const label =
          this.container.querySelector(`label[for="${field.id}"]`)?.textContent ||
          field.name ||
          'Campo';

        errors.push({
          field: field.name,
          message: `${label.replace(':', '')} e obrigatorio`
        });
      }
    });

    return {
      valid: errors.length === 0,
      errors
    };
  }
}

// Exportar para uso global
window.FieldController = FieldController;

// Export ES6
export { FieldController };

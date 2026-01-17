/**
 * MinutasPro - Observer de Mudancas em Campos
 * @module dynamic-fields/field-watcher
 */

/**
 * Classe para observar mudancas em campos de formulario
 */
class FieldWatcher {
  constructor() {
    this.observers = new Map();
    this.debounceTimers = new Map();
    this.mutationObserver = null;
  }

  /**
   * Registra um observer para um campo
   * @param {string} fieldSelector - Seletor CSS do campo
   * @param {function} callback - Funcao a chamar quando mudar
   * @param {object} options - Opcoes de configuracao
   * @returns {string} ID do observer
   */
  watch(fieldSelector, callback, options = {}) {
    const {
      debounce = 300,
      events = ['change', 'input'],
      container = document,
      immediate = false
    } = options;

    const observerId = this.generateId();
    const fields = container.querySelectorAll(fieldSelector);

    const observers = [];

    fields.forEach((field) => {
      const handler = (event) => {
        this.handleFieldChange(observerId, field, callback, debounce, event);
      };

      events.forEach((eventType) => {
        field.addEventListener(eventType, handler);
      });

      observers.push({ field, handler, events });

      // Executa imediatamente se solicitado
      if (immediate) {
        this.handleFieldChange(observerId, field, callback, 0, null);
      }
    });

    this.observers.set(observerId, {
      selector: fieldSelector,
      callback,
      options,
      observers
    });

    return observerId;
  }

  /**
   * Manipula mudanca em um campo
   * @param {string} observerId - ID do observer
   * @param {HTMLElement} field - Campo que mudou
   * @param {function} callback - Callback a executar
   * @param {number} debounce - Tempo de debounce
   * @param {Event} event - Evento original
   */
  handleFieldChange(observerId, field, callback, debounce, event) {
    // Limpa timer anterior
    const existingTimer = this.debounceTimers.get(observerId);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    if (debounce > 0) {
      // Com debounce
      const timer = setTimeout(() => {
        this.executeCallback(callback, field, event);
        this.debounceTimers.delete(observerId);
      }, debounce);

      this.debounceTimers.set(observerId, timer);
    } else {
      // Sem debounce
      this.executeCallback(callback, field, event);
    }
  }

  /**
   * Executa callback com tratamento de erro
   * @param {function} callback - Callback
   * @param {HTMLElement} field - Campo
   * @param {Event} event - Evento
   */
  executeCallback(callback, field, event) {
    try {
      const value = this.getFieldValue(field);
      callback({
        field,
        value,
        event,
        name: field.name,
        type: field.type
      });
    } catch (error) {
      console.error('Erro ao executar callback do FieldWatcher:', error);
    }
  }

  /**
   * Obtem valor de um campo
   * @param {HTMLElement} field - Campo
   * @returns {any} Valor do campo
   */
  getFieldValue(field) {
    if (field.type === 'checkbox') {
      return field.checked;
    } else if (field.type === 'radio') {
      const form = field.closest('form') || document;
      const checked = form.querySelector(`[name="${field.name}"]:checked`);
      return checked ? checked.value : null;
    } else if (field.tagName === 'SELECT' && field.multiple) {
      return Array.from(field.selectedOptions).map((opt) => opt.value);
    } else {
      return field.value;
    }
  }

  /**
   * Remove um observer
   * @param {string} observerId - ID do observer
   */
  unwatch(observerId) {
    const observerData = this.observers.get(observerId);
    if (!observerData) return;

    observerData.observers.forEach(({ field, handler, events }) => {
      events.forEach((eventType) => {
        field.removeEventListener(eventType, handler);
      });
    });

    // Limpa timer de debounce
    const timer = this.debounceTimers.get(observerId);
    if (timer) {
      clearTimeout(timer);
      this.debounceTimers.delete(observerId);
    }

    this.observers.delete(observerId);
  }

  /**
   * Notifica observers manualmente
   * @param {string} fieldSelector - Seletor do campo
   * @param {any} value - Valor a notificar (opcional)
   */
  notify(fieldSelector, value = undefined) {
    this.observers.forEach((observerData, observerId) => {
      if (observerData.selector === fieldSelector) {
        observerData.observers.forEach(({ field }) => {
          const fieldValue = value !== undefined ? value : this.getFieldValue(field);
          this.executeCallback(observerData.callback, field, null);
        });
      }
    });
  }

  /**
   * Observa mudancas no DOM para campos adicionados dinamicamente
   * @param {HTMLElement} container - Container a observar
   * @param {string} fieldSelector - Seletor de campos
   * @param {function} callback - Callback
   * @param {object} options - Opcoes
   */
  watchDynamic(container, fieldSelector, callback, options = {}) {
    // Observer para campos existentes
    this.watch(fieldSelector, callback, { ...options, container });

    // MutationObserver para campos novos
    this.mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            // Verifica se o node adicionado corresponde ao seletor
            if (node.matches && node.matches(fieldSelector)) {
              this.watch(fieldSelector, callback, { ...options, container: node.parentElement });
            }

            // Verifica filhos do node
            const children = node.querySelectorAll ? node.querySelectorAll(fieldSelector) : [];
            if (children.length > 0) {
              this.watch(fieldSelector, callback, { ...options, container: node });
            }
          }
        });
      });
    });

    this.mutationObserver.observe(container, {
      childList: true,
      subtree: true
    });
  }

  /**
   * Observa multiplos campos com um unico callback
   * @param {array} fieldSelectors - Lista de seletores
   * @param {function} callback - Callback
   * @param {object} options - Opcoes
   * @returns {array} Lista de IDs dos observers
   */
  watchMany(fieldSelectors, callback, options = {}) {
    return fieldSelectors.map((selector) => this.watch(selector, callback, options));
  }

  /**
   * Observa um formulario inteiro
   * @param {HTMLFormElement} form - Formulario
   * @param {function} callback - Callback chamado quando qualquer campo muda
   * @param {object} options - Opcoes
   * @returns {string} ID do observer
   */
  watchForm(form, callback, options = {}) {
    const observerId = this.generateId();
    const fields = form.querySelectorAll('input, select, textarea');

    const observers = [];

    fields.forEach((field) => {
      const handler = (event) => {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        callback({
          field,
          value: this.getFieldValue(field),
          formData: data,
          event
        });
      };

      const events = options.events || ['change', 'input'];

      events.forEach((eventType) => {
        field.addEventListener(eventType, handler);
      });

      observers.push({ field, handler, events });
    });

    this.observers.set(observerId, {
      selector: 'form',
      callback,
      options,
      observers
    });

    return observerId;
  }

  /**
   * Destroi todos os observers
   */
  destroy() {
    // Remove todos os observers de campos
    this.observers.forEach((_, observerId) => {
      this.unwatch(observerId);
    });

    // Para MutationObserver
    if (this.mutationObserver) {
      this.mutationObserver.disconnect();
      this.mutationObserver = null;
    }

    // Limpa timers
    this.debounceTimers.forEach((timer) => clearTimeout(timer));
    this.debounceTimers.clear();

    console.log('FieldWatcher destruido');
  }

  /**
   * Gera ID unico para observer
   * @returns {string} ID unico
   */
  generateId() {
    return `observer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Lista todos os observers ativos
   * @returns {array} Lista de observers
   */
  listObservers() {
    const list = [];
    this.observers.forEach((data, id) => {
      list.push({
        id,
        selector: data.selector,
        fieldsCount: data.observers.length
      });
    });
    return list;
  }
}

/**
 * Instancia singleton para uso global
 */
const globalWatcher = new FieldWatcher();

// Exportar para uso global
window.FieldWatcher = FieldWatcher;
window.globalFieldWatcher = globalWatcher;

// Export ES6
export { FieldWatcher, globalWatcher, globalWatcher as globalFieldWatcher };

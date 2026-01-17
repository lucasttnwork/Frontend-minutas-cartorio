/**
 * MinutasPro - Sincronizacao de Dados Form <-> IndexedDB
 * @module data-sync
 */

import { OrdensRepository } from './database/ordens-repository.js';
import { PessoasRepository } from './database/pessoas-repository.js';
import { ImoveisRepository } from './database/imoveis-repository.js';
import { NegociosRepository } from './database/negocios-repository.js';
import { DocumentosRepository } from './database/documentos-repository.js';

/**
 * Classe para sincronizar formularios com IndexedDB
 */
class DataSync {
  /**
   * @param {number} ordemId - ID da ordem de servico
   * @param {HTMLElement} formContainer - Container do formulario
   */
  constructor(ordemId, formContainer) {
    this.ordemId = ordemId;
    this.form = formContainer;
    this.autoSaveInterval = null;
    this.lastSaveTime = null;
    this.isDirty = false;
    this.saveCallbacks = [];
  }

  /**
   * Carrega dados do banco para o formulario
   * @param {string} entityType - Tipo da entidade ('outorgante', 'outorgado', 'imovel', 'negocio')
   * @param {number} entityId - ID da entidade (opcional para negocio)
   * @returns {Promise<object>} Dados carregados
   */
  async loadFromDatabase(entityType, entityId = null) {
    let data = null;

    switch (entityType) {
      case 'outorgante':
        data = await PessoasRepository.buscarPorId('outorgante', entityId);
        break;
      case 'outorgado':
        data = await PessoasRepository.buscarPorId('outorgado', entityId);
        break;
      case 'imovel':
        data = await ImoveisRepository.buscarPorId(entityId);
        break;
      case 'negocio':
        data = await NegociosRepository.obterNegocio(this.ordemId);
        break;
      case 'ordem':
        data = await OrdensRepository.buscarPorId(this.ordemId);
        break;
      default:
        console.warn(`Tipo de entidade desconhecido: ${entityType}`);
        return null;
    }

    if (data) {
      this.populateForm(data);
    }

    return data;
  }

  /**
   * Popula o formulario com dados
   * @param {object} data - Dados a popular
   */
  populateForm(data) {
    if (!data || !this.form) return;

    Object.entries(data).forEach(([key, value]) => {
      const field = this.form.querySelector(`[name="${key}"]`);
      if (!field) return;

      if (field.type === 'checkbox') {
        field.checked = Boolean(value);
      } else if (field.type === 'radio') {
        const radio = this.form.querySelector(`[name="${key}"][value="${value}"]`);
        if (radio) radio.checked = true;
      } else if (field.tagName === 'SELECT') {
        field.value = value || '';
      } else {
        field.value = value || '';
      }

      // Dispara evento change para ativar campos dinamicos
      field.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  /**
   * Coleta dados do formulario
   * @returns {object} Dados do formulario
   */
  collectFormData() {
    const data = {};

    // Verifica se this.form e um HTMLFormElement
    if (this.form instanceof HTMLFormElement) {
      // Usa FormData para elementos <form>
      const formData = new FormData(this.form);
      formData.forEach((value, key) => {
        const field = this.form.querySelector(`[name="${key}"]`);
        if (field && field.type === 'checkbox') {
          data[key] = field.checked;
        } else {
          data[key] = value;
        }
      });
    } else {
      // Coleta manualmente para containers que nao sao <form>
      const inputs = this.form.querySelectorAll('input, select, textarea');
      inputs.forEach((field) => {
        const name = field.name || field.id;
        if (!name) return;

        if (field.type === 'checkbox') {
          data[name] = field.checked;
        } else if (field.type === 'radio') {
          if (field.checked) {
            data[name] = field.value;
          }
        } else {
          data[name] = field.value || '';
        }
      });
    }

    // Coleta checkboxes nao marcados
    this.form.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
      const name = checkbox.name || checkbox.id;
      if (name && !data.hasOwnProperty(name)) {
        data[name] = false;
      }
    });

    return data;
  }

  /**
   * Salva dados do formulario no banco
   * @param {string} entityType - Tipo da entidade
   * @param {number} entityId - ID da entidade (null para criar novo)
   * @returns {Promise<object>} Entidade salva
   */
  async saveToDatabase(entityType, entityId = null) {
    const data = this.collectFormData();
    let result = null;

    try {
      switch (entityType) {
        case 'outorgante':
          if (entityId) {
            await PessoasRepository.atualizarPessoa('outorgante', entityId, data);
            result = { ...data, id: entityId };
          } else {
            result = await PessoasRepository.adicionarOutorgante(this.ordemId, data);
          }
          break;

        case 'outorgado':
          if (entityId) {
            await PessoasRepository.atualizarPessoa('outorgado', entityId, data);
            result = { ...data, id: entityId };
          } else {
            result = await PessoasRepository.adicionarOutorgado(this.ordemId, data);
          }
          break;

        case 'imovel':
          if (entityId) {
            await ImoveisRepository.atualizarImovel(entityId, data);
            result = { ...data, id: entityId };
          } else {
            result = await ImoveisRepository.adicionarImovel(this.ordemId, data);
          }
          break;

        case 'negocio':
          result = await NegociosRepository.criarOuAtualizarNegocio(this.ordemId, data);
          break;

        case 'ordem':
          await OrdensRepository.atualizar(this.ordemId, data);
          result = { ...data, id: this.ordemId };
          break;
      }

      this.isDirty = false;
      this.lastSaveTime = new Date();

      // Notifica callbacks
      this.saveCallbacks.forEach((cb) => cb(result, entityType));

      console.log(`Dados salvos: ${entityType} ${entityId || 'novo'}`);
      return result;
    } catch (error) {
      console.error(`Erro ao salvar ${entityType}:`, error);
      throw error;
    }
  }

  /**
   * Inicia auto-save periodico
   * @param {number} intervalMs - Intervalo em milissegundos (padrao 30000 = 30s)
   * @param {string} entityType - Tipo da entidade
   * @param {number} entityId - ID da entidade
   */
  startAutoSave(intervalMs = 30000, entityType, entityId = null) {
    // Para auto-save anterior se existir
    this.stopAutoSave();

    // Marca formulario como dirty quando mudar
    this.form.addEventListener('input', () => {
      this.isDirty = true;
    });

    this.form.addEventListener('change', () => {
      this.isDirty = true;
    });

    // Inicia intervalo
    this.autoSaveInterval = setInterval(async () => {
      if (this.isDirty) {
        try {
          await this.saveToDatabase(entityType, entityId);
          this.showAutoSaveIndicator('Salvo automaticamente');
        } catch (error) {
          this.showAutoSaveIndicator('Erro ao salvar', true);
        }
      }
    }, intervalMs);

    console.log(`Auto-save iniciado: ${intervalMs}ms`);
  }

  /**
   * Para auto-save
   */
  stopAutoSave() {
    if (this.autoSaveInterval) {
      clearInterval(this.autoSaveInterval);
      this.autoSaveInterval = null;
      console.log('Auto-save parado');
    }
  }

  /**
   * Mostra indicador de auto-save
   * @param {string} message - Mensagem a exibir
   * @param {boolean} isError - Se e mensagem de erro
   */
  showAutoSaveIndicator(message, isError = false) {
    // Remove indicador anterior
    const existingIndicator = document.querySelector('.autosave-indicator');
    if (existingIndicator) {
      existingIndicator.remove();
    }

    // Cria novo indicador
    const indicator = document.createElement('div');
    indicator.className = `autosave-indicator ${isError ? 'autosave-indicator--error' : ''}`;
    indicator.innerHTML = `
      <span class="autosave-indicator-icon">${isError ? '!' : '✓'}</span>
      <span class="autosave-indicator-text">${message}</span>
    `;

    // Adiciona estilos inline se nao existirem
    if (!document.querySelector('#autosave-styles')) {
      const styles = document.createElement('style');
      styles.id = 'autosave-styles';
      styles.textContent = `
        .autosave-indicator {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: hsl(142 76% 36%);
          color: white;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
          z-index: 1000;
          animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.5s forwards;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        .autosave-indicator--error {
          background: hsl(0 84% 60%);
        }
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
      `;
      document.head.appendChild(styles);
    }

    document.body.appendChild(indicator);

    // Remove apos 3 segundos
    setTimeout(() => indicator.remove(), 3000);
  }

  /**
   * Valida dados antes de avancar
   * @param {string} nextPage - URL da proxima pagina
   * @param {string} entityType - Tipo da entidade
   * @param {number} entityId - ID da entidade
   * @returns {Promise<boolean>} True se validacao passou
   */
  async validateAndProceed(nextPage, entityType, entityId = null) {
    // Validacao basica do formulario HTML5
    if (this.form.checkValidity && !this.form.checkValidity()) {
      this.form.reportValidity();
      return false;
    }

    // Salva dados
    try {
      await this.saveToDatabase(entityType, entityId);
    } catch (error) {
      alert('Erro ao salvar dados. Por favor, tente novamente.');
      return false;
    }

    // Navega para proxima pagina
    if (nextPage) {
      window.location.href = nextPage;
    }

    return true;
  }

  /**
   * Registra callback para ser chamado apos salvar
   * @param {function} callback - Funcao a chamar
   */
  onSave(callback) {
    this.saveCallbacks.push(callback);
  }

  /**
   * Limpa recursos
   */
  destroy() {
    this.stopAutoSave();
    this.saveCallbacks = [];
  }
}

/**
 * Gerenciador de sessao de edicao
 */
class SessionManager {
  /**
   * Obtem ou cria uma ordem de servico para a sessao
   * @returns {Promise<object>} Ordem de servico
   */
  static async getOrCreateOrdem() {
    let ordem = await OrdensRepository.obterOrdemAtual();

    if (!ordem) {
      ordem = await OrdensRepository.criarOrdem();
      OrdensRepository.definirOrdemAtual(ordem.id);
    }

    return ordem;
  }

  /**
   * Define a ordem atual
   * @param {number} ordemId - ID da ordem
   */
  static setCurrentOrdem(ordemId) {
    OrdensRepository.definirOrdemAtual(ordemId);
  }

  /**
   * Obtem ID da ordem atual
   * @returns {number|null} ID da ordem ou null
   */
  static getCurrentOrdemId() {
    const id = sessionStorage.getItem('ordem_servico_atual');
    return id ? parseInt(id, 10) : null;
  }

  /**
   * Limpa a sessao atual
   */
  static clearSession() {
    OrdensRepository.limparOrdemAtual();
    sessionStorage.removeItem('entidade_atual');
    sessionStorage.removeItem('entidade_tipo');
  }

  /**
   * Define entidade em edicao
   * @param {string} tipo - Tipo da entidade
   * @param {number} id - ID da entidade
   */
  static setCurrentEntity(tipo, id) {
    sessionStorage.setItem('entidade_tipo', tipo);
    sessionStorage.setItem('entidade_atual', String(id));
  }

  /**
   * Obtem entidade em edicao
   * @returns {object|null} {tipo, id} ou null
   */
  static getCurrentEntity() {
    const tipo = sessionStorage.getItem('entidade_tipo');
    const id = sessionStorage.getItem('entidade_atual');

    if (!tipo || !id) return null;

    return { tipo, id: parseInt(id, 10) };
  }
}

// Exportar para uso global
window.DataSync = DataSync;
window.SessionManager = SessionManager;

// Export ES6
export { DataSync, SessionManager };

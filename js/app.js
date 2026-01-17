/**
 * MinutasPro - Arquivo Principal de Inicializacao
 * @module app
 */

// Importar modulos do banco de dados
import { initDatabase, clearAllData } from './database/db-config.js';
import { DBService } from './database/db-service.js';
import { OrdensRepository } from './database/ordens-repository.js';
import { PessoasRepository } from './database/pessoas-repository.js';
import { ImoveisRepository } from './database/imoveis-repository.js';
import { NegociosRepository } from './database/negocios-repository.js';
import { DocumentosRepository } from './database/documentos-repository.js';

// Importar modulos de campos dinamicos
import { FIELD_RULES, getRulesByCategory, getRule, getAllTriggerFields } from './dynamic-fields/field-rules.js';
import { FieldController } from './dynamic-fields/field-controller.js';
import { CALCULATION_RULES, FieldCalculator } from './dynamic-fields/field-calculator.js';
import { FieldWatcher, globalFieldWatcher } from './dynamic-fields/field-watcher.js';

// Importar modulos de integracao
import { DataSync, SessionManager } from './data-sync.js';
import { MockDataExtractor, MOCK_DATA_SETS, populateMockData } from './mock-data-extractor.js';
import { seedAllData, OUTORGANTES_ESTADO_CIVIL, IMOVEIS_CENARIOS, PESSOAS_JURIDICAS } from './seed-data.js';

/**
 * Classe principal da aplicacao
 */
class MinutasProApp {
  constructor() {
    this.initialized = false;
    this.currentOrdem = null;
  }

  /**
   * Inicializa a aplicacao
   */
  async init() {
    if (this.initialized) return;

    console.log('Inicializando MinutasPro...');

    try {
      // Inicializa banco de dados
      await initDatabase();
      console.log('Banco de dados inicializado');

      // Verifica se precisa popular dados mock
      const count = await DBService.count('ordens_servico');
      if (count === 0) {
        console.log('Banco vazio, populando dados mock...');
        await this.popularDadosMock();
      }

      // Carrega ordem atual se existir
      this.currentOrdem = await SessionManager.getOrCreateOrdem();

      // Configura event listeners globais
      this.setupGlobalListeners();

      this.initialized = true;
      console.log('MinutasPro inicializado com sucesso');

      // Dispara evento de inicializacao
      window.dispatchEvent(new CustomEvent('minutaspro:ready', {
        detail: { ordem: this.currentOrdem }
      }));

    } catch (error) {
      console.error('Erro ao inicializar MinutasPro:', error);
    }
  }

  /**
   * Popula o banco com dados mock
   */
  async popularDadosMock() {
    try {
      await populateMockData();
      console.log('Dados mock populados com sucesso');
    } catch (error) {
      console.error('Erro ao popular dados mock:', error);
    }
  }

  /**
   * Configura listeners globais
   */
  setupGlobalListeners() {
    // Listener para criar nova ordem
    document.addEventListener('submit', async (e) => {
      if (e.target.id === 'createOrderForm') {
        e.preventDefault();
        await this.handleCreateOrder(e.target);
      }
    });

    // Listener para cliques em ordens recentes
    document.addEventListener('click', async (e) => {
      const orderItem = e.target.closest('[data-protocol]');
      if (orderItem) {
        const protocol = orderItem.dataset.protocol;
        await this.loadOrderByProtocol(protocol);
      }
    });
  }

  /**
   * Cria nova ordem de servico
   * @param {HTMLFormElement} form - Formulario
   */
  async handleCreateOrder(form) {
    const protocolInput = form.querySelector('#protocolNumber');
    const protocol = protocolInput?.value?.trim();

    if (!protocol) {
      alert('Por favor, insira o numero do protocolo');
      return;
    }

    try {
      // Verifica se ja existe
      let ordem = await OrdensRepository.buscarPorProtocolo(protocol);

      if (ordem) {
        // Carrega ordem existente
        SessionManager.setCurrentOrdem(ordem.id);
        this.currentOrdem = ordem;
      } else {
        // Cria nova ordem
        ordem = await OrdensRepository.criarOrdem(protocol);
        SessionManager.setCurrentOrdem(ordem.id);
        this.currentOrdem = ordem;
      }

      // Redireciona para upload
      window.location.href = 'pages/upload-outorgantes.html';

    } catch (error) {
      console.error('Erro ao criar ordem:', error);
      alert('Erro ao criar ordem de servico');
    }
  }

  /**
   * Carrega ordem por protocolo
   * @param {string} protocol - Numero do protocolo
   */
  async loadOrderByProtocol(protocol) {
    try {
      const ordem = await OrdensRepository.buscarPorProtocolo(protocol);
      if (ordem) {
        SessionManager.setCurrentOrdem(ordem.id);
        this.currentOrdem = ordem;

        // Atualiza campo de protocolo se existir
        const protocolInput = document.getElementById('protocolNumber');
        if (protocolInput) {
          protocolInput.value = protocol;
        }
      }
    } catch (error) {
      console.error('Erro ao carregar ordem:', error);
    }
  }

  /**
   * Obtem a ordem atual
   * @returns {object|null} Ordem atual
   */
  getOrdemAtual() {
    return this.currentOrdem;
  }

  /**
   * Atualiza lista de ordens recentes na UI
   */
  async atualizarOrdensRecentes() {
    const container = document.querySelector('.recent-orders-list');
    if (!container) return;

    try {
      const ordens = await OrdensRepository.listarRecentes(5);

      if (ordens.length === 0) {
        container.innerHTML = `
          <div class="recent-orders-empty">
            <p>Nenhuma ordem de servico encontrada</p>
          </div>
        `;
        return;
      }

      container.innerHTML = ordens.map(ordem => {
        const statusClass = {
          'rascunho': 'badge-muted-soft',
          'em_andamento': 'badge-warning-soft',
          'concluida': 'badge-success-soft'
        }[ordem.status] || 'badge-muted-soft';

        const statusLabel = {
          'rascunho': 'Rascunho',
          'em_andamento': 'Em andamento',
          'concluida': 'Concluida'
        }[ordem.status] || ordem.status;

        const data = new Date(ordem.data_criacao);
        const dataStr = this.formatarDataRelativa(data);

        return `
          <div class="recent-order-item" data-protocol="${ordem.protocolo}" data-ordem-id="${ordem.id}">
            <div class="recent-order-info">
              <span class="recent-order-number">${ordem.protocolo}</span>
              <span class="recent-order-date">${dataStr}</span>
            </div>
            <span class="badge ${statusClass} recent-order-status">${statusLabel}</span>
          </div>
        `;
      }).join('');

    } catch (error) {
      console.error('Erro ao atualizar ordens recentes:', error);
    }
  }

  /**
   * Formata data de forma relativa
   * @param {Date} data - Data
   * @returns {string} Data formatada
   */
  formatarDataRelativa(data) {
    const agora = new Date();
    const diff = agora - data;
    const diffDias = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (diffDias === 0) {
      return `Hoje, ${data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffDias === 1) {
      return `Ontem, ${data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return data.toLocaleDateString('pt-BR');
    }
  }

  /**
   * Limpa todos os dados (para debug)
   */
  async resetDatabase() {
    if (confirm('Tem certeza que deseja limpar todos os dados?')) {
      await clearAllData();
      SessionManager.clearSession();
      location.reload();
    }
  }
}

// Cria instancia global
const app = new MinutasProApp();

// Inicializa quando DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => app.init());
} else {
  app.init();
}

// Exportar para uso global
window.MinutasProApp = MinutasProApp;
window.app = app;

// Exportar modulos para acesso global
window.MinutasDB = {
  initDatabase,
  clearAllData,
  DBService,
  OrdensRepository,
  PessoasRepository,
  ImoveisRepository,
  NegociosRepository,
  DocumentosRepository
};

window.MinutasFields = {
  FIELD_RULES,
  getRulesByCategory,
  getRule,
  getAllTriggerFields,
  FieldController,
  CALCULATION_RULES,
  FieldCalculator,
  FieldWatcher,
  globalFieldWatcher
};

window.MinutasSync = {
  DataSync,
  SessionManager,
  MockDataExtractor,
  MOCK_DATA_SETS,
  populateMockData
};

window.MinutasSeed = {
  seedAllData,
  OUTORGANTES_ESTADO_CIVIL,
  IMOVEIS_CENARIOS,
  PESSOAS_JURIDICAS
};

// Export ES6
export { app, MinutasProApp };

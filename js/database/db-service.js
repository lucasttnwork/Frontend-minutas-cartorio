/**
 * MinutasPro - Servico de Operacoes CRUD Genericas
 * @module database/db-service
 */

import { initDatabase, getConnection } from './db-config.js';

/**
 * Classe de servico para operacoes CRUD genericas no IndexedDB
 */
class DBService {
  /**
   * Garante que o banco esta inicializado
   * @returns {Promise<IDBDatabase>}
   */
  static async ensureConnection() {
    let db = getConnection();
    if (!db) {
      db = await initDatabase();
    }
    return db;
  }

  /**
   * Cria um novo registro
   * @param {string} storeName - Nome do object store
   * @param {object} data - Dados a serem inseridos
   * @returns {Promise<number>} ID do registro criado
   */
  static async create(storeName, data) {
    const db = await this.ensureConnection();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);

      // Adiciona timestamps automaticos
      const dataWithTimestamp = {
        ...data,
        data_criacao: data.data_criacao || new Date().toISOString(),
        data_atualizacao: new Date().toISOString()
      };

      const request = store.add(dataWithTimestamp);

      request.onsuccess = (event) => {
        resolve(event.target.result);
      };

      request.onerror = (event) => {
        console.error(`Erro ao criar registro em ${storeName}:`, event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Busca um registro por ID
   * @param {string} storeName - Nome do object store
   * @param {number} id - ID do registro
   * @returns {Promise<object|null>} Registro encontrado ou null
   */
  static async getById(storeName, id) {
    const db = await this.ensureConnection();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(id);

      request.onsuccess = (event) => {
        resolve(event.target.result || null);
      };

      request.onerror = (event) => {
        console.error(`Erro ao buscar registro ${id} em ${storeName}:`, event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Busca todos os registros de um object store
   * @param {string} storeName - Nome do object store
   * @returns {Promise<array>} Lista de registros
   */
  static async getAll(storeName) {
    const db = await this.ensureConnection();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onsuccess = (event) => {
        resolve(event.target.result || []);
      };

      request.onerror = (event) => {
        console.error(`Erro ao buscar registros em ${storeName}:`, event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Busca registros por indice
   * @param {string} storeName - Nome do object store
   * @param {string} indexName - Nome do indice
   * @param {any} value - Valor a buscar
   * @returns {Promise<array>} Lista de registros encontrados
   */
  static async getByIndex(storeName, indexName, value) {
    const db = await this.ensureConnection();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const index = store.index(indexName);
      const request = index.getAll(value);

      request.onsuccess = (event) => {
        resolve(event.target.result || []);
      };

      request.onerror = (event) => {
        console.error(`Erro ao buscar por indice ${indexName} em ${storeName}:`, event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Busca um unico registro por indice
   * @param {string} storeName - Nome do object store
   * @param {string} indexName - Nome do indice
   * @param {any} value - Valor a buscar
   * @returns {Promise<object|null>} Registro encontrado ou null
   */
  static async getOneByIndex(storeName, indexName, value) {
    const db = await this.ensureConnection();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const index = store.index(indexName);
      const request = index.get(value);

      request.onsuccess = (event) => {
        resolve(event.target.result || null);
      };

      request.onerror = (event) => {
        console.error(`Erro ao buscar por indice ${indexName} em ${storeName}:`, event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Atualiza um registro existente
   * @param {string} storeName - Nome do object store
   * @param {number} id - ID do registro
   * @param {object} data - Dados atualizados
   * @returns {Promise<void>}
   */
  static async update(storeName, id, data) {
    const db = await this.ensureConnection();

    // Primeiro busca o registro existente
    const existing = await this.getById(storeName, id);
    if (!existing) {
      throw new Error(`Registro ${id} nao encontrado em ${storeName}`);
    }

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);

      // Merge dos dados mantendo o ID e data_criacao
      const updatedData = {
        ...existing,
        ...data,
        id: id,
        data_criacao: existing.data_criacao,
        data_atualizacao: new Date().toISOString()
      };

      const request = store.put(updatedData);

      request.onsuccess = () => {
        resolve();
      };

      request.onerror = (event) => {
        console.error(`Erro ao atualizar registro ${id} em ${storeName}:`, event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Salva um registro (cria ou atualiza)
   * @param {string} storeName - Nome do object store
   * @param {object} data - Dados a salvar
   * @returns {Promise<number>} ID do registro
   */
  static async save(storeName, data) {
    if (data.id) {
      await this.update(storeName, data.id, data);
      return data.id;
    } else {
      return await this.create(storeName, data);
    }
  }

  /**
   * Deleta um registro por ID
   * @param {string} storeName - Nome do object store
   * @param {number} id - ID do registro
   * @returns {Promise<void>}
   */
  static async delete(storeName, id) {
    const db = await this.ensureConnection();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);

      request.onsuccess = () => {
        resolve();
      };

      request.onerror = (event) => {
        console.error(`Erro ao deletar registro ${id} em ${storeName}:`, event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Deleta registros por indice
   * @param {string} storeName - Nome do object store
   * @param {string} indexName - Nome do indice
   * @param {any} value - Valor do indice
   * @returns {Promise<number>} Numero de registros deletados
   */
  static async deleteByIndex(storeName, indexName, value) {
    const records = await this.getByIndex(storeName, indexName, value);

    let deleted = 0;
    for (const record of records) {
      await this.delete(storeName, record.id);
      deleted++;
    }

    return deleted;
  }

  /**
   * Conta registros em um object store
   * @param {string} storeName - Nome do object store
   * @returns {Promise<number>} Numero de registros
   */
  static async count(storeName) {
    const db = await this.ensureConnection();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.count();

      request.onsuccess = (event) => {
        resolve(event.target.result);
      };

      request.onerror = (event) => {
        console.error(`Erro ao contar registros em ${storeName}:`, event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Conta registros por indice
   * @param {string} storeName - Nome do object store
   * @param {string} indexName - Nome do indice
   * @param {any} value - Valor do indice
   * @returns {Promise<number>} Numero de registros
   */
  static async countByIndex(storeName, indexName, value) {
    const db = await this.ensureConnection();

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const index = store.index(indexName);
      const request = index.count(value);

      request.onsuccess = (event) => {
        resolve(event.target.result);
      };

      request.onerror = (event) => {
        console.error(`Erro ao contar por indice ${indexName} em ${storeName}:`, event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Busca registros com filtro customizado
   * @param {string} storeName - Nome do object store
   * @param {function} filterFn - Funcao de filtro
   * @returns {Promise<array>} Lista de registros filtrados
   */
  static async filter(storeName, filterFn) {
    const all = await this.getAll(storeName);
    return all.filter(filterFn);
  }

  /**
   * Busca registros ordenados
   * @param {string} storeName - Nome do object store
   * @param {string} field - Campo para ordenacao
   * @param {string} direction - 'asc' ou 'desc'
   * @returns {Promise<array>} Lista ordenada
   */
  static async getAllSorted(storeName, field, direction = 'asc') {
    const all = await this.getAll(storeName);

    return all.sort((a, b) => {
      let valA = a[field];
      let valB = b[field];

      // Tratamento para datas
      if (typeof valA === 'string' && valA.match(/^\d{4}-\d{2}-\d{2}/)) {
        valA = new Date(valA);
        valB = new Date(valB);
      }

      if (direction === 'asc') {
        return valA > valB ? 1 : valA < valB ? -1 : 0;
      } else {
        return valA < valB ? 1 : valA > valB ? -1 : 0;
      }
    });
  }

  /**
   * Executa uma transacao com multiplas operacoes
   * @param {array} operations - Lista de operacoes {store, type, data}
   * @returns {Promise<array>} Resultados das operacoes
   */
  static async executeTransaction(operations) {
    const db = await this.ensureConnection();

    // Obtem lista unica de stores envolvidos
    const storeNames = [...new Set(operations.map((op) => op.store))];

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeNames, 'readwrite');
      const results = [];

      transaction.onerror = (event) => {
        reject(event.target.error);
      };

      transaction.oncomplete = () => {
        resolve(results);
      };

      operations.forEach((op, index) => {
        const store = transaction.objectStore(op.store);
        let request;

        switch (op.type) {
          case 'add':
            request = store.add({
              ...op.data,
              data_criacao: op.data.data_criacao || new Date().toISOString(),
              data_atualizacao: new Date().toISOString()
            });
            break;
          case 'put':
            request = store.put({
              ...op.data,
              data_atualizacao: new Date().toISOString()
            });
            break;
          case 'delete':
            request = store.delete(op.id);
            break;
          default:
            console.warn(`Operacao desconhecida: ${op.type}`);
            return;
        }

        request.onsuccess = (event) => {
          results[index] = event.target.result;
        };
      });
    });
  }
}

// Exportar para uso global
window.DBService = DBService;

// Export ES6
export { DBService };

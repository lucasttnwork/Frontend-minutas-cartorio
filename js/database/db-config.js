/**
 * MinutasPro - Configuracao e Inicializacao do IndexedDB
 * @module database/db-config
 */

const DB_NAME = 'MinutasProDB';
const DB_VERSION = 1;

let dbInstance = null;

/**
 * Schema das tabelas (object stores) do banco de dados
 */
const DB_SCHEMA = {
  ordens_servico: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'protocolo', keyPath: 'protocolo', options: { unique: true } },
      { name: 'status', keyPath: 'status', options: { unique: false } },
      { name: 'data_criacao', keyPath: 'data_criacao', options: { unique: false } }
    ]
  },
  outorgantes: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'ordem_servico_id', keyPath: 'ordem_servico_id', options: { unique: false } },
      { name: 'cpf', keyPath: 'cpf', options: { unique: false } },
      { name: 'cnpj', keyPath: 'cnpj', options: { unique: false } }
    ]
  },
  outorgados: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'ordem_servico_id', keyPath: 'ordem_servico_id', options: { unique: false } },
      { name: 'cpf', keyPath: 'cpf', options: { unique: false } },
      { name: 'cnpj', keyPath: 'cnpj', options: { unique: false } }
    ]
  },
  imoveis: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'ordem_servico_id', keyPath: 'ordem_servico_id', options: { unique: false } },
      { name: 'numero_matricula', keyPath: 'numero_matricula', options: { unique: false } }
    ]
  },
  negocios_juridicos: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'ordem_servico_id', keyPath: 'ordem_servico_id', options: { unique: true } }
    ]
  },
  documentos_upload: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'ordem_servico_id', keyPath: 'ordem_servico_id', options: { unique: false } },
      { name: 'entidade_tipo', keyPath: 'entidade_tipo', options: { unique: false } },
      { name: 'entidade_id', keyPath: 'entidade_id', options: { unique: false } },
      { name: 'tipo_documento', keyPath: 'tipo_documento', options: { unique: false } }
    ]
  },
  configuracoes: {
    keyPath: 'id',
    autoIncrement: true,
    indexes: [
      { name: 'chave', keyPath: 'chave', options: { unique: true } }
    ]
  }
};

/**
 * Inicializa o banco de dados IndexedDB
 * @returns {Promise<IDBDatabase>} Instancia do banco de dados
 */
async function initDatabase() {
  return new Promise((resolve, reject) => {
    if (dbInstance) {
      resolve(dbInstance);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = (event) => {
      console.error('Erro ao abrir banco de dados:', event.target.error);
      reject(event.target.error);
    };

    request.onsuccess = (event) => {
      dbInstance = event.target.result;
      console.log('Banco de dados aberto com sucesso:', DB_NAME);

      dbInstance.onerror = (event) => {
        console.error('Erro no banco de dados:', event.target.error);
      };

      resolve(dbInstance);
    };

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      console.log('Atualizando estrutura do banco de dados...');

      // Criar object stores conforme schema
      Object.entries(DB_SCHEMA).forEach(([storeName, config]) => {
        if (!db.objectStoreNames.contains(storeName)) {
          const store = db.createObjectStore(storeName, {
            keyPath: config.keyPath,
            autoIncrement: config.autoIncrement
          });

          // Criar indices
          config.indexes.forEach((index) => {
            store.createIndex(index.name, index.keyPath, index.options);
          });

          console.log(`Object store criado: ${storeName}`);
        }
      });
    };
  });
}

/**
 * Obtem a conexao ativa com o banco de dados
 * @returns {IDBDatabase|null} Instancia do banco ou null se nao inicializado
 */
function getConnection() {
  return dbInstance;
}

/**
 * Fecha a conexao com o banco de dados
 */
function closeConnection() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
    console.log('Conexao com banco de dados fechada');
  }
}

/**
 * Limpa todos os dados do banco (reset)
 * @returns {Promise<void>}
 */
async function clearAllData() {
  const db = await initDatabase();

  const storeNames = Object.keys(DB_SCHEMA);

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeNames, 'readwrite');

    transaction.onerror = (event) => {
      reject(event.target.error);
    };

    transaction.oncomplete = () => {
      console.log('Todos os dados foram limpos');
      resolve();
    };

    storeNames.forEach((storeName) => {
      transaction.objectStore(storeName).clear();
    });
  });
}

/**
 * Verifica se o banco de dados existe e esta acessivel
 * @returns {Promise<boolean>}
 */
async function checkDatabaseExists() {
  return new Promise((resolve) => {
    const request = indexedDB.open(DB_NAME);

    request.onsuccess = (event) => {
      event.target.result.close();
      resolve(true);
    };

    request.onerror = () => {
      resolve(false);
    };
  });
}

/**
 * Deleta completamente o banco de dados
 * @returns {Promise<void>}
 */
async function deleteDatabase() {
  closeConnection();

  return new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase(DB_NAME);

    request.onsuccess = () => {
      console.log('Banco de dados deletado');
      resolve();
    };

    request.onerror = (event) => {
      reject(event.target.error);
    };
  });
}

// Exportar para uso global (compativel com ES5)
window.MinutasDB = {
  initDatabase,
  getConnection,
  closeConnection,
  clearAllData,
  checkDatabaseExists,
  deleteDatabase,
  DB_NAME,
  DB_VERSION,
  DB_SCHEMA
};

// Export para ES6 modules
export {
  initDatabase,
  getConnection,
  closeConnection,
  clearAllData,
  checkDatabaseExists,
  deleteDatabase,
  DB_NAME,
  DB_VERSION,
  DB_SCHEMA
};

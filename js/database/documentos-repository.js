/**
 * MinutasPro - Repositorio de Documentos
 * @module database/documentos-repository
 */

import { DBService } from './db-service.js';

const STORE_NAME = 'documentos_upload';

/**
 * Tipos de documentos suportados
 */
const TIPOS_DOCUMENTO = {
  // Pessoa Natural
  cnh: { label: 'CNH', entidade: ['outorgante', 'outorgado'] },
  rg: { label: 'RG', entidade: ['outorgante', 'outorgado'] },
  certidao_casamento: { label: 'Certidao de Casamento', entidade: ['outorgante', 'outorgado'] },
  certidao_nascimento: { label: 'Certidao de Nascimento', entidade: ['outorgante', 'outorgado'] },
  certidao_divorcio: { label: 'Certidao de Divorcio', entidade: ['outorgante', 'outorgado'] },
  certidao_obito: { label: 'Certidao de Obito', entidade: ['outorgante', 'outorgado'] },
  comprovante_endereco: { label: 'Comprovante de Endereco', entidade: ['outorgante', 'outorgado'] },
  cndt: { label: 'CNDT', entidade: ['outorgante', 'outorgado'] },
  certidao_uniao_federal: { label: 'Certidao Uniao Federal', entidade: ['outorgante', 'outorgado'] },

  // Pessoa Juridica
  contrato_social: { label: 'Contrato Social', entidade: ['outorgante', 'outorgado'] },
  certidao_simplificada: { label: 'Certidao Simplificada', entidade: ['outorgante', 'outorgado'] },
  ata_assembleia: { label: 'Ata de Assembleia', entidade: ['outorgante', 'outorgado'] },
  procuracao: { label: 'Procuracao', entidade: ['outorgante', 'outorgado'] },

  // Imovel
  matricula: { label: 'Matricula do Imovel', entidade: ['imovel'] },
  iptu: { label: 'Carne IPTU', entidade: ['imovel'] },
  contrato_compra_venda: { label: 'Contrato de Compra e Venda', entidade: ['imovel'] },

  // Outros
  outros: { label: 'Outros', entidade: ['outorgante', 'outorgado', 'imovel'] }
};

/**
 * Repositorio para operacoes com Documentos
 */
class DocumentosRepository {
  /**
   * Cria template vazio de documento
   * @returns {object} Template de documento
   */
  static templateDocumento() {
    return {
      nome_arquivo: '',
      tipo_documento: '',
      mime_type: '',
      tamanho: 0,
      data_upload: new Date().toISOString(),
      conteudo_base64: '',
      status_processamento: 'pendente',
      dados_extraidos: null
    };
  }

  /**
   * Faz upload de um documento
   * @param {number} ordemId - ID da ordem de servico
   * @param {string} entidadeTipo - 'outorgante', 'outorgado' ou 'imovel'
   * @param {number} entidadeId - ID da entidade relacionada
   * @param {File} arquivo - Arquivo a ser enviado
   * @param {string} tipoDocumento - Tipo do documento
   * @returns {Promise<object>} Documento criado
   */
  static async uploadDocumento(ordemId, entidadeTipo, entidadeId, arquivo, tipoDocumento) {
    // Converte arquivo para Base64
    const conteudoBase64 = await this.fileToBase64(arquivo);

    const documento = {
      ...this.templateDocumento(),
      ordem_servico_id: ordemId,
      entidade_tipo: entidadeTipo,
      entidade_id: entidadeId,
      nome_arquivo: arquivo.name,
      tipo_documento: tipoDocumento,
      mime_type: arquivo.type,
      tamanho: arquivo.size,
      conteudo_base64: conteudoBase64
    };

    const id = await DBService.create(STORE_NAME, documento);
    return { ...documento, id };
  }

  /**
   * Converte File para Base64
   * @param {File} file - Arquivo
   * @returns {Promise<string>} String Base64
   */
  static fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  /**
   * Lista documentos de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<array>} Lista de documentos
   */
  static async listarDocumentos(ordemId) {
    return await DBService.getByIndex(STORE_NAME, 'ordem_servico_id', ordemId);
  }

  /**
   * Lista documentos de uma entidade especifica
   * @param {string} entidadeTipo - Tipo da entidade
   * @param {number} entidadeId - ID da entidade
   * @returns {Promise<array>} Lista de documentos
   */
  static async listarPorEntidade(entidadeTipo, entidadeId) {
    const todos = await DBService.getByIndex(STORE_NAME, 'entidade_tipo', entidadeTipo);
    return todos.filter((doc) => doc.entidade_id === entidadeId);
  }

  /**
   * Busca documento por ID
   * @param {number} id - ID do documento
   * @returns {Promise<object|null>} Documento ou null
   */
  static async buscarPorId(id) {
    return await DBService.getById(STORE_NAME, id);
  }

  /**
   * Busca documentos por tipo
   * @param {number} ordemId - ID da ordem
   * @param {string} tipoDocumento - Tipo do documento
   * @returns {Promise<array>} Lista de documentos
   */
  static async buscarPorTipo(ordemId, tipoDocumento) {
    const todos = await this.listarDocumentos(ordemId);
    return todos.filter((doc) => doc.tipo_documento === tipoDocumento);
  }

  /**
   * Atualiza status de processamento
   * @param {number} id - ID do documento
   * @param {string} status - Novo status
   * @param {object} dadosExtraidos - Dados extraidos (opcional)
   * @returns {Promise<void>}
   */
  static async atualizarStatus(id, status, dadosExtraidos = null) {
    const dados = { status_processamento: status };
    if (dadosExtraidos) {
      dados.dados_extraidos = dadosExtraidos;
    }
    await DBService.update(STORE_NAME, id, dados);
  }

  /**
   * Atualiza dados extraidos de um documento
   * @param {number} id - ID do documento
   * @param {object} dadosExtraidos - Dados extraidos
   * @returns {Promise<void>}
   */
  static async atualizarDadosExtraidos(id, dadosExtraidos) {
    await DBService.update(STORE_NAME, id, {
      dados_extraidos: dadosExtraidos,
      status_processamento: 'processado'
    });
  }

  /**
   * Remove um documento
   * @param {number} id - ID do documento
   * @returns {Promise<void>}
   */
  static async removerDocumento(id) {
    await DBService.delete(STORE_NAME, id);
  }

  /**
   * Remove todos os documentos de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<number>} Numero de documentos removidos
   */
  static async removerTodosDaOrdem(ordemId) {
    return await DBService.deleteByIndex(STORE_NAME, 'ordem_servico_id', ordemId);
  }

  /**
   * Remove documentos de uma entidade
   * @param {string} entidadeTipo - Tipo da entidade
   * @param {number} entidadeId - ID da entidade
   * @returns {Promise<number>} Numero de documentos removidos
   */
  static async removerPorEntidade(entidadeTipo, entidadeId) {
    const documentos = await this.listarPorEntidade(entidadeTipo, entidadeId);
    for (const doc of documentos) {
      await this.removerDocumento(doc.id);
    }
    return documentos.length;
  }

  /**
   * Conta documentos de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<number>} Numero de documentos
   */
  static async contarDocumentos(ordemId) {
    return await DBService.countByIndex(STORE_NAME, 'ordem_servico_id', ordemId);
  }

  /**
   * Obtem estatisticas de documentos de uma ordem
   * @param {number} ordemId - ID da ordem
   * @returns {Promise<object>} Estatisticas
   */
  static async obterEstatisticas(ordemId) {
    const documentos = await this.listarDocumentos(ordemId);

    return {
      total: documentos.length,
      pendentes: documentos.filter((d) => d.status_processamento === 'pendente').length,
      processando: documentos.filter((d) => d.status_processamento === 'processando').length,
      processados: documentos.filter((d) => d.status_processamento === 'processado').length,
      erros: documentos.filter((d) => d.status_processamento === 'erro').length,
      tamanho_total: documentos.reduce((t, d) => t + (d.tamanho || 0), 0)
    };
  }

  /**
   * Gera URL para preview do documento (Blob URL)
   * @param {number} id - ID do documento
   * @returns {Promise<string|null>} URL do blob ou null
   */
  static async gerarUrlPreview(id) {
    const documento = await this.buscarPorId(id);
    if (!documento || !documento.conteudo_base64) return null;

    // Converte Base64 para Blob
    const byteString = atob(documento.conteudo_base64.split(',')[1]);
    const mimeType = documento.mime_type;
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);

    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }

    const blob = new Blob([ab], { type: mimeType });
    return URL.createObjectURL(blob);
  }

  /**
   * Obtem tipos de documento disponiveis
   * @returns {object} Tipos de documento
   */
  static getTiposDocumento() {
    return TIPOS_DOCUMENTO;
  }

  /**
   * Obtem tipos de documento para uma entidade
   * @param {string} entidadeTipo - Tipo da entidade
   * @returns {array} Lista de tipos
   */
  static getTiposDocumentoPorEntidade(entidadeTipo) {
    return Object.entries(TIPOS_DOCUMENTO)
      .filter(([_, config]) => config.entidade.includes(entidadeTipo))
      .map(([key, config]) => ({
        value: key,
        label: config.label
      }));
  }
}

// Exportar para uso global
window.DocumentosRepository = DocumentosRepository;
window.TIPOS_DOCUMENTO = TIPOS_DOCUMENTO;

// Export ES6
export { DocumentosRepository, TIPOS_DOCUMENTO };

/**
 * Pessoa Juridica - Componente de composicao
 * Sistema de Minutas para Cartorio
 *
 * Template completo para a aba de pessoa juridica nas paginas de conferencia
 */

import { createInput, createFieldGrid } from '../form-fields.js';
import { getIcon } from '../icons.js';
import { createCertidoesSection } from './certidoes-section.js';

/**
 * Cria o card de qualificacao da pessoa juridica
 * @param {Object} dados - Dados da empresa
 * @returns {string} HTML do card
 */
export function createQualificacaoCard(dados = {}) {
  return `
    <div class="qualificacao-card">
      <h3 class="qualificacao-card-title">
        ${getIcon('building', 20)}
        Qualificacao
      </h3>

      ${createFieldGrid(2, `
        ${createInput({
          name: 'denominacao',
          label: 'Denominacao',
          value: dados.denominacao || '',
          placeholder: 'Razao social da empresa'
        })}
        ${createInput({
          name: 'cnpj',
          label: 'CNPJ',
          value: dados.cnpj || '',
          placeholder: '00.000.000/0000-00'
        })}
      `)}

      ${createFieldGrid(2, `
        ${createInput({
          name: 'nire',
          label: 'NIRE',
          value: dados.nire || '',
          placeholder: '00000000000'
        })}
        ${createInput({
          name: 'capital_social',
          label: 'Capital Social',
          value: dados.capital_social || '',
          placeholder: 'R$ 0,00'
        })}
      `)}
    </div>
  `;
}

/**
 * Cria o card de registro societario
 * @param {Object} dados - Dados do registro
 * @returns {string} HTML do card
 */
export function createRegistroSocietarioCard(dados = {}) {
  return `
    <div class="registro-societario-card">
      <h4 class="registro-societario-title">
        ${getIcon('document', 16)}
        Registro Societario
      </h4>

      ${createFieldGrid(3, `
        ${createInput({
          name: 'numero_registro_contrato',
          label: 'Numero do Registro do Contrato Social',
          value: dados.numero_registro_contrato || '',
          placeholder: '000000'
        })}
        ${createInput({
          name: 'data_arquivamento_contrato',
          label: 'Data de Arquivamento do Contrato Social',
          value: dados.data_arquivamento_contrato || '',
          placeholder: 'DD/MM/AAAA'
        })}
        ${createInput({
          name: 'junta_comercial',
          label: 'Junta Comercial ou RCPJ de Registro',
          value: dados.junta_comercial || '',
          placeholder: 'JUCESP - SP'
        })}
      `)}
    </div>
  `;
}

/**
 * Cria o card de certidao societaria
 * @param {Object} dados - Dados da certidao
 * @returns {string} HTML do card
 */
export function createCertidaoSocietariaCard(dados = {}) {
  return `
    <div class="registro-societario-card">
      <h4 class="registro-societario-title">
        ${getIcon('documentText', 16)}
        Certidao
      </h4>

      ${createFieldGrid(2, `
        ${createInput({
          name: 'tipo_certidao_societaria',
          label: 'Certidao Simplificada ou Ficha Cadastral ou de Certidao de Breve Relato',
          value: dados.tipo_certidao_societaria || '',
          placeholder: 'CERTIDAO SIMPLIFICADA'
        })}
        ${createInput({
          name: 'data_expedicao_certidao_societaria',
          label: 'Data da Expedicao da Certidao',
          value: dados.data_expedicao_certidao_societaria || '',
          placeholder: 'DD/MM/AAAA'
        })}
      `)}
    </div>
  `;
}

/**
 * Cria o accordion de dados do representante
 * @param {Object} dados - Dados do representante
 * @param {string} titulo - Titulo do accordion (ex: "Dados do Administrador")
 * @returns {string} HTML do accordion
 */
export function createRepresentanteAccordion(dados = {}, titulo = 'Dados do Representante') {
  return `
    <div class="representation-nested-accordion is-open">
      <button class="representation-nested-trigger">
        <div class="representation-nested-trigger-content">
          ${getIcon('person', 16)}
          ${titulo}
        </div>
        <svg class="representation-nested-chevron" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </button>
      <div class="representation-nested-content">
        ${createFieldGrid(3, `
          ${createInput({ name: 'rep_nome', label: 'Nome Completo', value: dados.rep_nome || '' })}
          ${createInput({ name: 'rep_rg', label: 'RG', value: dados.rep_rg || '' })}
          ${createInput({ name: 'rep_cpf', label: 'CPF', value: dados.rep_cpf || '' })}
        `)}

        ${createFieldGrid(4, `
          ${createInput({ name: 'rep_data_nascimento', label: 'Data Nascimento', value: dados.rep_data_nascimento || '' })}
          ${createInput({ name: 'rep_orgao_emissor', label: 'Orgao Emissor', value: dados.rep_orgao_emissor || '' })}
          ${createInput({ name: 'rep_estado_oe', label: 'Estado OE', value: dados.rep_estado_oe || '' })}
          ${createInput({ name: 'rep_data_emissao', label: 'Data de Emissao', value: dados.rep_data_emissao || '' })}
        `)}

        ${createFieldGrid(3, `
          ${createInput({ name: 'rep_nacionalidade', label: 'Nacionalidade', value: dados.rep_nacionalidade || '' })}
          ${createInput({ name: 'rep_profissao', label: 'Profissao', value: dados.rep_profissao || '' })}
          ${createInput({ name: 'rep_estado_civil', label: 'Estado Civil', value: dados.rep_estado_civil || '' })}
        `)}

        ${createFieldGrid(3, `
          ${createInput({ name: 'rep_logradouro', label: 'Logradouro', value: dados.rep_logradouro || '' })}
          ${createInput({ name: 'rep_numero', label: 'Numero', value: dados.rep_numero || '' })}
          ${createInput({ name: 'rep_complemento', label: 'Complemento', value: dados.rep_complemento || '' })}
        `)}

        ${createFieldGrid(4, `
          ${createInput({ name: 'rep_bairro', label: 'Bairro', value: dados.rep_bairro || '' })}
          ${createInput({ name: 'rep_cep', label: 'CEP', value: dados.rep_cep || '' })}
          ${createInput({ name: 'rep_cidade', label: 'Cidade', value: dados.rep_cidade || '' })}
          ${createInput({ name: 'rep_estado', label: 'Estado', value: dados.rep_estado || '' })}
        `)}

        ${createFieldGrid(2, `
          ${createInput({ name: 'rep_email', label: 'E-mail', value: dados.rep_email || '', type: 'email' })}
          ${createInput({ name: 'rep_telefone', label: 'Telefone', value: dados.rep_telefone || '', type: 'tel' })}
        `)}
      </div>
    </div>
  `;
}

/**
 * Cria a secao de instrumento de representacao para administrador
 * @param {Object} dados - Dados do instrumento
 * @returns {string} HTML da secao
 */
export function createInstrumentoAdministrador(dados = {}) {
  return `
    <div class="instrumento-section">
      <h5 class="instrumento-title">
        ${getIcon('document', 14)}
        Instrumento da Representacao
      </h5>

      ${createFieldGrid(2, `
        ${createInput({
          name: 'tipo_representacao_admin',
          label: 'Tipo de Representacao',
          value: dados.tipo_representacao_admin || '',
          placeholder: 'Administrador indicado no Contrato Social'
        })}
        ${createInput({
          name: 'clausula_administracao',
          label: 'Clausula Contratual que Dispoe sobre a Administracao',
          value: dados.clausula_administracao || '',
          placeholder: '5a'
        })}
      `)}

      ${createFieldGrid(2, `
        ${createInput({
          name: 'clausula_indica_admin',
          label: 'Clausula Contratual que Indica o Administrador',
          value: dados.clausula_indica_admin || '',
          placeholder: '6a'
        })}
        ${createInput({
          name: 'data_ata_admin',
          label: 'Data da Ata que Indica o Administrador',
          value: dados.data_ata_admin || '',
          placeholder: 'DD/MM/AAAA'
        })}
      `)}
    </div>
  `;
}

/**
 * Cria a secao de instrumento de representacao para procurador
 * @param {Object} dados - Dados do instrumento
 * @returns {string} HTML da secao
 */
export function createInstrumentoProcuracao(dados = {}) {
  return `
    <div class="instrumento-section">
      <h5 class="instrumento-title">
        ${getIcon('document', 14)}
        Instrumento da Representacao
      </h5>

      ${createFieldGrid(2, `
        ${createInput({
          name: 'tipo_representacao_proc',
          label: 'Tipo de Representacao',
          value: dados.tipo_representacao_proc || '',
          placeholder: 'Procurador'
        })}
        ${createInput({
          name: 'tabelionato_procuracao',
          label: 'Tabelionato da Procuracao Publica',
          value: dados.tabelionato_procuracao || '',
          placeholder: '1o Tabelionato de Notas'
        })}
      `)}

      ${createFieldGrid(3, `
        ${createInput({
          name: 'data_procuracao',
          label: 'Data da Procuracao Publica',
          value: dados.data_procuracao || '',
          placeholder: 'DD/MM/AAAA'
        })}
        ${createInput({
          name: 'livro_procuracao',
          label: 'Livro da Procuracao Publica',
          value: dados.livro_procuracao || '',
          placeholder: '000'
        })}
        ${createInput({
          name: 'paginas_procuracao',
          label: 'Paginas da Procuracao Publica',
          value: dados.paginas_procuracao || '',
          placeholder: '000-000'
        })}
      `)}

      ${createInput({
        name: 'data_expedicao_certidao_procuracao',
        label: 'Data da Expedicao da Certidao da Procuracao',
        value: dados.data_expedicao_certidao_procuracao || '',
        placeholder: 'DD/MM/AAAA'
      })}
    </div>
  `;
}

/**
 * Cria o bloco de representacao por administracao
 * @param {Object} dados - Dados do administrador
 * @returns {string} HTML do bloco
 */
export function createRepresentacaoAdministracao(dados = {}) {
  return `
    <div class="representation-block">
      <div class="representation-block-header">
        <h4 class="representation-block-title">Representacao por Administracao (Apresentacao)</h4>
      </div>
      <div class="representation-block-content">
        ${createRepresentanteAccordion(dados.administrador || {}, 'Dados do Administrador')}
        ${createInstrumentoAdministrador(dados.instrumento || {})}
      </div>
    </div>
  `;
}

/**
 * Cria o bloco de representacao por procuracao
 * @param {Object} dados - Dados do procurador
 * @returns {string} HTML do bloco
 */
export function createRepresentacaoProcuracao(dados = {}) {
  return `
    <div class="representation-block">
      <div class="representation-block-header">
        <h4 class="representation-block-title">Representacao por Procuracao</h4>
      </div>
      <div class="representation-block-content">
        ${createRepresentanteAccordion(dados.procurador || {}, 'Dados do Procurador')}
        ${createInstrumentoProcuracao(dados.instrumento || {})}
      </div>
    </div>
  `;
}

/**
 * Cria a secao completa de representacao
 * @param {Object} dados - Dados dos representantes
 * @returns {string} HTML da secao
 */
export function createRepresentacaoSection(dados = {}) {
  return `
    <div class="representation-section">
      <div class="representation-header">
        <h3 class="representation-title">Representacao</h3>
        <p class="representation-subtitle">Dados dos representantes legais da pessoa juridica</p>
      </div>

      ${createRepresentacaoAdministracao(dados.administracao || {})}
      ${createRepresentacaoProcuracao(dados.procuracao || {})}
    </div>
  `;
}

/**
 * Cria o botao de adicionar pessoa juridica
 * @param {string} tipo - 'outorgante' ou 'outorgado'
 * @returns {string} HTML do botao
 */
export function createAddPJButton(tipo) {
  const label = tipo === 'outorgante' ? 'outorgante' : 'outorgado';

  return `
    <button class="add-person-btn" style="margin-top: var(--space-5);">
      ${getIcon('buildingAdd', 18)}
      Adicionar outro ${label} (Pessoa Juridica)
    </button>
  `;
}

/**
 * Cria a estrutura completa da aba de pessoa juridica
 * @param {Object} config - Configuracao
 * @param {Object} config.dados - Dados da empresa (opcional)
 * @param {string} config.tipo - 'outorgante' ou 'outorgado'
 * @returns {string} HTML completo da aba
 */
export function createPessoaJuridicaTab({ dados = {}, tipo = 'outorgante' }) {
  return `
    ${createQualificacaoCard(dados.qualificacao || {})}
    ${createRegistroSocietarioCard(dados.registro || {})}
    ${createCertidaoSocietariaCard(dados.certidaoSocietaria || {})}
    ${createRepresentacaoSection(dados.representacao || {})}
    ${createCertidoesSection(dados.certidoes || {})}
    ${createAddPJButton(tipo)}
  `;
}

/**
 * Renderiza a aba de pessoa juridica em um container
 * @param {HTMLElement} container - Elemento container
 * @param {Object} config - Configuracao
 */
export function renderPessoaJuridicaTab(container, config = {}) {
  if (!container) {
    console.error('Container not found for pessoa juridica tab');
    return;
  }

  container.innerHTML = createPessoaJuridicaTab(config);
}

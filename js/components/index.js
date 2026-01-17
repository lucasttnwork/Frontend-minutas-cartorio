/**
 * Components Index - Exports centralizados
 * Sistema de Minutas para Cartorio
 *
 * Ponto de entrada unico para todos os componentes reutilizaveis
 */

// Imports internos para uso na funcao initConferenciaComponents
import { renderPessoaNaturalTab } from './templates/pessoa-natural.js';
import { renderPessoaJuridicaTab } from './templates/pessoa-juridica.js';

// Icons
export { ICONS, getIcon } from './icons.js';

// Form Fields
export {
  createInput,
  createSelect,
  createFieldGrid,
  createConditionalFields,
  createAlert,
  escapeHtml,
  ESTADO_CIVIL_OPTIONS,
  REGIME_BENS_OPTIONS,
  REGIME_BENS_UE_OPTIONS
} from './form-fields.js';

// Section Card
export {
  createSectionCard,
  createSectionCardFromFields,
  createSectionCardColumn,
  createTwoColumnLayout
} from './section-card.js';

// Templates - Dados Individuais
export {
  createDadosIndividuais,
  extractDadosIndividuais,
  DADOS_INDIVIDUAIS_FIELDS
} from './templates/dados-individuais.js';

// Templates - Dados Familiares
export {
  createDadosFamiliares,
  extractDadosFamiliares,
  DADOS_FAMILIARES_FIELDS
} from './templates/dados-familiares.js';

// Templates - Domicilio
export {
  createDomicilio,
  extractDomicilio,
  DOMICILIO_FIELDS
} from './templates/domicilio.js';

// Templates - Contatos
export {
  createContatos,
  extractContatos,
  CONTATOS_FIELDS
} from './templates/contatos.js';

// Templates - Certidoes
export {
  createCertidaoCard,
  createCNDTCard,
  createCertidaoUniaoCard,
  createCertidoesSection,
  extractCertidoes,
  CNDT_FIELDS,
  CERTIDAO_UNIAO_FIELDS
} from './templates/certidoes-section.js';

// Templates - Pessoa Natural (composicao)
export {
  createPessoaNaturalTab,
  renderPessoaNaturalTab,
  extractPessoaNatural,
  createAddPersonButton
} from './templates/pessoa-natural.js';

// Templates - Pessoa Juridica (composicao)
export {
  createPessoaJuridicaTab,
  renderPessoaJuridicaTab,
  createQualificacaoCard,
  createRegistroSocietarioCard,
  createCertidaoSocietariaCard,
  createRepresentacaoSection,
  createRepresentacaoAdministracao,
  createRepresentacaoProcuracao,
  createRepresentanteAccordion,
  createInstrumentoAdministrador,
  createInstrumentoProcuracao,
  createAddPJButton
} from './templates/pessoa-juridica.js';

/**
 * Inicializa os componentes em uma pagina de conferencia
 * @param {Object} config - Configuracao
 * @param {string} config.tipo - 'outorgante' ou 'outorgado'
 * @param {Object} config.dadosPessoaNatural - Dados para pessoa natural
 * @param {Object} config.dadosPessoaJuridica - Dados para pessoa juridica
 */
export function initConferenciaComponents(config = {}) {
  const { tipo = 'outorgante', dadosPessoaNatural = {}, dadosPessoaJuridica = {} } = config;

  // Renderiza aba de pessoa natural
  const tabNatural = document.getElementById('tab-natural');
  if (tabNatural) {
    renderPessoaNaturalTab(tabNatural, {
      dados: dadosPessoaNatural,
      tipo
    });
  }

  // Renderiza aba de pessoa juridica
  const tabJuridica = document.getElementById('tab-juridica');
  if (tabJuridica) {
    renderPessoaJuridicaTab(tabJuridica, {
      dados: dadosPessoaJuridica,
      tipo
    });
  }

  console.log(`Componentes de conferencia inicializados para ${tipo}`);
}

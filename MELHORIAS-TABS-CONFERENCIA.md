# Melhorias nas Tabs de Conferência

## Resumo das Melhorias Implementadas

As páginas de **Conferência de Outorgantes** e **Conferência de Outorgados** agora possuem seletores interativos de Pessoa Natural e Pessoa Jurídica com transições suaves e animações elegantes.

## Arquivo Criado

### `assets/css/components/tabs-enhanced.css`
Novo arquivo CSS que adiciona:

#### 1. **Transições Suaves nos Botões de Tab**
- Efeito de hover com elevação sutil (`translateY(-2px)`)
- Barra inferior animada que cresce quando a tab está ativa
- Background com cor primária em transparência para a tab ativa
- Transições usando `cubic-bezier(0.4, 0, 0.2, 1)` para movimento natural

#### 2. **Efeito Ripple ao Clicar**
- Animação de onda que se expande do ponto de clique
- Feedback visual instantâneo da interação

#### 3. **Animações de Entrada e Saída de Conteúdo**
- **Entrada**: Fade in com movimento de baixo para cima (0.4s)
- **Saída**: Fade out com movimento de cima para baixo (0.2s)
- Transições suaves entre os conteúdos de Pessoa Natural e Jurídica

#### 4. **Badge de Tipo de Pessoa**
- Badge animado que indica o tipo de pessoa selecionada
- Aparece com animação de slide da esquerda
- Design com borda, ícone e cor temática

#### 5. **Animações em Cascata (Stagger)**
- Elementos dentro da tab aparecem sequencialmente
- Cada elemento tem um pequeno delay incremental (0.05s)
- Cria um efeito visual suave e profissional

#### 6. **Estados de Foco Melhorados**
- Inputs e selects com transformação sutil ao focar
- Shadow box animado para indicar foco
- Melhora a experiência de navegação por teclado

#### 7. **Responsividade**
- Layout adaptado para mobile
- Tabs ficam em coluna em telas pequenas
- Animações simplificadas em dispositivos móveis

#### 8. **Acessibilidade**
- Suporte a `prefers-reduced-motion` para usuários sensíveis a movimento
- Remove todas as animações quando o usuário tem essa preferência ativada

## Arquivos Modificados

### `js/interactions.js` - TabsManager
Melhorias no gerenciamento de tabs:

1. **Prevenção de Cliques Repetidos**
   - Verifica se a tab já está ativa antes de trocar
   - Evita animações desnecessárias

2. **Animação de Saída Coordenada**
   - Adiciona classe `tab-exit` ao conteúdo atual
   - Remove o conteúdo após 200ms (duração da animação)

3. **Delay na Entrada do Novo Conteúdo**
   - Aguarda 150ms antes de mostrar o novo conteúdo
   - Cria transição mais suave entre saída e entrada

4. **Scroll Suave Automático**
   - Rola suavemente para o novo conteúdo quando troca de tab
   - Melhora a experiência em telas menores

5. **Evento Customizado Aprimorado**
   - Inclui informações sobre tab anterior e nova
   - Permite que outros scripts reajam à mudança de tab

### `pages/conferencia-outorgados.html` e `pages/conferencia-outorgantes.html`
- Adicionado link para o novo arquivo CSS `tabs-enhanced.css`

## Como Funciona

### Fluxo de Animação

1. **Usuário clica em "Pessoa Jurídica"**
   ```
   → Botão da tab recebe efeito ripple
   → Conteúdo de "Pessoa Natural" recebe classe 'tab-exit'
   → Fade out + movimento para cima (200ms)
   → Após 150ms, "Pessoa Jurídica" recebe classe 'active'
   → Fade in + movimento de baixo para cima (400ms)
   → Elementos internos aparecem em cascata
   → Badge de tipo de pessoa anima da esquerda
   → Scroll suave para o conteúdo
   ```

### Classes CSS Principais

```css
.tabs-trigger              /* Botão da tab */
.tabs-trigger.is-active    /* Tab ativa */
.tabs-content              /* Conteúdo da tab */
.tabs-content.active       /* Conteúdo visível */
.tabs-content.tab-exit     /* Conteúdo saindo */
.person-type-badge         /* Badge de tipo */
```

## Benefícios

✅ **Experiência Visual Melhorada**: Transições suaves e profissionais
✅ **Feedback Imediato**: Usuário sabe exatamente quando clicou
✅ **Hierarquia Clara**: Badge e animações indicam claramente o tipo selecionado
✅ **Performance**: Animações otimizadas usando `transform` e `opacity`
✅ **Acessível**: Respeita preferências de movimento reduzido
✅ **Responsivo**: Funciona bem em todos os tamanhos de tela

## Compatibilidade

- ✅ Chrome, Edge, Safari, Firefox (últimas 2 versões)
- ✅ iOS Safari 12+
- ✅ Chrome Android
- ✅ Suporte a navegação por teclado (Tab, setas)
- ✅ Leitores de tela (ARIA labels preservados)

## Exemplo de Uso

O sistema funciona automaticamente, sem necessidade de código adicional. Basta que o HTML use as classes corretas:

```html
<div class="conferencia-tabs tabs">
  <div class="conferencia-tabs-list tabs-list tabs-list-full">
    <button class="conferencia-tab tabs-trigger is-active" data-tab="natural">
      <svg>...</svg>
      Pessoa Natural
    </button>
    <button class="conferencia-tab tabs-trigger" data-tab="juridica">
      <svg>...</svg>
      Pessoa Juridica
    </button>
  </div>

  <div class="conferencia-tab-content tabs-content active" id="tab-natural" data-tab="natural">
    <!-- Conteúdo de Pessoa Natural -->
  </div>

  <div class="conferencia-tab-content tabs-content" id="tab-juridica" data-tab="juridica">
    <!-- Conteúdo de Pessoa Jurídica -->
  </div>
</div>
```

## Testes Recomendados

1. Clicar alternadamente entre as tabs
2. Usar teclado (Tab para navegar, Enter para ativar)
3. Testar em dispositivos móveis
4. Verificar com modo escuro ativado
5. Testar com preferência de movimento reduzido ativada

## Futuras Melhorias Possíveis

- [ ] Adicionar animação de shake se usuário tentar avançar sem preencher campos obrigatórios
- [ ] Loading skeleton durante transição se houver carregamento de dados
- [ ] Histórico de navegação entre tabs (voltar/avançar)
- [ ] Indicador de progresso dentro de cada tab
- [ ] Transição diferenciada dependendo da direção (esquerda → direita ou direita → esquerda)

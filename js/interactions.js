/**
 * Sistema de Minutas - Interações JavaScript
 * Gerencia accordions, tabs, tema, sidebar mobile e outras interações
 */

(function() {
    'use strict';

    // ====================================
    // TEMA (CLARO/ESCURO)
    // ====================================
    const ThemeManager = {
        storageKey: 'minutas-theme',

        init() {
            // Verificar preferência salva ou do sistema
            const savedTheme = localStorage.getItem(this.storageKey);
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

            if (savedTheme) {
                this.setTheme(savedTheme);
            } else if (systemPrefersDark) {
                this.setTheme('dark');
            }

            // Escutar mudanças na preferência do sistema
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem(this.storageKey)) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });

            // Configurar botões de toggle
            this.setupToggleButtons();
        },

        setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(this.storageKey, theme);

            // Atualizar ícones dos botões de toggle
            document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
                const sunIcon = btn.querySelector('.icon-sun');
                const moonIcon = btn.querySelector('.icon-moon');

                if (sunIcon && moonIcon) {
                    if (theme === 'dark') {
                        sunIcon.style.display = 'block';
                        moonIcon.style.display = 'none';
                    } else {
                        sunIcon.style.display = 'none';
                        moonIcon.style.display = 'block';
                    }
                }
            });
        },

        toggle() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            this.setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        },

        setupToggleButtons() {
            document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
                btn.addEventListener('click', () => this.toggle());
            });
        }
    };

    // ====================================
    // ACCORDION
    // ====================================
    const AccordionManager = {
        init() {
            document.querySelectorAll('.accordion').forEach(accordion => {
                this.setupAccordion(accordion);
            });

            // Observar novos accordions adicionados ao DOM
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === 1) {
                            if (node.classList?.contains('accordion')) {
                                this.setupAccordion(node);
                            }
                            node.querySelectorAll?.('.accordion').forEach(acc => {
                                this.setupAccordion(acc);
                            });
                        }
                    });
                });
            });

            observer.observe(document.body, { childList: true, subtree: true });
        },

        setupAccordion(accordion) {
            if (accordion.dataset.initialized) return;
            accordion.dataset.initialized = 'true';

            const items = accordion.querySelectorAll(':scope > .accordion-item');

            items.forEach(item => {
                const trigger = item.querySelector('.accordion-trigger');
                const content = item.querySelector('.accordion-content');

                if (!trigger || !content) return;

                // Definir altura inicial para animação
                if (item.classList.contains('active')) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                }

                trigger.addEventListener('click', () => {
                    this.toggleItem(item, content, accordion);
                });

                // Suporte a teclado
                trigger.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.toggleItem(item, content, accordion);
                    }
                });
            });
        },

        toggleItem(item, content, accordion) {
            const isActive = item.classList.contains('active');
            const allowMultiple = accordion.dataset.multiple === 'true';

            // Se não permitir múltiplos, fechar outros
            if (!allowMultiple) {
                accordion.querySelectorAll(':scope > .accordion-item.active').forEach(activeItem => {
                    if (activeItem !== item) {
                        activeItem.classList.remove('active');
                        const activeContent = activeItem.querySelector('.accordion-content');
                        if (activeContent) {
                            activeContent.style.maxHeight = '0';
                        }
                    }
                });
            }

            // Toggle do item atual
            if (isActive) {
                item.classList.remove('active');
                content.style.maxHeight = '0';
            } else {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';

                // Atualizar altura após transição para conteúdo dinâmico
                setTimeout(() => {
                    if (item.classList.contains('active')) {
                        content.style.maxHeight = content.scrollHeight + 'px';
                    }
                }, 300);
            }
        },

        // Abrir item específico programaticamente
        open(itemOrSelector) {
            const item = typeof itemOrSelector === 'string'
                ? document.querySelector(itemOrSelector)
                : itemOrSelector;

            if (item && !item.classList.contains('active')) {
                const trigger = item.querySelector('.accordion-trigger');
                trigger?.click();
            }
        },

        // Fechar item específico programaticamente
        close(itemOrSelector) {
            const item = typeof itemOrSelector === 'string'
                ? document.querySelector(itemOrSelector)
                : itemOrSelector;

            if (item && item.classList.contains('active')) {
                const trigger = item.querySelector('.accordion-trigger');
                trigger?.click();
            }
        }
    };

    // ====================================
    // TABS
    // ====================================
    const TabsManager = {
        init() {
            document.querySelectorAll('.tabs').forEach(tabs => {
                this.setupTabs(tabs);
            });
        },

        setupTabs(container) {
            if (container.dataset.initialized) return;
            container.dataset.initialized = 'true';

            const triggers = container.querySelectorAll('.tabs-trigger');
            const contents = container.querySelectorAll('.tabs-content');

            triggers.forEach(trigger => {
                trigger.addEventListener('click', () => {
                    const targetId = trigger.dataset.tab;
                    this.activateTab(container, targetId);
                });

                // Suporte a teclado
                trigger.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                        e.preventDefault();
                        const allTriggers = Array.from(triggers);
                        const currentIndex = allTriggers.indexOf(trigger);
                        let nextIndex;

                        if (e.key === 'ArrowRight') {
                            nextIndex = (currentIndex + 1) % allTriggers.length;
                        } else {
                            nextIndex = (currentIndex - 1 + allTriggers.length) % allTriggers.length;
                        }

                        allTriggers[nextIndex].click();
                        allTriggers[nextIndex].focus();
                    }
                });
            });

            // Ativar primeira tab se nenhuma estiver ativa
            if (!container.querySelector('.tabs-trigger.is-active')) {
                const firstTrigger = triggers[0];
                if (firstTrigger) {
                    this.activateTab(container, firstTrigger.dataset.tab);
                }
            }
        },

        activateTab(container, targetId) {
            // Verificar se a tab já está ativa
            const currentTrigger = container.querySelector('.tabs-trigger.is-active');
            if (currentTrigger && currentTrigger.dataset.tab === targetId) {
                return; // Já está ativa, não fazer nada
            }

            // Adicionar classe de exit ao conteúdo atual
            const currentContent = container.querySelector('.tabs-content.active');
            if (currentContent) {
                currentContent.classList.add('tab-exit');

                // Remover após animação
                setTimeout(() => {
                    currentContent.classList.remove('active', 'tab-exit');
                    currentContent.hidden = true;
                }, 200);
            }

            // Desativar TODAS as tabs triggers completamente
            container.querySelectorAll('.tabs-trigger').forEach(t => {
                t.classList.remove('active', 'is-active');
                t.setAttribute('aria-selected', 'false');
                // Forçar remoção de qualquer estilo inline
                t.style.removeProperty('background');
                t.style.removeProperty('color');
            });

            // Ativar APENAS o trigger selecionado
            const trigger = container.querySelector(`.tabs-trigger[data-tab="${targetId}"]`);
            if (trigger) {
                trigger.classList.add('is-active');
                trigger.setAttribute('aria-selected', 'true');
            }

            // Ativar novo conteúdo após pequeno delay
            setTimeout(() => {
                const content = container.querySelector(`.tabs-content[data-tab="${targetId}"]`);
                if (content) {
                    content.hidden = false;
                    content.classList.add('active');

                    // Scroll automático removido para evitar saltos na página
                    // ao alternar entre tabs de pessoa física e jurídica
                }
            }, 150);

            // Disparar evento customizado
            container.dispatchEvent(new CustomEvent('tabchange', {
                detail: {
                    tabId: targetId,
                    trigger: trigger,
                    previousTab: currentTrigger?.dataset.tab
                }
            }));
        }
    };

    // ====================================
    // SIDEBAR MOBILE
    // ====================================
    const SidebarManager = {
        init() {
            this.sidebar = document.querySelector('.sidebar');
            this.overlay = document.querySelector('.sidebar-overlay');
            this.toggleBtn = document.querySelector('[data-sidebar-toggle]');
            this.closeBtn = document.querySelector('[data-sidebar-close]');

            if (!this.sidebar) return;

            // Criar overlay se não existir
            if (!this.overlay) {
                this.overlay = document.createElement('div');
                this.overlay.className = 'sidebar-overlay';
                document.body.appendChild(this.overlay);
            }

            // Event listeners
            this.toggleBtn?.addEventListener('click', () => this.toggle());
            this.closeBtn?.addEventListener('click', () => this.close());
            this.overlay.addEventListener('click', () => this.close());

            // Fechar com Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.sidebar.classList.contains('open')) {
                    this.close();
                }
            });

            // Fechar ao redimensionar para desktop
            window.addEventListener('resize', () => {
                if (window.innerWidth >= 1024 && this.sidebar.classList.contains('open')) {
                    this.close();
                }
            });
        },

        toggle() {
            if (this.sidebar.classList.contains('open')) {
                this.close();
            } else {
                this.open();
            }
        },

        open() {
            this.sidebar.classList.add('open');
            this.overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        },

        close() {
            this.sidebar.classList.remove('open');
            this.overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    // ====================================
    // PAINEL DE INSTRUÇÕES
    // ====================================
    const InstructionsPanelManager = {
        init() {
            // Suporte ao padrão antigo (data-instructions-toggle)
            document.querySelectorAll('[data-instructions-toggle]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const panel = document.querySelector('.instructions-panel');
                    if (panel) {
                        panel.classList.toggle('expanded');
                        btn.setAttribute('aria-expanded', panel.classList.contains('expanded'));
                    }
                });
            });

            // Suporte ao padrão das páginas de upload (#instructionsToggle)
            const uploadInstructionsBtn = document.getElementById('instructionsToggle');
            const uploadInstructionsContent = document.getElementById('instructionsContent');

            if (uploadInstructionsBtn && uploadInstructionsContent) {
                uploadInstructionsBtn.addEventListener('click', () => {
                    // Toggle das classes .is-open
                    uploadInstructionsBtn.classList.toggle('is-open');
                    uploadInstructionsContent.classList.toggle('is-open');

                    // Atualizar aria-expanded para acessibilidade
                    const isOpen = uploadInstructionsContent.classList.contains('is-open');
                    uploadInstructionsBtn.setAttribute('aria-expanded', isOpen);
                });
            }
        }
    };

    // ====================================
    // MODAL
    // ====================================
    const ModalManager = {
        init() {
            // Abrir modal
            document.querySelectorAll('[data-modal-open]').forEach(trigger => {
                trigger.addEventListener('click', () => {
                    const modalId = trigger.dataset.modalOpen;
                    this.open(modalId);
                });
            });

            // Fechar modal
            document.querySelectorAll('[data-modal-close]').forEach(closeBtn => {
                closeBtn.addEventListener('click', () => {
                    const modal = closeBtn.closest('.modal-overlay');
                    if (modal) {
                        this.close(modal.id);
                    }
                });
            });

            // Fechar ao clicar no overlay
            document.querySelectorAll('.modal-overlay').forEach(overlay => {
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) {
                        this.close(overlay.id);
                    }
                });
            });

            // Fechar com Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    const openModal = document.querySelector('.modal-overlay.active');
                    if (openModal) {
                        this.close(openModal.id);
                    }
                }
            });
        },

        open(modalId) {
            const modal = document.getElementById(modalId);
            if (!modal) return;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Focus trap
            const focusableElements = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );

            if (focusableElements.length > 0) {
                focusableElements[0].focus();
            }

            modal.dispatchEvent(new CustomEvent('modal:open'));
        },

        close(modalId) {
            const modal = document.getElementById(modalId);
            if (!modal) return;

            modal.classList.remove('active');
            document.body.style.overflow = '';

            modal.dispatchEvent(new CustomEvent('modal:close'));
        }
    };

    // ====================================
    // TOOLTIP
    // ====================================
    const TooltipManager = {
        init() {
            document.querySelectorAll('[data-tooltip]').forEach(element => {
                this.setupTooltip(element);
            });
        },

        setupTooltip(element) {
            const text = element.dataset.tooltip;
            const position = element.dataset.tooltipPosition || 'top';

            let tooltip = null;

            const show = () => {
                tooltip = document.createElement('div');
                tooltip.className = `tooltip tooltip-${position}`;
                tooltip.textContent = text;
                document.body.appendChild(tooltip);

                // Posicionar tooltip
                const rect = element.getBoundingClientRect();
                const tooltipRect = tooltip.getBoundingClientRect();

                let top, left;

                switch (position) {
                    case 'top':
                        top = rect.top - tooltipRect.height - 8;
                        left = rect.left + (rect.width - tooltipRect.width) / 2;
                        break;
                    case 'bottom':
                        top = rect.bottom + 8;
                        left = rect.left + (rect.width - tooltipRect.width) / 2;
                        break;
                    case 'left':
                        top = rect.top + (rect.height - tooltipRect.height) / 2;
                        left = rect.left - tooltipRect.width - 8;
                        break;
                    case 'right':
                        top = rect.top + (rect.height - tooltipRect.height) / 2;
                        left = rect.right + 8;
                        break;
                }

                tooltip.style.top = `${top + window.scrollY}px`;
                tooltip.style.left = `${left + window.scrollX}px`;

                requestAnimationFrame(() => {
                    tooltip.classList.add('visible');
                });
            };

            const hide = () => {
                if (tooltip) {
                    tooltip.remove();
                    tooltip = null;
                }
            };

            element.addEventListener('mouseenter', show);
            element.addEventListener('mouseleave', hide);
            element.addEventListener('focus', show);
            element.addEventListener('blur', hide);
        }
    };

    // ====================================
    // TOAST NOTIFICATIONS
    // ====================================
    const ToastManager = {
        container: null,

        init() {
            // Criar container de toasts se não existir
            this.container = document.querySelector('.toast-container');
            if (!this.container) {
                this.container = document.createElement('div');
                this.container.className = 'toast-container';
                document.body.appendChild(this.container);
            }
        },

        show(message, type = 'info', duration = 5000) {
            const toast = document.createElement('div');
            toast.className = `toast toast-${type}`;

            const icon = this.getIcon(type);

            toast.innerHTML = `
                ${icon}
                <span class="toast-message">${message}</span>
                <button class="toast-close" aria-label="Fechar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;

            this.container.appendChild(toast);

            // Animar entrada
            requestAnimationFrame(() => {
                toast.classList.add('visible');
            });

            // Auto-remover
            const autoRemove = setTimeout(() => {
                this.remove(toast);
            }, duration);

            // Botão de fechar
            toast.querySelector('.toast-close').addEventListener('click', () => {
                clearTimeout(autoRemove);
                this.remove(toast);
            });

            return toast;
        },

        remove(toast) {
            toast.classList.remove('visible');
            setTimeout(() => {
                toast.remove();
            }, 300);
        },

        getIcon(type) {
            const icons = {
                success: '<svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
                error: '<svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
                warning: '<svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
                info: '<svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
            };
            return icons[type] || icons.info;
        },

        success(message, duration) {
            return this.show(message, 'success', duration);
        },

        error(message, duration) {
            return this.show(message, 'error', duration);
        },

        warning(message, duration) {
            return this.show(message, 'warning', duration);
        },

        info(message, duration) {
            return this.show(message, 'info', duration);
        }
    };

    // ====================================
    // SMOOTH SCROLL
    // ====================================
    const SmoothScrollManager = {
        init() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => {
                    const targetId = anchor.getAttribute('href');
                    if (targetId === '#') return;

                    const target = document.querySelector(targetId);
                    if (target) {
                        e.preventDefault();
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }
    };

    // ====================================
    // GERAR MINUTA
    // ====================================
    const GerarMinutaManager = {
        init() {
            const gerarMinutaBtn = document.getElementById('gerarMinutaBtn');
            if (!gerarMinutaBtn) return;

            gerarMinutaBtn.addEventListener('click', () => {
                this.gerarMinuta(gerarMinutaBtn);
            });
        },

        gerarMinuta(btn) {
            // Desabilitar botão temporariamente
            const originalContent = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = `
                <svg class="animate-spin" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Gerando...
            `;

            // Simular processamento
            setTimeout(() => {
                // Restaurar botão
                btn.disabled = false;
                btn.innerHTML = originalContent;

                // Exibir toast de sucesso
                if (window.MinutasUI && window.MinutasUI.toast) {
                    window.MinutasUI.toast.success('Minuta gerada com sucesso! A minuta está pronta para revisão.', 6000);
                }

                // Atualizar status do protocolo na sidebar
                const protocolStatus = document.querySelector('.sidebar-protocol-status');
                if (protocolStatus) {
                    protocolStatus.textContent = 'Quase pronto!';
                    protocolStatus.classList.remove('badge-warning-soft');
                    protocolStatus.classList.add('badge-success-soft');
                }

                // Opcional: Scroll para o topo
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }, 1500);
        }
    };

    // ====================================
    // INICIALIZAÇÃO
    // ====================================
    function init() {
        ThemeManager.init();
        AccordionManager.init();
        TabsManager.init();
        SidebarManager.init();
        InstructionsPanelManager.init();
        ModalManager.init();
        TooltipManager.init();
        ToastManager.init();
        SmoothScrollManager.init();
        GerarMinutaManager.init();
    }

    // Inicializar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expor APIs globalmente
    window.MinutasUI = {
        theme: ThemeManager,
        accordion: AccordionManager,
        tabs: TabsManager,
        sidebar: SidebarManager,
        modal: ModalManager,
        toast: ToastManager
    };

})();

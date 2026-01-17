/**
 * Sistema de Minutas - Validação de Formulários
 * Máscaras de input, validação e autocomplete de CEP
 */

(function() {
    'use strict';

    // ====================================
    // MÁSCARAS DE INPUT
    // ====================================
    const InputMasks = {
        // Aplicar máscara de CPF: 000.000.000-00
        cpf(value) {
            return value
                .replace(/\D/g, '')
                .replace(/(\d{3})(\d)/, '$1.$2')
                .replace(/(\d{3})(\d)/, '$1.$2')
                .replace(/(\d{3})(\d{1,2})/, '$1-$2')
                .replace(/(-\d{2})\d+?$/, '$1');
        },

        // Aplicar máscara de CNPJ: 00.000.000/0000-00
        cnpj(value) {
            return value
                .replace(/\D/g, '')
                .replace(/(\d{2})(\d)/, '$1.$2')
                .replace(/(\d{3})(\d)/, '$1.$2')
                .replace(/(\d{3})(\d)/, '$1/$2')
                .replace(/(\d{4})(\d{1,2})/, '$1-$2')
                .replace(/(-\d{2})\d+?$/, '$1');
        },

        // Aplicar máscara de CEP: 00000-000
        cep(value) {
            return value
                .replace(/\D/g, '')
                .replace(/(\d{5})(\d)/, '$1-$2')
                .replace(/(-\d{3})\d+?$/, '$1');
        },

        // Aplicar máscara de telefone: (00) 00000-0000 ou (00) 0000-0000
        phone(value) {
            const cleaned = value.replace(/\D/g, '');
            if (cleaned.length > 10) {
                return cleaned
                    .replace(/(\d{2})(\d)/, '($1) $2')
                    .replace(/(\d{5})(\d)/, '$1-$2')
                    .replace(/(-\d{4})\d+?$/, '$1');
            } else {
                return cleaned
                    .replace(/(\d{2})(\d)/, '($1) $2')
                    .replace(/(\d{4})(\d)/, '$1-$2')
                    .replace(/(-\d{4})\d+?$/, '$1');
            }
        },

        // Aplicar máscara de RG (genérica): 00.000.000-X
        rg(value) {
            return value
                .replace(/[^\dXx]/g, '')
                .replace(/(\d{2})(\d)/, '$1.$2')
                .replace(/(\d{3})(\d)/, '$1.$2')
                .replace(/(\d{3})([\dXx]{1})/, '$1-$2')
                .toUpperCase();
        },

        // Aplicar máscara de data: 00/00/0000
        date(value) {
            return value
                .replace(/\D/g, '')
                .replace(/(\d{2})(\d)/, '$1/$2')
                .replace(/(\d{2})(\d)/, '$1/$2')
                .replace(/(\/\d{4})\d+?$/, '$1');
        },

        // Aplicar máscara de moeda: R$ 0.000,00
        currency(value) {
            // Remover tudo exceto números
            let number = value.replace(/\D/g, '');

            // Converter para número com decimais
            number = (parseInt(number, 10) / 100).toFixed(2);

            // Formatar como moeda brasileira
            return 'R$ ' + number
                .replace('.', ',')
                .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        },

        // Máscara de moeda sem símbolo
        currencyPlain(value) {
            let number = value.replace(/\D/g, '');
            number = (parseInt(number, 10) / 100).toFixed(2);
            return number
                .replace('.', ',')
                .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        },

        // Máscara de porcentagem: 00,00%
        percentage(value) {
            let number = value.replace(/\D/g, '');
            number = (parseInt(number, 10) / 100).toFixed(2);
            return number.replace('.', ',') + '%';
        },

        // Máscara de área: 0.000,00 m²
        area(value) {
            let number = value.replace(/\D/g, '');
            number = (parseInt(number, 10) / 100).toFixed(2);
            return number
                .replace('.', ',')
                .replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' m²';
        },

        // Máscara de matrícula: 000.000
        matricula(value) {
            return value
                .replace(/\D/g, '')
                .replace(/(\d{3})(\d)/, '$1.$2')
                .replace(/(\.\d{3})\d+?$/, '$1');
        },

        // Apenas números
        numeric(value) {
            return value.replace(/\D/g, '');
        },

        // Apenas letras e espaços
        alpha(value) {
            return value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
        },

        // Letras, números e espaços
        alphanumeric(value) {
            return value.replace(/[^a-zA-ZÀ-ÿ0-9\s]/g, '');
        }
    };

    // ====================================
    // VALIDADORES
    // ====================================
    const Validators = {
        // Validar CPF
        cpf(value) {
            const cpf = value.replace(/\D/g, '');

            if (cpf.length !== 11) return false;

            // Verificar CPFs inválidos conhecidos
            if (/^(\d)\1+$/.test(cpf)) return false;

            // Validar dígitos verificadores
            let sum = 0;
            let remainder;

            for (let i = 1; i <= 9; i++) {
                sum += parseInt(cpf.substring(i - 1, i)) * (11 - i);
            }

            remainder = (sum * 10) % 11;
            if (remainder === 10 || remainder === 11) remainder = 0;
            if (remainder !== parseInt(cpf.substring(9, 10))) return false;

            sum = 0;
            for (let i = 1; i <= 10; i++) {
                sum += parseInt(cpf.substring(i - 1, i)) * (12 - i);
            }

            remainder = (sum * 10) % 11;
            if (remainder === 10 || remainder === 11) remainder = 0;
            if (remainder !== parseInt(cpf.substring(10, 11))) return false;

            return true;
        },

        // Validar CNPJ
        cnpj(value) {
            const cnpj = value.replace(/\D/g, '');

            if (cnpj.length !== 14) return false;

            // Verificar CNPJs inválidos conhecidos
            if (/^(\d)\1+$/.test(cnpj)) return false;

            // Validar dígitos verificadores
            let size = cnpj.length - 2;
            let numbers = cnpj.substring(0, size);
            const digits = cnpj.substring(size);
            let sum = 0;
            let pos = size - 7;

            for (let i = size; i >= 1; i--) {
                sum += numbers.charAt(size - i) * pos--;
                if (pos < 2) pos = 9;
            }

            let result = sum % 11 < 2 ? 0 : 11 - sum % 11;
            if (result !== parseInt(digits.charAt(0))) return false;

            size = size + 1;
            numbers = cnpj.substring(0, size);
            sum = 0;
            pos = size - 7;

            for (let i = size; i >= 1; i--) {
                sum += numbers.charAt(size - i) * pos--;
                if (pos < 2) pos = 9;
            }

            result = sum % 11 < 2 ? 0 : 11 - sum % 11;
            if (result !== parseInt(digits.charAt(1))) return false;

            return true;
        },

        // Validar CEP
        cep(value) {
            const cep = value.replace(/\D/g, '');
            return cep.length === 8;
        },

        // Validar e-mail
        email(value) {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(value);
        },

        // Validar telefone
        phone(value) {
            const phone = value.replace(/\D/g, '');
            return phone.length >= 10 && phone.length <= 11;
        },

        // Validar data
        date(value) {
            const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
            const match = value.match(regex);

            if (!match) return false;

            const day = parseInt(match[1], 10);
            const month = parseInt(match[2], 10);
            const year = parseInt(match[3], 10);

            if (month < 1 || month > 12) return false;
            if (day < 1 || day > 31) return false;
            if (year < 1900 || year > 2100) return false;

            // Verificar dias por mês
            const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

            // Ano bissexto
            if (year % 400 === 0 || (year % 100 !== 0 && year % 4 === 0)) {
                daysInMonth[1] = 29;
            }

            return day <= daysInMonth[month - 1];
        },

        // Validar se campo está preenchido
        required(value) {
            return value !== null && value !== undefined && value.trim() !== '';
        },

        // Validar comprimento mínimo
        minLength(value, length) {
            return value.length >= length;
        },

        // Validar comprimento máximo
        maxLength(value, length) {
            return value.length <= length;
        }
    };

    // ====================================
    // FORM VALIDATION MANAGER
    // ====================================
    class FormValidator {
        constructor(formElement, options = {}) {
            this.form = formElement;
            this.options = {
                validateOnBlur: true,
                validateOnInput: false,
                showErrors: true,
                scrollToError: true,
                ...options
            };

            this.rules = new Map();
            this.init();
        }

        init() {
            // Configurar máscaras automáticas
            this.setupMasks();

            // Configurar validação em blur
            if (this.options.validateOnBlur) {
                this.form.addEventListener('blur', (e) => {
                    if (e.target.matches('input, select, textarea')) {
                        this.validateField(e.target);
                    }
                }, true);
            }

            // Configurar validação em input
            if (this.options.validateOnInput) {
                this.form.addEventListener('input', (e) => {
                    if (e.target.matches('input, select, textarea')) {
                        this.validateField(e.target);
                    }
                });
            }

            // Interceptar submit
            this.form.addEventListener('submit', (e) => {
                if (!this.validateForm()) {
                    e.preventDefault();
                }
            });
        }

        setupMasks() {
            this.form.querySelectorAll('[data-mask]').forEach(input => {
                const maskType = input.dataset.mask;
                const maskFn = InputMasks[maskType];

                if (!maskFn) return;

                input.addEventListener('input', (e) => {
                    const cursorPos = e.target.selectionStart;
                    const oldLength = e.target.value.length;

                    e.target.value = maskFn(e.target.value);

                    const newLength = e.target.value.length;
                    const newPos = cursorPos + (newLength - oldLength);

                    // Restaurar posição do cursor
                    e.target.setSelectionRange(newPos, newPos);
                });

                // Aplicar máscara no valor inicial
                if (input.value) {
                    input.value = maskFn(input.value);
                }
            });
        }

        addRule(fieldName, rule) {
            if (!this.rules.has(fieldName)) {
                this.rules.set(fieldName, []);
            }
            this.rules.get(fieldName).push(rule);
            return this;
        }

        validateField(field) {
            const name = field.name || field.id;
            const value = field.value;
            const errors = [];

            // Validação required nativa
            if (field.required && !Validators.required(value)) {
                errors.push('Este campo é obrigatório');
            }

            // Validação por tipo de máscara
            const maskType = field.dataset.mask;
            if (maskType && value && Validators[maskType]) {
                if (!Validators[maskType](value)) {
                    errors.push(this.getDefaultErrorMessage(maskType));
                }
            }

            // Validação por regras customizadas
            const rules = this.rules.get(name) || [];
            rules.forEach(rule => {
                if (!rule.validator(value, field)) {
                    errors.push(rule.message);
                }
            });

            // Mostrar/esconder erros
            if (this.options.showErrors) {
                this.setFieldError(field, errors[0] || null);
            }

            return errors.length === 0;
        }

        validateForm() {
            let isValid = true;
            let firstInvalidField = null;

            this.form.querySelectorAll('input, select, textarea').forEach(field => {
                if (!this.validateField(field)) {
                    isValid = false;
                    if (!firstInvalidField) {
                        firstInvalidField = field;
                    }
                }
            });

            // Scroll até primeiro campo inválido
            if (!isValid && firstInvalidField && this.options.scrollToError) {
                firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstInvalidField.focus();
            }

            return isValid;
        }

        setFieldError(field, message) {
            const wrapper = field.closest('.form-group') || field.parentElement;

            // Remover erro anterior
            const existingError = wrapper.querySelector('.form-error');
            if (existingError) {
                existingError.remove();
            }

            field.classList.remove('input-error', 'input-success');

            if (message) {
                field.classList.add('input-error');

                const errorEl = document.createElement('span');
                errorEl.className = 'form-error';
                errorEl.textContent = message;

                // Inserir após o input
                field.insertAdjacentElement('afterend', errorEl);
            } else if (field.value) {
                field.classList.add('input-success');
            }
        }

        getDefaultErrorMessage(type) {
            const messages = {
                cpf: 'CPF inválido',
                cnpj: 'CNPJ inválido',
                cep: 'CEP inválido',
                email: 'E-mail inválido',
                phone: 'Telefone inválido',
                date: 'Data inválida'
            };
            return messages[type] || 'Valor inválido';
        }

        reset() {
            this.form.querySelectorAll('input, select, textarea').forEach(field => {
                this.setFieldError(field, null);
            });
            this.form.reset();
        }
    }

    // ====================================
    // AUTOCOMPLETE DE CEP (VIA CEP)
    // ====================================
    const CepAutocomplete = {
        init() {
            document.querySelectorAll('[data-cep-autocomplete]').forEach(input => {
                this.setupCepField(input);
            });
        },

        setupCepField(input) {
            input.addEventListener('blur', async () => {
                const cep = input.value.replace(/\D/g, '');

                if (cep.length !== 8) return;

                const fields = this.getRelatedFields(input);
                this.setLoading(input, true);

                try {
                    const data = await this.fetchAddress(cep);

                    if (data && !data.erro) {
                        this.fillFields(fields, data);
                        this.showSuccess(input);
                    } else {
                        this.showError(input, 'CEP não encontrado');
                    }
                } catch (error) {
                    this.showError(input, 'Erro ao buscar CEP');
                } finally {
                    this.setLoading(input, false);
                }
            });
        },

        async fetchAddress(cep) {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            return response.json();
        },

        getRelatedFields(cepInput) {
            const form = cepInput.closest('form') || cepInput.closest('.form-section') || document;
            const prefix = cepInput.dataset.cepPrefix || '';

            return {
                logradouro: form.querySelector(`[name="${prefix}logradouro"], [data-cep-field="logradouro"]`),
                bairro: form.querySelector(`[name="${prefix}bairro"], [data-cep-field="bairro"]`),
                cidade: form.querySelector(`[name="${prefix}cidade"], [data-cep-field="cidade"]`),
                uf: form.querySelector(`[name="${prefix}uf"], [data-cep-field="uf"]`),
                complemento: form.querySelector(`[name="${prefix}complemento"], [data-cep-field="complemento"]`)
            };
        },

        fillFields(fields, data) {
            if (fields.logradouro && data.logradouro) {
                fields.logradouro.value = data.logradouro;
                fields.logradouro.dispatchEvent(new Event('input', { bubbles: true }));
            }

            if (fields.bairro && data.bairro) {
                fields.bairro.value = data.bairro;
                fields.bairro.dispatchEvent(new Event('input', { bubbles: true }));
            }

            if (fields.cidade && data.localidade) {
                fields.cidade.value = data.localidade;
                fields.cidade.dispatchEvent(new Event('input', { bubbles: true }));
            }

            if (fields.uf && data.uf) {
                fields.uf.value = data.uf;
                fields.uf.dispatchEvent(new Event('change', { bubbles: true }));
            }
        },

        setLoading(input, isLoading) {
            const wrapper = input.closest('.form-group') || input.parentElement;

            if (isLoading) {
                wrapper.classList.add('loading');
                input.disabled = true;
            } else {
                wrapper.classList.remove('loading');
                input.disabled = false;
            }
        },

        showSuccess(input) {
            input.classList.remove('input-error');
            input.classList.add('input-success');

            if (window.MinutasUI?.toast) {
                window.MinutasUI.toast.success('Endereço encontrado!', 3000);
            }
        },

        showError(input, message) {
            input.classList.remove('input-success');
            input.classList.add('input-error');

            if (window.MinutasUI?.toast) {
                window.MinutasUI.toast.error(message);
            }
        }
    };

    // ====================================
    // DYNAMIC FORM FIELDS
    // ====================================
    const DynamicFields = {
        init() {
            // Botões de adicionar campo
            document.querySelectorAll('[data-add-field]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const templateId = btn.dataset.addField;
                    const container = document.querySelector(btn.dataset.container);
                    this.addField(templateId, container);
                });
            });

            // Delegação para remover campos
            document.addEventListener('click', (e) => {
                if (e.target.closest('[data-remove-field]')) {
                    const btn = e.target.closest('[data-remove-field]');
                    const field = btn.closest('.dynamic-field');
                    this.removeField(field);
                }
            });
        },

        addField(templateId, container) {
            const template = document.getElementById(templateId);
            if (!template || !container) return;

            const clone = template.content.cloneNode(true);
            const index = container.querySelectorAll('.dynamic-field').length;

            // Atualizar índices nos names/ids
            clone.querySelectorAll('[name], [id], [for]').forEach(el => {
                ['name', 'id', 'for'].forEach(attr => {
                    if (el.hasAttribute(attr)) {
                        el.setAttribute(attr, el.getAttribute(attr).replace('{index}', index));
                    }
                });
            });

            container.appendChild(clone);

            // Reinicializar máscaras no novo campo
            container.querySelectorAll('[data-mask]:not([data-mask-initialized])').forEach(input => {
                input.dataset.maskInitialized = 'true';
                const maskFn = InputMasks[input.dataset.mask];
                if (maskFn) {
                    input.addEventListener('input', (e) => {
                        e.target.value = maskFn(e.target.value);
                    });
                }
            });

            // Animar entrada
            const newField = container.lastElementChild;
            newField.style.opacity = '0';
            newField.style.transform = 'translateY(-10px)';

            requestAnimationFrame(() => {
                newField.style.transition = 'opacity 0.3s, transform 0.3s';
                newField.style.opacity = '1';
                newField.style.transform = 'translateY(0)';
            });
        },

        removeField(field) {
            if (!field) return;

            // Verificar se é o último campo
            const container = field.parentElement;
            const minFields = parseInt(container.dataset.minFields || '0', 10);

            if (container.querySelectorAll('.dynamic-field').length <= minFields) {
                if (window.MinutasUI?.toast) {
                    window.MinutasUI.toast.warning('Mínimo de campos atingido');
                }
                return;
            }

            // Animar saída
            field.style.transition = 'opacity 0.3s, transform 0.3s';
            field.style.opacity = '0';
            field.style.transform = 'translateY(-10px)';

            setTimeout(() => {
                field.remove();
            }, 300);
        }
    };

    // ====================================
    // INICIALIZAÇÃO
    // ====================================
    function init() {
        CepAutocomplete.init();
        DynamicFields.init();

        // Auto-inicializar formulários com data-validate
        document.querySelectorAll('form[data-validate]').forEach(form => {
            new FormValidator(form);
        });
    }

    // Inicializar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expor APIs globalmente
    window.InputMasks = InputMasks;
    window.Validators = Validators;
    window.FormValidator = FormValidator;
    window.CepAutocomplete = CepAutocomplete;

})();

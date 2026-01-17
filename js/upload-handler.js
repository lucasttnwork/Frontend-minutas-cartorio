/**
 * Sistema de Minutas - Upload Handler
 * Gerencia upload de arquivos com drag & drop e progress bar
 */

(function() {
    'use strict';

    // ====================================
    // CONFIGURAÇÃO
    // ====================================
    const CONFIG = {
        maxFileSize: 10 * 1024 * 1024, // 10MB
        maxFiles: 20,
        allowedTypes: [
            'application/pdf',
            'image/jpeg',
            'image/jpg',
            'image/png',
            'image/gif',
            'image/webp',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ],
        allowedExtensions: ['.pdf', '.jpg', '.jpeg', '.png', '.gif', '.webp', '.doc', '.docx']
    };

    // ====================================
    // UPLOAD MANAGER
    // ====================================
    class UploadManager {
        constructor(dropzoneElement, options = {}) {
            this.dropzone = dropzoneElement;
            this.options = { ...CONFIG, ...options };
            this.files = [];
            this.fileInput = this.dropzone.querySelector('input[type="file"]');
            this.fileList = document.querySelector(options.fileListSelector || '.file-list');

            this.init();
        }

        init() {
            this.setupDropzone();
            this.setupFileInput();
            this.setupPasteHandler();
        }

        setupDropzone() {
            // Prevenir comportamento padrão do browser
            ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
                this.dropzone.addEventListener(eventName, (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                });
            });

            // Efeitos visuais de drag
            ['dragenter', 'dragover'].forEach(eventName => {
                this.dropzone.addEventListener(eventName, () => {
                    this.dropzone.classList.add('dragover');
                });
            });

            ['dragleave', 'drop'].forEach(eventName => {
                this.dropzone.addEventListener(eventName, () => {
                    this.dropzone.classList.remove('dragover');
                });
            });

            // Handler de drop
            this.dropzone.addEventListener('drop', (e) => {
                const files = e.dataTransfer.files;
                this.handleFiles(files);
            });

            // Click para selecionar
            this.dropzone.addEventListener('click', (e) => {
                if (e.target.closest('button') || e.target.closest('a')) return;
                this.fileInput?.click();
            });
        }

        setupFileInput() {
            if (!this.fileInput) {
                this.fileInput = document.createElement('input');
                this.fileInput.type = 'file';
                this.fileInput.multiple = true;
                this.fileInput.accept = this.options.allowedExtensions.join(',');
                this.fileInput.style.display = 'none';
                this.dropzone.appendChild(this.fileInput);
            }

            this.fileInput.addEventListener('change', (e) => {
                this.handleFiles(e.target.files);
                e.target.value = ''; // Reset para permitir selecionar mesmo arquivo
            });
        }

        setupPasteHandler() {
            document.addEventListener('paste', (e) => {
                if (!this.dropzone.contains(document.activeElement)) return;

                const items = e.clipboardData?.items;
                if (!items) return;

                const files = [];
                for (let item of items) {
                    if (item.kind === 'file') {
                        const file = item.getAsFile();
                        if (file) files.push(file);
                    }
                }

                if (files.length > 0) {
                    this.handleFiles(files);
                }
            });
        }

        handleFiles(filesList) {
            const files = Array.from(filesList);

            // Verificar limite de arquivos
            if (this.files.length + files.length > this.options.maxFiles) {
                this.showError(`Máximo de ${this.options.maxFiles} arquivos permitidos.`);
                return;
            }

            files.forEach(file => {
                // Validar tipo
                if (!this.validateFileType(file)) {
                    this.showError(`Tipo de arquivo não permitido: ${file.name}`);
                    return;
                }

                // Validar tamanho
                if (!this.validateFileSize(file)) {
                    this.showError(`Arquivo muito grande: ${file.name} (máx. ${this.formatSize(this.options.maxFileSize)})`);
                    return;
                }

                // Verificar duplicata
                if (this.files.some(f => f.name === file.name && f.size === file.size)) {
                    this.showError(`Arquivo já adicionado: ${file.name}`);
                    return;
                }

                // Adicionar à lista
                this.addFile(file);
            });
        }

        validateFileType(file) {
            // Verificar MIME type
            if (this.options.allowedTypes.includes(file.type)) {
                return true;
            }

            // Verificar extensão como fallback
            const extension = '.' + file.name.split('.').pop().toLowerCase();
            return this.options.allowedExtensions.includes(extension);
        }

        validateFileSize(file) {
            return file.size <= this.options.maxFileSize;
        }

        addFile(file) {
            const fileData = {
                id: this.generateId(),
                file: file,
                name: file.name,
                size: file.size,
                type: file.type,
                status: 'pending', // pending, uploading, uploaded, error
                progress: 0,
                preview: null
            };

            this.files.push(fileData);

            // Gerar preview se for imagem
            if (file.type.startsWith('image/')) {
                this.generatePreview(fileData);
            }

            // Renderizar na lista
            this.renderFileItem(fileData);

            // Simular upload (em produção, fazer upload real)
            this.simulateUpload(fileData);

            // Disparar evento
            this.dispatchEvent('fileadded', fileData);
        }

        generatePreview(fileData) {
            const reader = new FileReader();
            reader.onload = (e) => {
                fileData.preview = e.target.result;
                this.updateFileItem(fileData);
            };
            reader.readAsDataURL(fileData.file);
        }

        renderFileItem(fileData) {
            if (!this.fileList) return;

            // Remover placeholder de "nenhum arquivo"
            const placeholder = this.fileList.querySelector('.file-list-empty');
            if (placeholder) {
                placeholder.style.display = 'none';
            }

            const item = document.createElement('div');
            item.className = 'file-item';
            item.dataset.fileId = fileData.id;

            item.innerHTML = `
                <div class="file-icon">
                    ${this.getFileIcon(fileData.type)}
                </div>
                <div class="file-info">
                    <div class="file-name">${this.escapeHtml(fileData.name)}</div>
                    <div class="file-meta">
                        <span class="file-size">${this.formatSize(fileData.size)}</span>
                        <span class="file-status" data-status="${fileData.status}">
                            ${this.getStatusText(fileData.status)}
                        </span>
                    </div>
                    <div class="file-progress">
                        <div class="file-progress-bar" style="width: ${fileData.progress}%"></div>
                    </div>
                </div>
                <div class="file-actions">
                    <button type="button" class="btn btn-ghost btn-icon-only btn-sm file-remove"
                            aria-label="Remover arquivo" data-tooltip="Remover">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            `;

            // Event listener para remover
            item.querySelector('.file-remove').addEventListener('click', () => {
                this.removeFile(fileData.id);
            });

            this.fileList.appendChild(item);
        }

        updateFileItem(fileData) {
            const item = this.fileList?.querySelector(`[data-file-id="${fileData.id}"]`);
            if (!item) return;

            // Atualizar status
            const statusEl = item.querySelector('.file-status');
            if (statusEl) {
                statusEl.dataset.status = fileData.status;
                statusEl.textContent = this.getStatusText(fileData.status);
            }

            // Atualizar progress
            const progressBar = item.querySelector('.file-progress-bar');
            if (progressBar) {
                progressBar.style.width = `${fileData.progress}%`;

                // Esconder progress quando completo
                if (fileData.progress >= 100 || fileData.status === 'error') {
                    setTimeout(() => {
                        item.querySelector('.file-progress').style.display = 'none';
                    }, 300);
                }
            }

            // Atualizar classe do item
            item.className = `file-item file-item-${fileData.status}`;
        }

        removeFile(fileId) {
            const index = this.files.findIndex(f => f.id === fileId);
            if (index === -1) return;

            const fileData = this.files[index];
            this.files.splice(index, 1);

            // Remover do DOM
            const item = this.fileList?.querySelector(`[data-file-id="${fileId}"]`);
            if (item) {
                item.classList.add('removing');
                setTimeout(() => {
                    item.remove();

                    // Mostrar placeholder se lista vazia
                    if (this.files.length === 0) {
                        const placeholder = this.fileList.querySelector('.file-list-empty');
                        if (placeholder) {
                            placeholder.style.display = 'flex';
                        }
                    }
                }, 300);
            }

            // Disparar evento
            this.dispatchEvent('fileremoved', fileData);
        }

        simulateUpload(fileData) {
            fileData.status = 'uploading';
            this.updateFileItem(fileData);

            const duration = 1000 + Math.random() * 2000; // 1-3 segundos
            const interval = 50;
            const increment = 100 / (duration / interval);

            const timer = setInterval(() => {
                fileData.progress = Math.min(fileData.progress + increment, 100);
                this.updateFileItem(fileData);

                if (fileData.progress >= 100) {
                    clearInterval(timer);
                    fileData.status = 'uploaded';
                    this.updateFileItem(fileData);
                    this.dispatchEvent('fileuploaded', fileData);
                }
            }, interval);
        }

        // Em produção, usar este método para upload real
        async uploadFile(fileData, uploadUrl) {
            fileData.status = 'uploading';
            this.updateFileItem(fileData);

            const formData = new FormData();
            formData.append('file', fileData.file);

            try {
                const response = await fetch(uploadUrl, {
                    method: 'POST',
                    body: formData,
                    // Nota: em produção, adicionar headers de autenticação
                });

                if (!response.ok) {
                    throw new Error('Erro no upload');
                }

                fileData.status = 'uploaded';
                fileData.progress = 100;
                this.updateFileItem(fileData);
                this.dispatchEvent('fileuploaded', fileData);

                return await response.json();
            } catch (error) {
                fileData.status = 'error';
                this.updateFileItem(fileData);
                this.dispatchEvent('fileerror', { ...fileData, error });
                throw error;
            }
        }

        getFileIcon(mimeType) {
            if (mimeType === 'application/pdf') {
                return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                </svg>`;
            }

            if (mimeType.startsWith('image/')) {
                return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                </svg>`;
            }

            return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
            </svg>`;
        }

        getStatusText(status) {
            const texts = {
                pending: 'Pendente',
                uploading: 'Enviando...',
                uploaded: 'Enviado',
                error: 'Erro'
            };
            return texts[status] || status;
        }

        formatSize(bytes) {
            if (bytes === 0) return '0 Bytes';

            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));

            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        }

        generateId() {
            return 'file_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }

        escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        showError(message) {
            if (window.MinutasUI?.toast) {
                window.MinutasUI.toast.error(message);
            } else {
                console.error(message);
                alert(message);
            }
        }

        dispatchEvent(eventName, data) {
            this.dropzone.dispatchEvent(new CustomEvent(`upload:${eventName}`, {
                detail: data,
                bubbles: true
            }));
        }

        // Métodos públicos
        getFiles() {
            return this.files;
        }

        clearFiles() {
            const fileIds = this.files.map(f => f.id);
            fileIds.forEach(id => this.removeFile(id));
        }

        hasFiles() {
            return this.files.length > 0;
        }

        getUploadedFiles() {
            return this.files.filter(f => f.status === 'uploaded');
        }
    }

    // ====================================
    // AUTO-INICIALIZAÇÃO
    // ====================================
    function initUploadZones() {
        document.querySelectorAll('.upload-dropzone').forEach(dropzone => {
            if (dropzone.dataset.uploadInitialized) return;
            dropzone.dataset.uploadInitialized = 'true';

            const manager = new UploadManager(dropzone, {
                fileListSelector: dropzone.dataset.fileList || '.file-list'
            });

            // Armazenar referência no elemento
            dropzone.uploadManager = manager;
        });
    }

    // Inicializar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUploadZones);
    } else {
        initUploadZones();
    }

    // Expor classe globalmente
    window.UploadManager = UploadManager;

})();

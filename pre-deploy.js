#!/usr/bin/env node

/**
 * PRE-DEPLOY VALIDATION SCRIPT
 * Instituto EcoVitta - Netlify Deploy Checker
 * 
 * Este script verifica:
 * - Existência de todas as imagens referenciadas
 * - Validação de links e referências
 * - Remoção de variáveis desnecessárias
 * - Otimização para deploy no Netlify
 */

const fs = require('fs');
const path = require('path');

// Cores para output no terminal
const colors = {
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    reset: '\x1b[0m'
};

class PreDeployValidator {
    constructor() {
        this.errors = [];
        this.warnings = [];
        this.fixes = [];
        this.projectRoot = process.cwd();
    }

    log(message, color = 'reset') {
        console.log(`${colors[color]}${message}${colors.reset}`);
    }

    error(message) {
        this.errors.push(message);
        this.log(`❌ ERRO: ${message}`, 'red');
    }

    warning(message) {
        this.warnings.push(message);
        this.log(`⚠️  AVISO: ${message}`, 'yellow');
    }

    success(message) {
        this.fixes.push(message);
        this.log(`✅ ${message}`, 'green');
    }

    info(message) {
        this.log(`ℹ️  ${message}`, 'blue');
    }

    // Verifica se arquivo existe
    fileExists(filePath) {
        const fullPath = path.join(this.projectRoot, filePath);
        return fs.existsSync(fullPath);
    }

    // Lê conteúdo do arquivo
    readFile(filePath) {
        try {
            const fullPath = path.join(this.projectRoot, filePath);
            return fs.readFileSync(fullPath, 'utf8');
        } catch (error) {
            this.error(`Não foi possível ler o arquivo: ${filePath}`);
            return null;
        }
    }

    // Verifica imagens referenciadas nos arquivos HTML
    validateImages() {
        this.info('Verificando imagens referenciadas...');
        
        const htmlFiles = ['index.html', 'politica-privacidade.html', 'termos-uso.html'];
        const imageRegex = /(?:src|href)=["']([^"']*\.(jpg|jpeg|png|svg|gif|webp|ico))["']/gi;
        
        htmlFiles.forEach(file => {
            if (!this.fileExists(file)) {
                this.warning(`Arquivo HTML não encontrado: ${file}`);
                return;
            }

            const content = this.readFile(file);
            if (!content) return;

            let match;
            while ((match = imageRegex.exec(content)) !== null) {
                const imagePath = match[1];
                
                // Ignora URLs externas e data URIs
                if (imagePath.startsWith('http') || imagePath.startsWith('data:') || imagePath.startsWith('//')) {
                    continue;
                }

                if (!this.fileExists(imagePath)) {
                    this.error(`Imagem não encontrada em ${file}: ${imagePath}`);
                } else {
                    this.success(`Imagem validada: ${imagePath}`);
                }
            }
        });
    }

    // Verifica referências de CSS e JS
    validateAssets() {
        this.info('Verificando assets (CSS/JS)...');
        
        const htmlFiles = ['index.html', 'politica-privacidade.html', 'termos-uso.html'];
        const assetRegex = /(?:src|href)=["']([^"']*\.(css|js))["']/gi;
        
        htmlFiles.forEach(file => {
            if (!this.fileExists(file)) return;

            const content = this.readFile(file);
            if (!content) return;

            let match;
            while ((match = assetRegex.exec(content)) !== null) {
                const assetPath = match[1];
                
                // Ignora URLs externas
                if (assetPath.startsWith('http') || assetPath.startsWith('//')) {
                    continue;
                }

                if (!this.fileExists(assetPath)) {
                    this.error(`Asset não encontrado em ${file}: ${assetPath}`);
                } else {
                    this.success(`Asset validado: ${assetPath}`);
                }
            }
        });
    }

    // Verifica estrutura de pastas necessária
    validateFolderStructure() {
        this.info('Verificando estrutura de pastas...');
        
        const requiredFolders = ['assets', 'css', 'js'];
        const requiredFiles = [
            'index.html',
            'netlify.toml',
            '_redirects',
            'robots.txt',
            'sitemap.xml',
            'manifest.json'
        ];

        requiredFolders.forEach(folder => {
            if (!this.fileExists(folder)) {
                this.error(`Pasta obrigatória não encontrada: ${folder}`);
            } else {
                this.success(`Pasta validada: ${folder}`);
            }
        });

        requiredFiles.forEach(file => {
            if (!this.fileExists(file)) {
                this.error(`Arquivo obrigatório não encontrado: ${file}`);
            } else {
                this.success(`Arquivo validado: ${file}`);
            }
        });
    }

    // Remove arquivos desnecessários
    cleanUnnecessaryFiles() {
        this.info('Removendo arquivos desnecessários...');
        
        const unnecessaryFiles = [
            '.DS_Store',
            'Thumbs.db',
            '*.tmp',
            '*.log',
            'node_modules',
            '.env.local',
            '.env.development',
            'package-lock.json',
            'yarn.lock'
        ];

        const unnecessaryPatterns = [
            /\.tmp$/,
            /\.log$/,
            /\.bak$/,
            /\.old$/,
            /~$/
        ];

        // Verifica arquivos na raiz
        try {
            const files = fs.readdirSync(this.projectRoot);
            files.forEach(file => {
                const filePath = path.join(this.projectRoot, file);
                const stat = fs.statSync(filePath);
                
                if (stat.isFile()) {
                    // Verifica se é arquivo desnecessário
                    if (unnecessaryFiles.includes(file) || 
                        unnecessaryPatterns.some(pattern => pattern.test(file))) {
                        try {
                            fs.unlinkSync(filePath);
                            this.success(`Arquivo removido: ${file}`);
                        } catch (error) {
                            this.warning(`Não foi possível remover: ${file}`);
                        }
                    }
                }
            });
        } catch (error) {
            this.warning('Erro ao verificar arquivos desnecessários');
        }
    }

    // Valida configuração do Netlify
    validateNetlifyConfig() {
        this.info('Verificando configuração do Netlify...');
        
        if (!this.fileExists('netlify.toml')) {
            this.error('Arquivo netlify.toml não encontrado');
            return;
        }

        const config = this.readFile('netlify.toml');
        if (!config) return;

        // Verifica configurações essenciais
        const requiredConfigs = [
            'publish = "."',
            '[[headers]]',
            '[[redirects]]'
        ];

        requiredConfigs.forEach(configItem => {
            if (config.includes(configItem)) {
                this.success(`Configuração Netlify validada: ${configItem}`);
            } else {
                this.warning(`Configuração Netlify ausente: ${configItem}`);
            }
        });
    }

    // Otimiza manifest.json
    optimizeManifest() {
        this.info('Otimizando manifest.json...');
        
        if (!this.fileExists('manifest.json')) {
            this.warning('manifest.json não encontrado');
            return;
        }

        try {
            const manifestContent = this.readFile('manifest.json');
            const manifest = JSON.parse(manifestContent);
            
            // Verifica se os ícones existem
            if (manifest.icons) {
                manifest.icons.forEach((icon, index) => {
                    if (!this.fileExists(icon.src)) {
                        this.error(`Ícone do manifest não encontrado: ${icon.src}`);
                        // Remove ícone inexistente
                        manifest.icons.splice(index, 1);
                        this.success(`Ícone removido do manifest: ${icon.src}`);
                    }
                });
            }

            // Salva manifest otimizado
            const optimizedManifest = JSON.stringify(manifest, null, 2);
            fs.writeFileSync(path.join(this.projectRoot, 'manifest.json'), optimizedManifest);
            this.success('Manifest.json otimizado');
            
        } catch (error) {
            this.error('Erro ao processar manifest.json: ' + error.message);
        }
    }

    // Executa todas as validações
    async run() {
        this.log('\n🚀 INICIANDO PRÉ-DEPLOY VALIDATION - INSTITUTO ECOVITTA', 'blue');
        this.log('=' .repeat(60), 'blue');
        
        // Executa todas as verificações
        this.validateFolderStructure();
        this.validateImages();
        this.validateAssets();
        this.validateNetlifyConfig();
        this.optimizeManifest();
        this.cleanUnnecessaryFiles();
        
        // Relatório final
        this.log('\n📊 RELATÓRIO FINAL', 'blue');
        this.log('=' .repeat(30), 'blue');
        
        if (this.errors.length > 0) {
            this.log(`\n❌ ERROS ENCONTRADOS (${this.errors.length}):`, 'red');
            this.errors.forEach(error => this.log(`   • ${error}`, 'red'));
        }
        
        if (this.warnings.length > 0) {
            this.log(`\n⚠️  AVISOS (${this.warnings.length}):`, 'yellow');
            this.warnings.forEach(warning => this.log(`   • ${warning}`, 'yellow'));
        }
        
        if (this.fixes.length > 0) {
            this.log(`\n✅ VALIDAÇÕES APROVADAS (${this.fixes.length}):`, 'green');
            this.fixes.forEach(fix => this.log(`   • ${fix}`, 'green'));
        }
        
        // Resultado final
        if (this.errors.length === 0) {
            this.log('\n🎉 PRÉ-DEPLOY CONCLUÍDO COM SUCESSO!', 'green');
            this.log('✅ Projeto pronto para deploy no Netlify', 'green');
            process.exit(0);
        } else {
            this.log('\n🚫 PRÉ-DEPLOY FALHOU!', 'red');
            this.log('❌ Corrija os erros antes do deploy', 'red');
            process.exit(1);
        }
    }
}

// Executa o validador
if (require.main === module) {
    const validator = new PreDeployValidator();
    validator.run().catch(error => {
        console.error('Erro fatal no pré-deploy:', error);
        process.exit(1);
    });
}

module.exports = PreDeployValidator;
# 🚀 Guia de Pré-Deploy - Instituto EcoVitta

## 📋 Sobre o Pré-Deploy

O script de pré-deploy foi criado para **prevenir erros de deploy no Netlify**, especialmente problemas com imagens não carregadas e referências quebradas.

## ⚡ Execução Rápida

```bash
# Validação completa antes do deploy
npm run predeploy

# Ou executar diretamente
node pre-deploy.js
```

## 🔍 O que o Script Verifica

### ✅ Validações Realizadas

1. **📁 Estrutura de Pastas**
   - Verifica se existem: `assets/`, `css/`, `js/`
   - Confirma arquivos obrigatórios: `index.html`, `netlify.toml`, etc.

2. **🖼️ Imagens Referenciadas**
   - Escaneia todos os arquivos HTML
   - Verifica se todas as imagens existem fisicamente
   - Detecta referências quebradas (src, href)

3. **📦 Assets (CSS/JS)**
   - Valida referências de arquivos CSS e JavaScript
   - Confirma que todos os assets existem

4. **⚙️ Configuração Netlify**
   - Verifica `netlify.toml`
   - Confirma headers e redirects

5. **📱 Manifest PWA**
   - Otimiza `manifest.json`
   - Remove ícones inexistentes

6. **🧹 Limpeza**
   - Remove arquivos desnecessários
   - Limpa temporários e logs

## 🛠️ Configuração Automática

### No Netlify (Automático)

O `netlify.toml` já está configurado para executar o pré-deploy:

```toml
[build]
  publish = "."
  command = "npm run predeploy"
```

### Scripts Disponíveis

```json
{
  "scripts": {
    "predeploy": "node pre-deploy.js",
    "deploy": "npm run predeploy && echo 'Deploy ready'",
    "validate": "node pre-deploy.js",
    "test": "npm run validate"
  }
}
```

## 🚨 Resolução de Problemas

### Erro: "Imagem não encontrada"

```bash
❌ ERRO: Imagem não encontrada em index.html: assets/logo-missing.png
```

**Solução:**
1. Verifique se o arquivo existe na pasta `assets/`
2. Corrija o nome do arquivo no HTML
3. Adicione a imagem faltante

### Erro: "Asset não encontrado"

```bash
❌ ERRO: Asset não encontrado em index.html: css/missing-style.css
```

**Solução:**
1. Verifique se o arquivo CSS/JS existe
2. Corrija o caminho no HTML
3. Mova o arquivo para a pasta correta

### Erro: "Pasta obrigatória não encontrada"

```bash
❌ ERRO: Pasta obrigatória não encontrada: assets
```

**Solução:**
```bash
mkdir assets css js
```

## 📊 Exemplo de Saída Bem-Sucedida

```bash
🚀 INICIANDO PRÉ-DEPLOY VALIDATION - INSTITUTO ECOVITTA
============================================================
ℹ️  Verificando estrutura de pastas...
✅ Pasta validada: assets
✅ Pasta validada: css
✅ Pasta validada: js
✅ Arquivo validado: index.html

ℹ️  Verificando imagens referenciadas...
✅ Imagem validada: assets/logoecovita.jpeg
✅ Imagem validada: assets/mission-icon.svg

📊 RELATÓRIO FINAL
==============================
✅ VALIDAÇÕES APROVADAS (32)

🎉 PRÉ-DEPLOY CONCLUÍDO COM SUCESSO!
✅ Projeto pronto para deploy no Netlify
```

## 🔧 Personalização

### Adicionar Novas Validações

Edite `pre-deploy.js` e adicione na função `run()`:

```javascript
// Sua validação personalizada
this.validateCustomFeature();
```

### Ignorar Arquivos Específicos

Modifique o array `unnecessaryFiles` em `cleanUnnecessaryFiles()`:

```javascript
const unnecessaryFiles = [
    '.DS_Store',
    'Thumbs.db',
    'seu-arquivo-ignorado.txt'
];
```

## 🎯 Benefícios

- ✅ **Previne erros de deploy** no Netlify
- ✅ **Detecta imagens quebradas** antes do deploy
- ✅ **Valida estrutura** do projeto
- ✅ **Limpa arquivos** desnecessários
- ✅ **Otimiza manifest** PWA
- ✅ **Relatório detalhado** de validação

## 🚀 Deploy no Netlify

### Método 1: Deploy Automático (GitHub)

1. Faça push do código para GitHub
2. Netlify executará automaticamente `npm run predeploy`
3. Se passar na validação, fará o deploy

### Método 2: Deploy Manual

```bash
# 1. Execute validação local
npm run predeploy

# 2. Se passou, faça upload para Netlify
# Arraste a pasta para o Netlify Dashboard
```

## 📞 Suporte

Se encontrar problemas:

1. **Execute novamente:** `npm run predeploy`
2. **Verifique os erros** no relatório
3. **Corrija os problemas** indicados
4. **Execute novamente** até passar

---

**✨ Com este pré-deploy, seu site Instituto EcoVitta nunca mais terá problemas de imagens ou referências quebradas no Netlify!**
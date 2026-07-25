# 🌱 Instituto Ecovitta - Website Oficial

> Educação Ambiental para um Futuro Sustentável

Website oficial do Instituto Ecovitta, uma organização dedicada à educação ambiental, conservação da natureza e engajamento comunitário em Londrina-PR.

## 📋 Sobre o Projeto

Este é um website institucional responsivo desenvolvido para o Instituto Ecovitta, apresentando:

- **Informações institucionais** sobre missão, visão e valores
- **Projetos ambientais** em andamento e realizados
- **Sistema de cadastro** para pessoas físicas, jurídicas e organizações
- **Newsletter** para engajamento da comunidade
- **Páginas legais** (Política de Privacidade e Termos de Uso)

## 🚀 Deploy no GitHub e Netlify

### Pré-requisitos

- Conta no [GitHub](https://github.com)
- Conta no [Netlify](https://netlify.com)
- Git instalado localmente

### 📁 Estrutura do Projeto

```
institutoecovita/
├── assets/
│   └── logoecovita.svg          # Logo do instituto (SVG otimizado)
├── index.html                   # Página principal
├── styles.css                   # Estilos CSS
├── main.js                      # JavaScript funcional
├── politica-privacidade.html    # Política de Privacidade
├── termos-uso.html             # Termos de Uso
├── netlify.toml                # Configurações do Netlify
├── _redirects                  # Redirecionamentos do Netlify
├── robots.txt                  # SEO - Robots
├── sitemap.xml                 # SEO - Sitemap
├── .gitignore                  # Arquivos ignorados pelo Git
└── README.md                   # Este arquivo
```

### 🔧 Deploy no GitHub

1. **Criar repositório no GitHub:**
   ```bash
   # No GitHub, criar novo repositório chamado 'instituto-ecovitta'
   ```

2. **Inicializar Git localmente:**
   ```bash
   git init
   git add .
   git commit -m "🎉 Initial commit: Instituto Ecovitta website"
   ```

3. **Conectar ao repositório remoto:**
   ```bash
   git remote add origin https://github.com/SEU_USUARIO/instituto-ecovitta.git
   git branch -M main
   git push -u origin main
   ```

### 🌐 Deploy no Netlify

#### Opção 1: Deploy via GitHub (Recomendado)

1. **Conectar repositório:**
   - Acesse [Netlify](https://netlify.com)
   - Clique em "New site from Git"
   - Conecte sua conta GitHub
   - Selecione o repositório `instituto-ecovitta`

2. **Configurações de build:**
   - **Build command:** `echo "No build needed"`
   - **Publish directory:** `.` (raiz do projeto)
   - **Branch:** `main`

3. **Deploy automático:**
   - O Netlify detectará automaticamente o `netlify.toml`
   - Deploy será executado automaticamente a cada push

#### Opção 2: Deploy Manual

1. **Preparar arquivos:**
   ```bash
   # Criar arquivo ZIP com todos os arquivos
   # Excluir: .git/, node_modules/, .env
   ```

2. **Upload manual:**
   - Acesse Netlify Dashboard
   - Arraste a pasta do projeto para a área de deploy

### ⚙️ Configurações Importantes

#### Netlify.toml
O arquivo `netlify.toml` já está configurado com:
- Headers de segurança
- Cache otimizado
- Compressão de assets
- Redirecionamentos

#### _redirects
Redirecionamentos configurados para:
- URLs amigáveis (`/sobre` → `/#about`)
- Páginas específicas (`/privacidade` → `/politica-privacidade.html`)
- Redes sociais (`/instagram` → perfil do Instagram)

### 🔍 Verificações Pós-Deploy

#### ✅ Checklist de Funcionalidades

- [ ] **Navegação:** Menu responsivo funcionando
- [ ] **Formulários:** Validação e máscaras ativas
- [ ] **Imagens:** Logo SVG carregando corretamente
- [ ] **Links:** Todos os links internos funcionando
- [ ] **SEO:** Meta tags e structured data presentes
- [ ] **Performance:** CSS e JS minificados
- [ ] **Segurança:** Headers de segurança configurados

#### 🧪 Testes Recomendados

1. **Responsividade:**
   - Testar em dispositivos móveis
   - Verificar breakpoints do CSS

2. **Performance:**
   - [Google PageSpeed Insights](https://pagespeed.web.dev/)
   - [GTmetrix](https://gtmetrix.com/)

3. **SEO:**
   - [Google Search Console](https://search.google.com/search-console)
   - Verificar sitemap.xml

4. **Acessibilidade:**
   - [WAVE Web Accessibility Evaluator](https://wave.webaim.org/)

### 🔧 Manutenção e Atualizações

#### Atualizações de Conteúdo
```bash
# Fazer alterações nos arquivos
git add .
git commit -m "📝 Update: descrição da alteração"
git push origin main
# Deploy automático no Netlify
```

#### Monitoramento
- **Netlify Analytics:** Métricas de tráfego
- **Google Analytics:** Comportamento dos usuários
- **Uptime monitoring:** Disponibilidade do site

### 🌍 URLs e Domínio

#### URLs Padrão
- **Netlify:** `https://instituto-ecovitta.netlify.app`
- **Domínio personalizado:** `https://institutoecovitta.org` (configurar no Netlify)

#### Configurar Domínio Personalizado
1. No Netlify Dashboard → Domain settings
2. Add custom domain
3. Configurar DNS do domínio
4. Ativar HTTPS automático

### 📞 Suporte e Contato

- **Instituto Ecovitta:** contato@institutoecovitta.org
- **Telefone:** +55 43 999301000
- **Endereço:** Rua Pensilvania, 314, Jd Kennedy - Londrina/PR

### 📄 Licença

© 2024 Instituto Ecovitta. Todos os direitos reservados.
Desenvolvido com ❤️ para um futuro sustentável.

---

**🚀 Site pronto para produção!** 
Todos os arquivos foram otimizados e configurados para deploy sem erros.

## 🚀 Características

- **HTML5 Semântico** - Estrutura acessível e SEO-friendly
- **CSS3 Moderno** - Design responsivo com Flexbox e Grid
- **JavaScript Vanilla** - Funcionalidades interativas sem frameworks
- **Performance Otimizada** - Carregamento rápido e eficiente
- **SEO Completo** - Meta tags, structured data e sitemap
- **Acessibilidade WCAG 2.1 AA** - Inclusivo para todos os usuários
- **Mobile First** - Responsivo em todos os dispositivos

## 📁 Estrutura do Projeto

```
html-ecovitta/
├── 📄 index.html              # Página principal
├── 📄 politica-privacidade.html # Política de privacidade
├── 📄 termos-uso.html         # Termos de uso
├── 📄 _redirects              # Configuração Netlify SPA
├── 📄 robots.txt              # SEO crawlers
├── 📄 sitemap.xml             # Mapa do site
├── 📁 css/
│   └── 📄 styles.css          # Estilos principais
├── 📁 js/
│   └── 📄 main.js             # JavaScript principal
├── 📁 assets/
│   └── 🖼️ logoecovita.jpeg    # Logo institucional
└── 📄 README.md               # Este arquivo
```

## 🎯 Funcionalidades

### 🏠 **Página Principal**
- Hero section com call-to-action
- Estatísticas animadas (contadores)
- Seção sobre o instituto
- Projetos em destaque
- Formulários de cadastro (PF/PJ/Instituto)
- Newsletter subscription
- Sistema de cookies LGPD

### 📱 **Responsividade**
- **Desktop:** Layout completo (1200px+)
- **Laptop:** Adaptação otimizada (768px-1199px)
- **Tablet:** Grid responsivo (481px-767px)
- **Mobile:** Stack layout (320px-480px)

### ♿ **Acessibilidade**
- **WCAG 2.1 AA** compliance
- **Screen readers** compatíveis
- **Navegação por teclado** funcional
- **ARIA labels** completos
- **Skip links** implementados
- **Focus management** otimizado

### 🔍 **SEO Otimizado**
- **Meta tags** completas
- **Open Graph** para redes sociais
- **Twitter Cards** configuradas
- **Structured Data** JSON-LD
- **Sitemap.xml** gerado
- **Robots.txt** configurado

## 🚀 Como Usar

### **Desenvolvimento Local**

1. **Clone ou baixe** os arquivos
2. **Abra** `index.html` em um navegador
3. **Ou use** um servidor local:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (http-server)
   npx http-server
   
   # PHP
   php -S localhost:8000
   ```

### **Deploy no Netlify**

#### **Método 1: Drag & Drop (Mais Fácil)**
1. Acesse [netlify.com](https://netlify.com)
2. Clique **"Add new site"** → **"Deploy manually"**
3. **Arraste toda a pasta** `html-ecovitta/`
4. **Site no ar instantaneamente!**

#### **Método 2: Via Git**
1. Faça upload para GitHub
2. Conecte repositório no Netlify
3. **Build settings:** Deixe vazio (não precisa)
4. **Publish directory:** `.` (raiz)

## 🎨 Personalização

### **Cores (CSS Variables)**
```css
:root {
    --primary-color: #2d5a27;      /* Verde principal */
    --secondary-color: #8bc34a;     /* Verde claro */
    --accent-color: #ff9800;        /* Laranja */
    --text-color: #333333;          /* Texto principal */
    --bg-color: #ffffff;            /* Fundo */
}
```

### **Conteúdo**
- **Textos:** Edite diretamente nos arquivos HTML
- **Imagens:** Substitua em `assets/`
- **Contatos:** Atualize informações nos arquivos

### **Funcionalidades JavaScript**
- **Formulários:** Configurados para simulação (substitua por API real)
- **Animações:** Intersection Observer para performance
- **Validações:** CPF, CNPJ, email implementadas
- **Notificações:** Sistema de toast messages

## 📊 Performance

### **Métricas Esperadas**
- **Lighthouse Performance:** 95+
- **Lighthouse Accessibility:** 100
- **Lighthouse SEO:** 100
- **First Contentful Paint:** <1.5s
- **Largest Contentful Paint:** <2.5s

### **Otimizações Aplicadas**
- **CSS minificado** e otimizado
- **JavaScript eficiente** sem frameworks
- **Imagens otimizadas**
- **Lazy loading** implementado
- **Critical CSS** inline

## 🔧 Configurações Netlify

### **Arquivo `_redirects`**
```
/*    /index.html   200
```

### **Headers Recomendados**
```
/*
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
```

## 🧪 Testes

### **Checklist de Funcionalidades**
- [ ] Homepage carrega corretamente
- [ ] Menu de navegação funciona
- [ ] Formulários validam dados
- [ ] Animações executam suavemente
- [ ] Links internos funcionam
- [ ] Páginas legais carregam
- [ ] Responsividade em todos os dispositivos
- [ ] Cookies banner funciona
- [ ] Notificações aparecem

### **Testes de Compatibilidade**
- [ ] Chrome 90+
- [ ] Firefox 88+
- [ ] Safari 14+
- [ ] Edge 90+
- [ ] Mobile browsers

## 📞 Contato

### **Instituto Ecovitta**
- **Website:** [institutoecovitta.org](https://institutoecovitta.org)
- **Email:** contato@institutoecovitta.org
- **WhatsApp:** +55 43 999301000
- **Endereço:** Rua Pensilvania, 314, Jd Kennedy - Londrina/PR

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para detalhes.

---

**Desenvolvido com ❤️ para um futuro mais sustentável**

**🌱 Instituto Ecovitta - HTML/CSS/JS Puro - Máxima Compatibilidade!**
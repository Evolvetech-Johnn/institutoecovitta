# Instituto EcoVitta

Este repositório contém a versão moderna e reestruturada da plataforma web do **Instituto EcoVitta**, voltada para gestão e apresentação do Programa de Estruturação Verde Municipal (PEVEM).

## 🚀 Arquitetura e Stack Tecnológica

O sistema foi reconstruído e dividido em dois ambientes independentes de alta performance:

### Frontend
- **Framework:** React 19 + Vite
- **Roteamento:** React Router DOM
- **Estilização:** Tailwind CSS v4
- **Animações e Micro-Interações:** Framer Motion
- **Ícones:** Lucide React
- **Hospedagem Recomendada:** Vercel, AWS S3 + CloudFront, ou renderização de SPA.

### Backend
- **Ambiente:** Node.js + TypeScript
- **Framework Web:** Fastify
- **Banco de Dados / BaaS:** Supabase (PostgreSQL)
- **Hospedagem Recomendada:** Render, Railway ou AWS EC2.

## 📦 Como Rodar Localmente

O projeto utiliza *Workspaces* do NPM. Na raiz do projeto, você pode rodar os seguintes comandos:

1. Instale todas as dependências na raiz (isso instalará para o frontend e backend simultaneamente):
   ```bash
   npm install
   ```

2. Para iniciar o servidor de desenvolvimento (Frontend + Backend ao mesmo tempo via `concurrently`):
   ```bash
   npm run dev
   ```

3. O frontend ficará disponível em `http://localhost:5174` e o backend em `http://localhost:3001`.

## 🗄️ Variáveis de Ambiente
Certifique-se de preencher as variáveis do Supabase no backend (`backend/.env`):
```env
SUPABASE_URL=sua_url_aqui
SUPABASE_KEY=sua_anon_key_aqui
PORT=3001
```

## 🧹 Limpeza Concluída
A arquitetura legada baseada em HTML estático e deploy via Netlify (`netlify.toml`, arquivos de redirecionamento, scripts de pre-deploy, etc.) foram removidos. O projeto é agora uma SPA (Single Page Application) moderna comunicando-se via API com o backend Fastify.
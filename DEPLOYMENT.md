# 🚀 Guia de Deployment - Facundes Climatização

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou pnpm instalado
- Conta no GitHub
- Conta no Netlify

## 🔧 Instalação Local

```bash
# 1. Extrair o arquivo ZIP
unzip facundes-climatizacao.zip
cd facundes-climatizacao

# 2. Instalar dependências
pnpm install
# ou
npm install

# 3. Executar em desenvolvimento
pnpm dev
# ou
npm run dev

# 4. Build para produção
pnpm build
# ou
npm run build
```

## 📤 Publicar no GitHub

```bash
# 1. Inicializar repositório Git
git init

# 2. Adicionar arquivos
git add .

# 3. Fazer commit inicial
git commit -m "Initial commit: Facundes Climatização website"

# 4. Adicionar remote (substitua SEU_USUARIO e SEU_REPO)
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git

# 5. Fazer push
git branch -M main
git push -u origin main
```

## 🌐 Publicar no Netlify

### Opção 1: Via Netlify CLI

```bash
# 1. Instalar Netlify CLI
npm install -g netlify-cli

# 2. Fazer login
netlify login

# 3. Deploy
netlify deploy --prod
```

### Opção 2: Via Interface Web

1. Acesse [netlify.com](https://netlify.com)
2. Clique em "Add new site" → "Import an existing project"
3. Conecte seu repositório GitHub
4. Configure as build settings:
   - **Build command:** `pnpm build` (ou `npm run build`)
   - **Publish directory:** `dist`
5. Clique em "Deploy site"

## 📝 Configurações Importantes

### netlify.toml (Criar na raiz do projeto)

```toml
[build]
  command = "pnpm build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 🔗 URLs Importantes

- **Repositório GitHub:** https://github.com/SEU_USUARIO/SEU_REPO
- **Site ao Vivo:** https://seu-site.netlify.app

## 📱 Verificar Responsividade

Após publicar, teste em:
- Desktop (1920px)
- Tablet (768px)
- Mobile (375px)

## ⚙️ Variáveis de Ambiente (se necessário)

Crie arquivo `.env.local` na raiz:

```
VITE_API_URL=https://sua-api.com
```

## 🐛 Troubleshooting

**Erro: "Module not found"**
- Execute: `pnpm install` ou `npm install`

**Erro: "Build failed"**
- Verifique Node.js version: `node --version`
- Limpe cache: `rm -rf node_modules pnpm-lock.yaml && pnpm install`

**Site não carrega no Netlify**
- Verifique se `dist` foi gerado: `ls -la dist/`
- Confirme build command no Netlify Dashboard

## 📞 Suporte

Para dúvidas sobre o projeto, entre em contato:
- WhatsApp: +55 65 9955-3313
- Instagram: @facundesclimatizacao

---

**Desenvolvido com ❤️ para Facundes Climatização**

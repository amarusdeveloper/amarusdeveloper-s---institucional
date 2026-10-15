# Guia de Deploy: Amaru Tecnologia (GitHub ➔ Render & Vercel)

Este guia explica o passo a passo para publicar o **Backend na Render** e o **Frontend na Vercel** a partir do seu repositório no GitHub.

---

## 1. Subir o Projeto para o GitHub

1. No terminal do seu computador (ou na pasta do projeto):
   ```bash
   git init
   git add .
   git commit -m "feat: site institucional Amaru Tecnologia e backend Express"
   ```
2. Crie um repositório no seu GitHub (exemplo: `amaru-tecnologia`).
3. Conecte e envie os arquivos:
   ```bash
   git remote add origin https://github.com/SEU_USUARIO/amaru-tecnologia.git
   git branch -M main
   git push -u origin main
   ```

---

## 2. Deploy do Backend no Render

1. Acesse **[render.com](https://render.com)** e faça login com sua conta do GitHub.
2. No painel, clique em **New +** e escolha **Web Service**.
3. Selecione o repositório `amaru-tecnologia`.
4. Configure as opções do serviço:
   - **Name:** `amaru-tecnologia-backend` (ou o nome que preferir)
   - **Region:** Escolha a mais próxima (ex: *Ohio* ou *Frankfurt*)
   - **Branch:** `main`
   - **Root Directory:** *(deixe em branco)*
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm run start`
   - **Instance Type:** `Free`
5. Em **Advanced** (ou Environment Variables), adicione:
   - `NODE_VERSION` = `20`
   - *(Após criar a Vercel)* `CLIENT_ORIGIN` = `https://seu-projeto.vercel.app`
6. Clique em **Create Web Service**.
7. Quando o deploy concluir, o Render exibirá a URL do seu backend:
   `https://amaru-tecnologia-backend.onrender.com`
   *(Você pode testar acessando `/api/health` no navegador para ver o status OK).*

---

## 3. Deploy do Frontend na Vercel

1. Acesse **[vercel.com](https://vercel.com)** e faça login com sua conta do GitHub.
2. Clique em **Add New...** ➔ **Project**.
3. Importe o repositório `amaru-tecnologia`.
4. A Vercel detectará automaticamente o framework como **Vite** graças ao arquivo `vercel.json`:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Em **Environment Variables**, adicione:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://amaru-tecnologia-backend.onrender.com` *(a URL gerada pelo Render na etapa 2)*
6. Clique em **Deploy**.
7. Em cerca de 1 minuto, seu site estará no ar com domínio oficial Vercel (ex: `https://amaru-tecnologia.vercel.app`) ou seu domínio personalizado (`amarutecnologia.com.br`).

---

## 4. Conexão Final (CORS na Render)

1. Volte ao painel do seu serviço no **Render**.
2. Vá em **Environment**.
3. Defina a variável:
   - `CLIENT_ORIGIN` = `https://seu-projeto.vercel.app` (sua URL real da Vercel).
4. Salve as alterações. O Render fará um redeploy automático em poucos segundos.

Pronto! Seu frontend na Vercel enviará as propostas comerciais diretamente para o backend na Render, com suporte a fallback de WhatsApp e total segurança.

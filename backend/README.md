# Backend de orçamentos

API FastAPI que valida as solicitações do formulário e as encaminha por e-mail usando a API HTTPS do Resend.

## Executar localmente

Na pasta `backend`, instale `requirements-dev.txt`, configure as variáveis de ambiente indicadas abaixo e execute:

```powershell
uvicorn app.main:app --reload --port 8000
```

O endpoint de saúde fica em `http://localhost:8000/health`.

## Configuração no Render

O arquivo `render.yaml` na raiz já define o serviço `amaru-orcamentos-api`. Crie uma conta Resend, gere uma API key e configure-a como `RESEND_API_KEY` no Render. O blueprint já aponta as solicitações para `jesiel.amarojunior@gmail.com`.

`onboarding@resend.dev` é um remetente de teste: o Resend limita esse remetente ao endereço associado à conta Resend. Para entregar a outros destinatários ou usar um remetente próprio, verifique um domínio no Resend e atualize `FROM_EMAIL`.

## Configuração no Vercel

Configure `VITE_API_BASE_URL` como `https://amaru-orcamentos-api.onrender.com` nos ambientes Production e Preview. O domínio de produção já está permitido em `FRONTEND_ORIGINS` no `render.yaml`.

## WhatsApp

O número comercial é configurado em `src/config/company.ts`, no campo `COMPANY_CONFIG.contacts.whatsappRaw`. Informe DDI, DDD e número sem símbolos, por exemplo `5511999999999`.

## Testes

Na pasta `backend`, instale `requirements-dev.txt` e execute `python -m unittest discover -s tests -v`.

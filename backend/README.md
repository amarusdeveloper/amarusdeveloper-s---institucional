# Backend de orçamentos

API FastAPI que valida as solicitações do formulário e as encaminha por e-mail usando a API HTTPS do Resend.

## Executar localmente

Na pasta `backend`, instale `requirements-dev.txt`, configure as variáveis de ambiente indicadas abaixo e execute:

```powershell
uvicorn app.main:app --reload --port 8000
```

O endpoint de saúde fica em `http://localhost:8000/health`.

## Configuração no Render

O serviço Render configurado para o frontend é `https://amaru-leads-api-junior-2026-f84c9e.onrender.com`; o endpoint de saúde é `/health`. Configure nele `RESEND_API_KEY` com uma API key do Resend e `LEADS_EMAIL` como `jesiel.amarojunior@gmail.com`. Configure também `FRONTEND_ORIGINS` para permitir `https://amarutecnologia.vercel.app`.

O `render.yaml` na raiz documenta a configuração desse serviço caso seja necessário recriá-lo como Blueprint.

`onboarding@resend.dev` é um remetente de teste: o Resend limita esse remetente ao endereço associado à conta Resend. Para entregar a outros destinatários ou usar um remetente próprio, verifique um domínio no Resend e atualize `FROM_EMAIL`.

## Configuração no Vercel

Configure `VITE_API_BASE_URL` como `https://amaru-leads-api-junior-2026-f84c9e.onrender.com` no ambiente Production. Para usar Preview, adicione a origem Preview correspondente em `FRONTEND_ORIGINS` no Render.

## WhatsApp

O número comercial é configurado em `src/config/company.ts`, no campo `COMPANY_CONFIG.contacts.whatsappRaw`. Informe DDI, DDD e número sem símbolos, por exemplo `5511999999999`.

## Testes

Na pasta `backend`, instale `requirements-dev.txt` e execute `python -m unittest discover -s tests -v`.

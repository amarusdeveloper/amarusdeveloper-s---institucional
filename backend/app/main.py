import json
import logging
import os
import re
import urllib.error
import urllib.request
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

logger = logging.getLogger(__name__)

DEFAULT_FRONTEND_ORIGINS = (
    "https://amarutecnologia.vercel.app,"
    "http://localhost:3000"
)


class ContactSubmission(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    name: str = Field(min_length=2, max_length=120)
    company: str = Field(default="Não informada", max_length=160)
    contact_info: str = Field(alias="contactInfo", min_length=6, max_length=254)
    solution_type: Literal[
        "sites-presenca",
        "sistemas-sob-medida",
        "ia-automacao",
        "atendimento-operacional",
        "outro",
    ] = Field(alias="solutionType")
    urgency: Literal["urgente", "moderado", "planejamento"]
    description: str = Field(min_length=15, max_length=5000)
    consent: Literal[True]

    @field_validator("name", "company", "contact_info", "description")
    @classmethod
    def strip_text(cls, value: str) -> str:
        return value.strip()

    @model_validator(mode="after")
    def validate_trimmed_lengths(self) -> "ContactSubmission":
        if len(self.name) < 2:
            raise ValueError("Informe seu nome completo.")
        if len(self.contact_info) < 6:
            raise ValueError("Informe um e-mail ou número de WhatsApp válido.")
        if len(self.description) < 15:
            raise ValueError("A descrição deve ter pelo menos 15 caracteres.")
        return self


SOLUTION_LABELS = {
    "sites-presenca": "Sites e Presença Digital",
    "sistemas-sob-medida": "Sistemas Web Sob Medida",
    "ia-automacao": "Inteligência Artificial e Automação",
    "atendimento-operacional": "Atendimento e Gestão Operacional",
    "outro": "Outra Demanda Tecnológica",
}

URGENCY_LABELS = {
    "urgente": "Imediato (este mês)",
    "moderado": "Próximos 30-60 dias",
    "planejamento": "Planejamento futuro",
}


def send_lead_email(submission: ContactSubmission) -> None:
    api_key = os.getenv("RESEND_API_KEY", "").strip()
    recipient = os.getenv("LEADS_EMAIL", "").strip()
    sender = os.getenv("FROM_EMAIL", "Amaru Tecnologia <onboarding@resend.dev>").strip()

    # O Resend exige onboarding@resend.dev para contas gratuitas (endereços @gmail.com são rejeitados pelo Resend como remetente)
    if not sender or "@gmail.com" in sender.lower() or "@hotmail.com" in sender.lower() or "@outlook.com" in sender.lower():
        sender = "Amaru Tecnologia <onboarding@resend.dev>"

    if not api_key or not recipient:
        raise HTTPException(
            status_code=503,
            detail="O recebimento de orçamentos ainda não está configurado. Tente novamente mais tarde.",
        )

    reply_to: list[str] = []
    if re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", submission.contact_info):
        reply_to.append(submission.contact_info)

    email = {
        "from": sender,
        "to": [recipient],
        "subject": "Novo pedido de orçamento pelo site",
        "text": (
            "Nova solicitação de proposta recebida pelo site da Amaru Tecnologia.\n\n"
            f"Nome: {submission.name}\n"
            f"Empresa: {submission.company}\n"
            f"Contato para retorno: {submission.contact_info}\n"
            f"Solução: {SOLUTION_LABELS[submission.solution_type]}\n"
            f"Urgência: {URGENCY_LABELS[submission.urgency]}\n\n"
            f"Descrição:\n{submission.description}\n"
        ),
    }
    if reply_to:
        email["reply_to"] = reply_to

    request = urllib.request.Request(
        "https://api.resend.com/emails",
        data=json.dumps(email).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "AmaruLeads/1.0",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            if response.status >= 300:
                raise HTTPException(
                    status_code=502,
                    detail="Não foi possível encaminhar o orçamento por e-mail. Tente novamente.",
                )
    except urllib.error.HTTPError as error:
        error_body = error.read().decode("utf-8", errors="ignore")
        logger.error("Email provider returned HTTP %s: %s", error.code, error_body)
        raise HTTPException(
            status_code=502,
            detail="Não foi possível encaminhar o orçamento por e-mail. Tente novamente.",
        ) from error
    except (urllib.error.URLError, TimeoutError, OSError) as error:
        logger.error("Email provider request failed: %s", type(error).__name__)
        raise HTTPException(
            status_code=502,
            detail="O serviço de e-mail está temporariamente indisponível. Tente novamente.",
        ) from error


app = FastAPI(title="Amaru Tecnologia - Orçamentos", version="1.0.0")

configured_origins = [
    origin.strip()
    for origin in os.getenv("FRONTEND_ORIGINS", DEFAULT_FRONTEND_ORIGINS).split(",")
    if origin.strip()
]

# Suporte amplo a origens do Vercel e produção
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if "*" in configured_origins else configured_origins,
    allow_origin_regex=r"^https://.*\.vercel\.app$" if "*" not in configured_origins else None,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/contact", status_code=201)
def submit_contact(submission: ContactSubmission) -> dict[str, str]:
    send_lead_email(submission)
    return {"message": "Solicitação enviada com sucesso."}

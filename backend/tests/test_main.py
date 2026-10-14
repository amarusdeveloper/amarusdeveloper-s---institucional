import json
import os
import unittest
from unittest.mock import MagicMock, patch

from fastapi import HTTPException
from fastapi.testclient import TestClient

from app.main import ContactSubmission, app, send_lead_email

client = TestClient(app)

VALID_SUBMISSION = {
    "name": "Maria Silva",
    "company": "Empresa Exemplo",
    "contactInfo": "maria@example.com",
    "solutionType": "sites-presenca",
    "urgency": "moderado",
    "description": "Precisamos de um site institucional para apresentar nossos serviços.",
    "consent": True,
}


class ContactApiTests(unittest.TestCase):
    def test_health_check(self) -> None:
        response = client.get("/health")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "ok"})

    def test_valid_submission_is_forwarded(self) -> None:
        with patch("app.main.send_lead_email") as send_email:
            response = client.post("/api/contact", json=VALID_SUBMISSION)

        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["message"], "Solicitação enviada com sucesso.")
        send_email.assert_called_once()
        sent_submission = send_email.call_args.args[0]
        self.assertEqual(sent_submission.contact_info, "maria@example.com")
        self.assertTrue(sent_submission.consent)

    def test_invalid_submission_is_rejected_without_sending(self) -> None:
        invalid_submission = {**VALID_SUBMISSION, "description": "curta"}
        with patch("app.main.send_lead_email") as send_email:
            response = client.post("/api/contact", json=invalid_submission)

        self.assertEqual(response.status_code, 422)
        send_email.assert_not_called()

    def test_email_configuration_failure_does_not_report_success(self) -> None:
        with patch.dict(os.environ, {"RESEND_API_KEY": "", "LEADS_EMAIL": ""}):
            response = client.post("/api/contact", json=VALID_SUBMISSION)

        self.assertEqual(response.status_code, 503)
        self.assertTrue(response.json()["detail"].startswith("O recebimento de orçamentos"))

    def test_email_provider_failure_is_returned_to_the_visitor(self) -> None:
        with patch("app.main.send_lead_email", side_effect=HTTPException(
            status_code=502,
            detail="O serviço de e-mail está temporariamente indisponível. Tente novamente.",
        )):
            response = client.post("/api/contact", json=VALID_SUBMISSION)

        self.assertEqual(response.status_code, 502)
        self.assertIn("temporariamente indisponível", response.json()["detail"])

    def test_email_is_sent_to_configured_recipient(self) -> None:
        successful_response = MagicMock()
        successful_response.status = 200
        successful_response.__enter__.return_value = successful_response

        with (
            patch.dict(os.environ, {
                "RESEND_API_KEY": "test_resend_api_key",
                "LEADS_EMAIL": "jesiel.amarojunior@gmail.com",
            }),
            patch(
                "app.main.urllib.request.urlopen",
                return_value=successful_response,
            ) as urlopen,
        ):
            send_lead_email(ContactSubmission.model_validate(VALID_SUBMISSION))

        request = urlopen.call_args.args[0]
        email = json.loads(request.data)
        self.assertEqual(request.full_url, "https://api.resend.com/emails")
        self.assertEqual(email["to"], ["jesiel.amarojunior@gmail.com"])
        self.assertEqual(email["reply_to"], ["maria@example.com"])
        self.assertIn("Maria Silva", email["text"])

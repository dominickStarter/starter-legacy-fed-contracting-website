# Email Setup

The intake form supports two submission modes.

## Production Form Endpoint

Use a form backend such as Formspree, Netlify Forms, Basin, Make/Zapier webhook, or a custom API endpoint.

Create a `.env` file from `.env.example`:

```bash
VITE_INTAKE_RECIPIENT_EMAIL=intake@starterlegacy.com
VITE_INTAKE_FORM_ENDPOINT=https://your-form-endpoint.example
```

When `VITE_INTAKE_FORM_ENDPOINT` is set, the form sends a JSON payload to that endpoint.

## Local Fallback

If `VITE_INTAKE_FORM_ENDPOINT` is blank, the form opens the visitor's email client with a completed readiness assessment email. This is useful for local testing, but a production form endpoint is recommended.

## Payload Shape

```json
{
  "subject": "Starter Legacy Readiness Assessment - Full Name",
  "recipientEmail": "intake@starterlegacy.com",
  "formType": "readiness-assessment",
  "fields": {},
  "message": "Readable email summary"
}
```

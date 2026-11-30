# SAFA Cloudflare AI endpoint setup

## Implemented endpoint
- POST `/api/safa/chat`
- Validates the Supabase access token using the existing NITEX Studio email allowlist.
- Uses Cloudflare Workers AI binding `AI` with `@cf/google/gemma-4-26b-a4b-it`.
- Uses the existing `AUTH_KV` binding for a simple per-user limit (10 requests/minute).
- Read-only. Does not access or update the workbook or dashboard directly.
- Accepts a compact dashboard data payload from the authenticated browser. The client must provide parsed data; this endpoint does not independently retrieve the OneDrive workbook.
- Request size, message count, row count and message length are limited.

## Required Cloudflare binding
In Cloudflare Pages project `nitex-studio-status`, add a Workers AI binding:
- Binding name: `AI`
- Select your Workers AI account

This endpoint also requires the existing `AUTH_KV` binding. The endpoint will return 503 until both bindings are available.

## Endpoint payload
```json
{
  "messages": [{"role": "user", "content": "What is our current production status?"}],
  "data": {
    "rows": [],
    "hol": [],
    "sat": [],
    "tour": [],
    "at": "ISO timestamp"
  }
}
```
The browser must send the user's current dashboard data. Only necessary data should be included, and avoid unnecessary personal information.

## Limitations and review
- The configured model is @cf/google/gemma-4-26b-a4b-it, based on Cloudflare's recent model recommendations. Model availability, quota and pricing can change; confirm in Cloudflare before production use.
- AI output may be inaccurate; validate with workbook figures before using it for decisions.
- No chat UI is included in this backend-only step.
- Do not include secret keys in browser code or source files.
- Verify deployment and bindings before treating the endpoint as production-ready.

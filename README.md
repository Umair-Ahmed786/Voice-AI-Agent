# Voice AI Patient Registration System

A voice-based AI agent that registers new patients over a phone call, persists their data to a database, and exposes it through a REST API.

## Live Deployment
- **API base URL:** https://voice-ai-agent-sand-omega.vercel.app
- **Talk to the voice agent (web call):** https://vapi.ai?demo=true&shareKey=20aca56a-7d76-4fd4-8e23-bcf073805312&assistantId=e10db53c-d223-47f5-99d2-c758261b800a
- **Dialable phone number:** not available — see "Phone Number Provisioning — Known Blocker" below

## Phone Number Provisioning — Known Blocker
Vapi returned "phone number provisioning is not available for this organization" when attempting to provision a US number, both via area-code selection and via SIP/Twilio import. The following were attempted:
- Vapi's native free-number provisioning (multiple area codes)
- Importing a Twilio trial number (blocked earlier at Twilio's own SMS/voice account-verification step)
- Reviewed Vonage and Telnyx as alternatives — both require similar KYC/compliance verification before number provisioning, which was not resolved within the assessment window

This appears to be an account/region-level compliance restriction on the telephony providers' side rather than an integration issue. As a workaround, the full voice agent — telephony, LLM, tool-calling, and database writes — is live and fully testable via the web-call link above, and is also embedded directly in the dashboard UI as a persistent "call" button. The entire pipeline (conversation flow, confirmation, corrections, invalid-data re-prompting, and database persistence) has been tested end-to-end through this link. A real phone number can be attached to the existing assistant in under a minute once provisioning is resolved.

## Architecture

```
Caller ↔ Vapi (telephony + STT/TTS + LLM orchestration)
              │
              │ tool call: register_patient (POST)
              ▼
        Next.js API routes (Vercel)
              │
              ▼
        Neon (serverless Postgres)
```

- **Telephony + Voice orchestration:** Vapi — handles the phone number, speech-to-text, text-to-speech, and tool/function calling, so the assistant can trigger a database write mid-conversation.
- **LLM:** Google Gemini 2.5 Flash — free tier, fast, sufficient for conversational registration logic.
- **Backend/API:** Next.js API routes (Node.js) — single deploy target, colocated with any future dashboard.
- **Database:** Neon (serverless Postgres) — chosen over local SQLite because Vercel's serverless functions have an ephemeral, read-only filesystem; a file-based SQLite database would not persist across invocations. Neon gives the same "just a SQL database" simplicity with real persistence.
- **Hosting:** Vercel — one command deploy, free tier, integrates natively with Next.js and GitHub.

## Tech Stack Justification
- **Next.js over separate frontend/backend:** single repo, single deploy, and the REST API and any future dashboard share the same routing and env config.
- **Neon over SQLite:** SQLite doesn't survive Vercel's serverless filesystem resets; Neon is the serverless-compatible equivalent with the same relational simplicity.
- **Vapi over raw Twilio + Deepgram/ElevenLabs:** abstracts the audio streaming pipeline (chunking, interruption handling, silence detection), letting engineering time go into prompt design, data modeling, and API correctness instead of low-level audio plumbing — explicitly the trade-off recommended in this challenge's brief.

## Setup Instructions

1. Clone the repo and install dependencies:
   ```
   npm install
   ```
2. Create a Neon project at neon.tech and copy its connection string.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` to your Neon connection string.
4. Run `schema.sql` against your Neon database (via Neon's SQL Editor, or `psql <connection-string> -f schema.sql`).
5. Run locally:
   ```
   npm run dev
   ```
6. Deploy to Vercel (import the repo, add `DATABASE_URL` as an environment variable in Vercel project settings).
7. In Vapi, create an assistant using Gemini as the model provider, add a `register_patient` API-request tool pointed at `<your-deployed-url>/api/patients` (POST), and paste in the system prompt from `PROMPT.md` (see below).

## Environment Variables
| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon Postgres connection string |

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/patients` | List patients. Supports `?last_name=`, `?date_of_birth=`, `?phone_number=` |
| GET | `/api/patients/:id` | Get one patient by UUID |
| POST | `/api/patients` | Create a patient |
| PUT | `/api/patients/:id` | Partial update |
| DELETE | `/api/patients/:id` | Soft-delete (sets `deleted_at`, does not remove the row) |

All responses use the envelope `{ "data": ..., "error": ... }` with standard HTTP status codes (200, 201, 400, 404, 422, 500).

## Dashboard (Bonus)
A read-only web dashboard lists registered patients (built after initial submission, on a separate branch). It includes a persistent floating call button that opens the Vapi web-call link in a new tab, so a reviewer can register a test patient by voice and see it appear in the list without leaving the page.

## Voice Agent Design
The assistant (Vapi + Gemini) conducts a natural conversation to collect required fields (name, DOB, sex, phone, address), offers optional fields (email, insurance, emergency contact, preferred language) without forcing them, reads back all collected data for explicit confirmation before saving, and only then calls the `register_patient` tool. See the full system prompt in this repo for exact conversational rules (correction handling, re-prompting on invalid data, graceful reset on request).

## Known Limitations & Trade-offs
- **Dropped calls mid-registration:** since data is only saved after explicit confirmation, a dropped call simply means no partial/incomplete record is saved — the caller re-calls and starts fresh. No corrupted or half-written records are possible by design.
- **No duplicate-caller detection:** the bonus feature of recognizing a returning caller by phone number and offering an update-instead-of-create flow was scoped out due to time constraints. The `GET /patients?phone_number=` endpoint already supports this lookup if extended later.
- **Dashboard is read-only and post-submission:** the patient list UI was built after the initial 3-hour window as a bonus enhancement on a separate branch; it has no edit/delete controls (use the REST API directly for those).
- **DOB timezone display:** Postgres `DATE` values are serialized with a UTC timestamp by the driver (e.g., `1985-03-20` may display as `1985-03-19T19:00:00.000Z` depending on client timezone). The underlying date value is correct; this is a display/serialization nuance only.
- **No automated tests:** given the 3-hour constraint, testing was done manually via curl and live voice calls rather than an automated test suite.

## Next Steps (if continuing beyond this assessment)
- Add the duplicate-caller detection bonus feature (tool + prompt branch already scoped above).
- Add a minimal read-only dashboard page listing patients.
- Add automated integration tests for the API layer.
- Add call transcript storage linked to `patient_id` for auditability.
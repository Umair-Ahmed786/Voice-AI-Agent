# Voice AI Patient Registration System

A voice-based AI agent that registers new patients over a phone call, persists their data to a database, and exposes it through a REST API.

## Live Deployment
- **API base URL:** https://voice-ai-agent-sand-omega.vercel.app
- **Phone number:** _(add once provisioned)_

## Phone Number Provisioning — Known Blocker
Vapi returned "phone number provisioning is not available for this organization" 
when attempting to provision a US number, despite completing account setup. 
Given the assessment's time constraint, this was not resolved within the window.

**What was tried:** Vapi's native free-number provisioning (Settings → Phone Numbers).
**Workaround provided:** The full voice agent, tool integration, and conversation flow 
were fully built and tested via Vapi's dashboard web-call feature, confirming the 
entire pipeline (LLM ↔ tool ↔ database) works end-to-end. See test results below / 
in PROMPT.md. A real phone number can be attached to the existing assistant in under 
2 minutes once provisioning is resolved (e.g., via Twilio import).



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

## Voice Agent Design
The assistant (Vapi + Gemini) conducts a natural conversation to collect required fields (name, DOB, sex, phone, address), offers optional fields (email, insurance, emergency contact, preferred language) without forcing them, reads back all collected data for explicit confirmation before saving, and only then calls the `register_patient` tool. See the full system prompt in this repo for exact conversational rules (correction handling, re-prompting on invalid data, graceful reset on request).

## Known Limitations & Trade-offs
- **Dropped calls mid-registration:** since data is only saved after explicit confirmation, a dropped call simply means no partial/incomplete record is saved — the caller re-calls and starts fresh. No corrupted or half-written records are possible by design.
- **No duplicate-caller detection:** the bonus feature of recognizing a returning caller by phone number and offering an update-instead-of-create flow was scoped out due to time constraints. The `GET /patients?phone_number=` endpoint already supports this lookup if extended later.
- **No dashboard UI:** only the REST API is implemented; the reviewer is expected to query it directly (curl/Postman/browser). A read-only patient list page was deprioritized in favor of core requirements given the time constraint.
- **DOB timezone display:** Postgres `DATE` values are serialized with a UTC timestamp by the driver (e.g., `1985-03-20` may display as `1985-03-19T19:00:00.000Z` depending on client timezone). The underlying date value is correct; this is a display/serialization nuance only.
- **No automated tests:** given the 3-hour constraint, testing was done manually via curl and live voice calls rather than an automated test suite.

## Next Steps (if continuing beyond this assessment)
- Add the duplicate-caller detection bonus feature (tool + prompt branch already scoped above).
- Add a minimal read-only dashboard page listing patients.
- Add automated integration tests for the API layer.
- Add call transcript storage linked to `patient_id` for auditability.

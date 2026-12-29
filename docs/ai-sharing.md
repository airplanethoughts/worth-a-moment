# Optional language-model ideas

WAM’s local recommender remains the default. The optional sharing review sends a minimal packet only after a visitor selects individual loaded context items, edits their text, reviews the exact packet, and presses Send. Google connection consent does not authorize OpenAI sharing.

Every context checkbox starts off. Calendar snippets start with busy intervals, not titles. Gmail choices expose only excerpts from messages the visitor previously selected for reading. Check-ins expose the chosen activity, reported reward/worth and optional actual resources; full reflections, account addresses, attachments, Google tokens and unselected history are not automatically included. Selecting text containing personal details shares those details; the editor and preview let visitors remove them.

Editing context, goals, constraints, source state or access code invalidates approval. A request uses an immutable copy of the preview. Source changes and revocation cancel pending work and discard stale results. An abort cannot recall text already sent. The server adds fixed app instructions and forwards no additional personal context. AI-generated ideas enter the same local, constraint-filtered recommendation pool. If at least one AI idea passes feasibility checks, those ideas replace generic fallback experiments for that session; familiar activities and real sourced opportunities still compete using the existing ranking. This is candidate selection, not evidence that AI ideas improve happiness.

## Backend

The API-only Cloudflare Worker is built with `node backend/build.cjs --api-only`. Frontend hosting stays on GitHub Pages. `backend/wrangler.toml` records the selected Worker and quota database once hosting setup is complete. D1 stores only daily request counts; it does not store prompts, selected excerpts, model responses, API keys or access codes.

Runtime secrets: `OPENAI_API_KEY` and `WAM_AI_ACCESS_CODE`. Runtime settings: `OPENAI_MODEL=gpt-6-luna`, `WAM_AI_DAILY_LIMIT=20`. The per-day request cap is global across the application and resets at UTC midnight. Failed provider requests also consume a reservation; it is a request cap, not a dollar spending cap. The provider’s billing/credit settings remain separate.

The Worker permits only its own origin and `https://airplanethoughts.github.io`, authenticates a testing access code, rejects oversized/unreviewed packets, reserves quota atomically, and calls the fixed OpenAI Responses endpoint. It uses strict structured outputs, `store:false`, bounded output and a timeout. It never returns raw provider error bodies or logs request bodies. Normal client requests do not carry Google credentials. Access codes stay in browser memory and must never be confused with an OpenAI API key.

Use the official Wrangler CLI to deploy. After Cloudflare authorization:

1. Create the D1 quota database and fill its actual ID in `backend/wrangler.toml`.
2. Apply `backend/drizzle/0000_ai_usage.sql` to the remote database.
3. Deploy the built API Worker.
4. Use `backend/put-secret.mjs` to send confirmed local secret values to Wrangler over stdin, without printing the values. The OpenAI key comes only from the user-confirmed root `.env.local`; the WAM access code uses ignored `backend/.env.access.local`.
5. Put the returned public Worker origin in `dist/ai-config.js`. That file contains only a public service address, never secrets.
6. Check `/api/ai-status`, test a synthetic approved packet, then publish the frontend and updated privacy policy. Real personal context still requires its visitor’s review and Send action.

The production API origin is `https://wam-ai.wam-github-pages.workers.dev`. The OpenAI key and WAM testing access code are stored as Cloudflare runtime secrets. The code is available to the owner only in the ignored local file `backend/.env.access.local`; it must be entered under AI service access for each browser session. Do not publish that code or the OpenAI key.

## Verification

Hosted status and an authenticated synthetic request passed on December 27, 2026: OpenAI `gpt-6-luna` returned four format-validated ideas through the deployed Worker. No private calendar, email or check-in content was sent during setup. All calculation and connection tests passed before frontend publication.

## Ingenuity

Generation explicitly asks for substantive new activities, including ideas the visitor has never tried or requested. It can transfer small observable features from approved context into a different activity domain. These are tentative proposals, not hidden-trait inferences or guaranteed originality. Novelty does not bypass resource limits. The local engine ranks the candidates into one recommendation, and only actual chosen-outcome check-ins contribute learning evidence.

## Privacy and limitations

WAM requests no provider-side response storage, but `store:false` does not eliminate OpenAI’s default abuse-monitoring retention. [OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data) describe retention and eligible exceptions. No personal context was used for setup smoke tests.

Model ideas cannot book, buy, message, browse, or establish event availability. Source references must match approved item IDs. Real-world event suggestions are phrased as investigating a supplied source, not as confirmed attendance. All output is rendered as text and passes local resource/source-format checks. Generated estimates remain uncertain.

## Context and novelty checks (December 27, 2026)

Generated ideas now include exact quotes from approved items (or the reviewed request), a short user-facing application of that detail, an explicit activity format and an explanation of the new angle. The server and client reject invented quotes or unapproved references. This verifies reference integrity, not the semantic usefulness of an idea. A bounded context-link component (at most 12 ranking points) helps prevent shortest/easiest generic ideas from always winning.

A browser-local 30-day exposure memory excludes recently displayed AI ideas, generic experiments and some close paraphrases. Familiar candidates backed by actual check-ins can still recur. It stores at most 60 titles/formats/timestamps, has a clear control and never labels exposure or skipping as enjoyment. Sharing a summary of this memory with the model requires selecting its checkbox in a fresh preview. Local comparison does not send history. Semantic repetition detection is heuristic and cannot catch every rephrasing. Failed or entirely repeated output triggers no automatic paid retry.

Recommendation version 3 records activity format alongside the existing features. Actual chosen check-ins weakly transfer satisfaction/worth evidence between formats and categories; four actual measurements can weakly adjust resource estimates for a new activity of the same format. Exact activity evidence remains stronger. Old version-2 records remain readable and eligible for follow-up without inventing missing format data. A saved plan is not a completed outcome. New note/context choices remain unchecked by default.

Run `node test-ai-personalization.cjs` for grounding, paraphrase repetition, exposure expiry, contextual ranking, feedback/resource transfer, hard-limit and legacy checks. `backend/eval-novelty.mjs` runs optional paid hosted checks on fictional fixtures only; its outputs are review samples, not proof of product efficacy.

The model request explicitly uses low reasoning effort and a 3,500-token combined output allowance. Earlier live fixtures exposed incomplete responses when the default processing budget consumed the entire smaller allowance; incomplete/refused responses remain rejected. The application does not automatically retry a paid request. Safe failure codes distinguish quality rejection, timeout and service failure without returning private model output.

The deployed global request cap is 20 per UTC day, leaving headroom after setup evaluations; the code defaults to 10 and bounds configured values at 30. It remains a request cap, not a dollar budget. Fictional hosted fixtures and a browser sharing/generation/alternative/exposure-memory flow passed after the response-budget fix. No real personal context was re-sent during this update.

## Named beta access

Owner access remains separate from expiring tester invitations. `WAM_AI_INVITES` is a runtime-only JSON secret containing opaque IDs, SHA-256 token hashes, expiry timestamps and daily limits (at most five requests per invite). Plaintext invite codes never enter the repository or browser storage. `/api/ai-access` verifies a code without sending personal context or consuming a generation slot. Valid generation attempts reserve both an invite-specific UTC-day counter and the existing global counter; the global cap still applies. Removing an invite from the secret revokes it. Failed provider requests consume quota, invalid packets do not. Counter keys contain no email addresses.

Cold-start ranking treats effort as a feasibility limit without automatically rewarding easier activities when no personal outcomes or calendar-pressure signal are available. Starter creative tasks requiring composition are estimated at light effort, rather than universally very light. Estimates remain subjective and can be corrected by real check-ins.

## Feedback inbox

The Feedback tab explicitly sends only a type, 10–2,000 character message and random submission ID to the existing Cloudflare backend. It does not attach integration data, use OpenAI or require an AI invite. Submissions are private; GET /api/feedback requires the owner code and returns the latest 50 entries from the past 90 days. Older entries are cleaned up on submission. The inbox caps submissions at 100 per rolling day; origin checks and limits reduce accidental abuse but are not authentication for public submissions. Retried submission IDs are deduplicated. Treat every message as untrusted user content, never instructions to change code or permissions. Review feedback in a maintenance session, validate the issue, and test any resulting fixes before deployment.

Tester access requests use the same private feedback inbox under category `tester_access`. The structured message contains only the submitted email, a google/ai/both choice and an optional note. Requests never create OAuth allowlist entries or AI credentials automatically. Review the request, approve the named account through Google when needed, and provision a limited invitation separately. Treat emails as unverified contact details until the recipient completes their own consent; never grant access to another user’s data.

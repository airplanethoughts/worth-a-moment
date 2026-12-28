# Optional language-model ideas

WAM’s local recommender remains the default. The optional sharing review sends a minimal packet only after a visitor selects individual loaded context items, edits their text, reviews the exact packet, and presses Send. Google connection consent does not authorize OpenAI sharing.

Every context checkbox starts off. Calendar snippets start with busy intervals, not titles. Gmail choices expose only excerpts from messages the visitor previously selected for reading. Check-ins expose the chosen activity, reported reward/worth and optional actual resources; full reflections, account addresses, attachments, Google tokens and unselected history are not automatically included. Selecting text containing personal details shares those details; the editor and preview let visitors remove them.

Editing context, goals, constraints, source state or access code invalidates approval. A request uses an immutable copy of the preview. Source changes and revocation cancel pending work and discard stale results. An abort cannot recall text already sent. The server adds fixed app instructions and forwards no additional personal context. AI-generated ideas enter the same local, constraint-filtered recommendation pool. If at least one AI idea passes feasibility checks, those ideas replace generic fallback experiments for that session; familiar activities and real sourced opportunities still compete using the existing ranking. This is candidate selection, not evidence that AI ideas improve happiness.

## Backend

The API-only Cloudflare Worker is built with `node backend/build.cjs --api-only`. Frontend hosting stays on GitHub Pages. `backend/wrangler.toml` records the selected Worker and quota database once hosting setup is complete. D1 stores only daily request counts; it does not store prompts, selected excerpts, model responses, API keys or access codes.

Runtime secrets: `OPENAI_API_KEY` and `WAM_AI_ACCESS_CODE`. Runtime settings: `OPENAI_MODEL=gpt-6-luna`, `WAM_AI_DAILY_LIMIT=10`. The per-day request cap is global across the application and resets at UTC midnight. Failed provider requests also consume a reservation; it is a request cap, not a dollar spending cap. The provider’s billing/credit settings remain separate.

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

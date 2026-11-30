# Google OAuth public-access readiness

Status: preparation, November 28, 2026. This document is not Google approval.

## Current deployment

The public comparison demo runs without an account. The Google Cloud project `cogent-joy-514808-h5` remains External / Testing. The current client requests read-only Calendar and Gmail scopes. Public Google connections are not claimed to work yet.

Public policy routes:

- `/privacy.html`
- `/terms.html`

The OAuth branding page needs the live homepage and policy URLs. Before submitting, verify domain ownership with the Google account that owns/edits the project, confirm the final production origin, and use a separate production Google project as required by Google's production-readiness guidance. The app is now hosted at https://airplanethoughts.github.io/worth-a-moment/. On November 28, 2026, Google Search Console verified ownership of https://airplanethoughts.github.io/ for the project owner using an HTML tag on its root homepage. Keep that tag in the airplanethoughts.github.io repository. This is site ownership verification, not OAuth brand or scope approval.

A separate production Cloud project, `leafy-star-516121-e1` (Worth a Moment production), has been created with no billing linked. The owner approved the Google API Services User Data Policy agreement, API enablement, and browser client creation. Both Gmail API and Calendar API are enabled, the three read-only scopes are declared, and branding links use the verified GitHub hostname. Production client ID: `589325865207-2mpk6qmbv0uc9b9dr5fino3mvp9v02qm.apps.googleusercontent.com`. It has only `https://airplanethoughts.github.io` as its authorized JavaScript origin. No client secret is used by the browser app or stored in this repository. The owner approved publishing the production OAuth client for review. The project is In production, with unverified warnings and a 100-user cap still applicable to unapproved sensitive/restricted scopes. Automated branding verification ran and returned an ownership-recognition issue: Google says the homepage is not registered to the owner yet and explicitly instructs waiting 24 hours after Search Console verification before retrying, to allow its systems to update. Search Console has already confirmed ownership of the hostname. Do not repeatedly resubmit during that propagation interval. Neither brand approval nor Calendar/Gmail scope approval is asserted. The deployed app still uses its working original Testing client until the production client is ready. The existing client remains on the Testing project while production setup is incomplete.

## Scope justification drafts

- `calendar.calendarlist.readonly`: list calendars available to the consenting user so they can choose which calendars WAM reads. WAM does not modify calendar metadata.
- `calendar.events.readonly`: after explicit selection and refresh, read the next seven local days of events to display commitments, check available time, and let the user reuse a reviewed event as decision context. WAM does not write events.
- `gmail.readonly`: list a bounded set of recent message metadata/snippets after Refresh, then read full text only for selected messages. Selected message text provides reviewable invitations, events, opportunities and deadlines for personal planning. Metadata-only access does not supply the selected message bodies needed for that feature. WAM never sends, edits, labels, or deletes mail.

Do not replace these with full mail/calendar write scopes. Incremental consent is separate for Calendar and Gmail. The app must qualify as a permitted application type for Gmail restricted scopes; the reviewer decides this, not this document.

## Data flow to show reviewers

1. The visitor opens the public demo and can compare choices without Google access.
2. Each Connect action starts Google Identity Services consent for that service only.
3. A short-lived access token remains in browser memory. API requests go directly from the browser to Google over HTTPS.
4. The visitor selects calendars or messages and reviews resulting context. No provider dataset is forwarded to the developer, a model provider, or the optional public event directory.
5. Only explicitly saved comparison provenance and reviewed values may remain in browser localStorage. Raw provider feeds and full email bodies are not part of exported decision backups.
6. Disconnect clears live data and requests grant revocation, which may cover both Google services. Previously saved local comparisons require separate deletion.

Browser-only processing may affect whether Google's separate security assessment requirement applies. Do not promise an exemption; Google determines it from the actual architecture and scope use.

## Demonstration video checklist

Use a dedicated demonstration Google account with fictional events/messages. Show the complete OAuth flow in a normal supported browser; the app name, browser URL, requested scopes and the consent screen must be visible. Show calendar selection and refresh, Gmail refresh and explicit message selection, how the data produces reviewed comparison context, and disconnect/local deletion. Do not publish live tokens, personal email or private calendar content. Provide an unlisted video URL in the review submission only after it exists.

## Remaining account actions

- Completed: confirm the free GitHub hostname and Google Search Console ownership.
- Configure and verify production branding, homepage and policy URLs.
- Declare the three scopes and add the accurate justifications.
- Supply the demonstration video and any reviewer-requested information.
- Submit brand and scope verification; satisfy any security assessment Google requires.
- Change production audience only through Google's supported flow and accurately disclose any remaining unverified-app cap or warnings. Publishing alone is not verification.
- Test with a separate consenting non-test account after approval. Some Workspace administrators may still block third-party apps.

No successful review, assessment, production-client replacement, or non-test-account connection is asserted here.

## Official references

- https://developers.google.com/identity/protocols/oauth2/production-readiness/policy-compliance
- https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification
- https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification
- https://developers.google.com/identity/protocols/oauth2/production-readiness/overview

## November 30 recheck

After the requested 24-hour interval, the production branding check was retried. It still reports that the project homepage is not registered to the owner. A fresh Search Console settings check, signed in as the same project-owner account, reports “You are a verified owner” for `https://airplanethoughts.github.io/`; the property was added on November 28. OAuth brand approval remains unresolved. A request for manual review is pending owner approval; no manual review submission or scope submission is claimed. The real production-client demonstration video is still unrecorded.

Proposed factual manual-review explanation:

> The homepage is https://airplanethoughts.github.io/worth-a-moment/. Google Search Console settings confirms verified ownership of the enclosing URL-prefix property https://airplanethoughts.github.io/ for the Google account that owns this Cloud project. The property was verified on November 28, 2026. We waited more than 24 hours and retried branding on November 30; the automated check still reports that the homepage is not registered to us. Please review the mismatch and advise whether an exact-path property or another form of ownership proof is required for this GitHub Pages hostname. We are not claiming brand or scope approval.

## November 30 approved appeal preparation

The owner explicitly approved manual review of the ownership mismatch. The appeal flow was opened and a factual explanation entered under Other, rather than declaring Google had approved the app. Its combined Prepare for verification page keeps Confirm disabled while scope justification, intended usage, and demonstration video are missing. Calendar and Gmail justifications have been entered in the Data Access form, with Email productivity selected. Save remains disabled without the YouTube video URL; these are prepared form values, not a submitted appeal or persisted scope review. The real video remains unrecorded.

Important correction: Google's Data Access page states the unverified-app screen is expected for a test account during the demonstration and must appear in the video. Brand approval is not assumed to remove that warning, nor is it a prerequisite we should impose on recording when the combined submission requires a video. The account owner must handle consent. The session's browser controls cannot capture continuous video; the owner has been asked to start a selected-area screen recording so the assistant can guide actual UI use. No simulated consent or API data is acceptable evidence.

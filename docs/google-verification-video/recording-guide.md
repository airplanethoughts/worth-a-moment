# WAM Google verification recording

Status: recording kit prepared; no completed OAuth demonstration video or YouTube upload exists yet.

## Open this exact link

https://airplanethoughts.github.io/worth-a-moment/?google_oauth=production-review#workspace_connections

Both Connect buttons on this link use production client `589325865207-2mpk6qmbv0uc9b9dr5fino3mvp9v02qm.apps.googleusercontent.com` in project `leafy-star-516121-e1`. The normal demo continues to use its original testing client. No query parameter can supply an arbitrary OAuth client ID. The visible recording notice must say production client. Do not film the original testing client and submit it as evidence for the production project.

## Before recording

1. The requested 24-hour ownership interval has elapsed. The branding recheck still reports an ownership mismatch; the owner approved a factual appeal. Google’s combined appeal/submission form requires scope details and a real demonstration video before Confirm is enabled. Its Data Access page explicitly says the unverified-app screen is expected for the test account and must be shown in the video. Record the genuine production-review flow; do not present the client as approved. The account owner must decide on Google consent themselves. Never bypass a browser TLS/security interstitial.
2. A clean demo account is preferable. The owner chose guannandu7@gmail.com instead: a separate WAM verification demo calendar with two fictional events and the fictional email have been created in that account. Do not record private calendar names in the chooser; pause capture during selection and resume with only the demo calendar selected. The recording link prefills the Gmail query to the exact demo subject from the signed-in account. Confirm this filter before Refresh. Never display the general inbox.
3. The WAM verification demo calendar and its two events have already been created in the owner account; do not import them twice. For a different demo account, create a calendar named WAM verification demo and import demo-calendar.ics. Dates are December 2, 2026; if recording later, move both events to a date within the next seven days. Keep the overlap, which demonstrates conflict handling.
4. The owner account has already received the demo email sent to itself. For a different demo account, send the text in demo-email.txt between accounts you control, into the clean demo inbox. This file is a fixture, not a sent email. Use the subject exactly; ensure the email was received within the last 14 days. Update the date to match the demo calendar. The .invalid address in the text is fictional and must not be contacted.
5. Use a normal supported desktop browser. Hide unrelated tabs and notifications. Keep the site address bar visible; zoom so controls and consent scopes are readable. Do not expose Cloud credentials, passwords, tokens or personal messages. Do not bypass browser security warnings. Complete any Google sign-in and unverified-app handoff yourself.
6. Record the real browser with macOS Screenshot (Shift-Command-5, Record Selected Portion, including the address bar and any OAuth pop-up). Start before Connect. A continuous capture is preferable; pause on key screens. Narration is optional if the actions and English labels are clear. This guide contains proposed timings, not evidence the actions have happened.

## Shot list and narration (about 4–6 minutes)

| Time | Real on-screen action | Suggested narration / evidence |
| --- | --- | --- |
| 0:00–0:25 | Show WAM homepage and privacy policy; return to Connections using the recording link. | “Worth a Moment compares choices using the user's priorities. Google connections are optional and read-only. This recording uses WAM's production OAuth client.” |
| 0:25–1:15 | Click Connect Google Calendar (a second click may be needed after the Google library loads). Show the real account chooser and English consent screen. Expand permission details. Keep the OAuth URL/client ID visible without exposing credentials. User grants consent. | “Calendar-list access lets the user choose calendars. Event access reads commitments for the selected seven-day window. WAM cannot create or edit events.” |
| 1:15–1:55 | Select only WAM verification demo. Set the week to include the fixtures. Click Refresh. Show both events and busy-time/conflict information. Open one event's decision context. | “The user selects which calendar to read and explicitly refreshes. These two overlapping fictional commitments reserve time once, rather than counting the overlap twice.” |
| 1:55–2:45 | Click Connect Gmail. Show its separate read-only consent and client ID. User grants consent. Before Refresh, show no messages listed. Search WAM DEMO, then Refresh recent emails. | “Gmail requires its own permission. Connecting does not list mail automatically. Refresh reads bounded recent headers and snippets.” |
| 2:45–3:45 | Select only WAM DEMO - community sketch evening. Click Read selected emails for context. Show the resulting real possibility. Expand source evidence and review details: fixed start matching the email, 45 minutes, cost 0, effort Light. Confirm review. | “Full message text is read only for selected messages. The email becomes a possibility that the user reviews; missing facts are not silently treated as zero.” |
| 3:45–4:30 | Use Compare this idea. Enter an alternative, resource estimates and chosen benefits; calculate. If showing a suggestion instead, set the matching day/window and ensure it avoids the two busy events. Do not claim a recommendation was tested before doing it. | “Reviewed context fills a comparison. The preference score is based on the user's inputs, not a guaranteed happiness prediction. Nothing is booked, purchased or sent.” |
| 4:30–5:15 | Save only a fictional comparison if demonstrating retention. Show History. Return to Connections and disconnect. Show fetched mail and calendar data gone. If a demo reflection was saved, delete just that demo entry and show History afterward. | “Live provider feeds and access tokens are session memory. Explicitly saved reviewed comparison values remain in browser storage until separately deleted. Disconnect requests revocation and may disconnect both Google services.” |

Do not fake consent screens, replace live API reads with fixtures inside the app, or splice a failed attempt into an apparent success. The fixtures above must exist in the actual demo account before filming. If authentication or an API call fails, resolve it and record a new complete take.

## Before submission

- Watch the whole recording: readable app name, exact production client ID in the OAuth URL, all three scope uses, separate Gmail consent, real selected-message read, and disconnect.
- No personal content, secrets or unrelated notifications. Do not crop out OAuth identity or redact the public client ID.
- Upload to your YouTube channel as **Unlisted**, then test the link signed out. Confirm any YouTube terms yourself. Do not submit a placeholder or private-only link.
- Supply the actual video URL and scope justifications from ../google-oauth-verification.md. Google may request additional demonstrations or a security assessment.
- Site ownership, branding approval, and scope approval are separate. A finished video does not itself open access to everyone.

Google requirement: https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification

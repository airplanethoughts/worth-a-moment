# WAM Google review responses

Prepared November 28, 2026. Draft answers for the real submission, not an assertion of approval. Do not submit until branding is published, live production-client behavior has been demonstrated, and an actual accessible demonstration video exists.

## Application purpose

Worth a Moment (WAM) is a browser-based personal planning and decision-comparison tool. A user compares an activity with an alternative using their own priorities, time, cost, subjective effort, and expected benefits. Optional Calendar and Gmail context lets the user turn existing commitments and selected invitations into reviewed planning possibilities. The user decides what to do; WAM does not send messages, schedule events, purchase tickets or act on the user's behalf.

## Why Calendar permissions are necessary

`calendar.calendarlist.readonly` lists the calendars available to the consenting user so they can choose which calendars to consider. `calendar.events.readonly` reads events within a seven-day window from those selected calendars after the user clicks Refresh. Calendar events identify commitments and potential time conflicts and can become user-reviewed comparison context. Calendar editing and full Calendar scope are not needed and are not requested. Connecting or changing calendar selection does not automatically fetch events; selection changes clear old results until the user explicitly refreshes.

## Why Gmail read-only is necessary

`gmail.readonly` supports a visible email-to-planning workflow. After separate Gmail consent and an explicit Refresh, WAM lists up to 40 matching recent messages received within 14 days. The user then selects at most ten messages for full-text reading. The text supplies the invitation or opportunity details the user needs to review: the activity, date/time evidence and remaining unknowns. WAM does not open attachments, send, edit, delete, or label mail. Metadata-only access would not provide the selected bodies needed for this workflow; full-mail and mail-write scopes would be excessive.

Proposed Gmail use-case category for the reviewer to assess: enhancing the email experience for personal productivity by converting explicitly selected actionable messages into reviewed planning comparisons. WAM is not an email backup, advertising, credit-scoring, employee-monitoring or bulk-mail service. Google decides whether the implementation qualifies; do not claim eligibility has been confirmed.

## Architecture and retention

The app is static HTML/JavaScript hosted on GitHub Pages. The browser obtains short-lived Google access tokens through Google Identity Services and makes HTTPS API requests directly to Google. Tokens and fetched provider feeds remain in browser memory, not a developer server. A reload clears that in-memory app session. No Gmail/Calendar data is sent to a model provider, advertisers, or optional public-event feeds.

Users can explicitly save a reviewed comparison locally. It can include its reviewed title, scheduled time, source identifiers/links and derived comparison values. Raw email bodies and fetched feeds are not included in decision backups. Browser-local records are not encrypted by WAM and are not cloud-synchronized. Individual records can be deleted in History; users can also clear browser site data. A previously downloaded backup must be deleted separately by the user. Disconnect clears fetched data and requests revocation, which may cover both Google services, while saved comparisons require separate deletion.

Ask Google to assess the actual browser-only data flow for any applicable security-assessment requirements. Do not claim CASA certification or an exemption that has not been granted.

## Public supporting URLs

- Homepage: https://airplanethoughts.github.io/worth-a-moment/
- Privacy: https://airplanethoughts.github.io/worth-a-moment/privacy.html
- Use information: https://airplanethoughts.github.io/worth-a-moment/terms.html
- Implementation: https://github.com/airplanethoughts/worth-a-moment
- Recording instructions: https://github.com/airplanethoughts/worth-a-moment/blob/main/docs/google-verification-video/recording-guide.md

Production project: `leafy-star-516121-e1`.
Production public client ID: `589325865207-2mpk6qmbv0uc9b9dr5fino3mvp9v02qm.apps.googleusercontent.com`.
Demonstration URL: **not recorded/uploaded yet; do not fill the Google video field with this document or a placeholder.**

## Remaining gates

1. Respect Google's requested 24-hour ownership-propagation interval, then retry branding. Search Console hostname ownership is verified; the OAuth check has not yet recognized it.
2. Resolve any real branding findings, then publish approved branding.
3. Capture a real production-client consent and API-use demonstration with only the authorized fictional fixtures visible. The last attempt was stopped at Google's unverified-app warning; no successful production connection or provider-data read is claimed.
4. Upload the recording as an accessible unlisted video and review it for private content.
5. Submit accurate scope justifications and video through Verification Center, respond to reviewer requests, and test approved access with a consenting non-test account before claiming broad availability.

References:
- https://developers.google.com/workspace/workspace-api-user-data-developer-policy
- https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification

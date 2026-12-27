# Recommendation-first WAM

The public front door is **For you**. A single pool combines chosen personal activities, reviewed Calendar/Gmail opportunities, explicitly loaded public listings and procedural low-cost experiments. The comparison form remains an optional drawer. The app saves a recommendation only when the visitor chooses **I’ll try this**; a plan is not an observed outcome.

## Feedback contract

Quick comparisons and recommendations share the short History check-in. Users identify what they actually did and rate reward soon afterward. Overall worth-it, actual minutes and effort are separate optional inputs. The recommender reads valid selected-option outcomes from either named side of a quick comparison. Choosing the unnamed “Did something else” alternative on a recommendation supplies no activity label and is excluded from training.

No response, another idea, and not-for-me are not simulated negative outcomes. Another idea skips a title for that request sequence. Not-for-me persistently hides that normalized title, with a reset control. Forecasts, feedback and context snapshots remain in browser storage; backup/restore retains the new fields. Hidden-title preferences currently remain browser-local and are not included in decision backups.

Reward training uses only the quick flow's consistent reward definition and anchors. Other personal happiness scales are not silently merged. Overall worth-it is modeled separately as no=0, mixed=0.5, yes=1. When both targets have evidence, their estimates receive equal weight in the outcome component; otherwise the available target is used. These ordinal encodings and interval assumptions are product conventions.

Retrospective attended-calendar check-ins can contribute descriptive activity evidence and actual resources. They cannot manufacture a pre-decision feature snapshot or pass forward-prediction checks. Future, simulated, duplicate, boundary-violating, or inconsistent chosen-option evidence is excluded. An updated check-in replaces its prior label rather than creating a second independent outcome.

## Model

`dist/recommendation-core.js` is a pure computation module, usable in Node. It extracts transparent activity attributes from source categories and explicit words. These include rest, creative, learning, connection, movement and focus; they are coarse descriptors, not inferred personality traits. Context features include planned time, month, weekend, available selected-calendar load, upcoming deadline/social categories, and activity–context interactions. Stored feature vectors precede the outcome; historical context is not reconstructed from today's calendar.

A prior-smoothed activity estimate starts at 0.5 with pseudo-weight 3. Exact completed activity reports update that estimate immediately. Reports from different activities with attribute Jaccard overlap at least 0.5 receive only `0.25 × overlap²` weight. Outcome weights decay with a 90-day half-life. This supports cautious transfer to an unfamiliar activity without asserting it was tried or that the person already expressed interest in it.

For each target, a ridge model estimates:

`theta = (5 I + sum(w x xᵀ))⁻¹ sum(w x (y - 0.5))`

`prediction = clip(0.5 + xᵀ theta, 0, 1)`

The contextual prediction contributes only with at least 12 prospective target outcomes, at least four chronological checks using eight earlier outcomes each, MAE at least 0.015 better than the prior-smoothed context-free average, and supporting exact or related activity evidence. A check uses only outcomes recorded before the decision being evaluated. When qualified, the estimate blends 70% contextual prediction with 30% activity evidence. Otherwise the simpler activity estimate is retained. All thresholds and regularization strengths are experimental app settings.

The ranking uses outcome evidence (0.62), effort fit (0.16), time fit (0.08), spending fit (0.04), selected-calendar context fit (up to 0.06), a bounded unfamiliar-item exploration allowance (up to 0.09), and a recent-repeat penalty (0.035). The exploration allowance uses the ridge design-matrix term `sqrt(xᵀ A⁻¹ x)` and a smoothed response history for unfamiliar recommendations. It is an exploration heuristic, not a calibrated confidence interval. A tiny, reproducible category-aware tie-break avoids favoring a category merely because it has more generated variants. These are ranking points, not percentages or happiness measurements.

## Feasibility and discovery

Time, spending, effort and hidden-title constraints run before ranking. Selected-calendar busy intervals are unioned with 10-minute buffers. After three exact-activity time or effort observations, resource estimates blend starting assumptions (weight 3) with actual reports. The time-fit check also considers the observed 80th percentile. This is a conservative sample rule, not a guarantee or uncertainty interval. Fixed-start opportunities retain their source duration. Unknown costs are not assumed free for remembered activities. Past attendance does not establish a new class, appointment or ticketed event; those require a current source rather than arbitrary rescheduling from memory.

Procedural experiments combine activities and materials into low-commitment possibilities; this is a bounded generator, not unrestricted language-model invention. Real external opportunities can come from reviewed app sources and optional fresh public feeds, with URLs and provenance. Public-event recommendations reserve time to investigate a listing, not attend it, and never invent a venue, availability, eligibility or booking. Public feed coverage and Google verification remain separate limitations.

## Evidence and limits

The contextual exploration design draws on [Li et al. (2010), A Contextual-Bandit Approach to Personalized News Article Recommendation](https://arxiv.org/abs/1003.0146). WAM adapts these ideas to self-reported everyday decisions; the paper does not validate this implementation or a happiness formula.

Chronological checks assess prediction error on selected activities, not the benefit of the selection policy. People choose what to try and what to report, so observational selection and missing-feedback biases remain. WAM does not have randomized logging propensities for [unbiased off-policy evaluation](https://www.microsoft.com/en-us/research/publication/unbiased-offline-evaluation-of-contextual-bandit-based-news-article-recommendation-algorithms-2/). It cannot infer what an unchosen activity would have caused or claim an established uplift in well-being.

`test-recommendation.cjs` covers chosen-only labels, named alternatives, separate worth/reward feedback, resource corrections, feature transfer to new activities, cold starts, withheld contextual predictions, temporal leakage, qualified forward checks, conservative feasibility, scheduled-event provenance, duplicate/synthetic exclusions and backup retention. Browser QA covers recommendation → saved plan → actual check-in → updated recommendation evidence.

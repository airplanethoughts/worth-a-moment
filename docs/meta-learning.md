# Lightweight meta-learning

WAM learns how much to trust a small, fixed set of prediction methods. It runs locally and adds no form fields, API requests or automatic context sharing. It is an online expert ensemble, with a prospective activation gate; it is not a claim that the app can autonomously invent a better learning algorithm.

Recommendation experts cover overall history, the same activity, similar activities, recent outcomes and the contextual ridge model. The shared feeling-calibration path compares original expectations, a shrunk bias correction, recent bias and ridge correction. Class/task, purchase, relationship and income feeling estimates remain isolated by decision type, personal scale and timing horizon. Quick comparisons use their existing comparable-activity grouping. Resource corrections and user priorities retain their existing rules.

## Learning the weights

Each expert is replayed on historical decisions using only outcomes recorded before that decision. Squared prediction errors on the normalized 0–1 scale update the expert weights:

`w_j = 0.9 × softmax(-3 × discounted_loss_j) + 0.1/K`.

Loss contributions have a 60-day half-life; up to 150 comparable, unique completed records train the meta weights. The fixed expert set, shrinkage and 10% total uniform weight floor limit concentration. Historical replay trains these weights but cannot activate the challenger. This is a product adaptation of [prediction with expert advice and multiplicative weights](https://cseweb.ucsd.edu/~yfreund/papers/adaboost.pdf), without that paper’s theoretical guarantees for WAM’s selected, self-reported data.

## Prospective shadow checks

Every eligible saved decision or recommendation can retain two numeric forecasts: the current model’s prediction and the meta challenger’s prediction. Both are frozen before the chosen outcome is reported. The snapshot stores the model version, learning group, capture time, latest training-outcome time and expert weights. It does not add raw calendar or email context.

Backdated, wrong-group, incompatible-version, future-trained, stale (over seven days before saving), simulated or retrospective records cannot qualify. Untried plans, skipped suggestions, duplicate IDs and missing ratings are not outcome labels. The two options of one decision do not become two observed outcomes.

Activation requires all of the following:

- At least 30 comparable real completed outcomes.
- At least 20 valid prospective forecast/outcome pairs across 10 decision days spanning at least 14 days. The recent comparison window extends from 20 up to 60 pairs when needed for multiple daily check-ins.
- Mean absolute prediction error improves by more than 0.02 normalized units (0.2 on a 0–10 feelings scale) and by more than 10% relative to the incumbent.
- Improvement is positive in the first half and exceeds 0.005 in the second half of that recent window.
- A variability guard, `mean paired gain − 2 × standard error > 0.005`, passes. This is a heuristic stability guard, **not a confidence interval or a statistical significance guarantee**.

When qualified, each meta adjustment is capped at ±0.15 normalized units (±1.5 points on a 0–10 scale). Forecast-support checks and all time, budget, effort and relationship boundaries still apply. As each real check-in arrives, WAM recomputes the recent gate. If it fails, the existing model is used again. Activation is not permanent.

## Where it is recorded

Recommendation records keep `recommendation.metaForecasts` for reward and worth. Quick decision records keep the frozen forecast in the reward change’s `meta.shadow`. Detailed everyday/purchase/relationship/income decisions keep it in the selected factor’s saved `decisionLearning.changes` entry. Selected-option and now/later mappings are preserved. A comparison edited from a recommendation discards the original recommendation shadow and uses the newly calculated comparison snapshot.

Old histories can train the experts, but cannot retroactively create prospective evidence. Backups preserve the snapshots. The Learning page and recommendation details show whether this layer is collecting, checking or active and why. Zero-history users remain inactive.

## Tests and later development

`node test-meta-learning.cjs` covers cold start, genuine sequential shadow capture, delayed feedback, leakage, missing/duplicate/simulated/retrospective data, group separation, clustered check-ins, no-gain rejection, preference drift, deactivation, bounded influence and the actual shared feeling-calibration integration. Existing scoring, calibration, recommendation and backup checks also run in CI.

The layer automatically retests after check-ins; it does not rewrite application code or promote extra models. Additional experts or more flexible context-dependent weighting should be evaluated as a new version using new prospective snapshots. Real-world validation and improved prediction error are still not proof that recommendations cause greater well-being. Sparse, correlated, selective and subjective feedback remains a limitation.

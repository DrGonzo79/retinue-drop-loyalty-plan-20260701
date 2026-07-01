# CEO Review — Retinue

## Verdict

Buildable and commercially sharp, but only if the product refuses the generic loyalty-app trap. The winning wedge is not "points for Shopify." It is "turn previous drop buyers into the next launch's unfair advantage."

## Challenges and decisions

### Premise

Challenge: Sellouts can hide weak retention, but not every drop brand wants memberships. Some deliberately optimize scarcity and novelty.

Decision: Target brands with repeatable release calendars and an owned audience, not one-off hype drops. The onboarding question is: "When is your next drop, and what percentage of buyers came from prior drops?"

### ICP

Challenge: "Content creators" is too broad. Many creators do not run serious Shopify operations.

Decision: ICP is Shopify-first drop brands with 2,000-50,000 customer records, Klaviyo installed, and at least three launches per year.

### Wedge

Challenge: Patreon, Smile.io, Yotpo, LoyaltyLion, and Klaviyo all surround the problem.

Decision: Compete on launch-specific buyer memory: drop cohorts, early-access windows, reserved inventory, and retention between drops. Do not build general rewards points in MVP.

### GTM

Challenge: Shopify App Store alone is not enough; creators discover tools through agencies, operators, and founder communities.

Decision: Use Shopify App Store for intent capture, but outbound around public launch calendars and agency partners. The lead magnet should be a "Drop Retention Audit" using public + uploaded order data.

### Economics

Challenge: $29-$79/month may be too low for a product responsible for launch revenue.

Decision: Free audit; $99 Launch plan; $199 Growth; $299 Pro; optional 2% of Retinue-powered subscription revenue after first $10K. Keep early-access beta at $79 only as temporary pricing.

### Architecture

Challenge: Identity stitching creates trust issues if wrong buyers get access or perks.

Decision: Use deterministic matches first, confidence scoring, manual merge/split, full audit logs, and conservative rules for tier eligibility. Never auto-send irreversible perks without preview.

### Observability

Challenge: Founders will churn if they cannot attribute lift.

Decision: Every launch has a cohort report: eligible VIPs, email sends, early-access conversion, repeat-buyer revenue, member upgrades, and control/holdout where possible.

### Failure modes

- Becomes a thin Klaviyo segment exporter: add launch workflow and retention analytics.
- Identity matching creates embarrassing errors: ship review queues and reversible tiering.
- Creator tool fatigue blocks adoption: make setup finish in 30 minutes and show value before charging.
- App Store dependency compresses growth: build agency and operator channels early.

## Improvements made after review

The plan narrows the ICP, upgrades pricing from generic SaaS to launch-value pricing, removes broad loyalty features from MVP, adds deterministic identity-confidence safeguards, and centers the prototype on a launch command center rather than a generic dashboard.

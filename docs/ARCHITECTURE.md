# Architecture — Retinue

## System overview

Retinue is a Shopify embedded app with a worker pipeline for order ingestion, buyer resolution, tier computation, Klaviyo sync, and launch reporting.

## Components

- Shopify app frontend: embedded admin UI for setup, drop tagging, tier rules, and dashboard.
- API service: store auth, integrations, tier rules, report queries.
- Ingestion worker: pulls Shopify historical orders and webhooks for new orders/refunds.
- Identity resolver: deterministic matching and confidence scoring, with merge/split events.
- Tier engine: computes buyer tier from drop history, spend, product tags, and founder rules.
- Klaviyo connector: creates/updates profiles, properties, lists, and campaign-ready segments.
- Stripe connector: optional paid member/subscription offers.
- Analytics warehouse: launch-level cohort metrics and retention comparisons.

## Suggested stack

- Next.js / Remix for Shopify embedded app.
- Node/TypeScript API.
- Postgres for transactional data and audit logs.
- Redis + BullMQ or Cloud Tasks for sync jobs.
- ClickHouse or Postgres rollups for analytics in early stage.
- Shopify Admin API, Shopify webhooks, Klaviyo API, Stripe Billing.
- Vercel/Fly/Render initially; migrate workers to AWS/GCP when sync volume requires.

## Identity resolution

Deterministic keys in descending confidence:

1. Shopify customer ID.
2. Exact normalized email.
3. Email aliases plus same phone/address.
4. Phone plus normalized shipping address.
5. Shipping address plus recipient name with gift-order safeguards.

Every merge stores evidence, confidence, timestamp, and reversibility. Profiles below confidence threshold remain separate until reviewed.

## Observability

- Sync latency by store and connector.
- Shopify webhook failures/retries.
- Klaviyo sync errors by segment.
- Identity match confidence distribution.
- Manual merge/split rate.
- Launch report generation latency.
- Revenue attributed to Retinue tiers.

## Security and privacy

Minimize PII by hashing normalized addresses where possible, encrypt tokens, scope Shopify/Klaviyo permissions tightly, and support customer deletion requests. Public plan contains no private email metadata or paid-source text.

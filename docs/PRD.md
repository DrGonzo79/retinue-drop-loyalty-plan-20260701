# PRD — Retinue Drop VIP Engine

## Problem

Shopify drop brands lack a reliable, operational buyer graph across launches. They cannot quickly identify repeat buyers, reward them before the next drop, or prove whether loyalty tactics improved retention.

## Users

- Founder/operator: defines perks and reviews launch performance.
- Ecommerce/CRM manager: syncs segments to Klaviyo, schedules emails, monitors inventory windows.
- Customer support: answers eligibility questions and fixes merged/split profiles.

## MVP scope

### Must have

1. Shopify order import with drop tagging by product, collection, launch date, or manual CSV.
2. Buyer identity resolution using customer ID, email, normalized shipping address, phone, and gift markers.
3. Drop cohort tiers based on purchase history and spend.
4. Klaviyo segment sync for each tier.
5. Early-access window planner: tier, inventory allocation, start/end time, email status.
6. Launch retention dashboard: repeat-buyer share, VIP conversion, revenue by tier, member upgrades.
7. Manual merge/split and audit log.

### Should have

- Stripe billing for paid member boxes.
- Discount-code creation by tier.
- Holdout group for retention lift measurement.
- CSV export for agencies.

### Not in MVP

- Generic points program.
- Marketplace for fans across brands.
- WooCommerce/BigCommerce.
- Complex inventory management beyond reservation guidance.

## Key metrics

- Time to first usable tier: under 30 minutes.
- Identity match confidence: >90% of revenue assigned to resolved profiles for pilot stores.
- Repeat-buyer revenue lift: 10-20% improvement in pilot launches vs prior baseline or holdout.
- Klaviyo activation: at least 80% of pilots sync and send Retinue segments.
- Paid conversion: 5 of 10 pilots pay for the next launch.

## Data model

- Store: Shopify domain, plan, Klaviyo integration, drop cadence.
- Drop: name, product IDs, collection IDs, launch date, inventory, campaign metadata.
- Order: Shopify order ID, customer ID, email, phone, shipping hash, gift flag, drop ID, net revenue.
- BuyerProfile: resolved identity, confidence score, linked orders, lifetime drop count, tier.
- Tier: rules, perks, early-access window, discount, subscription offer.
- SegmentSync: Klaviyo list/segment ID, sync status, last run.
- LaunchReport: cohort counts, revenue, conversion, retention, unsubscribes, holdout results.

## AI / model strategy

Use deterministic matching as the system of record. Add AI only for explainable assistance: suggesting tier names, summarizing launch insights, detecting suspicious identity collisions, and generating Klaviyo copy. Avoid black-box eligibility decisions.

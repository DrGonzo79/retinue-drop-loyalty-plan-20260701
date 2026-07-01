# Source Implementation Notes

This repo is a public build-plan/prototype, not a production app yet.

Recommended implementation sequence:

1. Shopify embedded app OAuth and store installation.
2. Historical order import with drop tagging.
3. BuyerProfile resolver with evidence/audit table.
4. Tier engine and admin tier preview.
5. Klaviyo segment/profile-property sync.
6. Launch report and static cohort dashboard.
7. Stripe member-box subscription flow.

Keep irreversible actions preview-first: founders should review segment membership before sending emails or unlocking perks.

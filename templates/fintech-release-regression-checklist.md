# FinTech Release Regression Checklist

Use this on every release. Test P0 first — if P0 fails, stop and escalate, don't keep testing P2s.

## P0 — Must pass before ship
- [ ] Login / logout, password reset, session timeout
- [ ] Core money flow: create → pay → confirm → receipt (happy path, end to end)
- [ ] Payment fails cleanly: declined card shows a clear error, no charge, no duplicate order
- [ ] Balances / totals math: fees, tax, discounts add up on UI, API response, and confirmation email
- [ ] No P0 data leak: one user cannot see another user's account, transactions, or documents

## P1 — High risk, test every release
- [ ] Refunds / voids: full and partial, status updates correctly everywhere
- [ ] Edge amounts: $0.00, $0.01, large amounts, currency formatting
- [ ] Duplicate-submit protection: double-click Pay, refresh on confirmation — only one charge
- [ ] Email / notifications: confirmation, failure, and refund emails go to the right user
- [ ] API error handling: 400 / 401 / 500 from the payment provider shows a usable message, not a blank page

## P2 — Spot-check if time allows
- [ ] Filters, search, and sorting on transaction history
- [ ] Export / download statements
- [ ] Accessibility basics: keyboard flow through checkout, error messages announced

## Before sign-off
- [ ] What was NOT tested, and why (risk-based call — write it down)
- [ ] Rollback plan confirmed with dev / release owner
- [ ] Known issues list: severity, workaround, who accepted the risk

---
Pair with: `templates/lean-test-plan-template.md` — put the P0 list in the Risk areas section.

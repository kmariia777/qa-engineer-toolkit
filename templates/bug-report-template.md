# Bug Report Template

**Title:** [Area] Brief summary of the problem

**Severity:** Blocker / Critical / Major / Minor / Trivial
**Environment:** [browser + version, OS, app version/branch, test data used]

## Steps to reproduce
1.
2.
3.

## Expected result


## Actual result


## Evidence
Screenshots / video / logs / network capture

## Notes
Frequency (always / intermittent — how often?), workaround if any, related tickets.

---

## Example (filled-in)

**Title:** [Checkout] Payment fails with 500 on Visa ending 4242 — staging, build 1.4.2

**Severity:** Major — blocks checkout for card payments
**Environment:** staging, Chrome 126, build 1.4.2, user `qa-test-03`

### Steps to reproduce
1. Add 1 item to cart, log in as `qa-test-03`
2. Go to checkout, enter Visa 4242 4242 4242 4242, any future expiry
3. Click Pay

### Expected result
Order confirms, user sees confirmation page, confirmation email sent.

### Actual result
500 error, "Payment failed" toast, no order created. Fails 3/3 with Visa on staging, works with Mastercard, not repro on prod.

### Evidence
Screenshot of error + HAR file / console log + provider test-mode transaction ID.

### Notes
Frequency: always (3/3). Workaround: none for Visa users. Related: checkout API logs show 500 at payment step.

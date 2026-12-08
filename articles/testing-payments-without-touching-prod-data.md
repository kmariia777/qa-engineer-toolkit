# Testing Payments Without Touching Prod Data

Rule one: never test with a real card, a real customer, or prod data. Even "just once."

## Use the sandbox, always
- Test mode / sandbox keys only. Prod keys stay out of test scripts and screenshots.
- Use the provider's test cards (e.g. Visa 4242, declined 4000 0000 0000 0002 in Stripe test mode). They look real but move no money.
- Keep test users clearly named: `qa-test-03`, not a name that looks like a real customer.

## Isolate your data
- Create orders, users, and payment methods via API in setup, delete them in cleanup. Don't reuse a shared "test" account that five people are touching at once.
- If you must use a shared staging environment, prefix everything: order notes, emails, and test user names with `QA-TEST`.
- Check the result in three places: UI, API response, and the provider dashboard in test mode. If they disagree, that's a bug.

## Cover the failure paths, not just the happy path
- Declined card, expired card, insufficient funds, 3D Secure challenge
- Network drop mid-payment, double-click Pay, refresh on the confirmation page
- Refund and void: full, partial, and refund-after-settlement if your provider supports it
- Idempotency: sending the same payment request twice should not charge twice

## What to capture in the bug report
- Test card used (last 4 only, never full number), test user, environment, build
- Transaction ID from test mode, timestamp, and the exact error from the provider dashboard
- Screenshot of the UI error + the API response — devs need both to tell UI vs. provider issues

## What I never do
- No real cards, even my own, "to see if it works in prod." That's what sandbox + a controlled prod smoke test by the release owner is for.
- No screenshots with full card numbers, API keys, or real customer data — even in internal tickets.
- No leaving test orders / subscriptions running. Cleanup is part of the test.

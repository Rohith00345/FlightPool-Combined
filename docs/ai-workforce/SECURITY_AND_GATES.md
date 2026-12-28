# Security, Access Model & Approval Gates

## Never autonomous (human only, no exceptions)

1. Production deploy/release approval (execution may be AI after approval).
2. Moving money: payments, refunds above delegation limit, payouts, bank transfers, filing tax returns.
3. Customer/driver personal data: bulk export, sharing with third parties, deletion decisions, breach disclosure.
4. Pricing/fare/commission/guarantee changes; surge policy.
5. Hiring, firing, salary, ESOP grants; driver activation/deactivation.
6. Legal signing, filing, representation; licence/airport negotiation and commitments.
7. Safety incidents: victim/police/insurer/media communication and settlement.
8. Security credential creation/rotation/revocation in production; disabling security controls.
9. Public claims: partnerships, metrics, safety record, investor statements.
10. Anything Rohith has said stop/pause on, until he restarts it.

## Approval matrix (aligns with governance delegation of authority)

| Action | AI prepares | Approver | Notes |
|---|---|---|---|
| Docs, tests, demo edits, reports | ✅ executes A1/A3 | — (report after) | Logged |
| GitHub repo change | Diff + summary first | Rohith (standing rule: tell him before updating repos) | Per-file push; old FlightPool repo untouched |
| Production deploy | PR, CI green, QA evidence, rollback plan | Rohith | Live verify exact journey after |
| Customer/driver email or WhatsApp batch | Exact recipients + draft | Rohith (unless pre-approved script A3) | Bounce/reply check mandatory |
| Refund ≤ delegation limit* | Evidence pack + recommendation | Rohith / ground ops | *Limit set in governance doc; dual auth >₹50k |
| Refund/payout/spend above limit | Full pack | Rohith (+ board above CEO limit ₹5L once incorporated) | No self-approval |
| Pricing/commission/guarantee | Model + impact | Rohith | Announce to drivers/users human-approved |
| Prod data access (single record, support) | Reason + minimum fields | Rohith/ground ops | Logged, masked phone/OTP |
| Prod data export / bulk | Justification | Rohith | Default answer: no |
| Legal/licence/airport document | Draft marked draft | Rohith + lawyer/CS | AI never files/signs |
| Hiring/offer/ESOP | Pack + modelling | Rohith (+ board for ESOP) | — |
| Public post/claim | Draft + source | Rohith | No invented metrics |

## Least-privilege access model

- **Separate identities:** AI tooling uses its own scoped tokens where possible; never Rohith's personal passwords in prompts, docs, or code. Credentials via Secure Vault / provider connect flows only.
- **Scopes:** GitHub = specific repos, no admin/org billing. Vercel = specific projects, no domain purchase/billing. Sentry = read + issue triage, no member/billing admin. Razorpay/MSG91/Maps keys = server env only, never in frontend, prompts, logs, or docs; test keys for AI work, live keys human-managed.
- **Environments:** AI works in branch/staging/demo by default. Production = approval gate + checklist. Prod DB: AI read-only aggregated queries preferred; writes human-executed or via reviewed migration.
- **Data minimisation:** Mask phone/OTP, aggregate analytics, no PII in tickets/reports/logs/screenshots. Location expires trip+15 min, share links TTL (per security design). DPDP: purpose, consent, retention, deletion path documented.
- **Secrets:** `.env` never committed; secret scanning on; any leaked secret = P0, human rotates.
- **Vendor AI tools:** No customer data, prod code with secrets, or unreleased pricing/legal strategy pasted into tools without Rohith approving that tool + data class. Prefer tools with enterprise/no-training terms when data is sensitive.

## Audit logs (what must be reconstructable)

Every consequential action logs: who/what agent, task brief, inputs, tool calls, files/PRs changed, approval (who/when), deploy ID, verification evidence, external messages sent + bounce/reply outcome, money recommendation vs execution. Stored in workspace/GitHub/docs, retained per governance retention policy. Chief of Staff weekly audit sample: 5 actions traced end-to-end; any untraceable action = process defect, fix before expanding autonomy.

## Guardrails in practice (learned, keep)

- Sent ≠ delivered: check bounces. Live ≠ verified: tap exact journey, exact screen Rohith named; believe Rohith first when he says it's wrong, re-check that spot before suggesting cache.
- Fix the surface Rohith is checking (website vs Combined vs pilot are different surfaces).
- Theme/flow are basics: sky-blue, in-flow features, pinned CTA — consistency check every release.
- Exact figure first, range/uncertainty after. Consolidate when asked; separate ask stays separate.
- Long-running limit hit: wait, retry, update when finished (Rohith's standing preference) — but never silently expand scope while waiting.

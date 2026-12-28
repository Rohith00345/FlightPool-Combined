# Workflows — How Work Actually Flows

## 1. Feature end-to-end: "Cancel my participation in a pool"

Rohith to Chief of Staff: *"Add cancel-pool-participation."*

1. **Product (A1):** PRD — who can cancel (passenger, co-passenger, driver, system), cut-offs, fees (existing policy: free before driver assignment, ₹50 after assignment, ₹100+distance after start — confirm still intended), pool re-matching, seat release, refund path, women-only pool integrity, notifications (push/WhatsApp), edge cases: flight cancelled, driver already en route, group split, corporate GST invoice, parents booking. Acceptance criteria + success metric (cancel completion, rematch rate, support tickets).
   - **Gate:** fee/refund policy change = Rohith approves (A0). No approval, no build on new policy.
2. **Backend (A1, branch):** Cancel endpoint, state machine (`forming → matched → assigned → started → completed / cancelled`), seat release + rematch trigger, refund *instruction record* (not money movement), audit log entry, API tests.
3. **Frontend/Mobile (A1):** Cancel entry in Trips + live-tracking screen, reason picker, fee preview before confirm, confirmation + refund-status screen, Telugu/Hindi strings. Sky-blue, pinned CTA, one step per screen.
4. **QA/SDET (A3 tests):** Playwright journeys (cancel before/after assignment/after start), API tests, regression smoke (login paths, GITAM booking, payment), accessibility, low-end Android.
5. **Security (A1):** Owner-only cancel (token check), OTP/phone masking, rate limit, no PII in logs, webhook/refund idempotency.
6. **Data (A1):** Events `pool_cancel_requested/confirmed/rematched/refund_status`; dashboard tile.
7. **Support (A1):** FAQ + scripts EN/Telugu, refund-status macro, escalation rule for disputes.
8. **Chief of Staff:** Consolidated PR + test evidence + screenshots of exact journey + risk note → **Rohith approves production release (A2 gate).**
9. **DevOps (A2):** Deploy to staging → smoke → production deploy in agreed window → live verification (200 + journey) → monitor error rate 60 min → report. Rollback plan named before deploy; pre-approved auto-rollback on error breach once live.
10. **Post-release:** Data reports cancel/rematch/refund metrics at 7 days; Product recommends keep/tune; Governance logs policy/fee decision.

**Human time target:** one PRD approval + one release approval. Everything else AI-executed and evidenced.

## 2. Production incident (once live)

Trigger: Sentry/uptime alert, payment failure spike, SOS/safety report, driver/passenger complaint cluster.

1. **Detect (A3):** Alert to Chief of Staff + Rohith (P0 immediate, P1 within hour). Freeze deploys.
2. **Triage (SRE + Backend, A1):** Scope (city, corridor, % users), logs (no PII), recent deploy correlation, provider status (Razorpay/MSG91/Maps/flight API).
3. **Mitigate:** Pre-approved: rollback last deploy, feature-flag off, switch to manual ops (WhatsApp coordination) — execute + notify. **Not pre-approved:** data fixes in prod DB, mass refunds, public statement — Rohith decides.
4. **Communicate:** Support drafts passenger/driver update EN/Telugu; Rohith approves external message (safety/legal wording). Status updates every 30 min on P0.
5. **Resolve + verify:** Fix in branch → QA regression → Rohith approval → deploy → live journey check → monitor.
6. **Post-incident (48h):** Blameless report: timeline, root cause, customer impact, money impact, prevention actions with owners/dates → Governance risk register. Autonomy for involved workflow reviewed.

Safety incident (accident, harassment, SOS): **human first, AI second.** Rohith/ground ops + emergency services + insurer + lawyer. AI only logs, preserves records, drafts. Never AI-negotiate with victim/police/media.

## 3. Customer support (once live)

1. Ticket arrives (WhatsApp/email/in-app) → **triage (A3 labels):** category, priority, language, safety/money flag.
2. **Safety/money/legal flag → human immediately**, AI draft attached.
3. FAQ-class (meet point, luggage, fare, invoice): AI draft from approved script → A2 send until script earns A3 (50 correct supervised sends, CSAT ≥ target), then A3 with sampling audit.
4. Refund/dispute: AI prepares trip evidence pack + recommendation within delegation limit → Rohith/ground ops approves → Finance executes → AI confirms to customer.
5. Weekly: top complaint causes → Product fixes; FAQ/script updates versioned.

## 4. Driver onboarding (AI prep, human ground truth)

AI: lead tracking, document checklist/reminders, training content + quiz (Telugu), guarantee modelling, queue/forecast.
Human (ground ops/Rohith): meet driver, verify originals (licence, RC, insurance, permit), vehicle inspection, activation decision, cash handling.
Gate: **no driver activated by AI.** Document-expiry alerts A3; deactivation human with appeal path.

## 5. Weekly release train (once live)

Mon metrics → Tue PRD/prioritise with Rohith → Wed–Thu build+QA → Fri staging + security gate → Rohith release approval → deploy low-traffic window → monitor → WBR report. Emergency fix path = incident workflow, not queue-jumping.

## 6. Hiring (when trigger hit)

AI: JD, screening rubric, interview kit, scheduling, reference-check prep, offer modelling.
Human: interviews, final decision, offer, contract signing. **AI never rejects/accepts finally, never sets salary alone.** First hire = Vizag ground ops (₹25–35k) after pilot traction; developer only >150 pools/day (roadmap triggers).

## 7. Partnership / airport

AI: research, proposal, brief, objection prep, follow-up draft, pipeline.
Human: meeting, negotiation, LOI/contract, fees/exclusivity. No AI commitment, even verbal, in writing.

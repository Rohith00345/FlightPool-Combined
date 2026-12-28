# Implementation Roadmap — 30 / 60 / 90 Days

Aligned with real-world launch roadmap (10 weeks to Vizag pilot; permission/licence is critical path, not app). AI workforce is built **in service of launch**, not as a side project.

## Days 0–30: Operate like a company, prove demand

- Chief of Staff rhythm live: daily brief, weekly WBR, decision log, audit sample.
- Product/QA: freeze pilot scope (3 Vizag corridors), PRD template, login/entry + GITAM journey regression suite in CI.
- Legal/Compliance prep: trademark search, incorporation pack for CS, airport letters, aggregator-licence checklist — Rohith signs/meets.
- Growth/Partnerships prep: 30 passenger + 20 driver interview scripts/trackers, Mana Vizag/GITAM outreach drafts (A2 send), agent QR pack.
- DevOps/Security: Sentry free instrumented, backup/restore test, secrets/access review, staging environment.
- Finance: lean model locked, spend tracker, CA engaged.
- **Gate (Day 30):** demand evidence + airport/licence path credible + spend ≤ plan (~₹20k this-week items first). Else pivot/kill discussion, not more building.

## Days 31–60: Real systems, gated

- Backend: production deploy pipeline, Razorpay test→live readiness (keys human-managed), MSG91 DLT/OTP, Maps, flight API — each integration QA + security gate.
- Mobile: internal-track/TestFlight builds, store listing/Data Safety drafts, low-end Android pass.
- Support: scripts EN/Telugu approved, SLA table, refund evidence-pack workflow rehearsed.
- Driver Ops: recruitment funnel, KYC/training pack, guarantee model with cap; ground hire trigger assessed.
- Data: event schema live in pilot, funnel + supply forecast dashboard.
- **Gate (Day 60):** 10-stranger paid-trip test plan ready, ≥20 drivers in pipeline, legal review of terms/privacy/refund/driver agreement done.

## Days 61–90: Pilot launch, supervised autonomy

- Vizag pilot: 3 corridors, manual-ops fallback, daily supply/support/incident review.
- Support A3 only for approved FAQ scripts after supervised accuracy; everything money/safety human.
- Weekly release train; incident drill (payment outage + SOS tabletop) completed.
- Marketing CAC by channel weekly; kill paid channel >₹250 CAC rule.
- Governance: monthly board-style pack, policy register live, compliance calendar running.
- **Gate (Day 90):** pilot proof targets (roadmap: 50 pools/day by Month 3, match ≥70%, repeat ≥25%, CAC ≤₹150). Hit → Hyderabad plan + first-hire triggers. Miss → HYD-first / B2B / scheduled-only / shutdown decision with Rohith. No silent continuation.

## KPI dashboard (weekly, one page)

Pools/day, match rate, wait time, fare/commission per pool, CAC by channel, repeat rate, driver earnings/hour + acceptance, support FRT/resolution/CSAT (Telugu split), defects escaped, uptime/error rate, cash runway months, compliance deadlines, decisions awaiting Rohith (age). Demo metrics always labelled demo until real users.

## Pause/kill rules for autonomy

- Any safety, money, or PII incident: involved workflow autonomy → A1 until post-incident review re-approves.
- Two consecutive weeks KPI miss without credible fix: stop expanding, root-cause with Rohith.
- Tool subscription with no measurable gain in 30 days: cancel.
- Rohith says stop: stop, report state, wait.

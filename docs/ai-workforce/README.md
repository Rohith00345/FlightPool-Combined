# FlightPool AI-Operated Company — Workforce Design

> **Ambition (Rohith, CEO):** AI manages almost everything, **with Rohith's approval** on consequential decisions.
> **Principle:** AI executes defined workflows. AI does **not** own the business, security accountability, money, legal liability, or high-risk production decisions. Those stay human.

## Answers to the design questions

| Question | Answer |
|---|---|
| Current status | **MVP/demo + pilot backend.** Sky-blue user app (Combined), website, driver app, admin, and a pilot app with real stored bookings/matching are built and deployed as demos. Real backend code exists in `flightpool-real/` (Node/Express/PostgreSQL, matching, Razorpay/MSG91/flight-API stubs, security layer). **Not yet live with real customers, real payments, real drivers, or airport permission.** |
| Technology | Web: static HTML/JS surfaces on Vercel. Pilot: full-stack web app with stored data. Real codebase: **Node.js / Express / PostgreSQL** backend, **Expo / React Native** mobile (`com.flightpool.app`), Playwright + API/load tests, GitHub Actions CI, Docker. |
| Who manages development | **Rohith + AI (Muse).** No agency, no in-house developers, no freelancers yet. |
| Ambition | **AI manages almost everything, with approval** — product, engineering, QA, DevOps prep, data, support drafting, growth, finance prep, governance docs. Human-only: production release approval, payments/refunds above limits, customer-data access, pricing changes, hiring/firing, legal signing, airport/licence negotiation, physical safety incidents. |
| Launch scope | Vizag (VTZ) + Hyderabad (HYD) first, 7 corridors each, Telugu optional (Hindi where applicable), metros coming soon. Break-even ~578 pools/day equal VTZ/HYD mix (~400 HYD-heavy); lean solo+AI break-even far lower (~36 pools/day in roadmap model). |

## Architecture

```
                    Rohith Yadav Nambaru — Founder / CEO
                    (priorities, approvals, accountability)
                                  |
                    AI Chief of Staff / Orchestrator (Muse)
              triage · assign · track · verify · escalate · report
                                  |
   +----------+----------+--------+--------+----------+----------+
 Product   Frontend   Backend   Mobile   QA/SDET   DevOps/SRE  Security
   +----------+----------+--------+--------+----------+----------+
 Data/Analytics  Support/CX (Telugu)  Growth  Finance Ops
 Legal/Compliance prep  Driver Ops  Airport/Partnerships prep  Governance
                                  |
        GitHub · Vercel · PostgreSQL · Playwright · Sentry
        GitHub Issues/Projects (or Linear later) · Razorpay (gated)
                                  |
              HUMAN APPROVAL GATES — see SECURITY_AND_GATES.md
        production deploy · payments · customer data · pricing
              hiring · legal signing · safety incidents
```

One orchestrator, many specialists. Specialists are **roles with checklists, tools, and permissions**, not separate companies. In practice Muse spawns/acts as each specialist per task; the discipline is in the brief, the verification, and the gate — not in buying 15 AI products.

## Files in this package

| File | Contents |
|---|---|
| `README.md` | This overview, answers, principles |
| `AGENTS.md` | Every specialist agent: mission, inputs, outputs, tools, autonomy, gates, KPIs, rituals, escalation |
| `WORKFLOWS.md` | End-to-end examples: cancel-pool feature, production incident, customer support, driver onboarding, weekly release |
| `SECURITY_AND_GATES.md` | Least-privilege access model, never-autonomous list, approval matrix, audit logs, secrets, data rules |
| `TOOLS_AND_COSTS.md` | Honest evaluation: Muse (already available) vs Codex / Devin / Copilot / Linear / Sentry / Intercom; lean vs expanded cost |
| `ROADMAP_30_60_90.md` | Implementation phases, rituals calendar, KPI dashboard, kill/pause rules |

Related: `../org/` (27 human teams, gated hiring), `../governance/` (board, RACI, delegation of authority, compliance), `../SECURITY.md`, `../TEST_PLAN.md`, `../../your_files/flightpool-launch-roadmap/ROADMAP.md` (real-world launch money/timeline, if present).

## Autonomy levels (used in AGENTS.md)

| Level | Meaning | Example |
|---|---|---|
| **A0 — Draft only** | AI prepares, human sends/decides | Legal letters, airport proposal, pricing change memo |
| **A1 — Act + report** | AI acts in sandbox/demo/docs, reports after | Docs, test generation, demo-surface edits, analytics reports |
| **A2 — Act with pre-approval** | AI prepares exact action; Rohith approves; AI executes | Production deploy, recruiter/customer email batch, GitHub repo change |
| **A3 — Autonomous within guardrails** | Pre-approved rule, capped, logged, reversible | CI runs, uptime alerts, ticket triage labels, FAQ replies from approved script (once live) |
| **NEVER** | Human only, no exceptions | See never-autonomous list in `SECURITY_AND_GATES.md` |

Default is **A1/A2**. A3 is earned per workflow after it has run correctly under supervision, with logs Rohith can audit. Autonomy is revoked after any incident in that workflow until re-approved.

## Non-negotiables

1. **No unrestricted production access** for any agent: no prod DB writes, no payment keys in prompts/logs, no deploy without approval + green CI + rollback plan.
2. **Verify like the user:** screen-by-screen journey checks, bounce checks on email, live-link checks — never keyword audits or "sent = delivered".
3. **Honest labelling:** demo/simulated data is labelled demo. No invented metrics, directors, audits, partnerships, or customers.
4. **Least privilege + audit log** for every tool (see security doc).
5. **Rohith can stop anything** with one word; agents stop, report state, and wait.
6. **Costs stay lean until traction:** no new AI subscription without a named bottleneck it removes (see tools doc).

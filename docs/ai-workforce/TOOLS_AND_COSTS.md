# Tools Evaluation & Costs — Honest, Lean-First

> Prices change; verify current pricing before subscribing. Figures below are planning estimates in ₹/month, not quotes. **Rule: no new AI subscription without a named bottleneck it removes and a 30-day kill rule.**

## What Rohith already has (the unfair advantage)

**Muse (this system)** already does, and has demonstrably done for FlightPool: product gap analysis, building/editing all surfaces, backend/mobile/security/governance code+docs, QA verification journeys, deploys to Vercel, GitHub pushes, pitch/marketing/roadmap, orchestrating parallel subagents. It is the Chief of Staff + most specialists in one. Any added tool must beat *that*, on a specific job, enough to justify cost + integration + data-sharing risk.

Plus free/owned: GitHub (repos, Issues/Projects, Actions CI), Vercel (hosting), Playwright/pytest (testing), workspace docs/memory, Gmail/LinkedIn/Naukri workflows for job search (separate).

## Candidate tools, honestly

| Tool | Genuinely good at | Limits / risks for FlightPool now | Verdict |
|---|---|---|---|
| **OpenAI Codex** | Codebase tasks, PRs, parallel engineering tickets | Another subscription + code/data leaves current stack; overlap with Muse; still needs review/gates | **Later, if** engineering throughput is bottleneck and a trial on a non-sensitive repo beats Muse on speed/quality. Not now. |
| **Devin** | Async ticket-to-PR engineering | Cost (historically premium), variable on ambiguous product work, same review burden; demo/pilot stage doesn't need ticket factory | **No.** Revisit at >150 pools/day with real backlog. |
| **GitHub Copilot Agents** | Issue→branch→PR inside GitHub, code review assist | Overlap; value rises if/when human devs join and live in GitHub | **Optional later** with first developer hire; cheap seat, low risk. |
| **Linear** | Product/issue tracking, agent-friendly workflows | GitHub Issues/Projects is free and sufficient solo; migration cost, another login | **No now.** Switch only if tracking pain is real (missed tasks, >2 humans). |
| **Sentry (+ Seer)** | Error/perf monitoring, root-cause hints, fix PR suggestions | Seer/AI features on paid tiers; needs real traffic to matter | **Yes, free tier now** (instrument pilot/backend), paid only when live traffic + error volume justify. Human approves any Seer fix PR. |
| **Intercom Fin** | Customer-support AI at scale | Per-resolution pricing, needs real ticket volume + knowledge base; Telugu quality must be tested | **No now.** Approved scripts + Muse drafting first; revisit at >500 tickets/month. |
| **OpenAI Agents SDK / custom orchestration** | Building own multi-agent infra | Engineering time to build/maintain what Muse already orchestrates; lock-in, eval burden | **No.** Use Muse orchestration; revisit only if productising AI ops itself. |
| **Playwright + API tests** | Regression, journey verification | Maintenance/flakiness if over-built | **Yes, already.** Core QA agent tool. |
| **GitHub Actions** | CI/CD, scheduled checks | Minutes cost at scale | **Yes.** Free/low tier; cache, smoke vs full split. |
| **Cloudflare** | WAF/DDoS/DNS when live | Config mistakes can break site | **Yes at launch** (free tier), changes A2. |

## Cost scenarios (AI workforce tooling only; excludes launch/marketing/driver costs in roadmap)

### Lean (recommended until pilot traction) — ~₹0–3,000/month incremental
- Muse: existing arrangement (no new line item assumed here).
- GitHub + Actions: free/low tier. Vercel: current plan. Sentry: free tier. Playwright: free.
- Linear/Intercom/Codex/Devin: **₹0 — not subscribed.**
- Human vendors (not AI): CA ~₹8k/mo, lawyer/CS per task, ground ops hire when triggered ₹25–35k/mo (roadmap).

### Expanded (only on trigger) — ~₹15,000–60,000/month
Add one at a time, each with kill rule: Sentry paid (live errors), Copilot seat (first dev), Linear (team >2), Codex trial (engineering bottleneck), Intercom Fin (ticket volume). Devin only with proven ticket backlog and budget approval. Each addition: 30-day trial, KPI before/after, cancel if no measurable gain.

## What AI workforce does NOT replace (budget honestly)

Airport/licence negotiation, ground driver ops, physical safety response, legal/CA accountability, bank/KYC signing, face-to-face partnerships, final hiring/pricing/release decisions. Roadmap money (one-time ~₹1.85L lean launch, ~₹1.22L/mo lean burn, ~₹13L runway) already includes the human/vendor lines; AI tooling lean scenario adds near-zero to it.

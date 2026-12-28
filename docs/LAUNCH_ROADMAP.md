# FlightPool — Real-World Launch Roadmap

**From demo to first working, real-user app + website (Vizag VTZ → Hyderabad HYD → metros)**
Prepared 29 Dec 2026 for Rohith Yadav Nambaru, founder. All figures are planning estimates in ₹, exact lead number first, range after. Nothing here is a guarantee of revenue, permission, or licence approval. Legal/licence items must be confirmed by a CA/CS/lawyer before money is committed.

## 0. The short answer

- **Time to first real pilot:** **10 weeks** (range 8–14) from starting company + airport work, *if* airport permission and aggregator licence don't stall. Those two are the critical path, not the app.
- **One-time money to launch (lean, solo + AI):** **₹1,85,000** (range ₹1.4–2.6 lakh).
- **Monthly burn, lean pilot:** **₹1,22,000/month** before driver-guarantee top-ups; **₹1,82,000/month** with a realistic guarantee reserve.
- **Standard launch (small team, both cities):** **₹4,50,000 one-time + ₹8,00,000/month.**
- **Runway you should hold before starting:** **₹12,00,000** lean (launch + ~6 months pilot burn + buffer). Standard path: **₹55,00,000** (launch + 6 months). Do not start spending on ads/guarantees until airport permission is in writing.
- **Hiring:** You do **not** need a team to launch Vizag. You + AI (Muse) + 3 vendors (CA/CS, lawyer, insurance) + 1 ground hire (city ops/driver supply, Vizag) can run the pilot. First real hires come after 50 pools/day is proven.
- **Break-even, honestly:** ~**578 pools/day** is the *full-organisation* model (both cities, proper team, ~₹29.7L/month costs). A lean solo+AI operation breaks even far earlier: **~36 pools/day** at ₹1.82L/month burn, **~49/day** at ₹2.5L/month. That gap is your biggest advantage — stay lean until demand is proven.

### Unit economics used everywhere below

| Item | Vizag VTZ | Hyderabad HYD | Blended (equal mix) |
|---|---|---|---|
| Avg fare/seat | ₹240 (corridors ₹210–359) | ₹520 (corridors ₹470–600) | ₹380 |
| Seats/pool (assumed) | 3 | 3 | 3 |
| GMV/pool | ₹720 | ₹1,560 | ₹1,140 |
| Commission 15% | ₹108 | ₹234 | **₹171/pool** |
| Revenue at 50 pools/day | — | — | ₹2,56,500/month |
| Revenue at 150 pools/day | — | — | ₹7,69,500/month |
| Revenue at 578 pools/day | — | — | ₹29,65,140/month |

Extras (priority pool, convenience fee, corporate GST accounts, referral/agent commissions net) can add 20–30% later; they are **not** counted above. Razorpay ~2% of GMV, GST treatment of fares (principal vs agent model), and driver incentives reduce net take — CA must confirm the fare/GST model before pricing is locked.

---

## 1. What already exists vs what is still demo

**Built (demo/simulated):** sky-blue Combined user app, Driver app, Admin, Website, pilot app with backend storage/matching, GITAM exact-drop search, governance/org/marketing sections, pitch deck. All bookings, payments, OTP, drivers and metrics in these are simulated and labelled as such.

**Built (real code, not yet live):** `~/workspace/flightpool-real/` — Node/Express + PostgreSQL backend (OTP auth, booking, pool matching, trips, Razorpay/MSG91/flight-API stubs, security layer: helmet, rate limits, JWT, webhook HMAC, audit logs), Expo React Native mobile app (`com.flightpool.app`), tests (Playwright/API/load), DevOps (CI, Docker, monitoring, backups), legal drafts, finance model, org (27 teams) + governance package.

**Not real yet:** company, GST, trademark, bank account, airport permission, aggregator licence, live Razorpay/MSG91/Maps/flight API accounts, Play/App Store listings, real drivers, real insurance, real support number. This roadmap closes exactly those gaps.

---

## 2. Week-by-week to first working real app + website

Owners: **R** = Rohith (only you can do it), **AI** = Muse/AI can prepare/build, **V** = vendor (CA/CS/lawyer/insurer), **H** = hire/ground person.

### Phase 0 — Validate before spending (Weeks 1–2) · cost ~₹15,000

| Week | Work | Owner |
|---|---|---|
| 1 | Trademark search "FlightPool" (classes 9/35/39); if blocked, pick fallback name **before** branding spend. Buy domain + business email. | AI search prep, R decides, V files |
| 1 | 30 passenger interviews at VTZ arrivals + 20 driver conversations. Question: would you pool for ₹210–359 vs solo cab? Record exact objections. | R (ground), AI script/analysis |
| 1 | Airport authority meeting request letters: VTZ (AAI) first, HYD (GMR) in parallel. Proposal: designated meet point, verified drivers, insurance, revenue share, no touting. | AI drafts, R sends + attends |
| 2 | Incorporate Private Limited (2 directors — you + family/co-founder nominee), PAN/TAN, GST, current account, DPIIT Startup India recognition (helps trademark fee + exemptions). | V (CS/CA), R signs/KYC |
| 2 | **Gate 1:** If <40% of interviewed passengers say they'd try pooling at target fare, or airport says flat no with no path → pause, pivot (see §8). Do not build more features. | R decides |

### Phase 1 — Make it legally operable (Weeks 2–5) · cost ~₹85,000

| Week | Work | Owner |
|---|---|---|
| 2–3 | Trademark filing; founder/shareholder agreement; ESOP pool reserved on paper (governance package already drafted). | V, AI drafts |
| 3 | **Aggregator licence (AP)** application under Motor Vehicles Aggregator Guidelines / state rules: licence fee + security deposit (budget ₹50,000, verify current AP schedule — states differ and change), office, grievance officer, driver welfare, fare-cap compliance. Start Telangana file in parallel for HYD. | V + R |
| 3–4 | Lawyer review + finalise: Terms, Privacy (DPDP), Refund/Cancellation, Driver Agreement, women-only verification policy, SOS/incident protocol. Drafts exist in `flightpool-real/legal/` — review, don't rewrite. | V, AI prepares |
| 4 | Per-trip insurance: passenger cover (target ₹5L) + driver cover (₹10L) via insurer/embedded-insurance partner; confirm premium per trip (budget ₹8–15/trip, verify). | V/R |
| 4–5 | Razorpay live account (company KYC, settlement account, webhook), MSG91 (DLT registration for OTP/transactional SMS — takes days, start early), WhatsApp Business API number, Google Maps Platform billing + keys, flight-status API (AviationStack or similar). | R KYC/signs, AI integrates |
| 5 | **Gate 2:** Airport permission in writing (even pilot/temporary meet-point letter) + licence application accepted. No written airport path = no launch spend beyond this point. | R |

### Phase 2 — Make it actually work (Weeks 4–8, overlaps Phase 1) · cost ~₹45,000

| Week | Work | Owner |
|---|---|---|
| 4–5 | Deploy backend to production: managed Postgres, Redis (OTP/rate-limit), HTTPS, Cloudflare WAF/DDoS, Sentry, backups, staging vs prod split. Code exists; this is deployment + hardening, not new building. | AI builds, R approves accounts/spend |
| 5–6 | Wire real Razorpay (orders, webhooks, refunds, driver payouts), real MSG91 OTP, real Maps (places search incl. GITAM-type exact drops, routes, live tracking), real flight API. Remove every stub. | AI |
| 6–7 | Mobile: Expo EAS builds, Play Console ($25) internal testing, Apple Developer ($99/yr) TestFlight, app-store listings/data-safety/privacy labels (prepared in governance docs), PWA install from website as bridge. | AI prepares, R owns accounts |
| 7 | End-to-end test on real phones: book → pay ₹1 real → OTP → driver assigned → live tracking → complete → refund test → payout test. Playwright/API/load suites already written; run them against staging. | AI + R |
| 7–8 | Website goes live as booking entry (same sky-blue flow), support WhatsApp + Telugu/English scripts, admin console on real data, SOS drill with a real driver. | AI, R approves |
| 8 | **Gate 3:** 10 friendly real users complete real paid trips end-to-end without you hand-holding. Failures fixed before public pilot. | R + AI |

### Phase 3 — Supply: drivers (Weeks 5–9) · cost ~₹30,000 + guarantee reserve

| Week | Work | Owner |
|---|---|---|
| 5–7 | Recruit **20–30 VTZ drivers** (target 25): commercial licence + badge, permit, RC, insurance, fitness, PUC, police verification, vehicle inspection, bank/UPI payout details. Source: airport taxi stands, local fleet owners, driver WhatsApp groups. | H/R ground, AI checklist/training material |
| 7–8 | Driver training (meet point, pooling etiquette, women-only rules, SOS, app use, Telugu/English scripts), uniform/ID/QR standees, earnings-guarantee terms in writing. | AI material, R/H delivers |
| 8–9 | Dry runs on real flight banks: driver queue, OTP boarding, drop order, dead-km, cash reconciliation. | R/H + AI |
| 9 | **Gate 4:** ≥20 verified drivers willing to be online for morning/evening flight banks. Below that, delay launch — empty supply kills trust faster than no launch. | R |

### Phase 4 — Vizag pilot launch (Weeks 9–12) · marketing ₹40,000/month

- Launch **3 corridors only** (e.g. MVP Colony, Madhurawada/Rushikonda-GITAM, NAD/Dwaraka Nagar), morning + evening flight banks, pre-booking + WhatsApp booking for parents.
- Marketing: Mana Vizag reels (₹5,000/reel × 4 = ₹20,000), GITAM/AU student pages (₹2,000 × 4 = ₹8,000), travel-agent/hotel QR standees with ₹50/booking agent commission, referral ₹100 both sides. CAC target **<₹150** (commission/pool is ₹108 VTZ-only, so VTZ CAC must be <₹100 to be sane — partnership/agent channel, not ads).
- Founder on ground at VTZ for first 2 weeks (FDE plan exists): meet every pool, fix meet-point confusion same day.
- **Pilot target: 50 pools/day by end of Month 3** (range 30–70). At 50/day blended revenue ≈ ₹2.57L/month; VTZ-only ≈ ₹1.62L/month.
- **Gate 5 (end Month 3):** match rate ≥70%, repeat rate ≥25%, CAC ≤₹150, driver retention ≥70%, zero unresolved safety incidents. Pass → Hyderabad. Fail → §8 kill/pivot rules.

### Phase 5 — Hyderabad + scale (Months 4–9)

- HYD launch: GMR permission, Telangana aggregator licence, 100+ drivers, HITEC/Gachibowli/Banjara Hills corridors, corporate GST accounts, Hyd pages/influencers (₹1–2L/month marketing only after VTZ unit economics proven).
- 150 pools/day ≈ ₹7.7L/month revenue — covers a standard small team. 400/day ≈ ₹20.5L/month. **578/day ≈ ₹29.7L/month = full-org break-even.**
- Metros (BOM/DEL/BLR/MAA/CCU/PNQ/AMD) only after HYD repeats VTZ playbook; each metro = licence + airport permission + supply from zero. Budget ₹8–15L launch cost per metro, verify per state.

---

## 3. Money — exact numbers

### 3.1 One-time launch cost

| Item | Lean (exact) | Standard | Notes |
|---|---:|---:|---|
| Private Limited incorporation + PAN/TAN + GST + DPIIT | ₹15,000 | ₹25,000 | CS/CA vendor; govt fees vary by state/capital |
| Trademark filing (1 class, startup rate + agent) | ₹9,000 | ₹27,000 (3 classes) | Govt fee ₹4,500/class for startup/individual; verify |
| Legal review: terms/privacy/refund/driver agreement | ₹25,000 | ₹60,000 | Drafts exist; this is review + finalisation |
| Aggregator licence AP (fee + deposit budget) | ₹50,000 | ₹1,00,000 | **Verify current AP schedule** — biggest uncertainty |
| Airport permission process (proposal, visits, misc) | ₹5,000 | ₹25,000 | May involve revenue share/deposit — negotiate |
| Domain + business email (1 yr) | ₹1,500 | ₹1,500 | |
| Play Console $25 + Apple Developer $99 | ₹10,400 | ₹10,400 | Apple repeats yearly |
| Backend production setup (initial cloud, SSL, WAF) | ₹5,000 | ₹15,000 | Then monthly below |
| Insurance setup / first premium float | ₹10,000 | ₹25,000 | Per-trip premium then variable |
| Branding, QR standees, driver ID/kits (25 drivers) | ₹15,000 | ₹40,000 | |
| Penetration test (basic, before scale) | ₹0 (defer) | ₹75,000 | Range ₹50k–1.5L; do before HYD scale |
| Contingency | ₹39,100 | ₹46,100 | ~20% lean |
| **Total one-time** | **₹1,85,000** | **₹4,50,000** | Range lean ₹1.4–2.6L, standard ₹3.5–6L |

Not included: your living costs, a co-founder salary, vehicle purchase (never buy cars — driver/fleet supply model), office rent (work from home/co-working day passes in pilot).

### 3.2 Monthly burn — lean pilot (Vizag, solo + AI + 1 ground hire)

| Item | ₹/month |
|---|---:|
| Hosting + Postgres + Redis + backups | 4,000 |
| Google Maps (places/routes; free tier first) | 3,000 |
| Flight-status API | 2,000 |
| MSG91 OTP/SMS + WhatsApp API | 2,000 |
| Tools (Sentry, email, design, AI subscriptions) | 3,000 |
| CA/accounting + compliance | 8,000 |
| City ops / driver-supply hire (Vizag, incl. travel) | 35,000 |
| Support (part-time Telugu/English, peak hours) | 15,000 |
| Marketing (Mana Vizag ₹20k + student pages ₹8k + agents/referral float ₹12k) | 40,000 |
| Misc (travel to airport, printing, phone) | 10,000 |
| **Subtotal** | **₹1,22,000** |
| Driver earnings-guarantee reserve (top-ups, first 100 drivers) | 60,000 |
| **Total lean burn** | **₹1,82,000/month** |

Founder salary: ₹0 in this model. Add your minimum personal draw honestly — if you need ₹50,000/month to live, burn is ₹2,32,000 and break-even is ~45 pools/day. There is no shame line here; hiding it is how startups die.

### 3.3 Monthly burn — standard (VTZ + HYD, small team)

| Item | ₹/month |
|---|---:|
| Team (city ops ×2, support ×2, driver supply, 1 full-stack dev, part-time designer) | 3,80,000 |
| Marketing (VTZ ₹50k + HYD ₹1.2L) | 1,70,000 |
| Driver guarantee/incentives | 1,20,000 |
| Cloud/APIs/SMS/Maps at scale | 35,000 |
| CA/CS/legal retainer, insurance, compliance | 45,000 |
| Office/co-working, travel, misc | 50,000 |
| **Total standard burn** | **₹8,00,000/month** (range ₹6.5–10L) |

Break-even pools/day at ₹171 commission: lean ₹1.82L → **36/day**; ₹2.5L → **49/day**; standard ₹8L → **156/day**; full org ₹29.65L → **578/day**. VTZ-only commission (₹108) raises each threshold ~58% — Hyderabad mix is what makes the model work.

### 3.4 Runway and funding

- **Lean self-funded path:** ₹1,85,000 launch + 6 × ₹1,82,000 = **₹12,77,000 → hold ₹13,00,000** before starting. That buys pilot + proof, not comfort.
- **Standard path:** ₹4,50,000 + 6 × ₹8,00,000 = **₹52,50,000 → hold ₹55,00,000.** This is seed territory (pitch ask ₹50L for 5% implies ₹10cr valuation — expect negotiation; pre-revenue, angels will push valuation down or ask for proof first).
- **Honest sequence:** self-fund lean Vizag proof (50 pools/day, match rate, CAC, repeat rate) → raise seed on data for HYD. Raising before airport permission + pilot data means selling a demo; after proof you sell a business.
- Revenue offsets burn from Month 2–3 if pilot works: at 50 pools/day VTZ-only revenue ₹1.62L/month roughly covers lean burn ex-guarantee. Do not count this in runway planning; treat it as upside.

---

## 4. Hiring vs AI — who does what

### 4.1 What AI (Muse) can genuinely handle, with you approving

| Function | AI capability | Your effort |
|---|---|---|
| Engineering (backend, mobile, website, admin, driver app) | Build, fix, deploy, tests, security hardening — codebase already exists | Approve changes, test on phone |
| QA/automation | Playwright/API/load tests, regression, release checks | Review failures |
| DevOps/SRE | CI/CD, monitoring, backups, incident runbooks | Approve cloud spend |
| Data/analytics | Funnel, matching/pricing analysis, forecast, KPI dashboards | Decide on insights |
| Product/design | Flows, screens, copy EN/Telugu/Hindi, A/B variants | Pick options |
| Marketing content | Reels scripts, posts, landing pages, CAC tracking, influencer outreach drafts | Shoot/approve, pay creators |
| Support | Scripts, FAQ, WhatsApp templates, ticket triage drafts, Telugu replies | Handle escalations |
| Finance ops | Pricing model, payout calculations, invoice/GST prep, investor updates | CA verifies, you approve payments |
| Governance/legal drafts | Board/committee/RACI/policy docs (done), compliance calendar reminders | CS/lawyer confirm, you sign |
| Hiring process | JDs, screening questions, interview scorecards | Interview + decide |

AI limits inside these: it cannot be the accountable officer, cannot sign, cannot hold licences, and its output on legal/tax/safety must be human-verified. Treat AI as a very fast team of executors, never as the responsible person.

### 4.2 What AI cannot do — humans required

| Function | Why human | Who |
|---|---|---|
| Airport negotiation (AAI/GMR) | Relationships, physical presence, signing | You (+ lawyer) |
| Aggregator licence, company/GST/bank KYC | Legal identity, signatures, govt process | You + CS/CA |
| Driver recruitment & verification | Ground trust, document/vehicle checks | Ground hire + you |
| Safety incidents (accident, SOS, harassment) | Physical response, police/hospital, accountability | You + city ops, 24×7 rota at scale |
| Partnerships (hotels, agents, corporates, airlines) | Face-to-face trust and negotiation | You |
| Cash handling/reconciliation disputes | Physical cash, driver trust | City ops |
| Hiring/firing, culture, performance | Judgement and legal responsibility | You |
| Fundraising | Investors back the founder | You |
| Final pricing/safety/legal decisions | Accountability cannot be delegated to AI | You |

### 4.3 Minimal team structure (solo + AI)

```
Rohith — Founder/CEO (airport, licence, partnerships, hiring, money, safety accountability)
├── Muse/AI — engineering, QA, DevOps, data, design, marketing content, support scripts, finance prep, governance docs
├── Vendor: CA/CS (compliance, GST/TDS, filings)        ₹8–15k/month
├── Vendor: Lawyer (contracts, licence, disputes)        retainer as needed
├── Vendor: Insurer (per-trip cover)
├── Hire 1: City Ops / Driver Supply, Vizag              ₹25,000–35,000/month
└── Hire 2 (part-time → full): Support, Telugu/English   ₹15,000–30,000/month
```

That is the entire pilot org. The 27-team structure is the *scale* map — functions exist from day one, headcount only when KPIs force it.

### 4.4 First hires, in order (India salary ranges, monthly CTC)

| # | Hire | When (trigger) | Salary range |
|---|---|---|---|
| 1 | City Ops / Driver Supply (VTZ) | Week 5, before driver recruitment | ₹25,000–35,000 |
| 2 | Support executive Telugu/English | Pilot launch | ₹20,000–30,000 |
| 3 | City Ops HYD | HYD launch decision | ₹35,000–50,000 |
| 4 | Full-stack developer | >150 pools/day or AI+you bottlenecked on releases | ₹80,000–1,50,000 |
| 5 | Growth/marketing executive | CAC proven, scaling HYD | ₹40,000–70,000 |
| 6 | Operations manager | >300 pools/day, both cities | ₹70,000–1,10,000 |
| 7 | Finance/accounts executive | GST/payout volume > CA-only capacity | ₹35,000–55,000 |
| 8 | QA engineer | Release cadence + dev hired | ₹50,000–90,000 |

Do not hire: sales team, HR, office manager, data team, or a second developer before 300 pools/day. Every early hire raises break-even by salary ÷ (₹171 × 30) pools/day — a ₹1L/month hire needs +20 pools/day forever.

---

## 5. Marketing plan (money tied to CAC)

Rule: **CAC must stay below first-pool commission** (VTZ ₹108, HYD ₹234, blended ₹171) unless repeat rate proves lifetime value. Target CAC **<₹150 blended, <₹100 VTZ**.

| Channel | Cost | Expected role |
|---|---|---|
| Mana Vizag / local pages | ₹3,000–8,000/reel, 4/month = ₹20,000 | Awareness, trust, women/parents angle |
| GITAM/AU student pages | ₹1,000–3,000/post, ₹8,000/month | Student corridor demand (Rushikonda) |
| Travel agents / hotels QR | ₹50/booking commission | Highest-intent, pay only on booking |
| Referral | ₹100 both sides | Repeat + word of mouth; cap per user |
| Airport meet-point visibility | In permission negotiation | Free if permission includes signage |
| Hyd pages / micro-influencers | ₹10,000–30,000/reel; ₹5,000–15,000/post | Only in HYD phase, ₹1–2L/month |
| Paid ads (Meta/Google) | Avoid in pilot | CAC ₹300–500 kills VTZ economics |

Content that works for this product: exact fare comparison (pool ₹359 GITAM vs solo), women-only safety, parents meet-and-greet, flight-delay protection (pool waits, guarantee), driver earnings. Kill any channel after ₹15,000 spend if CAC >₹200 with no repeat signal.

## 6. Risks (top, honest)

| Risk | Impact | Mitigation |
|---|---|---|
| Airport permission refused/delayed | Existential | Start Week 1, revenue-share offer, pilot letter first; fallback: off-airport meet point (legal check) |
| Aggregator licence cost/conditions | High | Verify AP/Telangana schedule before committing; budget buffer |
| Cold start: no drivers ↔ no riders | High | 3 corridors, flight-bank timing, guarantee, pre-booking, founder on ground |
| VTZ economics thin (₹108/pool) | High | Lean burn, agent channel, HYD cross-subsidy later |
| Safety incident | Existential | Verified drivers, women-only enforcement, SOS protocol, insurance, incident playbook |
| Driver churn to Uber/Ola/Rapido | Medium | Guarantee, airport queue priority, dead-km compensation, respect/retention |
| Flight delays/cancellations break pools | Medium | Flight API, flexible matching window, no-pool guarantee with cost cap |
| Trademark conflict | Medium | Search Week 1 before branding |
| GST fare-model ruling | Medium | CA confirms principal vs agent before pricing lock |
| Founder burnout / single point of failure | High | Solo+AI is lean but fragile; Hire 1 early, documented SOPs, succession note in governance |

## 7. Decision gates — kill / pivot criteria

| Gate | When | Pass | Fail action |
|---|---|---|---|
| G1 Demand + airport signal | Week 2 | ≥40% interview intent; airport meeting granted | Pivot corridor/city or pause; spend stops |
| G2 Permission + licence path | Week 5 | Written airport path; licence filed/accepted | Do not launch; negotiate or change city order (HYD first) |
| G3 Real-trip test | Week 8 | 10 strangers complete paid trips unaided | Fix product; no marketing spend |
| G4 Supply | Week 9 | ≥20 verified drivers online at flight banks | Delay launch; raise guarantee/fleet partnership |
| G5 Pilot proof | Month 3 | 50 pools/day, match ≥70%, repeat ≥25%, CAC ≤₹150 | See below |
| G6 HYD repeat | Month 6 | 150 pools/day blended, burn covered ≥70% by revenue | Freeze metros, cut to lean |

**Kill/pivot rules (decide now, while calm):**
- If after 3 pilot months pools/day <20 despite guarantee + marketing, and match rate <50%: the corridor/demand thesis is wrong. Pivot options in order: (1) HYD-first, (2) B2B/corporate + airline/hotel bundles only, (3) pre-booked scheduled pools only, (4) shut down and preserve remaining runway.
- If CAC stays >₹250 after ₹1L marketing spend: stop paid channels; partnership-only growth or pivot.
- If a serious safety incident reveals verification gaps: pause operations, fix, re-verify every driver before restart. No growth target overrides this.
- Cash rule: if runway falls below 3 months of burn with no revenue trend up, cut to skeleton (you + AI + CA) immediately.

## 8. Master checklist with owners

### Rohith only
- [ ] Decide name after trademark search; approve company structure/directors
- [ ] Sign incorporation, GST, bank, licence, airport, insurance documents
- [ ] Attend airport authority meetings (VTZ, then GMR HYD)
- [ ] Interview passengers/drivers Weeks 1–2; be on ground first 2 pilot weeks
- [ ] Hire/fire decisions; approve every payment above delegation limits
- [ ] Own safety accountability and incident response
- [ ] Fundraising conversations

### Muse / AI
- [ ] Deploy backend/mobile/website to production; wire Razorpay/MSG91/Maps/flight API
- [ ] Tests, security hardening, monitoring, backups, release process
- [ ] Marketing content, influencer/agent outreach drafts, CAC tracking
- [ ] Support scripts/FAQ Telugu-English-Hindi, training material
- [ ] Finance model, payout sheets, investor update drafts, compliance reminders
- [ ] Governance/policy documents and responsibility map upkeep

### Vendors
- [ ] CA/CS: incorporation, GST/TDS, filings, fare-GST model opinion
- [ ] Lawyer: licence, contracts, airport agreement review
- [ ] Insurer: per-trip passenger/driver cover confirmation in writing

### First hire (City Ops VTZ)
- [ ] Driver recruitment, document/vehicle verification, training delivery
- [ ] Flight-bank queue management, cash reconciliation, meet-point discipline
- [ ] Daily ground report: drivers online, pools, incidents, complaints

## 9. What to do this week (exact)

1. **Day 1–2:** Trademark search + domain. AI prepares, you decide name. Cost ~₹1,500.
2. **Day 2–3:** Airport meeting request letters VTZ + HYD sent. AI drafts, you send.
3. **Day 3–5:** CS engaged, incorporation filed. Cost ~₹15,000.
4. **Day 5–7:** 30 passenger + 20 driver interviews. You on ground, AI script + analysis.
5. **End of Week 1:** Gate-1 numbers in front of you before any big spend.

Total Week-1 spend: **~₹20,000.** Everything expensive waits for permission + demand proof.

---
*Sources/basis: existing FlightPool finance model, launch checklist, governance package and org docs in `~/workspace/flightpool-real/`; fare/commission/break-even figures as stated in the brief (15%, VTZ ₹210–359, HYD ₹470–600, ~578 pools/day full-org break-even). Licence fees, insurance premiums, airport terms and tax treatment are estimates to verify with authorities/vendors — they change by state and over time.*

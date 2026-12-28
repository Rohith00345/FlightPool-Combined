# Internal Controls & Audit

## Financial controls
- Segregation: requester/approver/payer/reconciler different people where headcount allows; Stage 0 founder+CA external check monthly.
- Bank reconciliation weekly (Finance), Razorpay settlement reconciliation daily automated (Payments), driver cash reconciliation daily (City Ops+Payments).
- Revenue recognition: commission vs gross fare per CA advice; pool GMV, commission, refunds, guarantee payouts tracked separately.
- Month-end close by 7th working day: P&L, burn, runway, unit economics/pool, CAC, driver payout liability.
- Fixed asset + SaaS subscription register; access to banking/razorpay/cloud reviewed quarterly.

## Operational controls
- Driver KYC: licence, RC, insurance, police verification, vehicle inspection — system blocks expired docs from going online.
- Fare/pricing changes: versioned, approved per DoA, audit log, rollback plan.
- Refund/coupon abuse: limits, velocity checks, weekly fraud review (Payments Risk).
- Safety: SOS SLA dashboard, incident log, post-incident review within 72h for P0/P1.

## Technology controls
- Code review mandatory, CI tests (Playwright/API), staging before prod, secrets in vault, MFA on cloud/GitHub/banking, audit logs immutable, backups tested quarterly (restore drill), pen test annually/Stage 2+, vulnerability patch SLA: critical 7 days.

## Audit
- Statutory audit: Companies Act — private company audit generally required; CA firm appointed at AGM/first board; rotate per law if applicable.
- Internal audit: Stage 2 or turnover/headcount trigger — quarterly reviews (finance, driver payouts, safety, DPDP) by external firm if no in-house.
- Tax audit/GST audit as thresholds apply. Secretarial audit only if prescribed class — CS confirms.
- Audit findings tracker: owner, due date, Audit Committee reviews overdue >30 days.
- Fraud: any suspected fraud >₹10,000 reported to CEO+Audit Chair within 24h; preservation of evidence; no tipping off.

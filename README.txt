TRUST MF DIGITAL EXPERIENCE SUITE — CORPORATE WEBSITE EXPERIENCE

Repository: https://github.com/kishorerathod12-cell/Trust-mf-digital-suite
Published prototype: https://kishorerathod12-cell.github.io/Trust-mf-digital-suite/

CORPORATE WEBSITE FEATURES
- Official TRUST Mutual Fund logo supplied by the user, applied consistently across the corporate, investor, distributor and WhatsApp experiences; palette aligned to the logo's antique gold and charcoal with deep navy and white supporting colours. Premium TRUST 360 typography and responsive layouts.
- Discovery-led homepage, goal-first messaging and guided calls to action.
- TRUST at-a-glance metrics: ₹9,038.54 Cr AUM, 11 schemes, 18,500+ distribution partners, 20 locations, 2.86 lakh folios and 2.32 lakh unique investors, sourced from the official November 2026 NFO presentation; all are dated snapshots.
- Current NFO spotlight for TRUSTMF Balanced Advantage Fund, using official offer details checked on 10 December 2026. NFO period 1–15 December 2026; minimum investment ₹1,000; scheme riskometer Very High; benchmark CRISIL Hybrid 50+50 – Moderate Index; 1% exit load for redemption/switch-out within 180 days, nil thereafter. The official offer page is linked. This time-sensitive section must be refreshed after the offer period and whenever official terms change.
- TRUST investment philosophy section: Terminal Value Investing, with Leadership, Intangibles and Megatrends.
- Investment leadership cards for Mihir Vora (CIO), Saurabh Kataria (Head – Equities) and Jalpan Shah (Head – Fixed Income), summarised from the official Balanced Advantage Fund NFO materials.
- Goal Studio with life-goal selector, inflation-adjusted future goal value and illustrative SIP calculation.
- Guided investor starting-point journey: three-step education pathway based on investor stage, time horizon and comfort with market fluctuations. Not a risk assessment or recommendation.
- Fund category explorer with filters and search.
- TRUST Scheme Explorer with 11 actual TRUST scheme listings, category/risk filters, search, shortlist, side-by-side comparison and an interactive AUM-by-scheme chart. Direct Plan–Growth and Regular Plan–Growth NAV snapshots are dated 3 December 2026 from TRUST's official NAV page; AUM is dated 31 October 2026; minimum investment and scheme riskometer labels are taken from TRUST's official product listing. NAV values vary by plan and option; verify current figures on the official NAV page.
- Asset Allocation Playground with editable equity/debt/cash weights, sample presets, 100% validation, explanatory context and CSV export.
- Four basic calculators: SIP, lumpsum, step-up SIP and inflation impact.
- Six advanced planning tools: Goal SIP, retirement corpus planner, SWP simulator, STP simulator, education planner and CAGR calculator.
- Dynamic projection chart and CSV download for planning assumptions/results.
- Educational risk-perspective questionnaire (not a validated risk profiler).
- Learning Academy and Insights reader with expanded educational modules, takeaways, accessible modal navigation and keyboard controls.
- Searchable 18-term investor glossary across fund basics, transactions, risk/returns and scheme documents.
- Investor FAQs and disclosure navigation connected to official TRUST NAV, factsheet, disclosure, investor charter and contact sources.
- Investor support centre with official TRUST contact links and grievance escalation guidance.
- Experience Diagnostics: browser-console and on-page feature/action logging. Logs contain interaction metadata only; no PAN, folio, account, phone, email or investor portfolio data is collected.

CALCULATION CONVENTIONS
- Effective monthly rate is calculated as (1 + annual rate)^(1/12) - 1.
- SIP calculations assume beginning-of-month contributions (annuity due).
- Goal calculations inflate the target by (1 + inflation)^years.
- Retirement model uses monthly inflation-adjusted withdrawals and constant assumed monthly returns in accumulation and withdrawal phases.
- SWP model credits monthly assumed growth and deducts a month-end withdrawal up to the available balance; the final withdrawal may be partial if the corpus is insufficient.
- STP model credits source/destination monthly assumed growth and transfers the scheduled amount at month-end.
- CAGR = (ending value / starting value)^(1 / years) - 1.
- All calculations are simplified mathematical illustrations, not forecasts or promises. Taxes, fees, exit loads, transaction timing and real market volatility are not modelled unless explicitly stated.

OTHER EXPERIENCES
- /investor/ — investor portal concept using fictional sample data.
- /distributor/ — distributor portal concept using fictional sample data.
- /whatsapp/ — WhatsApp journey simulator; no WhatsApp Business connection.

DEPLOYMENT
GitHub Pages source: main branch, repository root.
Latest deployment should be checked in GitHub Actions:
https://github.com/kishorerathod12-cell/Trust-mf-digital-suite/actions

IMPORTANT PRODUCTION GAPS
- No live scheme master, NAV, performance, AUM, TER, portfolio, riskometer, NFO CMS or disclosure feed is connected. The displayed scheme snapshot is a dated official-data reference and must be refreshed from TRUST sources before production.
- No KFin/RTA, KYC, payment, investor authentication, CRM, email/SMS, chatbot or WhatsApp Business API is connected.
- Official content, current offer details, regulatory disclosures, accessibility (WCAG), privacy/consent, analytics governance, security, legal/compliance and brand approvals are required before production. The NFO spotlight reflects the official Balanced Advantage Fund offer period 1–15 December 2026 as checked on 10 December 2026 and must be updated/removed after the offer closes.
- Public GitHub repository exposes source code. Never add API keys, credentials, real investor data or confidential internal material.

# Corporate digital banking benchmark & SGB roadmap

Dec 15, 2026 @Edward Ng · updated 27 Dec 2026 with a regulatory evidence check, a CBB check (seen on page) and the HSBC feature list itself

## Executive summary

**SGB should build the base before the next frontier feature.** It leads the market on stablecoin rails and on banking crypto exchanges. It trails the best of 7 benchmark banks by 1.5 points or more (on a 0–3 scale) in 10 of 12 capability domains. Trade and lending are absent.

1. **The end state has three layers, and SGB built them upside down.** The HSBC feature list is layer 1, table stakes. HSBCnet-style treasury tools are layer 2. AI-ready channels, tokenised deposits and crypto-firm banking are layer 3. SGB is strong in layer 3 (SGB Net > USD 20bn a month by Oct 2026, company-reported and unaudited) but thin in layers 1 and 2.
2. **The leaders agree on the base and differ at the frontier.** All 7 banks score 2.0–2.7 in almost every domain. Each leads in a different spot: Citi on APIs, DBS on digital assets and AI, HSBC on trade, Standard Chartered on crypto-firm banking.
3. **SGB's moat is real but narrowing.** Only DBS and Standard Chartered openly bank licensed exchanges. But JPMorgan, Citi and HSBC now run 24/7 tokenised deposits, including in Singapore and the UAE.
4. **The money is in credit and trade, not payments alone.** Green Link Digital Bank (SGD 16.1m profit) and Wio (AED 622m) earn on lending. ANEXT lost SGD 49.8m in FY2025 on a payments-led model.
5. **SGB is licensed in Bahrain, not Singapore.** It has no direct path to FAST, PayNow or GIRO. That decides how far the Singapore SME offer can go.

**Recommended sequence: 18 initiatives in 3 waves over 36 months.**

- **Wave 1, 0–6 months: fix the base, deepen the moat.** Settlement accounts with client sub-ledgers for digital-asset firms, access controls and fraud scoring, digital KYB, APIs and webhooks, ISO 20022 reporting, bulk and payroll.
- **Wave 2, 6–18 months: become treasury grade and monetise.** Working-capital credit, FX orders, collections automation, ERP connectors, liquidity, AI assistant, trade-lite through a partner.
- **Wave 3, 18–36 months: scale the frontier and the corridor.** Tokenised-deposit interoperability, supply chain finance, Shariah transaction banking, Singapore rails if the licence path allows.

The critical path is access controls (#2) and then APIs (#4). Three later builds wait on them. The one decision needed now is the licence path for Singapore rails, by month 6.

A regulatory check (26–27 Dec 2026) supports the sequence, with one caveat. Swift's planned end of MT 940/950 statements in Nov 2028 keeps ISO 20022 reporting in wave 1. CBB trade weights match Basel and point trade-lite at letters of credit first. CBB liquidity rules make deposits from operating corporates far cheaper to hold than deposits from financial firms. The caveat: CBB rules put the client money of both payment firms (GR-15.1.2) and crypto-asset licensees (CRA-4.5.4) with a retail bank, and SGB holds a wholesale licence. Yet SGB's own Oct 2026 release offers client money accounts to Rain, a CBB-licensed exchange. Until Compliance explains that case, #1 is positioned as settlement accounts. See *Regulatory evidence check*.

This is an outside-in view built from public sources. After a check of SGB's public pages and app listings on 27 Dec 2026, eight of SGB's 44 capability cells still show no public evidence either way and should be completed internally first.

## Scope and method

The study benchmarks 7 banks on one MECE capability tree (12 domains, 44 capabilities), scores each 0–3, and sequences SGB's gaps by value, effort and dependency.

**Client segments in scope (4).** Segments are split by need, not only by size, so each one maps to a distinct feature set.

| Segment | Working definition | Defining need |
| --- | --- | --- |
| SME | Revenue ≤ SGD 100m or ≤ 200 staff (Singapore definition, used as a working proxy) | Fast onboarding, simple payments, FX, working capital |
| Mid-market | Revenue SGD 100m–1bn, often multi-entity | Entitlements, bulk payments, receivables, trade |
| Large corporate / MNC | Revenue > SGD 1bn, multi-country treasury | APIs, host-to-host, liquidity, ERP integration |
| Digital-asset (CEX / DPT) | MAS-licensed exchanges, OTC desks, stablecoin issuers, custodians | Segregated client-money accounts, 24/7 fiat rails, high-volume virtual accounts |

**Benchmark set (7 banks).** Global: JPMorgan, Citi, Standard Chartered, HSBC. ASEAN: DBS, UOB, Maybank. Morgan Stanley was replaced by Citi: it has no comparable corporate cash-management franchise (evidence in the global section). Standard Chartered was added for its Asia–Middle East corridor and digital-asset client banking, both core to SGB.

**Capability tree.** HSBC's commercial banking feature list sets the end state. Its features are regrouped into 12 domains that do not overlap. Domain K (digital assets) is kept separate because it is a different rail and risk model, not a variant of payments.

| Domain | Capabilities (code) |
| --- | --- |
| A Onboarding and lifecycle | A1 digital account opening / KYB · A2 multi-entity, multi-country onboarding · A3 self-service maintenance · A4 digital credit application |
| B Access, security, admin | B1 entitlements and maker-checker · B2 authentication (soft token, biometrics) · B3 fraud controls and audit trail |
| C Information and reporting | C1 real-time balances · C2 statements, MT940/camt, ERP reporting · C3 cash forecasting and analytics |
| D Payments | D1 domestic real-time (FAST, PayNow) · D2 cross-border with tracking · D3 bulk and payroll · D4 templates, scheduled, recurring · D5 multi-currency wallet |
| E Receivables | E1 virtual accounts and reconciliation · E2 QR and payment links · E3 direct debit / eGIRO · E4 receivables matching |
| F Liquidity and investment | F1 sweeping and pooling · F2 online deposits / MMF · F3 intraday liquidity dashboard |
| G FX and markets | G1 in-app FX booking · G2 rate alerts and orders · G3 online hedging |
| H Trade and supply chain | H1 digital LC, guarantees, collections · H2 trade loans, invoice finance · H3 supply chain finance platform · H4 digital trade documents |
| I Financing and cards | I1 online working-capital loans · I2 corporate card management · I3 embedded lending |
| J Connectivity | J1 open APIs and developer portal · J2 host-to-host, SWIFT, ERP connectors · J3 SME accounting integration · J4 webhooks |
| K Digital assets and new rails | K1 tokenised deposits · K2 banking for DPT/CEX clients · K3 programmable payments · K4 wholesale settlement pilots |
| L Experience and service | L1 mobile parity · L2 AI assistant · L3 value-added services · L4 alert centre |

**Scoring rubric.** 0 = not offered or no evidence. 1 = basic (manual, web only, one market). 2 = advanced (end-to-end digital, mobile, multi-currency). 3 = leading (industry first, award-recognised, real-time or API at scale). Unverifiable items are marked and excluded from averages.

**Prioritisation logic.** Each SGB gap gets a priority score, then two rules override the score.

```latex
\text{Priority} = 0.4 \times \text{Client value} + 0.3 \times \text{Strategic fit} + 0.3 \times (6 - \text{Effort})
```

1. Client value (1–5): pain severity across the 4 segments, weighted toward SGB's core clients.
2. Strategic fit (1–5): fee, float and FX income, plus differentiation on the Asia–Gulf and digital-asset angles.
3. Effort (1–5): build, buy or partner cost and time to market. A higher score means more effort, so it is inverted.
4. Regulatory gate: items required by SGB's regulator, the Central Bank of Bahrain (CBB rulebook cyber and outsourcing modules, crypto-asset and open-banking rules), plus SWIFT ISO 20022 and the FATF Travel Rule, go first, whatever their score. MAS rules apply only if SGB opens a Singapore entity.
5. Dependency rule: a capability cannot ship before the capabilities it needs (e.g. no API-led receivables without virtual accounts).

**Evidence standard.** The study is outside-in, built from public sources only: bank websites, annual reports, regulators, awards and press. SGB's current state is inferred and every inference is labelled for validation.

## Market context: SGB sits where three growth curves cross

Transaction banking is a ≈ USD 1.3tn revenue pool. Gulf–Asia trade is now about twice Gulf–West trade. Business stablecoin payments grew roughly eightfold in 2025. SGB is one of very few banks positioned on all three, but the pool is won on payments, liquidity and trade, not on stablecoins alone.

| Driver | Data point | Period | Source | So what for SGB |
| --- | --- | --- | --- | --- |
| Transaction-banking pool | ≈ USD 1.3tn, 47% of wholesale banking revenue; core payments and trade USD 761bn | 2024 | [McKinsey](https://www.mckinsey.com/industries/financial-services/our-insights/charting-a-path-to-increasing-transaction-banking-value-by-50-percent) | The prize is in everyday cash management, not niche rails |
| Fastest-growing payments region | Middle East and Africa payments revenue USD 98bn, growing ≈ 8% a year to ≈ USD 150bn by 2030; APAC USD 515bn | 2025–2030 | [BCG Global Payments 2026](https://www.bcg.com/publications/2026/global-payments-market-outlook-2030) | SGB's two home regions are the largest and the fastest-growing |
| Incumbents are flat | Top-10 transaction banks' revenue ≈ USD 46.9bn, −1% | FY2024 | [S&P on Coalition Greenwich](https://www.spglobal.com/market-intelligence/en/news-insights/articles/2024/12/global-transaction-banking-revenues-face-decline-in-2024-after-prior-year-boom-86140975) | Rate cuts squeeze float income; growth must come from fees and new flows |
| Cross-border B2B flows | USD 31.6tn, rising to ≈ USD 50tn by 2032; banks handle ≈ 92% | 2024 | [FXC Intelligence](https://www.fxcintel.com/research/press-releases/new-data-cross-border-payments-market-now-worth-over-194tn-and-is-forecast-to-reach-320tn-by-2032) | Banks still own the flow; challengers win on speed and transparency |
| Gulf–Asia corridor | Gulf–Asia trade USD 516bn, +14.4%, ≈ 2× Gulf–West; ASEAN–GCC trade USD 130.7bn (2023), target USD 180bn by 2032 | 2024 | [Arabian Business on Asia House](https://www.arabianbusiness.com/politics-economics/gulf-asia-trade-hits-record-516bn-as-china-overtakes-west-report); [Oman MFA](https://www.fm.gov.om/en/24828/) | Corridor trade needs trade finance and FX, SGB's two thinnest domains |
| Corridor policy | ASEAN–GCC summit (May 2025) agreed only a joint feasibility study for a free-trade agreement; Singapore is Bahrain EDB's top FDI source (USD 234m, 2024) | 2024–2025 | [Bahrain EDB](https://www.bahrainedb.com/?p=57492) | Tailwind, not yet a catalyst |
| Stablecoin payments | ≈ USD 390bn real payments, of which B2B ≈ USD 226bn (≈ 60%), +733%; 60% originates in Asia | 2025 | [McKinsey × Artemis](https://www.mckinsey.com/industries/financial-services/our-insights/stablecoins-in-payments-what-the-raw-transaction-numbers-miss) | Still ≈ 0.02% of global payments: a wedge, not a base |
| Stablecoin supply | ≈ USD 285bn, down from a USD 314bn peak (May 2026) | Nov 2026 | [CoinDesk](https://www.coindesk.com/research/stablecoins-and-tokenized-assets-report-november-2026) | Digital-asset volumes are cyclical; SGB needs non-crypto revenue to smooth them |
| Crypto debanking | 75% of crypto hedge funds report banking problems; UK banks block or delay ≈ 40% of payments to exchanges | 2024–2026 | [AIMA](https://www.aima.org/compass/insights/digital-assets/the-debanking-dilemma.html); [The Block](https://www.theblock.co/news/markets/2026-01-26-uk-banks-block-delay-payments-to-crypto-platforms-exchange-survey-finds-387022) | SGB's core demand is structural, not a fad |
| What treasurers want | 65% plan to expand APIs (PwC); ≈ 60% of Asian corporates expect real-time payments within 12–18 months and 44% added a cash-management bank in 2025 (Coalition Greenwich); 70% use AI in treasury (EY) | 2025 | [PwC](https://www.pwc.com/us/en/services/consulting/business-transformation/library/2025-global-treasury-survey.html); [EY](https://www.ey.com/en_gl/newsroom/2025/09/new-era-for-corporate-treasurers-as-global-volatility-spurs-need-to-find-fresh-growth-oppor) | Corporates are open to adding a bank, if it plugs into their systems |

**Regulatory drivers for a Bahrain-licensed wholesale bank.**

1. **CBB operational-risk rules:** cyber-security controls, third-party risk and fast incident reporting. These set the bar for wave 1 access controls (#2).
2. **Bahrain Open Banking Framework**, extended to corporate customers from Sep 2024. It makes an API layer (#4) a compliance item as well as a product.
3. **CBB crypto-asset (2019) and stablecoin issuance (Jul 2025) modules.** The CBB treats every crypto transfer as a cross-border wire with full sender and receiver data (Travel Rule). This shapes settlement accounts with client sub-ledgers (#1).
4. **SWIFT ISO 20022:** the MT–MX coexistence period ended 22 Nov 2025. Structured statements and payment data (#5) are now required, not optional.
5. **Domestic rails:** Bahrain's Fawri+ instant-payment system runs 24/7. The CBB describes it as serving "all customers of retail banks", SGB is not on BenefitPay's list of affiliated banks, and the World Bank's case study describes indirect participation through a direct bank. No rule found expressly bars or admits wholesale banks; indirect access through a sponsor is the route to test.

Most figures here come from search extracts of the cited pages, because the study environment could not open the pages directly. Re-check each source before external use.

## End state: what "HSBC-grade" means

The HSBC feature list is the baseline layer of the end state, not the whole of it. It is an SME channel checklist of 82 functions in 12 groups (Business Internet Banking plus the HSBC HK Business Express app, Aug 2026 edition): 26 on both channels, 48 web only and 8 mobile only. HSBC's own frontier in 2026 sits two layers above it.

**Source.** The [HSBC CMB Digital Solution feature list](https://www.online-banking.business.hsbc.com.hk/portalserver/hsbc/content/commercial/online/gbb/userguide/HSBC_CMB_Digital_Solution_feature%20list_EN.pdf), Aug 2026 edition, 3 pages, read in a browser on 27 Dec 2026. Group names and functions below are as printed. The list has no line for sweeping or pooling, host-to-host, webhooks or ERP connectors (the nearest is Manage Bank Feed): those belong to layer 2, HSBCnet. Entitlement set-up (users, authorisation matrix, limits) is almost all web only.

| Group (functions) | Key functions: both channels · web only · mobile only | Maps to |
| --- | --- | --- |
| My HSBC (6) | eStatement and eAdvice, Notification Centre · Inbox Messages, Online Application Status, Activity Log | C2, L4, B3 |
| Offers & Insights (1) | Product Offers & Insights | L3 |
| Accounts (6) | Account Balance Overview · Facilities Enquiry, Manage Bank Feed, Business Information Update | C1, J3, A3 |
| Payments & Transfers (18) | Own and third-party transfers, autoPay, bill payments, Modify & Authorise Payment, Payment Tracker, Incoming Funds · FPS Addressing, Direct Debit Authorisation, cheque services · QR Code Payment, Mobile Cheque Deposit | D1–D4, E2, E3, D6\*, E5\* |
| Foreign Exchange (2) | FX Order Watch, FX Rate Alert | G1, G2 |
| Investment (9) | HK and US stock trading · Bonds/CDs, eIPO, Unit Trust, Time Deposit | F2, F4\* |
| Loans & Cards (7) | Loan Application, Loan Rollover, Loan Drawdown, Card Application · Activate Card, Manage Debit and Credit Card | A4, I1, I2 |
| MPF (1) | MPF Services | L5\* |
| Trade Services (7) | Trade Transaction Tracker · Import DC issuance and amendment, Import Bill Settlement, pre- and post-shipment finance, Guarantee / Standby DC, Import Finance | H1, H2 |
| Account & Servicing (5) | Business Internet Banking Registration · Online Account Opening, HSBC Identify | A1, B2 |
| Services & Support (4) | Request & Form Tracker · e-Form Submission Centre, Request for / Download Bank Documents | A3, L3 |
| Admin Tools (16) | Activate / Approve New User, Activate New Security Device · Create Secondary User, Set Up Authorisation Matrix, Change Daily Transaction Limit, Set Settlement Account | B1, B2 |

\* Four HSBC features fall outside the 44-capability tree: bill and statutory payments (D6), cheque digitisation (E5), securities brokerage (F4) and employer services (L5). They are logged as extensions. None is a priority for SGB: it issues no cheques, runs no brokerage, and its clients are not HK or Singapore payroll employers.

**The end state has three layers.** SGB's roadmap is measured against all three, not only the PDF.

| Layer | What it contains | Reference proof point |
| --- | --- | --- |
| 1. Table stakes | The HSBC feature list above: open, pay, collect, convert, approve, on web and mobile | HSBC HK Business Express; DBS IDEAL; UOB Infinity; Maybank2E |
| 2. Treasury grade | Liquidity in many markets, e-FX, 150+ APIs, collections hub, ERP connectivity | HSBCnet: liquidity platform in 45 markets moving ≈ USD 100bn a day; HSBC Evolve FX with 1,500+ currency pairs; [develop.hsbc.com](https://develop.hsbc.com/apis) |
| 3. Frontier | AI-ready channels, tokenised deposits, banking for digital-asset firms | [HSBCnio](https://www.hsbc.com/news-and-views/news/hsbc-news-archive/hsbc-launches-hsbcnio-digital-banking-solution-for-businesses) (Sep 2026: clients' own AI tools read their data through Model Context Protocol); HSBC Tokenised Deposit Service live in 5 markets; Standard Chartered's fiat rails for Coinbase and FalconX |

HSBC itself scores 0 on banking digital-asset firms. For that part of the frontier, Standard Chartered is the reference, not HSBC.

## Global leaders: JPMorgan, Citi, Standard Chartered, HSBC

The four global banks win on network scale that SGB cannot copy: JPMorgan moves USD 10trn+ a day, Citi ≈ USD 6trn. SGB should copy their product patterns and partner on their rails, not compete with them. Each bank holds one pattern SGB can borrow directly.

|  | JPMorgan | Citi | Standard Chartered | HSBC |
| --- | --- | --- | --- | --- |
| Core platforms | J.P. Morgan Access, Payments Developer Portal, Kinexys | CitiDirect, CitiDirect Commercial Banking, CitiConnect API, Citi Token Services | Straight2Bank (web, mobile, host-to-host, API) | HSBCnet, HSBCnio (Sep 2026), HSBC Evolve, Tokenised Deposit Service |
| Transaction-banking revenue | Payments USD 18.4bn (FY2024); Q3 2026 USD 5.6bn, +14% | Services USD 21.3bn, +8% (FY2025) | Transaction Services USD 6.0bn, −7% (FY2025) | Global Payments Solutions USD 15.7bn, Global Trade Solutions USD 1.5bn (FY2025) |
| Scale marker | #1 USD SWIFT share; Kinexys > USD 7bn a day in 8 currencies incl. SGD (Jun 2026) | ≈ 20m transactions a day; 10bn API calls cumulative | 725k web users; 72m API transactions (2024) | ≈ USD 500tn payments (2025); liquidity platform in 45 markets |
| Pattern SGB can borrow | **Fraud scoring before payment**: Account Confidence Score rates payees 0–1,000 from 15bn+ records | **Digital mid-market credit**: online applications up to USD 10m with automated covenant monitoring (Jun 2025) | **Banking for crypto firms**: fiat rails, client-money accounts and virtual accounts for Coinbase, FalconX, CoinMENA | **AI-ready channel**: clients' own AI tools read their bank data through Model Context Protocol |
| Digital-asset client stance | Kinexys pitched as on/off-ramp for exchanges; JPMD deposit token live Nov 2025 | Powers Coinbase virtual accounts (Sep 2026); Token Services live 24/7 in 7 markets incl. Singapore and UAE | Most complete bank offer found; custody and spot BTC/ETH trading in-bank | None found (scores 0) |
| Recognition | Celent Model Bank of the Year 2025; Coalition Greenwich Global Best Bank, cash management 2025 | Euromoney World's Best Transaction Bank 2025 | Global Finance 2026: 9 trade and supply-chain awards | Euromoney World's Best Transaction Bank 2026; Cash Management Survey #1, 3 years running |

Three patterns repeat across all four.

1. **24/7 money is now standard at the top.** All four run tokenised deposits or 24/7 clearing (Kinexys, Citi Token Services, HSBC TDS; Standard Chartered and HSBC made the first live interbank tokenised-deposit transfer on Swift's ledger, 19 Aug 2026). SGB Net's edge is real, but the leaders are closing the gap.
2. **APIs plus ERP connectors are where large-corporate stickiness comes from.** Citi Integrator cut ERP set-up from 7 weeks to under 1 day. No leader wins large corporates on the app alone.
3. **No leader has a client-facing AI treasury assistant at scale, except DBS in Asia.** This is a gap SGB can still close early.

**Why Morgan Stanley was left out.** Its [FY2025 10-K](https://www.sec.gov/Archives/edgar/data/895421/000089542126000086/ms-20251231.htm) reports no transaction-banking segment. Its USD 415.5bn of deposits come mainly from wealth clients. Its corporate offer, CashInvest, is a money-market fund portal with no payments, collections or trade. It is a fair benchmark only for liquidity investment (F2).

Sources: [JPM Payments Q3 2026](https://www.jpmorgan.com/payments/newsroom/payments-2026-q3-earnings), [Account Confidence Score](https://www.jpmorgan.com/payments/newsroom/introducing-account-confidence-score), [Kinexys eight currencies](https://cryptobriefing.com/jpmorgan-kinexys-blockchain-eight-currencies/); [Citi FY2025 at a glance](https://www.citigroup.com/rcs/citigpa/storage/public/Earnings/Q42025/Citi-at-a-glance-full-year-2025.pdf), [Citi digital lending](https://www.citigroup.com/global/news/press-release/2025/citi-commercial-bank-transforming-digitizing-lending-experience-mid-sized-corporates), [Citi Token Services expansion](https://www.citigroup.com/global/news/press-release/2026/citi-token-services-expands-global-footprint-japan-united-arab-emirates); [Standard Chartered FY2025](https://www.sc.com/en/uploads/sites/66/content/docs/standard-chartered-plc-full-year-2025-presentation.pdf), [Swift ledger first](https://www.sc.com/en/press-release/standard-chartered-and-hsbc-execute-first-live-tokenised-deposit-transaction-on-swifts-blockchain-based-ledger/); [HSBC 4Q25 data pack](https://www.hsbc.com/-/files/hsbc/investors/hsbc-results/2025/annual/pdfs/hsbc-holdings-plc/260225-4q-2025-data-pack.pdf), [Euromoney 2026](https://www.euromoney.com/article/6sycjkt53sgs0oggoscg0ccw/corporate-banking/the-worlds-best-transaction-bank-2026-hsbc/).

## ASEAN leaders: DBS, UOB, Maybank

DBS is the ASEAN end-state reference and the closest regional match to HSBC. UOB wins on regional reach and the SME ecosystem. Maybank wins on the Shariah and Malaysia–Singapore–Indonesia corridor. All three bundle cash, trade and FX on one login, so that bundle is now table stakes, not a differentiator.

|  | DBS | UOB | Maybank |
| --- | --- | --- | --- |
| Archetype | API-first, AI-first, tokenisation leader | Regional corridor plus SME ecosystem | Shariah plus MY–SG–ID corridor |
| Core platforms | [IDEAL](https://www.dbs.com.sg/corporate/solutions/ideal), [RAPID APIs](https://www.dbs.com.sg/corporate/solutions/digital/rapid), IDEAL Connect, Treasury Prism, [DBS Token Services](https://www.dbs.com.sg/corporate/tokenservices) | [UOB Infinity](https://www.uob.com.sg/business/digital/infinity/index.page) (10 ASEAN markets plus Greater China), BizSmart, [UOB API](https://developers.uobgroup.com/) | Next-gen Maybank2E (launched Jun 2026), M2E Regional Cash, SME Digital Financing |
| Scale of transaction banking | GTS = 48% of Institutional Banking income; transaction fees SGD 942m record (FY2025) | Transaction banking ≈ half of wholesale income; cross-border 27%; trade loans +26% (FY2025) | M2E handled ≈ RM3tn and 122m transactions in Malaysia (2025) |
| Signature move, 2025–26 | Agentic DBS Joy live for ≈ 350k corporate users (Jul 2026); live tokenised-deposit links with Kinexys, Citi and SGD interbank (2026) | First Singapore-headquartered bank live on the Swift ledger with HSBC (Aug 2026); deep-tier, ESG-linked supply chain finance | Tokenised ringgit deposit pilot and MYR–SGD on-chain transfer (2026); joined MAS BLOOM (Aug 2026) |
| SME proposition | Quick Finance: digital loans up to SGD 300k, near-instant approval | BizSmart: > 48k SMEs; Euromoney Asia's Best Bank for SMEs 2026 | SME Digital Financing: 10-minute approval, open to non-customers, Islamic variant |
| Digital-asset client stance | Open. Gives Crypto.com virtual accounts for SGD/USD on- and off-ramp since 18 Dec 2025 | Conservative. No public exchange-banking relationship | Arm's length. No exchange-banking relationship; strong in banking non-bank FIs and payment firms |
| Clear weakness | Embedded lending; card and alert features not visible | AI still at MoU stage (AWS, Oct 2026) | No public developer portal; weak SME accounting integration |
| Recognition | Euromoney World's Most Innovative Transaction Bank 2026 | Asian Banker Best Transaction, Cash and Trade Bank 2026 | Euromoney ASEAN's Best Transaction Bank for NBFIs 2026 |

Three lessons carry over to SGB.

1. **The ASEAN gap between leader and followers is in APIs, virtual accounts and AI, not in the core bundle.** DBS scores 3 on all three. UOB and Maybank score 1–2.
2. **Banking licensed digital-asset firms is open ground.** Only DBS openly serves a licensed exchange. UOB and Maybank stay out. A wholesale bank that offers settlement accounts with client sub-ledgers and 24/7 fiat rails faces one local incumbent, not three.
3. **Tokenised money is joined, not built.** Singapore banks connect to shared networks (Swift ledger, Kinexys, Partior, MAS BLOOM). None of them runs a chain on its own.

Sources: DBS [annual report 2025](https://www.dbs.com/annualreports/2025/institutional-banking.html), [agentic AI rollout](https://www.edb.gov.sg/en/news-and-insights/dbs-rolls-out-agentic-ai-350000-corporate-clients), [Crypto.com fiat release](https://crypto.com/en/company-news/cryptocom-enhances-fiat-capabilities-in-singapore); UOB [FY2025 results](https://www.uob.com.sg/uobgroup/newsroom/news-releases/2026/uobgroup-fy25-financial-results.page), [HSBC–UOB tokenised deposit](https://www.about.hsbc.com.sg/news-and-media/hsbc-and-uob-complete-live-tokenised-deposit-transaction); Maybank [M2E launch](https://www.thestar.com.my/business/business-news/2026/06/08/maybank-rolls-out-next-generation-maybank2e-platform), [BLOOM membership](https://www.thestar.com.my/business/business-news/2026/08/06/maybank-joins-mas039-bloom-initiative-to-advance-programmable-cross-border-settlements). Several figures come from search extracts of these pages; check them against the primary filings before client use.

## Capability heatmap: 7 leaders vs SGB

The 7 benchmark banks cluster tightly at 2.0–2.7 in almost every domain; SGB sits at 0–1.8. The gap is not one missing feature. It is a missing layer.

![Capability heatmap](img/capability_heatmap.png)

**SGB trails the best benchmark bank by 1.5 points or more in 10 of 12 domains** (average capability score by domain, 0 = absent, 3 = leading; – = not verifiable from public sources).

| Bank | A Onboard | B Security | C Reports | D Pay | E Collect | F Liquidity | G FX | H Trade | I Lending | J APIs | K Digital | L UX |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HSBC | 2.0 | 2.0 | 2.0 | 2.2 | 2.0 | 2.3 | 2.3 | 2.7 | 2.0 | 2.3 | 2.0 | 2.0 |
| JPMorgan | 2.0 | 2.3 | 2.3 | 2.3 | 2.5 | 2.3 | 2.5 | 2.2 | – | 2.5 | 2.5 | 2.0 |
| Citi | 2.0 | 2.3 | 2.0 | 2.7 | 2.0 | 2.7 | 2.0 | 2.0 | 2.0 | 3.0 | 2.2 | 1.7 |
| StanChart | 2.0 | 2.0 | 2.0 | 2.0 | 2.0 | 2.0 | 2.0 | 2.5 | – | 2.0 | 2.2 | 1.0 |
| DBS | 2.3 | 2.0 | 2.3 | 2.4 | 2.7 | 2.0 | 2.5 | 2.2 | 2.0 | 2.5 | 3.0 | 2.7 |
| UOB | 2.3 | 2.0 | 2.0 | 2.2 | 2.0 | 2.5 | 1.5 | 2.5 | 1.5 | 2.2 | 2.0 | 2.0 |
| Maybank | 2.2 | 1.7 | 1.7 | 2.0 | 2.0 | 1.7 | 1.5 | 2.3 | 2.0 | 1.3 | 2.0 | 1.7 |
| Best in class | 2.3 | 2.3 | 2.3 | 2.7 | 2.7 | 2.7 | 2.5 | 2.7 | 2.0 | 3.0 | 3.0 | 2.7 |
| **SGB** | 0.3 | 1.0 | 0.7 | 1.2 | 0.8 | 1.0 | 1.0 | 0.0 | 0.0 | 1.0 | 1.8 | 0.8 |
| **SGB gap** | −2.0 | −1.3 | −1.6 | −1.5 | −1.9 | −1.7 | −1.5 | −2.7 | −2.0 | −2.0 | −1.2 | −1.9 |


Four readings drive the roadmap.

1. **Trade (H) and lending (I) are SGB's widest gaps, at 2.7 and 2.0 points.** Every benchmark bank has both. They are also where digital wholesale peers make money (Green Link Digital Bank, Wio).
2. **Digital assets (K) is SGB's strongest domain, but its average hides the real picture.** SGB scores 3 on stablecoin rails and on banking crypto exchanges, matched only by DBS (and Standard Chartered on exchange banking). It scores 0 on wholesale settlement pilots, which pulls the average down.
3. **The leaders differ by where they score 3, not by their average.** Citi leads APIs (J), payments (D) and liquidity (F). DBS leads digital assets (K), collections (E) and AI-led experience (L). HSBC leads trade (H). SGB should pick one or two of these frontier spots, not all.
4. **Experience (L) is a cheap gap to close.** Leaders spread widely there (Standard Chartered 1.0, DBS 2.7), and no global bank has a client-facing AI treasury assistant at scale yet.

Scores come from public evidence only. A "?" (no public evidence either way) is excluded from averages. SGB's scores were updated on 27 Dec 2026 from its site, FAQ, terms and app listings: A3 is now 0; B1, B2, C2, J2 and L4 are now 1. Eight cells remain "?" (A2, D4, F1, F3, G2, I2, J3, J4). The heatmap image above predates this update; the table is current.

## SGB today: a digital-asset corridor bank, not yet a transaction bank

SGB has built the frontier layer first and the base layer last. It leads on 2 of 44 capabilities (stablecoin rails and banking crypto exchanges) and shows no public evidence on 15, including all of trade finance and lending. A check of SGB's site, FAQ, terms and app listings (27 Dec 2026) filled six more cells; eight still show no public evidence either way.

**Licence correction.** SGB is Singapore Gulf Bank B.S.C. (c), a conventional wholesale bank licensed by the Central Bank of Bahrain and based in Manama (SWIFT SGBDBHB2). "Singapore" refers to its founder, Whampoa Group. No MAS licence was found. SGB therefore has no direct access to FAST, PayNow or GIRO. This is the single biggest assumption to confirm, because it decides whether Singapore SME features are buildable at all.

| Fact | Detail | Source |
| --- | --- | --- |
| Licence and owners | CBB wholesale licence (≈ Feb 2024); Whampoa Group and Mumtalakat (Bahrain sovereign fund) | [Mumtalakat](https://www.mumtalakat.bh/news-media/press-releases/mumtalakat-invests-alongside-whampoa-group-in-singapore-gulf-bank) |
| Corporate launch | 4 Nov 2024, remote onboarding, fiat and digital assets in one account | [Bahrain EDB](https://www.bahrainedb.com/latest-news/singapore-gulf-bank-launches-corporate-banking-services-for-the-global-digital-economy) |
| Scale, 2025 | Deposits > USD 4bn and USD 12bn bank-wide transaction value in 2025 (Fortune names no source; date the deposits as 2025, not current) | [Fortune, Jun 2026](https://fortune.com/2026/06/01/amy-lee-singapore-gulf-bank-crypto/) |
| SGB Net volume (company-reported, unaudited) | > USD 2bn a month (Feb 2026) to > USD 20bn a month (Oct 2026); monthly figures, not comparable with the annual USD 12bn | [Payward–SGB release, Oct 2026](https://www.sgb.com/insights/payward-and-singapore-gulf-bank-partner-to-bring-24-7-settlement-to-institutional-digital-asset-markets) · [CoinDesk, Oct 2026](https://www.coindesk.com/business/2026/10/05/kraken-operator-payward-and-singapore-gulf-bank-platform-for-24-7-institutional-crypto-settlement) |
| Named digital-asset clients | Binance Bahrain, Payward (Kraken), Gate, Blockchain.com, Matrixport | Press releases, Sep 2025 to Dec 2026 |
| Client mix | Roughly half of clients are non-crypto payment clients (CEO interview) | [Cryptonews](https://cryptonews.com/exclusives/singapore-gulf-bank-ceo-shawn-chan-on-asia-gcc-payments-digital-banking-and-the-rise-of-stablecoin-settlements/) |
| Correspondents | BNY (Apr 2026), Standard Chartered (May 2026); BNY 24/7 USD book transfers (Oct 2026) | [SGB insights](https://www.sgb.com/insights/singapore-gulf-bank-broadens-24-7-usd-payment-options-with-bny) |
| App | iOS 5.0 from 20 ratings (Singapore store); Android ≈ 5k+ downloads; iOS 2.10.1 (17 Dec 2026) | App store listings |
| Funding model | "SGB does not use customer deposits to fund lending"; deposits held in high-quality liquid assets (FAQ) | [SGB FAQ](https://www.sgb.com/faq) |
| Published ratios | LCR 127% (Dec 2025), 153% (Mar 2026), 111.9% (Jun 2026), 179.8% (Sep 2026); basis (solo or consolidated) not stated | [SGB financial reports](https://www.sgb.com/forms-documents-financial-reports) |

**Capability profile by domain** (0–3; "?" = not verifiable from outside):

| Domain | SGB position | Evidence |
| --- | --- | --- |
| K Digital assets | **Leading** (K1 3, K2 3, K3 1, K4 0) | SGB Net 24/7 clearing (May 2025); USDC/USDT mint and redeem (Apr 2026); Fireblocks custody (Nov 2025) |
| D Payments | Mixed (D2 2, D5 2, D3 1, D1 0, D4 ?) | SWIFT via BNY and Standard Chartered; multi-currency plus stablecoin balances; no domestic real-time rail |
| E Receivables | Mixed (E1 2, E4 1, E2 0, E3 0) | Real-time virtual accounts with collect- and pay-on-behalf (Feb 2026) |
| G FX | Partial (G1 2, G2 ?, G3 0) | Conversion with visible spread; OTC desk backed by Blockchain.com liquidity (Dec 2026) |
| A Onboarding | Basic (A1 1, A3 0, A4 0, A2 ?) | Remote onboarding; no instant or API-based KYB seen. Contact-detail changes go through Customer Services with an ID copy and a video call (FAQ) |
| B Access and security | Basic (B1 1, B2 1, B3 1) | Terms define an "Authorised User", but no maker, checker or approver roles; Face ID / Touch ID and multi-factor login, no soft token named |
| C Reporting | Weak (C1 1, C2 1, C3 0) | Real-time on-us balances implied; PDF statements in the app, no MT940, camt or ERP formats |
| F Liquidity | Weak (F2 1, F1 ?, F3 ?) | Fixed deposits; BNY fixed-income brokerage access |
| J Connectivity | Basic (J1 1, J2 1, J3 ?, J4 ?) | "Cloud-based APIs and integrated solutions" claimed; SWIFT payments confirmed; no public developer portal, webhooks not mentioned |
| L Experience | Basic (L1 1, L3 1, L4 1, L2 0) | Single app; notifications by app, email or SMS, no alert rules; no AI assistant |
| H Trade | **Absent** (all 0) | No trade product found |
| I Financing | **Absent** (I1 0, I3 0, I2 ?) | No lending product found; a card partner is mentioned (Rain), details unverified |

**What this means against the three-layer end state.**

1. **Frontier (layer 3): ahead of most of the benchmark.** Only DBS and Standard Chartered match SGB on banking crypto exchanges. HSBC scores 0 there.
2. **Table stakes (layer 1): holes that clients notice in week one.** Entitlements, statements, templates, alerts and domestic rails are missing or invisible.
3. **Treasury grade (layer 2): mostly absent.** No liquidity structures, ERP connectivity, trade or lending.

The peer evidence says where the money is. Green Link Digital Bank made SGD 16.1m profit in FY2025 on supply-chain finance. Wio earned AED 622m on SME lending and payments. Payments alone have not made a digital wholesale bank profitable; [ANEXT](https://fintechnews.sg/136072/digital-banking-news-singapore/singapore-digital-bank-profit-fy2025/) lost SGD 49.8m in FY2025.

All SGB facts come from public sources and company statements, not audited accounts. SGB's internal team should correct the "?" cells first.

## Prioritisation: 18 initiatives, scored and sequenced

The 44 capability gaps collapse into 18 buildable initiatives. Six go first: they protect the digital-asset moat and fix the table-stakes base that every corporate client checks in week one. Two scores are overridden by dependency: working-capital credit scores high but moves to wave 2, and trade moves up because it is SGB's widest gap.

Score = 0.4 × value + 0.3 × fit + 0.3 × (6 − effort), each on 1–5. Segments: SME, Mid (mid-market), Large (large corporate), CEX (digital-asset firms).

| # | Initiative | Closes | Segments | Value | Fit | Effort | Score | Gate or dependency | Wave |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Settlement accounts with client sub-ledgers for non-resident digital-asset and payment firms: sub-ledgers per end client, Travel Rule data, 24/7 reconciliation | K2, E1 | CEX | 5 | 5 | 2 | 4.7 | Eligibility gate: CBB GR-15.1.2 (payment firms) and CRA-4.5.4(a) (crypto-asset licensees) put client money with a retail bank, and SGB is wholesale, so position as operating and settlement accounts until Compliance explains the Rain case (E4). The FCA's EES case shows the cost of weak safeguarding (E5) | Wave 1 (0–6m) |
| 2 | Corporate access controls: entitlements, maker-checker, soft token, mobile approvals, payee verification, fraud scoring | B1–B3, L1 | All | 5 | 3 | 2 | 4.1 | Regulatory gate (CBB cyber rules) | Wave 1 (0–6m) |
| 3 | Digital KYB and multi-entity onboarding with self-service maintenance | A1–A3 | All | 5 | 4 | 3 | 4.1 | Feeds credit data for #7 | Wave 1 (0–6m) |
| 4 | Developer portal, sandbox and webhooks | J1, J4 | CEX, Large | 4 | 5 | 3 | 4.0 | Needs #2 (API security model) | Wave 1 (0–6m) |
| 5 | Real-time balances, ISO 20022 statements (camt.053 / MT940), alert centre | C1, C2, L4 | Mid, Large | 4 | 3 | 2 | 3.7 | Regulatory gate: Swift plans to end MT 940/950 coexistence at SR 2028 (Nov 2028); receipt of camt messages from Nov 2027 | Wave 1 (0–6m) |
| 6 | Bulk and payroll upload, templates, scheduled payments, end-to-end payment tracking | D2–D4 | SME, Mid | 4 | 3 | 2 | 3.7 | None | Wave 1 (0–6m) |
| 7 | Working-capital credit: receivables- and digital-asset-backed lines, digital credit application | A4, I1 | SME, Mid, CEX | 5 | 5 | 4 | 4.1 | Moved back: needs #3 data, a credit framework and capital. Framework checklist: BNM Credit Risk PD, HKMA CR-G-2, PRA ICAA 4.1. Funding shift: SGB says it does not use customer deposits to fund lending; undrawn lines carry a 40% conversion factor (CA-3.3.2) | Wave 2 (6–18m) |
| 8 | FX upgrade: rate alerts, limit orders, forwards | G2, G3 | All | 4 | 4 | 3 | 3.7 | Builds on existing OTC desk | Wave 2 (6–18m) |
| 9 | Collections automation: payment links, receivables matching, ERP posting | E2, E4 | SME, Mid | 4 | 4 | 3 | 3.7 | Needs #4 | Wave 2 (6–18m) |
| 10 | Liquidity: multi-entity sweeping, deposit and money-market investment, intraday view | F1–F3 | Large, CEX | 3 | 4 | 3 | 3.3 | Needs #3 and #5. China pools stay onshore (SAFE, in force 14 Sep 2026): SGB can only serve the offshore leg | Wave 2 (6–18m) |
| 11 | AI treasury assistant and cash forecasting | L2, C3 | All | 3 | 4 | 3 | 3.3 | Needs #2 (authority model) and #5 (data) | Wave 2 (6–18m) |
| 12 | Corporate cards through a card-issuing partner | I2 | SME, Mid | 3 | 3 | 2 | 3.3 | Partner choice | Wave 2 (6–18m) |
| 13 | ERP and host-to-host connectors, SME accounting integration | J2, J3 | Mid, Large | 4 | 3 | 4 | 3.1 | Needs #4 and #5 | Wave 2 (6–18m) |
| 14 | Trade-lite through a partner: digital LCs, guarantees and invoice finance on the Asia–GCC corridor | H1, H2 | SME, Mid | 4 | 4 | 5 | 3.1 | Moved forward: widest gap (2.7 points). Start with trade LCs (20% CCF) and performance guarantees (50%), not acceptances (100%) (Basel CRE20) | Wave 2 (6–18m) |
| 15 | Tokenised-deposit interoperability and programmable payments (Swift ledger, Kinexys, Partior, MAS BLOOM) | K1, K3, K4 | CEX, Large | 3 | 5 | 4 | 3.3 | Needs #4 | Wave 3 (18–36m) |
| 16 | Supply chain finance, digital trade documents and embedded lending for platforms | H3, H4, I3 | Mid, Large | 4 | 4 | 5 | 3.1 | Needs #7 and #14 | Wave 3 (18–36m) |
| 17 | Shariah-compliant digital transaction banking for GCC clients | New | Mid, Large | 3 | 4 | 4 | 3.0 | Optional; validate demand first | Wave 3 (18–36m) |
| 18 | Singapore domestic rails: FAST, PayNow, GIRO | D1, E3 | SME | 4 | 3 | 5 | 2.8 | Licence gate: partner bank or Singapore entity; decide in wave 1 | Wave 3 (18–36m) |

Value, fit and effort are analyst estimates from the benchmark and peer economics, not SGB data. They are the first thing to re-score in a working session with SGB product, risk and finance leads.

## Dependency map: what unlocks what

The integration lane sets the pace of the whole programme. If access controls (#2) or APIs (#4) slip, collections automation, ERP connectivity and tokenised-money interoperability all slip with them.

![Dependency map](img/dependency_map.png)

**Access controls and APIs are the critical path: three later builds wait on them.**

```mermaid
flowchart LR
  subgraph W1["Wave 1 · 0–6 months"]
    I2["#2 Access controls"]:::crit --> I4["#4 APIs + webhooks"]:::crit
    I3["#3 Digital KYB"]
    I5["#5 ISO 20022 data"]
    LIC{"Licence decision"}
  end
  subgraph W2["Wave 2 · 6–18 months"]
    I9["#9 Collections"]
    I13["#13 ERP connectors"]
    I7["#7 Working capital"]
    I14["#14 Trade-lite"]
    I10["#10 Liquidity"]
    I11["#11 AI assistant"]
  end
  subgraph W3["Wave 3 · 18–36 months"]
    I15["#15 Token interop"]
    I16["#16 SCF + embedded"]
    I18["#18 SG rails"]
  end
  I4 --> I9
  I4 --> I13
  I4 --> I15
  I3 --> I7
  I7 --> I16
  I14 --> I16
  I5 --> I10
  I5 --> I11
  LIC -- "partner bank or Singapore entity" --> I18
  classDef crit stroke:#1a73e8,stroke-width:2px
```

No blockers, run in parallel: #1 settlement accounts, #6 payroll (wave 1) · #8 FX, #12 cards (wave 2) · #17 Shariah banking (wave 3).

Two cross-lane links are not drawn: the AI assistant (#11) also needs the authority model from #2, and liquidity (#10) also needs the multi-entity structures from #3. The licence decision is the only gate that is not a build; it should be taken in wave 1 even though the rails it unlocks land in wave 3.

## Roadmap: current state to end state in 36 months

The roadmap runs in three waves with two stage gates. Wave 1 fixes what every corporate client checks first and deepens the digital-asset moat. Wave 2 adds the products that earn money: credit, FX, collections and liquidity. Wave 3 scales the frontier and the Asia–Gulf corridor.

![Roadmap](img/roadmap.png)

**Three waves over 36 months: fix the base, monetise, then scale** (critical path in bold).

| Workstream | Wave 1 · 0–6 months · *Fix base, deepen moat* | Wave 2 · 6–18 months · *Become treasury grade* | Wave 3 · 18–36 months · *Scale the frontier* |
| --- | --- | --- | --- |
| Digital-asset and FX rails | #1 Settlement accounts + sub-ledgers | #8 FX orders + forwards | #15 Tokenised interop |
| Core banking and controls | **#2 Access controls** · #3 Digital KYB · #5 ISO 20022 reporting · #6 Bulk, payroll, tracking | #10 Liquidity + MMF · #12 Corporate cards | #18 Singapore rails |
| Integration and data | **#4 APIs + webhooks** | #9 Collections automation · #13 ERP connectors · #11 AI treasury assistant | – |
| Credit and trade | – | #7 Working-capital credit · #14 Trade-lite via partner | #16 SCF + embedded · #17 Shariah banking |

**Gate 1 · month 6:** licence path for Singapore rails decided · access controls pass CBB cyber review · APIs live with 3+ digital-asset clients.
**Gate 2 · month 18:** credit book live within loss appetite · non-crypto clients ≥ 50% of revenue · ERP connectivity live for 5+ corporates · *proposed:* share of deposits that are operational or from non-financial companies (threshold to be set; for Edward to approve), read against SGB's published LCR, which ranged from 111.9% to 179.8% across Jun–Sep 2026, and a leverage test alongside it (floor to confirm with Finance).
**External deadlines** (if the roadmap starts in Jan 2027): banks must be able to receive camt.052/053 from Nov 2027 (≈ month 11); Swift plans to end MT 940/950/942 coexistence at SR 2028, Nov 2028 (≈ month 23). Both are Swift plans for interbank messages, conditional on adoption.

**What each wave moves, by segment.**

|  | Wave 1 · 0–6 months | Wave 2 · 6–18 months | Wave 3 · 18–36 months |
| --- | --- | --- | --- |
| Theme | Fix the base, deepen the moat | Become treasury grade, monetise | Scale the frontier and corridor |
| Digital-asset firms | Settlement accounts with client sub-ledgers; APIs and webhooks | FX orders; liquidity sweeps; digital-asset-backed credit | Tokenised-deposit interoperability; programmable payments |
| SME | Digital KYB; bulk and payroll; templates | Working-capital lines; payment links; cards; trade-lite | Singapore rails (if licence path allows); embedded lending |
| Mid-market | Entitlements and maker-checker; ISO 20022 statements | ERP connectors; collections automation; AI assistant | Supply chain finance; Shariah transaction banking |
| Large corporate | Multi-entity onboarding; real-time balances | Host-to-host; liquidity structures; money-market investing | Tokenised treasury; deep-tier supply chain finance |
| Target domain scores | B, C, A rise from 0.5–1.0 to ≥ 2.0 | D, E, F, G, I, J reach ≥ 2.0 | H ≥ 2.0; K back to 3.0 |

**KPIs to track the move from current to end state.** Targets are proposed starting points for SGB to calibrate against its internal baseline.

| KPI | Why it matters | Wave 1 target | Wave 3 target |
| --- | --- | --- | --- |
| Time to open a corporate account | Onboarding is the first experience and the top pipeline constraint | < 5 working days | < 24 hours for standard entities |
| Share of payments initiated by API or file | Integration creates switching costs | 30% | 60% |
| Active corporate users per client | Proves the platform is used across the treasury team, not by one person | 2 | 4 |
| Non-crypto share of revenue | Smooths the stablecoin cycle (supply fell ≈ 10% from its 17 May 2026 peak, per DefiLlama) | Baseline set | ≥ 50% |
| Credit balances (USD) | Peers show profit comes from lending on top of payments | 0 | Set at Gate 2 |
| Capability parity vs the benchmark | Measures the gap closed in the heatmap | 4 domains ≥ 2.0 | 11 of 12 domains ≥ 2.0 |

Build, buy or partner is decided per initiative. Trade-lite (#14), cards (#12) and Singapore rails (#18) are partner-first. Settlement accounts (#1), APIs (#4) and the AI assistant (#11) are build-first: they are where SGB differentiates.

## Regulatory evidence check: 7 findings, CBB-checked (26–27 Dec 2026)

Seven findings from a primary-source check bear on the roadmap. Two further rounds on 27 Dec 2026 checked them against the CBB Rulebook, and the CBB paragraphs were then read in a browser. CBB matches Basel on trade weights (E2) and states the deposit outflow rates directly (E3). It also narrows #1: the client money of both payment firms and crypto-asset licensees must sit with a retail bank in Bahrain, and SGB is a wholesale bank (E4). This is a reading of public rules, not legal advice.

| # | Evidence | Source and date | What it says | What it means for SGB | Confidence |
| --- | --- | --- | --- | --- | --- |
| 1 | Swift statement migration | [Swift CBPR+ Phase 2 roadmap v4](https://www.swift.com/sites/default/files/files/cbpr-phase-2-roadmap_detailed_v4-2.pdf), 16 Mar 2026, p. 9 | "End of coexistence planned for SR 2028" (Nov 2028) for MT 940/950 (→ camt.053) and MT 942 (→ camt.052). Banks must be able to receive the new messages from Nov 2027. Swift will not convert MT 9xx to camt | Keeps **#5** in wave 1: ISO 20022 statements must be live well before ≈ month 23 | Seen on page. A plan conditional on adoption; covers interbank messages only, so the link to corporate statements is a reading |
| 2 | Trade credit conversion factors: CBB matches Basel | [CBB Rulebook CA module, Sep 2025 PDF](https://cbben.thomsonreuters.com/sites/default/files/net_file_store/Vol_1_CA_Part_2_FINAL.pdf), pp. 31–32 · [web text, Jan 2015](https://cbben.thomsonreuters.com/entiresection/111782) · [Basel CRE20](https://www.bis.org/committees/bcbs/basel-framework/standard/cre/20/inforce/2026-11-30/published/2026-11-30) | 20%: short-term self-liquidating trade LCs, "applied to both issuing and confirming banks" (CA-3.3.10). 50%: performance bonds, bid bonds, warranties, related standbys (CA-3.3.8). 100%: financial standbys, acceptances (CA-3.3.4). Unchanged between the 2015 and 2025 texts. The 2025 text changes commitments: 40% at any maturity (was 20% / 50%), and 10% for unconditionally cancellable ones (was 0%; to 31 Dec 2031) | **#14** trade-lite should start with import/export LCs and performance guarantees, and avoid acceptances and financial standbys early. **#7**: model undrawn working-capital lines at 40% | Seen on page (both texts). Which text binds today is open: no effective date for the Sep 2025 version was found |
| 3 | Deposit outflow rates: deposit type matters as much as volume | [CBB Rulebook LM-11.3.8](https://cbben.thomsonreuters.com/entiresection/114765) · scope in [LM-11.1](https://cbben.thomsonreuters.com/entiresection/114734) (Aug 2018) | 25% for operational deposits, only with prior CBB approval and only if the client depends on the bank for the next 30 days with no back-up arrangement, under a binding agreement with 30 days' notice; excess balances, correspondent and prime brokerage deposits excluded. 40% for non-financial corporates (20% if fully insured). 100% for other legal entities, "including banks, securities firms, insurance companies, etc.", and fiduciaries. LM-11.1: daily LCR of "not less than 100 percent" for all Bahraini conventional bank licensees; no wholesale exemption found | Model exchange and payment-firm balances at 100% by default: USD 100 of them needs USD 100 of liquid assets, against USD 25 for approved operational deposits. An exchange that also banks elsewhere for the same flow may fail the back-up test. Supports the Gate 2 non-crypto target and the proposed deposit-mix measure | Seen on page. Payment firms and crypto licensees are not named in LM-11.3: placing them at 100% is a reading. HKMA Cap. 155Q gives the same rates |
| 4 | Safeguarding rules in 3 markets point to locally licensed institutions | [CBUAE C 15/2021](https://rulebook.centralbank.ae/en/rulebook/retail-payment-services-and-card-schemes-regulation), Art. 14 · [BNM MSB policy](https://www.bnm.gov.my/media/shxfwgxz/grmo_msb_pd.pdf), 25.1 · [BNM merchant acquiring](https://www.bnm.gov.my/media/45jhunw1/pd_merchant_acquiring_services.pdf), 10.5–10.6 · [China non-bank payment regulations](https://www.gov.cn/zhengce/zhengceku/202312/content_6920725.htm), Art. 29 · Bahrain: [CBB GR-15.1.2](https://cbben.thomsonreuters.com/rulebook/gr-1512) (PSPs) and [CRA-4.5](https://cbben.thomsonreuters.com/entiresection/605473) (crypto-asset licensees) | UAE: settlement over 24 hours needs escrow with a bank licensed under the Central Bank Law, or insurance or a bank guarantee. Malaysia: MSB customer funds reconcile at all times, trust account encouraged; acquirers keep merchant funds in a dedicated account with licensed banks. China: payment reserves at the PBoC or a qualifying commercial bank. Bahrain: PSPs hold client money in "a client money account with a retail bank in Bahrain" (GR-15.1.2, Apr 2023); crypto-asset licensees need client bank accounts with "a retail bank licensed in the Kingdom of Bahrain" (CRA-4.5.4(a), amended Apr 2023), with no exemption in CRA-4.5. SGB is a conventional wholesale bank | Both of SGB's main client types face the retail-bank condition, yet SGB's 4 Oct 2026 release offers [client money accounts to Rain](https://www.sgb.com/insights/singapore-gulf-bank-provides-banking-services-to-support-rains-regional-growth), a CBB-licensed exchange. Possible reasons (none verified): a CBB approval, an account held alongside a retail one, or a Rain entity outside Bahrain (Rain also holds an ADGM licence). Position **#1** as settlement accounts for non-resident firms until Compliance explains the Rain case. Bahrain-resident clients must also open with BD 7m or more (LR-1.2.13–14) | Bahrain rules and the Rain release seen on page. "Locally licensed bank only" is a reading in the UAE and Malaysia. The PSP module (Feb 2026 draft) and client-money consultation (Nov 2025) are still listed as "Closed", not "Finalized"; the draft keeps the retail-bank rule |
| 5 | Safeguarding failure case | [FCA press release, Euro Exchange Securities UK](https://www.fca.org.uk/news/press-releases/court-orders-appointment-special-administrators-euro-exchange-securities-uk-limited), 2026 | The FCA stopped the firm's payment and e-money services on 2 Jun 2026; the High Court then appointed special administrators. Cited weaknesses in financial-crime controls and safeguarding | Risk case for **#1**: client-level sub-ledgers and 24/7 reconciliation are core, not optional | Partly found. The amount of client money is not stated |
| 6 | Asia pooling caps: China and Malaysia | [SAFE notice](https://www.safe.gov.cn/big5/big5/www.safe.gov.cn/safe/2026/0814/27781.html), 13 Aug 2026, in force 14 Sep 2026 · [BNM FEP Notice 3](https://www.bnm.gov.my/documents/20124/60360/Consolidated+Foreign+Exchange+Policy+Notices_Oct+2025.pdf), Part B, in operation 1 Oct 2025 | China: entry at domestic members' cross-border flows ≥ RMB 700m, or domestic revenue ≥ RMB 1bn and offshore ≥ RMB 200m (halved in free trade zones); at least 3 members. Borrowing quota ≈ 3.5× pooled equity; lending ≈ 0.6×. Financial institutions excluded. Malaysia: RM50m a year for resident entities with domestic ringgit borrowing, counted across resident parent-subsidiary companies; no limit without ringgit borrowing | **#10**: for China- and Malaysia-linked groups SGB serves the offshore leg only; the onshore pool or conversion sits with a local bank | Seen on page. China multipliers by arithmetic. Applying the Malaysia limit to cash sweeps is a reading: the notice does not name sweeps |
| 7 | Credit-granting standards | [BNM Credit Risk PD](https://www.bnm.gov.my/media/sqvihrp4/pd_credit-risk_dec2024.pdf) (5 Dec 2024) · [HKMA CR-G-2](https://brdr.hkma.gov.hk/eng/doc-ldg/docId/getPdf/20010119-1-EN/CR-G-2.pdf) (current) · [PRA ICAA 4.1](https://www.prarulebook.co.uk/pra-rules/internal-capital-adequacy-assessment/01-01-2027) | Verify purpose and repayment capacity; collateral cannot replace it (BNM 9.3, 9.9). CRO gives an independent view in approvals (BNM 10.4). Relationship managers hold little or no approval authority (HKMA 2.1.5). Reviews at least annually (HKMA 3.2.1). "Sound and well-defined criteria" (PRA 4.1) | Checklist for the **#7** credit framework, a Gate 2 precondition | Mostly seen on page; some clauses tool read. Peer practice, not CBB rules |

## Risks and open questions

The biggest risk is not a missing feature. It is that SGB's revenue and its correspondent access both depend on one client type that other banks are wary of.

| Risk | Why it matters | Mitigation in the roadmap |
| --- | --- | --- |
| Concentration in digital-asset clients | Stablecoin supply fell ≈ 10% from its 17 May 2026 peak, per DefiLlama; named clients are all exchanges or crypto firms | Gate 2 target: non-crypto clients ≥ 50% of revenue; credit and trade in wave 2 |
| Correspondent dependence | USD access runs through BNY and Standard Chartered; banks still restrict crypto-linked flows | Add a third USD and an EUR correspondent in wave 1; join shared tokenised-deposit networks in wave 3 |
| Licence perimeter | A Bahrain wholesale licence gives no access to FAST, PayNow or GIRO, and MAS is not issuing new digital bank licences | Decide the partner-bank or Singapore-entity path by Gate 1; keep #18 partner-first |
| Credit inexperience and capital | SGB has no lending book; a USD 50m raise reported in Nov 2024 has no public close | Start with secured lines (receivables, digital assets); size the book at Gate 2 |
| Incumbents close the 24/7 gap | Kinexys, Citi Token Services and HSBC TDS now offer 24/7 settlement, including in Singapore and the UAE | Compete on settlement accounts with client sub-ledgers and onboarding speed for firms incumbents decline, not on rails alone |
| Liquidity cost of digital-asset deposits | CBB LM-11.3.8 sets a 100% outflow for financial institutions and fiduciaries, against 25% for approved operational deposits and 40% for non-financial companies. Payment firms and exchanges likely fall in the 100% bucket (a reading, to confirm with Treasury) | Grow operating accounts of non-crypto corporates (#5, #9, #13); Gate 2 non-crypto target plus a proposed deposit-mix measure |
| Safeguarding failure at a payment-firm client | The FCA put Euro Exchange Securities UK into special administration in 2026 over financial-crime and safeguarding weaknesses | #1 ships with client-level sub-ledgers, 24/7 reconciliation and Travel Rule data from day one |
| Client-money eligibility | CBB GR-15.1.2 requires payment firms' client money to sit with a retail bank in Bahrain; SGB holds a conventional wholesale licence. No exemption is visible publicly | Position #1 as operating and settlement accounts for non-resident firms (foreign currency, outside onshore conditions under LR-1.2.9); ask Compliance about any exemption or retail approval |
| Execution load | 18 initiatives in 36 months for a bank that launched in Nov 2024; core banking vendor unknown | Partner-first for cards, trade-lite and Singapore rails; protect the critical path (#2, #4) |

**Open questions for SGB to answer before the roadmap is locked.**

- [ ] Confirm the licence perimeter: CBB only, or a Singapore entity or partner bank planned?
- [ ] Fill the 8 capability cells still marked "?" (A2, D4, F1, F3, G2, I2, J3, J4) from internal product documentation and app screens.
- [ ] Share the revenue split by client type and segment, to set the Gate 2 baseline.
- [ ] Name the core banking and API platform, to re-estimate effort for #2, #4 and #5.
- [ ] Fawri+: public pages describe retail banks only and SGB is not listed (27 Dec 2026). Test indirect access through a sponsoring direct participant.
- [x] HSBC feature list PDF read in a browser (Aug 2026 edition, 82 functions); end-state mapping updated.
- [ ] Re-score value, fit and effort for all 18 initiatives with product, risk and finance leads.
- [x] Check CBB treatment of trade conversion factors and deposit outflow rates (E2, E3): seen on page, 27 Dec 2026.
- [ ] **Compliance:** on what basis does SGB hold client money for Rain, given CRA-4.5.4(a)? Does that basis extend to other CBB crypto-asset licensees and to payment firms (GR-15.1.2)?
- [ ] **Treasury:** has CBB approved operational-deposit treatment for any exchange or payment-firm balance? Do Mumtalakat deposits qualify for the 40% bucket under LM-11.3.8 footnote 7?
- [ ] **Treasury / Finance:** are SGB's published ratios solo or consolidated, and what leverage floor applies? Is the Sep 2025 CA text in force for SGB, and from when?
- [ ] Watch the CBB's client-money (closed Nov 2025) and Payment Service Requirements (closed Mar 2026) consultations: both still "Closed", not "Finalized", on 27 Dec 2026.

## Sources

All sources are public and were consulted through 15 Dec 2026. Most pages could only be read through search extracts, because the study environment blocked direct access to many bank sites; key figures should be re-checked at source before external use.

**SGB:** [Mumtalakat investment](https://www.mumtalakat.bh/news-media/press-releases/mumtalakat-invests-alongside-whampoa-group-in-singapore-gulf-bank) · [Corporate launch, Bahrain EDB](https://www.bahrainedb.com/latest-news/singapore-gulf-bank-launches-corporate-banking-services-for-the-global-digital-economy) · [SGB Net launch](https://www.sgb.com/insights/singapore-gulf-bank-launches-sgb-net-real-time-multi-currency-clearing-for-the-digital-asset-economy) · [Virtual accounts](https://www.sgb.com/insights/singapore-gulf-bank-launches-real-time-virtual-accounts-for-corporate-treasury-automation) · [Stablecoin mint and redeem](https://www.sgb.com/insights/singapore-gulf-bank-launches-stablecoin-mint-and-redeem-service) · [Standard Chartered partnership](https://www.sgb.com/insights/singapore-gulf-bank-and-standard-chartered-partner-to-enhance-cross-border-clearing-and-settlement-flows-) · [BNY 24/7 USD](https://www.sgb.com/insights/singapore-gulf-bank-broadens-24-7-usd-payment-options-with-bny) · [Payward on SGB Net](https://www.coindesk.com/business/2026/10/05/kraken-operator-payward-and-singapore-gulf-bank-platform-for-24-7-institutional-crypto-settlement) · [Fortune profile](https://fortune.com/2026/06/01/amy-lee-singapore-gulf-bank-crypto/)

**HSBC:** [HSBCnio launch](https://www.hsbc.com/news-and-views/news/hsbc-news-archive/hsbc-launches-hsbcnio-digital-banking-solution-for-businesses) · [4Q 2025 data pack](https://www.hsbc.com/-/files/hsbc/investors/hsbc-results/2025/annual/pdfs/hsbc-holdings-plc/260225-4q-2025-data-pack.pdf) · [Tokenised Deposit Service, Singapore](https://www.about.hsbc.com.sg/news-and-media/hsbc-introduces-cross-border-tokenised-deposit-service-in-singapore) · [Euromoney World's Best Transaction Bank 2026](https://www.euromoney.com/article/6sycjkt53sgs0oggoscg0ccw/corporate-banking/the-worlds-best-transaction-bank-2026-hsbc/) · [Developer portal](https://develop.hsbc.com/apis)

**Standard Chartered:** [FY2025 results](https://www.sc.com/en/uploads/sites/66/content/docs/standard-chartered-plc-full-year-2025-presentation.pdf) · [May 2026 investor event](https://www.sc.com/en/uploads/sites/66/content/docs/standard-chartered-may-2026-day-1-investor-event-presentation.pdf) · [Swift ledger tokenised deposit with HSBC](https://www.sc.com/en/press-release/standard-chartered-and-hsbc-execute-first-live-tokenised-deposit-transaction-on-swifts-blockchain-based-ledger/) · [Coinbase fiat rails](https://www.cryptotimes.io/2026/05/27/coinbase-expands-global-fiat-rails-with-standard-chartered/)

**JPMorgan:** [Investor Day 2025](https://www.sec.gov/Archives/edgar/data/19617/000001961725000483/investordaypresentation.htm) · [Payments Q3 2026](https://www.jpmorgan.com/payments/newsroom/payments-2026-q3-earnings) · [Account Confidence Score](https://www.jpmorgan.com/payments/newsroom/introducing-account-confidence-score) · [JPM Coin deposit token](https://www.theblock.co/news/business/2025-11-12-jpmorgan-deposit-token-jpm-coin-378493)

**Citi:** [FY2025 at a glance](https://www.citigroup.com/rcs/citigpa/storage/public/Earnings/Q42025/Citi-at-a-glance-full-year-2025.pdf) · [Digital mid-market lending](https://www.citigroup.com/global/news/press-release/2025/citi-commercial-bank-transforming-digitizing-lending-experience-mid-sized-corporates) · [Citi Token Services expansion](https://www.citigroup.com/global/news/press-release/2026/citi-token-services-expands-global-footprint-japan-united-arab-emirates) · [CitiDirect Commercial Banking](https://www.citigroup.com/global/news/press-release/2025/citi-global-roll-out-enhancements-citidirect-commercial-banking-platform)

**Morgan Stanley:** [FY2025 10-K](https://www.sec.gov/Archives/edgar/data/895421/000089542126000086/ms-20251231.htm)

**DBS, UOB, Maybank:** [DBS Annual Report 2025](https://www.dbs.com/annualreports/2025/institutional-banking.html) · [DBS agentic AI](https://www.edb.gov.sg/en/news-and-insights/dbs-rolls-out-agentic-ai-350000-corporate-clients) · [Crypto.com and DBS](https://crypto.com/en/company-news/cryptocom-enhances-fiat-capabilities-in-singapore) · [UOB FY2025 results](https://www.uob.com.sg/uobgroup/newsroom/news-releases/2026/uobgroup-fy25-financial-results.page) · [UOB Infinity](https://www.uob.com.sg/business/digital/infinity/index.page) · [Maybank2E relaunch](https://www.thestar.com.my/business/business-news/2026/06/08/maybank-rolls-out-next-generation-maybank2e-platform) · [Maybank joins MAS BLOOM](https://www.thestar.com.my/business/business-news/2026/08/06/maybank-joins-mas039-bloom-initiative-to-advance-programmable-cross-border-settlements)

**Regulatory evidence (checked 26 Dec 2026):** [Swift CBPR+ roadmap v4](https://www.swift.com/sites/default/files/files/cbpr-phase-2-roadmap_detailed_v4-2.pdf) · [Basel CRE20](https://www.bis.org/committees/bcbs/basel-framework/standard/cre/20/inforce/2026-11-30/published/2026-11-30) · [HKMA LCR code, Cap. 155Q](https://www.hkma.gov.hk/media/eng/regulatory-resources/code-of-practice/GN7292_egn202428497292.pdf) · [CBUAE retail payments regulation](https://rulebook.centralbank.ae/en/rulebook/retail-payment-services-and-card-schemes-regulation) · [FCA, Euro Exchange Securities UK](https://www.fca.org.uk/news/press-releases/court-orders-appointment-special-administrators-euro-exchange-securities-uk-limited) · [SAFE cash pooling notice](https://www.safe.gov.cn/big5/big5/www.safe.gov.cn/safe/2026/0814/27781.html) · [BNM Credit Risk PD](https://www.bnm.gov.my/media/sqvihrp4/pd_credit-risk_dec2024.pdf) · [HKMA CR-G-2](https://brdr.hkma.gov.hk/eng/doc-ldg/docId/getPdf/20010119-1-EN/CR-G-2.pdf) · [PRA ICAA](https://www.prarulebook.co.uk/pra-rules/internal-capital-adequacy-assessment/01-01-2027)

**CBB check and source re-checks (27 Dec 2026):** [GR-15.1.2 client money](https://cbben.thomsonreuters.com/rulebook/gr-1512) · [Draft PSP module, Feb 2026](https://www.cbb.gov.bh/wp-content/uploads/2026/02/Volume-5_PSP-Module_5-Feb-26.pdf) · [SGB licence (site footer)](https://www.sgb.com/) · [LR-1.2 wholesale bank conditions (current)](https://cbben.thomsonreuters.com/entiresection/104222) · [CRA-4.5 client money](https://cbben.thomsonreuters.com/entiresection/605473) · [Rain release](https://www.sgb.com/insights/singapore-gulf-bank-provides-banking-services-to-support-rains-regional-growth) · [CBB consultations](https://www.cbb.gov.bh/consultations/) · [SGB financial reports](https://www.sgb.com/forms-documents-financial-reports) · [DefiLlama stablecoins](https://defillama.com/stablecoins) · [Wio FY2025 release](https://www.zawya.com/en/press-release/companies-news/wio-bank-pjsc-reports-aed-61bln-assets-and-record-revenue-of-aed-124bln-in-fy2025-ce5p4dg3) · [CBB payment settlement (Fawri+)](https://cbb.gov.bh/payment-settlement) · [World Bank Fawri+ case study](https://fastpayments.worldbank.org/sites/default/files/2021-10/World_Bank_FPS_Bahrain_Fawri+_Case_Study.pdf) · [CA-3.3 conversion factors, Sep 2025 PDF](https://cbben.thomsonreuters.com/sites/default/files/net_file_store/Vol_1_CA_Part_2_FINAL.pdf) · [LM-11.3.8 outflow rates](https://cbben.thomsonreuters.com/entiresection/114765) · [LM-11.1 LCR scope](https://cbben.thomsonreuters.com/entiresection/114734) · [CBUAE C 15/2021, Art. 14](https://cbuae.thomsonreuters.com/node/1601) · [BNM FEP notices](https://www.bnm.gov.my/documents/20124/60360/Consolidated+Foreign+Exchange+Policy+Notices_Oct+2025.pdf) · [BNM MSB policy](https://www.bnm.gov.my/media/shxfwgxz/grmo_msb_pd.pdf) · [BNM merchant acquiring](https://www.bnm.gov.my/media/45jhunw1/pd_merchant_acquiring_services.pdf) · [China non-bank payment regulations](https://www.gov.cn/zhengce/zhengceku/202312/content_6920725.htm)

**Peers and market:** [Singapore digital bank results FY2025](https://fintechnews.sg/136072/digital-banking-news-singapore/singapore-digital-bank-profit-fy2025/) · [Green Link Digital Bank profit](https://fintechnews.sg/133935/digital-banking-news-singapore/green-link-digital-bank-profit/) · [Wio Bank FY2025](https://mena.entrepreneur.com/business-news/wio-bank-reports-aed-1-24-billion-revenue-up-55-in-2025) · [McKinsey transaction banking](https://www.mckinsey.com/industries/financial-services/our-insights/charting-a-path-to-increasing-transaction-banking-value-by-50-percent) · [BCG Global Payments 2026](https://www.bcg.com/publications/2026/global-payments-market-outlook-2030) · [McKinsey stablecoin payments](https://www.mckinsey.com/industries/financial-services/our-insights/stablecoins-in-payments-what-the-raw-transaction-numbers-miss) · [AIMA debanking survey](https://www.aima.org/compass/insights/digital-assets/the-debanking-dilemma.html) · [CBB stablecoin module](https://www.cbb.gov.bh/?p=93931) · [CBB open banking](https://www.cbb.gov.bh/media-center/cbb-launches-the-bahrain-open-banking-framework/) · [SWIFT ISO 20022 switch](https://www.swift.com/standards/iso-20022)

## Appendix: capability scores by bank (44 capabilities)

Scores 0–3 per the rubric in Scope and method; "?" = not verifiable from public sources. Domain averages in the heatmap exclude "?".

| Code | HSBC | JPM | Citi | SC | DBS | UOB | Maybank | SGB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 |
| A2 | ? | ? | 2 | ? | 2 | 3 | 2 | ? |
| A3 | 2 | ? | 2 | ? | ? | ? | 2 | 0 |
| A4 | 2 | ? | 2 | ? | 3 | 2 | 3 | 0 |
| B1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 |
| B2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 |
| B3 | 2 | 3 | 3 | ? | ? | ? | 1 | 1 |
| C1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 |
| C2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 |
| C3 | 2 | 3 | ? | ? | 3 | 2 | 1 | 0 |
| D1 | 2 | 2 | 3 | 2 | 3 | 2 | 2 | 0 |
| D2 | 3 | 3 | 3 | 2 | 3 | 3 | 2 | 2 |
| D3 | 2 | ? | ? | ? | 2 | 2 | 3 | 1 |
| D4 | 2 | ? | ? | ? | 2 | ? | ? | ? |
| D5 | 2 | 2 | 2 | ? | 2 | 2 | 1 | 2 |
| E1 | 2 | 3 | 2 | 2 | 3 | 2 | 2 | 2 |
| E2 | 2 | 2 | 2 | 2 | 3 | 2 | 2 | 0 |
| E3 | 2 | ? | ? | ? | ? | 2 | ? | 0 |
| E4 | 2 | ? | ? | 2 | 2 | 2 | 2 | 1 |
| F1 | 3 | 2 | 3 | 2 | 2 | 3 | 2 | ? |
| F2 | 2 | 3 | 2 | ? | ? | ? | 2 | 1 |
| F3 | 2 | 2 | 3 | ? | 2 | 2 | 1 | ? |
| G1 | 3 | 3 | 2 | 2 | 3 | 2 | 2 | 2 |
| G2 | 2 | ? | ? | ? | ? | ? | ? | ? |
| G3 | 2 | 2 | ? | ? | 2 | 1 | 1 | 0 |
| H1 | 3 | 2 | 2 | 3 | 2 | 2 | 2 | 0 |
| H2 | 3 | 2 | 2 | 2 | 2 | 3 | 3 | 0 |
| H3 | ? | 2 | 2 | 3 | 2 | 3 | 2 | 0 |
| H4 | 2 | 3 | 2 | 2 | 3 | 2 | ? | 0 |
| I1 | 2 | ? | 2 | ? | 3 | 2 | 3 | 0 |
| I2 | 2 | ? | ? | ? | ? | ? | ? | ? |
| I3 | ? | ? | ? | ? | 1 | 1 | 1 | 0 |
| J1 | 3 | 3 | 3 | 2 | 3 | 2 | 1 | 1 |
| J2 | 2 | 2 | 3 | 2 | 3 | 2 | 2 | 1 |
| J3 | 2 | ? | ? | ? | 2 | 3 | 1 | ? |
| J4 | ? | ? | ? | ? | 2 | 2 | ? | ? |
| K1 | 3 | 3 | 3 | 2 | 3 | 2 | 2 | 3 |
| K2 | 0 | 2 | 2 | 3 | 3 | 1 | 1 | 3 |
| K3 | 2 | 3 | 2 | 1 | 3 | ? | 2 | 1 |
| K4 | 3 | 2 | 2 | 3 | 3 | 3 | 3 | 0 |
| L1 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 1 |
| L2 | 2 | ? | 1 | 1 | 3 | 1 | 1 | 0 |
| L3 | 2 | 2 | 2 | ? | 3 | 3 | 2 | 1 |
| L4 | 2 | ? | ? | ? | ? | ? | ? | 1 |

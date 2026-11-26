# Platform Design First Principles — 7-Layer MECE Framework

Synthesized from China (阿里中台/TMF/COLA, 字节/B端配置化 practice) and US/EU
(Team Topologies, platform-as-a-product, Stripe, Shopify, Amazon API mandate,
Platform Revolution) best practice.

**Root definition**: a platform is a *stable core* that lets **N consumers**
deliver **M outcomes** cheaper/faster than building alone, through a
*self-serve contract*, while the variance lives at the edge.

Platform value equation (every layer below attacks one term):

```
Value = Σ(consumer cost/time saved) × adoption
      − (build + run cost) − coordination tax − abstraction-mismatch cost
```

The 7 layers are MECE across the lifecycle:
Why → Who → What → Contract → Operate → Adopt → Organize/Evolve.

---

## L1. WHY — Platform thesis (真问题 vs 伪复用)
- Is the repetition real? Count it: ≥3 consumers doing the same job, today.
- Rule of three: don't abstract before the 3rd real use case (字节题库中台:
  归纳多个业务定制需求 → 抽象共性).
- Cost-side vs value-side: 中台 mostly solved *cost* (reuse); it was
  over-hyped when used as a growth thesis.
- Counterfactual: what happens if we don't build it? Buy? Library instead of
  platform? A wiki page (Thinnest Viable Platform)?
- Red flags: "everyone will need it eventually"; platform defined by org chart
  not by job-to-be-done; no named first customer.

## L2. WHO — Consumers, sides & core interaction
- Name every side: internal BU / merchant / ISV / end-user / ops.
- Core interaction (Platform Revolution): participants + value unit + filter;
  platform must *pull, facilitate, match*.
- Network effects: same-side & cross-side, positive & negative; how you solve
  chicken-and-egg (single-side value first, subsidy, seed supply).
- Segment consumers by variance: who fits the golden path vs who needs
  extension vs who should NOT be on the platform.
- Red flags: "the users are all teams"; no persona for the developer/operator;
  negative network effects (spam, congestion) ignored.

## L3. WHAT — Capability boundary & abstraction (稳定内核, 灵活边缘)
- Domain model first (DDD / COLA): entities, invariants, state machines.
- Separate **invariant** (always same) from **variance** (differs per
  business). TMF: vertical (业务身份) × horizontal (能力) — conflicts between
  the two are the source of complexity.
- Variance mechanism ladder, cheapest first:
  1. Config (字段/规则/节点) — needs constraints + preview, else chaos
  2. Extension point / SPI keyed by business identity (TMF-SPI, COLA-SPI)
  3. Metadata / custom fields (Stripe `metadata`)
  4. UI extension / apps (Shopify, Stripe Apps)
  5. Fork / own service (explicit exit)
- Many "different" capabilities are one engine with different config
  (工单状态机, 审批流 = 节点编排 + 条件 + 权限).
- Thinnest Viable Platform: smallest thing that accelerates consumers.
- Red flags: platform encodes one BU's process (阿里中台 overfit to 电商交易,
  couldn't serve 闲鱼/外卖/视频); "configurable everything"; no boundary of
  what the platform will refuse to do.

## L4. CONTRACT — Interface & developer experience
- API/interface is the product (Bezos mandate: all capability exposed via
  service interfaces, no back doors).
- Consistency: new routes behave like old ones (Stripe).
- Progressive disclosure: simple default, advanced opt-in (Stripe packaging).
- Versioning & backward compat; layer new APIs over legacy for migration.
- Golden path, not golden cage: opinionated defaults with escape hatches.
- Self-service: docs, sandbox, onboarding; measure time-to-first-value.
- Red flags: integration needs a meeting; breaking changes without
  deprecation window; internal callers use private DB access.

## L5. OPERATE — Reliability, multi-tenancy, governance
- Tenant isolation & blast radius: one consumer can't break another.
- Quotas, rate limits, SLA/SLO per tier; observability per tenant.
- Security, permissions, data ownership & residency, audit.
- Extension safety: extensions can't break the core (Shopify Flow).
- Governance as *service*, not control (阿里 lesson: 中台应是"服务"角色,
  而非强管控).
- Red flags: shared fate across tenants; "we'll add permissions later";
  platform team is the bottleneck for every change.

## L6. ADOPT — Go-to-market & economics
- Adoption earned, not mandated (Microsoft/Netflix: word of mouth). If you
  do mandate (Amazon), you need the discipline + years to back it.
- Migration path: cost to switch, coexistence period, who pays.
- Pricing / chargeback / subsidy; don't price in a way that kills network
  effects.
- Metrics stack: adoption (% eligible consumers live), TTFV, % demand
  served self-serve without platform team, consumer cost saved, reliability,
  consumer NPS/CSAT. Avoid vanity (# APIs, # features).
- Red flags: success = "launched"; adoption KPI owned by nobody; consumers
  forced on before the platform is better than their current way.

## L7. ORGANIZE & EVOLVE — Team, roadmap, lifecycle
- Conway's law: platform shape mirrors org shape — design both.
- Team Topologies: platform team offers X-as-a-Service; collaboration mode
  only temporarily; stream-aligned teams keep autonomy; reduce cognitive load.
- Roadmap balance: platform capability vs one-off customer asks
  (rule: custom ask → is it variance for config/extension, or a new core?).
- Funding model: central vs BU-funded vs usage-based.
- Lifecycle: deprecation policy, when to 下沉 back into BU (阿里 2019+ 拆中台
  = 下沉到业务端, higher extensibility requirement), when to spin out
  externally (AWS).
- Red flags: platform PM has no product authority; roadmap = sum of loudest
  BU requests; no kill/sunset criteria.

---

## Banking / Fintech / BNPL overlay (to-client + to-internal)

A bank platform has two faces. Grill both, and grill the seam between them.

| | To-client (merchant / partner / ISV / end-user) | To-internal (BU / product / risk / ops / finance) |
|---|---|---|
| Example | Merchant BNPL checkout, Account Linking, open API, BaaS | 额度中心, 风控中台, product factory, ledger, collections |
| Primary risk | Partner integration cost, conduct risk, consent | Overfit to 1 product, risk/finance bypass, slow change |
| Adoption lever | Conversion uplift, TTFV, settlement speed | Time-to-launch new product, reuse of risk/limit |

Banking-specific first principles (each maps to a layer):

- **B1 Ledger is the source of truth (L3/L5).** Double-entry, immutable,
  per-end-customer balances, reconcilable to the bank's books daily.
  Synapse (Apr'24, ~USD 265M, >100k end-customers frozen): middleware held
  the authoritative ledger, sponsor bank saw only pooled FBO accounts → full
  reconciliation may be impossible. Ask: *who owns the ledger, and can the
  bank verify every customer balance without you?*
  Code refs: Apache Fineract (full core), Formance (Numscript ledger),
  TigerBeetle (financial txn DB), Blnk, Moov.
- **B2 Product factory = config, not code (L3).** Loan/BNPL product =
  parameters (tenor, fee, interest, grace, late fee, repayment schedule) +
  lifecycle state machine (apply → approve → disburse → repay → overdue →
  collect → write-off/restructure). Thought Machine Vault (product as smart
  contract), Mambu (composable, API-first). Ask: *can a new BNPL plan launch
  with zero core code change? What still needs code?*
- **B3 Shared decisioning, not shared everything (L3).** Typical 中台
  candidates in credit: identity/KYC, 额度 (limit), risk decision engine,
  pricing, ledger, collections. Each must serve ≥2 products (SPL, Card,
  Cash Advance, P2M) without encoding one product's rules.
- **B4 Compliance & risk are part of the contract (L4/L5).** Consent
  explicit, time-limited, revocable, reviewable (UK Open Banking). Audit
  trail per decision; model explainability; regulator visibility. Ask:
  *can you show a regulator why customer X got limit Y on date Z?*
- **B5 Blast radius = money (L5).** 单元化 / cell architecture (微众 DCN,
  网商 三地五中心多活). Idempotency on every money-moving call; exactly-once
  posting; partner A's bug never touches partner B's funds.
- **B6 Liability allocation is design, not legal afterthought (L6/L7).**
  BaaS consent orders (7 sponsor banks 2022–2025): who owns KYC, fraud,
  disputes, complaints, chargebacks — written into the platform contract.
- **B7 Reference model, not religion (L3).** BIAN service landscape
  (~322 service domains, MECE, no functional redundancy) as a checklist for
  boundaries — not a mandate to build 322 services.
- **B8 Modernize incrementally (L7).** No big bang core swap; strangler
  pattern; "you're only as fast as your slowest dependency" (core,
  payments, cards, onboarding, KYC).
- **B9 Standards make adoption, not usage (L6).** UK Open Banking built
  stable APIs at scale fast, but A2A payments still haven't displaced
  cards — API availability ≠ customer value. Ask: *what is the use case
  that makes a partner/customer actually switch?*

## China vs West — the commonality

| Dimension | China (中台 era) | US/EU (platform-as-product) | Converged first principle |
|---|---|---|---|
| Driver | Top-down, cost reuse, 大中台小前台 | Bottom-up adoption, DX, speed | Reuse only pays if consumers *choose* it |
| Abstraction | Big shared business middle layer | Thinnest viable platform | Stable core, variance at the edge |
| Variance | 业务身份 + 扩展点 (TMF/COLA SPI) | API + metadata + apps/extensions | Explicit extension mechanism > custom code in core |
| Governance | Strong control → reversed to "service" | Self-service + guardrails | Governance as a service, not a gate |
| Failure mode | Overfit to 1 BU (电商交易), slow org | Platform nobody uses, mandate without discipline | Abstraction mismatch + no product owner |

Sources: AWS IDP principles; platformengineering.org; Microsoft Learn platform
product mindset; Team Topologies (TVP, github.com/TeamTopologies); Stripe
"Payments APIs: the first 10 years"; Shopify/Stripe extensibility (Almaer);
Yegge platform rant; Platform Revolution (Parker/Van Alstyne/Choudary);
阿里 TMF2.0 / COLA (developer.aliyun.com, github alibaba/COLA); 界面/36kr
拆中台 coverage; woshipm B端配置化 articles.
Banking: BIAN Service Landscape (bian.org); Mambu composable banking;
Thought Machine Vault (Bain); Synapse collapse (Banking Dive, Accounting
Today, Consumer Federation); 微众 DCN (csdn), 网商 (aliyun); 蚂蚁花呗
"小红花" (界面, 新华社); UK Open Banking (CPI, Celent, Stripe); Apache
Fineract, Formance, TigerBeetle, Blnk.

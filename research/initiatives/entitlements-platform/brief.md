STATUS: draft · ready-for-Edward
Topic: banking
Stage 0 · Gate 0 ✅ approved 28 Dec 2026 (option 1, Standard run) · **outside-in only**, plus one internal meeting note held outside this public repo

# Frame: corporate authorisation and entitlements platform

Initiative #2 in the [SGB benchmark and roadmap report](../../SGB_corporate_banking_benchmark_roadmap.md) ("Corporate access controls"), the start of the critical path.

## 1. Ask and objective

**Ask as given:** run Product OS through the steps for an authorisation and entitlements platform. Edward's question: should it be managed as a standalone RBAC (role-based access control) service?

**Refined objective:** the CEO decides whether to fund one client entitlements service in wave 1 (0–6 months). It would hold who may see, start and approve what, on which accounts, up to which amounts, through which channel. Web, mobile, API and later builds would all call it. The basis for the decision: does it unblock the dependent builds on time, does it meet CBB rules, and does it cost less than the other ways to the same result.

- **Decider:** CEO. **Audience:** ExCo, plus the tech, ops and working teams who will build and run it.
- **ECBF:** *Better* (control and audit a client's treasury can trust) and *Faster* (a new user or API key goes live in minutes, and the builds that depend on it ship on time).
- **Metric gap, stated openly:** what the CEO is measured on is `[DATA NEEDED]`. This platform moves two proxies from the report: active corporate users per client (wave 1 target 2, wave 3 target 4) and the dates of #4 APIs and #11 AI assistant. It earns no fee by itself. Its case is unlock value plus risk avoided.
- **Level check:** ExCo needs the whole picture (why now, what it unlocks, the cost of slipping), not a feature list. The working team gets the same frame plus the segment × actor grid.

## 2. Problem statement draft (unproven)

*A corporate or exchange client's treasury team* needs to *let several people and systems act on the account, each only within agreed rights and amounts,* but *rights today sit as one "Authorised User" level with no maker, checker or approver roles (public terms),* because *entitlements were built for a single channel and a simple client.* Today they *`[ASSUMPTION]` share one login, or ask bank ops to change users by form and email,* which costs *`[DATA NEEDED]` hours per change and an audit gap.* No one solves it yet because *`[ASSUMPTION]` the rules live inside each channel, so every new channel (mobile, API) must copy them.*

Four tests it must pass: **real** (H-1, H-2) · **unsolved** (H-7) · **ours to solve** (H-3) · **easier / cheaper / better / faster** (H-9, H-10).

## 3. Audience, constraints, red lines, out of scope

- **Red lines:** none given by Edward (27 Dec 2026).
- **Constraints:** CBB is the binding regulator. Benchmark rules (MAS, US) are for comparison only. Bahrain rule files are not staged in Product OS, so every rule is checked on the page.
- **Out of scope:** bank staff identity and access management. It is a separate product, but bank staff actions on client rights must be logged in this platform (A-3). Also out: fraud scoring models, which belong to the security and anti-fraud team; this platform only feeds them events.
- **Levers we don't control:** client-side policies (who signs for the client), and CBB rule timing.

## 3b. Segment × actor grid

Rows are split by need. ✔ = in scope now · ◐ = later · – = not a user.

| Segment (need) | Decides (signs mandate) | Administers (client admin) | Does (maker) | Approves (checker, by amount) | Machine user (API, ERP, file) | Runs it back-stage (bank) |
| --- | --- | --- | --- | --- | --- | --- |
| SME: owner-run, 1–3 users | ✔ owner | ✔ owner | ✔ | ◐ often the owner | – | ✔ onboarding ops |
| Mid-market and family office: executive approves on a phone | ✔ CFO | ✔ | ✔ | ✔ | ◐ | ✔ |
| Large corporate: multi-entity treasury | ✔ treasurer | ✔ several, per entity | ✔ | ✔ multi-level | ✔ host-to-host, ERP | ✔ |
| Exchanges and payment firms: API-first, high volume, 24/7 | ✔ | ✔ | ✔ ops team | ✔ | ✔ main channel | ✔ plus compliance |

Every cell is `[ASSUMPTION]` until research. The split follows the report's segments and an internal scoping note (internal note, 23 Dec 2026, kept outside this repo).

## 4. Question tree

| ID | Hypothesis | Must be true | If yes | If no | Kill criterion | Lane |
| --- | --- | --- | --- | --- | --- | --- |
| **Q-A Do clients need it?** | | | | | | |
| H-1 | Corporate and exchange clients expect an approval matrix (at least 2 approval levels by amount, rights per account) before they move main flows | Benchmarks offer it as standard; our larger clients have more than one user | Matrix is release 1 | Simple maker-checker is enough; cut scope | Fewer than 4 of 7 benchmarks offer amount-banded approval | competitors, voc |
| H-2 | API and file users need the same rights as people (scoped keys: view, start, approve) | Benchmarks scope API credentials by entitlement | One rights model for people and machines | API keys are separate; #4 does not wait for #2 | Fewer than 3 of 7 benchmarks scope API keys by entitlement | competitors |
| **Q-B Is it required?** | | | | | | |
| H-3 | CBB rules set controls on customer authentication, dual control or audit trail that today's set-up does not meet | Rule text found on the page and mapped to gaps | Release 1 has a regulatory date | Case rests on client value alone | No CBB rule touches client authorisation or audit trail | regulatory |
| **Q-C How should it be built? (Edward's question)** | | | | | | |
| H-4 | One standalone entitlements service, called by every channel, beats rights kept inside each channel | At least 3 channels need the same rules within 18 months | Build it as a service | Extend the channel's own rights | Fewer than 3 consumers by month 18 | internal, competitors |
| H-5 | Roles alone are not enough: most rules a client admin sets need an attribute beyond the role (account, amount, currency, payee, channel) | Most benchmark admin rules are attribute-based | Roles plus attributes (role + policy) | Plain RBAC | Fewer than half of the benchmark admin rules need an attribute | competitors |
| H-6 | Client entitlements and bank staff access are separate products | No CBB rule or audit need forces one system | Keep separate; log staff actions here | One identity platform | CBB or audit requires a single system | regulatory |
| **Q-D Can we do it?** | | | | | | |
| H-7 | Today's platform already holds an authorisation matrix that can be pulled out into a service, not built new | Tech confirms a reusable matrix and workflow engine | Extract and extend | Build or buy new | Tech says the matrix cannot be called from outside its channel | internal (capped) |
| H-8 | Buying a policy engine and building the client-admin screens reaches release 1 sooner and costs less over 3 years than building it all | Vendor fits CBB outsourcing rules and our stack | Buy engine + build screens | Build | No vendor passes the CBB outsourcing and data-residency vetoes | economics (capped) |
| **Q-E Does it pay?** | | | | | | |
| H-9 | Most of its value is unlock value: #4 APIs, #11 AI assistant and mobile approvals cannot ship without it | Dependency confirmed; dependents' value exceeds platform cost | Fund in wave 1 | Fund later, behind a dependent | Dependents can ship safely without it | internal, economics |
| H-10 | Self-service rights changes remove bank ops work | Today's user-change requests are counted | Ops saving joins the case | No ops case | Fewer than `[DATA NEEDED]` requests a month | ops (capped) |

## 4a. Verdict table

Updated 28 Dec 2026 after stage 1 and the checker pass. A changed verdict is written old → new.

| ID | Statement | Test and pass mark | Verdict | Evidence (confidence) | So what | Supports |
| --- | --- | --- | --- | --- | --- | --- |
| H-1 | Clients expect an approval matrix | ≥ 4 of 7 benchmarks with amount-banded multi-level approval (our choice: majority). Behaviour: share of top clients with more than 1 user, D-1 | Not yet known (benchmark side holds provisionally at 4 of 7) | Citi, UOB read on page; DBS, HSBC search extracts; JPM no amount condition (competitors, checker; M). JPM 2020: "94% say entitlements are a major pain point", base not published (voc; L) | Table stakes if DBS and HSBC hold on page (cr7) | |
| H-2 | API users carry the same rights model | ≥ 3 of 7 benchmarks | Not yet known, leaning fail as worded | 2 of 7 put machine payments under people's approval (JPM host-to-host; HSBC, optional); 0 of 7 scope API keys to approve; 4 portals unread (competitors, checker; M) | Different shape: machines initiate, people approve under one matrix. #4 calls #2 | |
| H-3 | CBB requires controls we lack | ≥ 1 binding rule with an unmet control | Not yet known | OM-3.2.1 / 3.2.4 customer authentication, snippet only; no client dual-control rule found (regulatory, checker; L) | Until read: no "CBB requires" line. Case leads with client value | |
| H-4 | Standalone service beats per-channel | ≥ 3 consumers by month 18 | Holds (M) | Web, mobile approval, #4, #11 need the same rules; #9, #13, #15 depend on #4 (report via economics; M) | Answers Edward: standalone | |
| H-5 | Roles plus attributes, not plain RBAC | ≥ 50% of admin rule types need an attribute | Holds, on design logic (M) | 13 of 23 (57%); other cuts 44–57%; every money rule needs an attribute (competitors, checker; M) | Answers Edward: not plain RBAC | |
| H-6 | Client and staff access stay separate | No rule forces one system | Not yet known, leaning holds | Nothing seen requires one; MAS splits them (regulatory; L) | Keep scope tight | |
| H-7 | A reusable matrix exists today | Matrix callable by API | Not yet known (capped) | Internal context held outside this repo; reuse not checked | D-3 | |
| H-8 | Buy engine + build screens wins | Sooner and cheaper over 3 years | Not yet known (capped) | No engine does maker-checker; banking platforms do; all self-hostable (economics; M) | Approval matrix is our build in every option | |
| H-9 | Value is mostly unlock value | Dependents' value > platform cost | Not yet known | Dependencies confirmed; no money values (economics; M) | Price the dependents before gate 2 | |
| H-10 | Self-service cuts ops work | User-change volume counted | Not yet known (capped) | Work moves to the client; bank keeps mandates and admin set-up; new admin and lockout work; 24/7 need for exchanges (ops; M) | Ops case is speed and cover, not headcount | |

**Edward's question, after stage 1:** H-4 and H-5 hold (M). Earlier read, kept for the record: probably yes to a standalone service (H-4), but probably *not* plain RBAC (H-5). Corporate rights are role × account × amount × channel, and approvals are by amount band. The likely shape is roles plus attribute rules, with the approval matrix as its own part. Research will test both.

## 5. A/Q/D register

| ID | A/Q/D | Item | How to test | Kill criterion | Lane | Status |
| --- | --- | --- | --- | --- | --- | --- |
| A-1 | A | Clients today share logins or change users through bank ops | Ops lane; client interviews | Ops shows self-service already exists | ops | open |
| A-2 | A | The segment grid above holds | Lanes report per segment | A segment shows no need | all | open |
| A-3 | A | Bank staff identity management is out of scope; staff actions on client rights are in SC-1, with a second person and a log (changed at the stage 2 merge, compliance seat) | Edward confirms; CBB check | CBB requires one system | regulatory | changed 28 Dec 2026 |
| Q-1 | Q | Which file or format will the team present from to ExCo (deck, doc)? | Ask Edward | – | – | answered: doc (28 Dec 2026) |
| Q-2 | Q | Who in Tech can walk us through today's authorisation matrix and workflow engine? | Ask Edward | – | internal | open |
| Q-3 | Q | Which CBB modules bind client authentication and audit trail (cyber, operational risk, outsourcing)? | Read on the page | – | regulatory | open |
| D-1 | D | Count of clients with more than 1 user, by segment | Internal data | – | internal | needed (lifts cap on H-1) |
| D-2 | D | User and rights change requests a month, and hours per request | Ops tickets | – | ops | needed (lifts cap on H-10) |
| D-3 | D | Can today's matrix be called by API from other channels? | Tech walk-through | – | internal | needed (lifts cap on H-7) |
| D-4 | D | Build estimate in person-months, and vendor quotes | Tech + vendors | – | economics | needed (lifts cap on H-8) |
| D-5 | D | What the CEO is measured on this year | Edward | – | – | needed |

## 6. Research plan

- **Questions:** do clients need it and in what shape (H-1, H-2, H-5); what CBB requires (H-3, H-6); what we already have and what it costs (H-7, H-8, H-9, H-10).
- **Sources:** regulator text first (CBB on the page), then benchmark user guides and API docs, then vendor pages; client voice where public.
- **Lanes:** five lanes, no overlap; the checker takes 20% of the budget and checks each lane as it lands.

| Lane | Questions | Source tiers | Budget (searches) | Output |
| --- | --- | --- | --- | --- |
| competitors | H-1, H-2, H-5: admin tools, approval matrix, API scopes at 7 benchmarks | Bank user guides, API portals, product pages | 10 | `research/competitors.md` |
| regulatory | H-3, H-6: CBB rules on customer authentication, dual control, audit trail, outsourcing; MAS TRM for comparison | CBB Rulebook on the page, MAS | 6 | `research/regulatory.md` |
| voc | H-1: what treasurers and exchange ops say about rights and approvals | Public reviews, forums, app reviews | 4 (capped) | `research/voc.md` |
| economics | H-8, H-9: build vs buy ranges, policy-engine vendors, value of dependents | Vendor pages, analyst notes | 5 (capped) | `finance/economics-lane.md` |
| ops | H-10: back-stage processes the platform creates (user set-up, resets, mandate changes) | Benchmark help pages, ops patterns | 3 (capped) | `ops/ops-lane.md` |
| internal | H-4, H-7: Notion notes, report dependencies | Notion, report | orchestrator | internal note, outside repo |
| checker | Each lane as it lands, then one cross-lane pass | – | 7 | `reviews/checker.md` |

**Depth score**

| Factor | Score | Why |
| --- | --- | --- |
| Breadth (segments) | 2 | 4 segments, one product |
| Players | 2 | 7 benchmarks already scored, plus a few vendors |
| Geography | 1 | CBB binding; MAS and US for comparison only |
| **Total** | **5 → Standard** | |

**Scope:** S7 end to end · stops at `deliverables/delivery-plan.md` · gates 0, 2, 4, 5 · not run: nothing.

**What this run can conclude at this depth:** what clients expect, what CBB requires, and the right shape (Edward's question). **What it cannot, until D-1 to D-4 land:** how much to fund, and build vs buy.

## 7. Principles check (pre-research)

| PC | Result | Note |
| --- | --- | --- |
| PC1 Objective refined | Pass | One sentence, CEO, wave 1 funding |
| PC2 Questions earned | Pass | 3 questions at the gate |
| PC3 Hypotheses testable | Pass | Each has a pass mark and kill criterion |
| PC4 Failure before fix | Fix needed | Where clients drop today (login, set-up, approval) is unknown; D-2 and the ops lane cover it |
| PC5 Segments split | Pass | 4 segments × 6 actors |
| PC6 Money followed | Partial | Unlock value named; who pays is the bank. Dependents' value is `[DATA NEEDED]` |
| PC7 Numbers sourced | Pass | Every figure is from the report or the HSBC list; gaps marked |
| PC8 Growth with risk intact | Pass | It is a control build |
| PC9 Three vetoes | Pass, to recheck at gate 2 | Relevant (critical path); cannibalises nothing; team fit depends on D-4 |
| PC10 Controls better-aimed | Pending | CBB lane decides |
| PC11 Sources doubted | Pending | Checker lane reserved |
| PC12 Ops served | Pending | Ops lane; 3-5 line ops version at gate 4 |

## 8. Gate pack

**Approach options**

| Option | What it does | Time to gate 2 | Trade-off |
| --- | --- | --- | --- |
| **1. Standard run, as framed (recommended)** | 5 lanes in parallel. D-1 to D-4 go to Tech and Ops today, so the caps can lift before gate 2 | Fastest full answer | Cost and build vs buy stay `capped` if the D rows do not land |
| 2. Light | Competitors + CBB only. Answers Edward's RBAC question (H-4, H-5) and H-3 | Quickest answer to the design question | No case for the CEO yet |
| 3. Deep | Option 1 plus 5–8 client interviews across the 4 segments | Longest | Behaviour evidence for H-1, not only benchmarks |

**Three questions for Edward**

1. Who in Tech can answer D-3 and D-4: today's authorisation matrix, its workflow engine, and a build estimate? (Q-2)
2. What will the team present from to ExCo: a deck, or a doc? (Q-1)
3. Bank staff access: out of scope, as assumed in A-3?

## Knowledge used

| Looked for | Found, with source | Still open |
| --- | --- | --- |
| SGB's current access controls | Terms: "Authorised User", no maker/checker roles; Face ID / Touch ID, MFA (report, SGB today) | Internal set-up (D-3) |
| Benchmark standard | All 7 at B1 = 2; HSBC Admin Tools, 16 functions (report appendix; HSBC list, Aug 2026) | API scopes (H-2) |
| Dependencies | #4 and #11 need #2 (report roadmap) | Dates and value of dependents |
| CBB rules | Named, not read (report risk 1) | Q-3 |
| Internal context | One scoping note, 23 Dec 2026 (kept outside this public repo) | Tech walk-through |

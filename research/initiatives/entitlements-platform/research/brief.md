STATUS: draft · reviewed-by-checker · ready-for-Edward
Topic: banking · Stage 1 research · 28 Dec 2026 · outside-in only

# Research brief: corporate entitlements platform

**Answer first.** Build entitlements as one service, but not as plain role-based access (RBAC). Rules about *who* (roles, approver groups, dual admin) need only roles. Every rule about *money* (limits, amount bands, accounts, payees, channel) needs an attribute. Benchmarks keep the approval matrix as its own object, and send machine-initiated payments through people's approvals under the same matrix. Two things are not settled. CBB's rule text has not been read on the page, so no line may yet say "CBB requires". And cost and build vs buy wait on Tech's numbers (D-3, D-4).

Lanes:
- [competitors](competitors.md)
- [regulatory](regulatory.md)
- [voc](voc.md)
- [economics](../finance/economics-lane.md)
- [ops](../ops/ops-lane.md)

Checker: [reviews/checker.md](../reviews/checker.md).

## What we found, by question

### Q-A Do clients need it?

- **The approval matrix is standard at the benchmarks, provisionally.** Citi (up to 9 levels with amount ranges) and UOB (amount tiers × approver groups A–D) were read on the page. DBS and HSBC rest on search extracts. J.P. Morgan's entitlement guide shows rights per account but no amount condition. That makes 4 of 7, the pass mark exactly. If DBS or HSBC does not hold on the page, it falls to 3 (competitors; checker).
- **Clients find entitlements painful, but no public evidence shows matrix depth decides where they bank.** J.P. Morgan's Q4 2020 client interviews: "94% say entitlements are a major pain point" (base not published). App reviews: token failures at login or approval (n=5, 4 banks); approving "blind" without the amount on screen (n=2) (voc).
- **Machines start payments; people approve them.** J.P. Morgan host-to-host files are approved only by entitled users within their limits. HSBC API payments can be approved in HSBCnet, but this looks optional. No benchmark documents an API key scoped to approve (competitors; checker).

### Q-B Is it required?

- **CBB has customer authentication rules for e-banking, read only as snippets.** OM-3.2.1 ("authenticate the identity and authorisation of customers") and OM-3.2.4 ("strong customer authentication process for their e-banking activities"). OM-3.2.5 may let the CBB simplify strong authentication below set thresholds. Nothing seen requires dual control or maker-checker for clients, so **maker-checker is a client-value case, not a mandate,** on what we have (regulatory; checker).
- **Outsourcing and data rules bind a bought engine.** OM-2 outsourcing notice: 30 days prior approval, or 5 working days for cloud, per a third-party summary. Bahrain PDPL also applies to user data. Neither was read on the page (regulatory).
- **Gate 1 "pass CBB cyber review" has no pass standard** in anything found (regulatory).

### Q-C How should it be built? (Edward's question)

- **Standalone service.** At least 4 consumers are on the roadmap: web, mobile approval, #4 APIs and #11 AI assistant. #9, #13 and #15 depend on #4 in turn (economics, from the report).
- **Roles plus attributes.** 13 of 23 benchmark admin rule types need an attribute beyond the role. Other fair cuts give 44% to 57%, so the count alone decides nothing. The design logic decides it: every money rule is attribute-based (competitors; checker).
- **Client and staff access stay separate.** Nothing seen forces one system. MAS treats staff access (TRM ch. 9) and customer authentication (ch. 14) apart (regulatory). No public evidence was found on how banks control staff overrides of client rights (ops).

### Q-D Can we do it?

- **No policy engine does maker-checker.** OPA, Cedar, OpenFGA and the commercial engines decide "may this user do this". None runs an approval workflow. Corporate banking platforms (Backbase, Oracle OBDX, Finastra) do. So "buy engine + build screens" still means building the approval matrix. All options can be self-hosted, so none fails data residency (economics).
- **Today's set-up is unknown from outside** (H-7 capped; D-3).

### Q-E Does it pay?

- **Its value is unlock value, not yet priced.** Dependencies are confirmed. The report scores the dependents but gives them no money value, so break-even inputs are all `[DATA NEEDED]` (economics).
- **Self-service moves ops work; it does not remove it.** Five of 7 benchmarks let client admins change users, with a second admin approving. UOB uses forms. Mandate capture, signatories and admin set-up stay with the bank everywhere (DBS: about 7 working days by form). New work appears: admin onboarding and lockout recovery. Exchange clients need 24/7 emergency suspension; DBS BusinessCare runs weekdays 8.30am–8.30pm (ops).

## We thought X, we found Y, so Z

| We thought | We found | So |
| --- | --- | --- |
| CBB rules would set a regulatory date for maker-checker | Snippets show authentication rules, not client dual control | Lead the CEO case with client value and the unlock of #4 / #11, not "CBB requires" |
| Buying an engine would cover most of the build | No engine does approvals | Budget the approval matrix as our own build, whatever engine is chosen |
| Self-service would cut ops work | It moves work and adds admin onboarding and lockouts | Ops case is about speed and 24/7 cover, not headcount saved |
| API keys would carry their own rights | Benchmarks let machines initiate and people approve | #4 must call #2's matrix; no separate API permission scheme |

## Design consequences (input to the so-what)

1. One entitlements service with three parts:
   - roles (who);
   - policy rules on account, amount, currency, payee and channel (what and how much);
   - the approval matrix as its own object (amount bands × approver groups × order).
2. API and file payments are initiated by machine credentials and approved by named people under the same matrix.
3. Approval screens show amount, payee and currency. Approval avoids hardware tokens (voc pain and praise).
4. Dual admin, and self-service user changes with second-admin approval. The bank keeps mandates and admin set-up.
5. A 24/7 emergency suspend path for exchange clients, and logged, controlled staff overrides.

## Gaps and what removes them

| Gap | Blocks | Removed by |
| --- | --- | --- |
| CBB OM-3.2, OM-5.5 and OM-2 text unread (P0) | H-3, H-6, any "CBB requires" line | Paste-me round cr7, or SGB Compliance |
| DBS and HSBC matrix rows unread on page (P1) | H-1 at 4 of 7 | cr7 |
| API portals unread (JPM, SC, DBS, UOB) | H-2 | cr7 |
| Today's matrix and build estimate | H-7, H-8 | D-3, D-4 (data request) |
| Clients with more than 1 user; user-change volume | H-1 behaviour, H-10 | D-1, D-2 |
| Whether CBB lets a machine credential approve payments | Design point 2 | cr7, Compliance |

## Principles check (after research)

- PC7 numbers sourced: pass, every figure has a lane source.
- PC11 sources doubted: pass. Checker pass done, and four verdicts were changed by it.
- PC10: still pending CBB text.

STATUS: merged after council · ready-for-Edward (Gate 2)
Topic: banking · Stage 2 so-what · 28 Dec 2026 · outside-in only · **direction pack: money not yet priced**

# So what: corporate entitlements platform

Inputs:
- [brief.md](../brief.md) (verdict table, 28 Dec 2026)
- [research/brief.md](../research/brief.md)
- [reviews/checker.md](../reviews/checker.md)

Seats: [CEO](../reviews/seat-ceo.md) · [finance](../reviews/seat-finance.md) · [compliance](../reviews/seat-compliance.md) · [red team](../reviews/seat-red-team.md). Finance file: none yet; §6 is a funding rule with `[DATA NEEDED]` inputs.

## 1. Recommendation and attack line

**For the CEO, in one sentence:** agree the direction (one rights model for every client channel) and approve a bounded tranche 0. That means up to 6 weeks (proposed), internal Tech and Ops time only, and no vendor contract. Tranche 0 chooses how to build it and comes back with a cost.

**Attack line (phase 1):** *Corporate treasuries get rights per person, per account and per amount, approved on a phone. Teams stop sharing one login, and every action is tied to a named person.*

**Vision (judged separately):** one authority model that people, client systems and later an AI assistant all act within, across web, mobile and API, with 24/7 control for exchange clients.

- **REC-1. Build one rights model, not plain RBAC:** roles (who) + policy rules (account, amount, currency, payee, channel) + an approval matrix as its own object. Whether it ships as a separate service (O2, O3) or sits behind a callable boundary inside today's channel (O1) is decided in tranche 0 by consumer count and cost. Rests on H-5 (holds). H-4 holds narrowly; the consumers are listed in §4. H-1 is not yet known: the benchmark side holds at 4 of 7, provisionally.
- **REC-2. Machines may initiate; a named person approves,** under the same matrix. #4 calls the rights model; it gets no separate API permission scheme. Rests on H-2 (not yet known, leaning fail as worded, which is why the shape changed). OM-3.2 may require strong authentication on machine credentials too (cr7-1, cr7-11).
- **REC-3. Choose O1, O2 or O3 in tranche 0** from Tech's answers. Budget the approval matrix as our own build in every option. Rests on H-7 and H-8 (both not yet known, capped). No engine found does approvals (economics; M).
- **REC-4. Make the case on client value and on avoiding a second rights model.** Never say "CBB requires" until the text is read. Rests on H-3 (not yet known; CBB text unread).

**Lines this work must not cross** (from the compliance seat). Each would be 🔴:
- A vendor holds live client data outside Bahrain before CBB approval or notice under OM-2.
- A machine approves or releases a payment with no named person.

## 2. Diagnosis

**What we hear.**
- Clients find entitlements painful. J.P. Morgan's 2020 client interviews: "94% say entitlements are a major pain point", base not published (voc; Fact, L).
- Token failures (n=5) and approvals without the amount on screen (n=2) recur in app reviews (voc; Fact, L).

**What is missing.**
- SGB offers one "Authorised User" level, with no maker, checker or approver roles (public terms; Fact, M). All 7 benchmarks score B1 = 2; SGB scores 1 (report; Fact, M).
- How many SGB clients have more than one person acting on the account is `[DATA NEEDED]` (D-1).

**Primary reason** (Inference, M). Rights sit in one channel as one level.
- #4 can ship without a shared rights model in only two ways: build a second rights model for APIs, or let API payments run with no named approver.
- The second way crosses a line above. The first means every later channel (mobile approval, #11) copies rules again.
- The checker found HSBC API approval looks optional, so "#4 cannot ship at all" would overstate it.

**Secondary reasons.**
- (a) Money rules need attributes, so a role list will not stretch (H-5; M).
- (b) Today bank ops makes every change to client rights, so staff actions are the main control point until clients self-administer (compliance seat).

**Where it fails, by segment** (Assumption until D-1):

| Segment | Where it breaks today |
| --- | --- |
| SME | Rarely breaks: one owner |
| Mid-market | Breaks at approval: the executive is away from a desk |
| Large corporate | Breaks at set-up: many users, rights per account |
| Exchanges and payment firms | Breaks at the machine channel. No public evidence from exchanges yet (voc gap) |

**We thought / we found / this means.**
- We thought CBB would set a date. We found authentication rules in snippets and no client dual-control rule in any snippet (rule text unread). So the case rests on client value plus avoiding a second rights model.
- We thought an engine would cover the build. We found none does approvals. So the matrix is ours to build.

## 3. How it earns or saves

| Party | What it gets | Why it says yes |
| --- | --- | --- |
| Client treasury | Rights per person, account and amount; audit trail; no shared logins | Its own internal-control and audit needs (Inference) |
| Client maker and approver | Approve on a phone, seeing amount and payee | Removes the top app-review pains (voc; L). Token-free login only as far as OM-3.2.4 allows (cr7-1) |
| Client systems (API, ERP) | Start payments within agreed rights (phase 2) | Automation (#4) |
| SGB revenue | Report targets: share of payments by API or file 30% (wave 1) / 60% (wave 3); active users per client 2 → 4. These are targets, not effects of this build | Dependents' value `[DATA NEEDED]` |
| SGB ops | Routine user changes move to client admins | Net of new work (admin onboarding, lockouts, 24/7 suspension): `[DATA NEEDED]` (D-2) |
| SGB risk | Every action tied to a named person; staff changes checked and logged | Loss avoided `[DATA NEEDED]` |

## 4. Options

All options sit on one axis: where the rights logic lives, and who builds it.

| Option | Vetoes (relevant · no cannibalising · team we have) | Pros | Cons | Barriers | Resources |
| --- | --- | --- | --- | --- | --- |
| O0 Do nothing | ✗ relevant: B1 stays below all 7 benchmarks; #4 needs a second rights model or no approver | No spend | Blocks the safe path for #4 | – | – |
| **O1 Matrix inside today's channel, behind a callable boundary** | ✓ ✓ ✓ | Cheapest if few consumers | Rules copied if consumers grow | Kept if fewer than 3 consumers are live by month 18, or D-1 shows few multi-user clients | Channel team |
| **O2 Separate service, extending today's matrix** | ✓ ✓ ? (D-3) | Reuses what exists | Unknown until Tech confirms | D-3 | Tech + channel |
| **O3 Separate service, bought policy engine + our matrix and screens** | ✓ ✓ ? (D-4) | Proven rule engine; self-hostable | Matrix and screens still ours; OM-2 notice; personal data under PDPL | OM-2, PDPL | Tech + vendor |
| O4 Replace the channel layer with a banking platform (e.g. Backbase, Oracle OBDX, Finastra) | ✓ ✓ ✗ team: a channel replacement, far larger than #2 | Approvals built in | A programme, not a wave 1 build | Cost, time | Programme team |

**Consumers by wave (the H-4 test):**
- web (SC-1);
- mobile approval (SC-1, may share web's channel layer);
- #4 APIs and files (SC-2, months 6–18);
- #11 assistant (SC-3, likely after month 18).

That is 3 by month 18 if mobile counts apart from web, otherwise 2. This is why O1 stays in play.

## 5. Scope ladder, P0 and P1

| Rung | Scope | When | Ask | Signer |
| --- | --- | --- | --- | --- |
| SC-0 Tranche 0 | Tech spike on today's matrix (D-3); low/high build estimate for O1, O2, O3, plus months to release 1 and run cost (D-4); 2–3 vendor calls, no contract; cr7 CBB text; test whether #4 can ship safely on a simple per-credential limit | Up to 6 weeks (proposed) `[DATE NEEDED]` | Internal time only, people-days per team `[DATA NEEDED]`; no cash expected `[ASSUMPTION]`; owner `[OWNER NEEDED]` (Q-2) | CEO |
| SC-1 Phase 1 | Roles, account rights, per-user limits, approval matrix (amount bands × groups × order), dual admin, self-service user changes with second-admin approval, audit log; **bank-staff changes to client rights with a second person and a log**; web and mobile approval call it | Wave 1 (0–6 months) | Returns at gate 2b with a number | CEO |
| SC-2 Phase 2 | API and file payments through the matrix (#4), with machine credentials that initiate only; 24/7 emergency suspension; access review reports | Wave 2 (6–18 months) | – | – |
| SC-3 Phase 3 | Assistant authority model (#11); multi-entity rights (#3, #10); cards (#12) | Wave 2–3 | – | – |

D-1 and D-2 start now, outside tranche 0; they are counts, not builds.

**P0, each one could change invest, scale or stop:**
- **P0-1 Cost against the funding rule (§6).**
  - The chosen option's 3-year cost minus O1's 3-year cost fits the rule → fund SC-1 on O2 or O3.
  - If not → O1.
  - Time box: tranche 0.
- **P0-2 CBB rule text (cr7-1 to 4, 11).**
  - A rule with a date → set the date and add controls.
  - OM-3.2 covers API access → machine credentials need strong authentication too (changes SC-2).
  - No rule found → no date, but the design still meets OM-3.2 as Compliance reads it.
  - Time box: before SC-1 funding.
- **P0-3 Value of the dependents.**
  - Price #4 and #13 first: they carry the Gate 1 and Gate 2 targets. Then #9, #11 and #15.
  - If they cannot be priced in tranche 0, gate 2b decides on a **cost ceiling the CEO sets now**: fund SC-1 if the build is at most `[X]` person-months.
- **P0-4 Demand (D-1).**
  - If fewer than `[N]` clients, or less than `[y]%` of payment value, sit with clients who have more than one user → shrink to O1, or wait behind #4.
  - The CEO sets N and y.

**P1:**
- DBS and HSBC on the page (cr7-5, cr7-6). This decides whether H-1 holds at 4 of 7, which matters for the "table stakes" claim.
- Exchange evidence. There is none yet. Ask 2–3 exchange clients about rights and approvals during tranche 0.
- Personal data in the rights store under PDPL (purpose, retention, location) (compliance seat).
- 24/7 suspension cover for exchange clients (ops).

**Demoted:** fraud scoring (security team); check deposit; in-app messaging.

## 6. Funding rule (build-cost check, Light tier)

No finance file yet. The decision now is direction plus tranche 0 (J23).

**Rule (finance seat).** Fund SC-1 if:

> Σ over #4, #9, #11, #13, #15 of (value per month × months it ships earlier × chance it really slips without a shared rights model) + net ops saving (work moved − new admin and 24/7 work) + risk avoided **≥** 3-year cost of the chosen option − 3-year cost of O1.

- One currency, 3 years from SC-1 start, undiscounted unless Finance's template says otherwise `[ASSUMPTION]`.
- **The test the CEO sees:** break-even months = (cost gap − net ops − risk avoided) ÷ (monthly value × chance).
- **Every input is `[DATA NEEDED]`.**
- **What Tech must give, not one number:** low/high person-months for O1, O2 and O3; months to release 1; yearly run cost; and the SC-1 scope it priced.
- **Priced rungs:** none. Tranche 0 exists to price SC-1.

## 7. Seat verdicts

| Seat | Verdict | Conviction | Top finding | Fix applied |
| --- | --- | --- | --- | --- |
| ceo-seat | revise | H | Tranche 0 had no limit (P0); no demand stop or cost ceiling (P1) | Bounded tranche 0 in §1 and SC-0; P0-4 demand; cost ceiling in P0-3 |
| finance-fpa | revise | H | Break-even rule missing the alternative's cost, slip chance and net ops (P1); tranche 0 unsized (P1) | §6 replaced with the funding rule; Tech's inputs listed; D-1 and D-2 outside the ask |
| compliance-officer | revise, no 🔴 | M | Bank-staff changes to client rights left out of scope (P1); token-free promise before OM-3.2.4 is read; PDPL missing | Staff changes in SC-1 with a second person and a log; token-free made conditional; PDPL in O3 and P1; two 🔴 lines in §1; P0-2 branches fixed |
| red-team | revise | M | Unlock claim stated harder than the evidence (P0); standalone may be gold-plating (P0); attack line promised API and 24/7 to exchanges in phase 1 | §2 restated; REC-1 lets tranche 0 pick O1; consumer list by wave; phase 1 attack line split from the vision |

**Merge rulings:**
- A-3 changes. Bank-staff identity management stays out of scope, but **staff actions on client rights move into SC-1** (compliance seat). Cost if wrong: a small extra build in SC-1.
- The CEO seat demoted CBB text to P1, because it cannot turn the direction into a stop. It is kept as P0-2, because it could change SC-2 (machine authentication). Cost if wrong: one extra gate input.

## 8. Both branches and time boxes

| P0 | If yes | If no | Time box |
| --- | --- | --- | --- |
| P0-1 Cost fits the rule | SC-1 on O2 or O3 | O1 | Tranche 0 |
| P0-2 CBB rule found | Date + controls; SC-2 authentication | Meet OM-3.2 as read | Before SC-1 funding |
| P0-3 Dependents priced | Use the rule | Use the CEO's cost ceiling | Tranche 0 |
| P0-4 Demand above N or y | Proceed | O1, or wait behind #4 | Tranche 0 (D-1) |

## Open questions (for Edward at Gate 2)

1. Tranche 0 bounds: are 6 weeks, internal time only and no vendor contract right? Who owns it (Q-2)?
2. The CEO's cost ceiling `[X]` person-months, and demand thresholds N and y: set now, or in the CEO meeting?
3. Verdict and attack line: yours to write (§9).

## 9. Gate 2

Pick one and write the attack line in your own words:

| Option | What the CEO is asked | Recommended |
| --- | --- | --- |
| **A. Direction + bounded tranche 0** | Agree one rights model (roles + rules + matrix); approve up to 6 weeks of internal time to choose O1, O2 or O3 and price SC-1 | **Yes** |
| B. Fund SC-1 now on O2 or O3 | Commit the build before Tech's cost | No: P0-1 and P0-4 unknown |
| C. Wait | Do nothing until #4 is scoped | No: #4 then builds a second rights model, or runs with no approver |

## Sources

Lane files, checker and seat reviews in this folder, accessed 28 Dec 2026. See their numbered source lists.

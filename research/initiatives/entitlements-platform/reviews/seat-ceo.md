STATUS: reviewed-by-ceo-seat

SEAT: ceo-seat · ROUND: 1 · DRAFT: deliverables/so-what.md

VERDICT: revise        CONVICTION: H

ONE-SENTENCE ANSWER: Give Tech a few capped weeks to price one entitlements service that every channel shares, because the API and assistant builds cannot go live safely without it; decide on phase 1 at the next gate, once we have the cost.

ATTACK LINE: "For corporate and exchange treasuries, SGB gives one set of rights (who, which account, how much, which channel) that web, mobile and API all obey, 24/7 … where HSBC, for one, keeps almost all entitlement set-up on web" → proposed: "Your treasury team and your systems can act on your SGB account around the clock, each within the limits you set, with no shared logins and no forms to the bank." It is shorter, says what the client gets, and leans on SGB's 24/7 exchange and stablecoin clients rather than on a single comparison with HSBC.

## Thesis

The direction is right, and the page nearly carries it. A standalone service using roles plus rules, with the approval matrix as its own part, follows from evidence the draft states (H-4 and H-5 hold, at medium confidence). It is also the first item on the critical path for #4 APIs and #11 the assistant. That is a real reason to act, and it does not depend on CBB. The draft is also honest that money is not priced yet, and it asks only for tranche 0, which is the right thing to ask for. What stops a yes today is the ask itself. Tranche 0 has no time box, no limit on effort and no named Tech owner (§5 SC-0: "Weeks `[DATE NEEDED]`", "Small; room to set the number `[DATA NEEDED]`"; Open question 3). A CEO cannot sign an open-ended ask, even a small one. The second problem is the exit logic for the next gate. It can stop on cost, but not on demand, and the value side may still be unpriced when tranche 0 ends. Fix those two things and this page gets a yes to tranche 0. Everything else is polish.

## Findings

| # | Grade | Finding | Evidence | Fix (point edit) | Confidence |
| --- | --- | --- | --- | --- | --- |
| 1 | P0 | The tranche 0 ask has no limit. There is no time box, no cap on effort or spend, and no owner, so the CEO is asked to agree to an open-ended piece of work. This decides whether the answer today is yes or "come back to me". | §5 SC-0 row: "Weeks `[DATE NEEDED]`", "Small; room to set the number `[DATA NEEDED]`"; §8(a) "partly"; Open questions 1 and 3 | In the §1 one-sentence answer and the SC-0 row, state the bound even though money is not priced: "Tranche 0: up to [6] weeks, internal Tech and Ops time only (about [x] person-weeks), no vendor contract, owner [Tech lead name, Q-2]; we report back at gate 2 on [date]." If Edward cannot fill these in, write "CEO sets the cap: we propose ≤ 6 weeks and no external spend". | H |
| 2 | P1 | The exit logic has two holes. (a) Demand has no stop branch. If few SGB clients have more than one user (D-1), the case for phase 1 weakens a great deal, but no P0 says what happens then. (b) P0-1 and P0-3 assume tranche 0 can put a value on #4 and #11, yet the report has no money values for them. Gate 2 could arrive with a cost and nothing to set it against. | §5 P0-1 to P0-3 (no D-1 branch); §2 "How many such clients SGB has is `[DATA NEEDED]` (D-1)"; §6 "Dependents' value: no money values in the report" | Add P0-4: "D-1 demand. If fewer than [N] clients, or less than [y]% of payment value, sit with clients who have more than one user, shrink to O1 (maker-checker on web) or wait behind #4." Add to P0-3: "If #4 and #11 cannot be priced in tranche 0, gate 2 decides on a cost ceiling the CEO sets now: fund SC-1 if the build is ≤ [X] person-months." | H |
| 3 | P2 | The "why now" is implied but never stated. The page never says what a quarter of delay costs, such as #4 slipping by the same amount, so the urgency has to be inferred from §2. | §2 "Primary reason"; §5 has no slip statement; §6 lists "months of slip" as an input only | Add one line under the §1 sentence: "Every month tranche 0 waits, #4 APIs and the #11 assistant slip a month, because both need this service first (report roadmap)." | M |
| 4 | P2 | Targets are presented as results. "Lifts active users per client (2 → 4)" and the API-share figures of 30% and 60% are the report's targets, not effects this platform is shown to cause. | §3 SGB revenue row | Reword: "Supports the report's targets (active users per client 2 → 4; API or file share of payments 30% → 60%). How much of that comes from this platform is not yet known." | M |
| 5 | P2 | The lead piece of client evidence is weak. It is a rival's 2020 marketing figure with no published base, placed first in the diagnosis. | §2 "What we hear", first bullet (J.P. Morgan 94%, L) | Lead with the fact that holds: "SGB offers one Authorised User level; all 7 benchmarks offer more (Fact, M)". Move the 94% figure below it, labelled "rival survey, 2020, base not published". | H |
| 6 | P2 | The attack line promises "24/7" and API rights, but those arrive in phase 2, and 24/7 suspension cover is still an open P1. A CEO will ask what phase 1 actually delivers. | §1 attack line; §5 SC-2 (24/7 suspension, API); §5 P1 "24/7 suspension cover" | Keep the attack line as the vision. Add a phase 1 promise under it: "Phase 1: client admins set rights and approval limits themselves, and approvers sign on mobile, seeing amount and payee." | M |
| 7 | P3 | The page is dense with codes that slow a 20-minute read: H-4, cr7-11, D-3, #4, OM-2, J23. The §7 seat table and §8 self-check are process material, not CEO content. | §1 REC-1 to REC-4; §7; §8 | Keep the codes in one "evidence trail" column, or move them to an appendix. Move §7 and §8 to an annex for the CEO version. | H |

## Demoted

- CBB rule text unread (the draft's P0-2). Demoted to P1 for this decision. The draft already keeps the case off "CBB requires", and tranche 0 reads the text. A rule found there could only speed things up or adjust REC-2. It cannot turn the direction into a stop.
- Build vs buy undecided (O2 or O3). Not a finding. Tranche 0 exists to decide it, and the approval matrix is our own build in either case.
- Money not priced. Left out by design for a direction pack. Finding 2 covers the part that matters.
- Phase 1 size for a small team (SC-1 is broad for 0 to 6 months). Kept at P2 and not listed separately: D-3 and D-4 answer it, and O1 is already named as the fallback.

## Open questions (Edward only)

1. What cap on tranche 0 will you put in front of the CEO, in weeks, people and external spend? Who in Tech owns it?
2. If dependents cannot be priced by gate 2, will you ask the CEO now for a build-cost ceiling instead?

## Sources

- deliverables/so-what.md, §1 to §8 and open questions
- brief.md, §1, §4a and §5 (context)
- research/brief.md, answer first and gaps (context)
- product-os/agents/ceo-seat.md; product-os/skills/seats/SKILL.md

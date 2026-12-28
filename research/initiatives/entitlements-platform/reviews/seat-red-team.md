STATUS: reviewed-by-red-team

SEAT: red-team · ROUND: 1 · DRAFT: deliverables/so-what.md
VERDICT: revise        CONVICTION: M
WOULD IT WIN: win-with-fixes · biggest single change: make the decision "fund a capped tranche 0 to choose how much to build (in-channel, extend, or buy)", not "fund a standalone service", and put a ceiling on tranche 0.

## Rubric (scored against brief.md: CEO decides wave 1 funding; ExCo plus tech and ops teams)

| Dimension | Pass/Fail | Evidence |
| --- | --- | --- |
| Segments | Fail | Four segments shown, but all marked Assumption until D-1. The exchange segment, named in the attack line, has no evidence at all (voc P11 n=0; checker P2). SME is listed for a wholesale bank with no note on whether SGB has any |
| Value proposition | Pass | One clear promise (one set of rights that every channel obeys) and a party-by-party table in §3 |
| Go-to-market | Fail | The attack line promises API and 24/7 to exchange clients, but phase 1 is web and mobile only; API and 24/7 suspension are SC-2 (6–18 months) |
| Validation evidence | Fail | H-1 passes at 4 of 7, exactly the pass mark we chose, with only 2 read on the page (checker). VoC is n=5 and n=2. CBB text unread |
| Business case | Fail (acceptable at this stage if the ask is capped) | Break-even rule with every input `[DATA NEEDED]`. Fine for a direction pack, but the tranche 0 ask has no number either |
| Pilot and roadmap | Pass | Scope ladder SC-0 to SC-3 with signers and P0 branches |
| KPIs and north star | Fail | Only the report's proxies (API share 30% / 60%, users per client 2 → 4) appear in §3; no measure of success for the platform itself and no kill criterion stated for phase 1 |
| Risks and compliance | Pass | No "CBB requires" claim; CBB rule text is a named P0 with a branch |

## Attack points (what the room asks first)

| # | Audience question | Answered? where | Fix |
| --- | --- | --- | --- |
| 1 | "How much is tranche 0, and how long?" (CEO) | No. §5 SC-0 says "Small" and "Weeks `[DATE NEEDED]`"; Open question 1 | Put a ceiling in the ask before it goes to the CEO (person-weeks and weeks) |
| 2 | "We are a small wholesale bank. Why a standalone service and not just adding maker-checker where it lives?" (CEO, Tech) | Partly. §4 O1 says it "fails H-4", but H-4 passes only by counting web and mobile as two consumers and including #11, which is wave 2–3 | Keep O1 as a live option in tranche 0, not only a fallback; show the consumer count with dates |
| 3 | "Can't #4 APIs ship without this? HSBC lets API payments go without tokens." (Tech) | No. §2 says "#4 and #11 cannot ship safely without it" as Inference; the checker found HSBC portal approval for API payments looks optional | Restate the dependency honestly (see P0-1) |
| 4 | "Which exchange client asked for this?" (ExCo, Ops) | No. No exchange evidence in any lane | Drop exchanges from the attack line until 2–3 client calls are held, or label it as a hypothesis |
| 5 | "You say we have one Authorised User level, then talk about extending today's matrix. Which is it?" (Tech) | No. §2 vs §4 O2 | One line explaining the internal note (H-7, unverified) |

## Thesis

The direction is sound and honestly caveated, but the page asks the CEO to commit to a shape (a standalone service with policy rules and an amount-banded approval matrix) that the evidence has not yet earned, while the actual decision on the table is only a small, unpriced tranche 0. The room will attack the gap between those two. Three supports sit exactly at their pass marks or rest on inference: H-1 is 4 of 7 with 2 read on the page; H-4 reaches 3 consumers only by counting web and mobile separately and including a wave 2–3 assistant; and the "unlock" case (#4 cannot ship without #2) is contradicted by the one benchmark that lets API payments go through without portal approval. For a small CBB wholesale bank with an unknown number of multi-user clients (D-1), a standalone service reads as gold-plating unless the page shows the cheaper path was tested and lost. The attack line then promises exchange clients API and 24/7 control that phase 1 does not deliver, to a segment with zero evidence. None of this needs a new study: recast REC-1 as a tranche 0 choice that includes O1, cap the ask, and bring the attack line down to what phase 1 ships.

## Findings

| # | Grade | Finding | Evidence | Fix (point edit) | Confidence |
| --- | --- | --- | --- | --- | --- |
| 1 | P0 | The whole value case is "unlock value", and the unlock claim is stated harder than the evidence. If #4 can ship without #2, H-9 fails and the case falls back to unpriced client value | so-what §2 "Primary reason": "#4 and #11 cannot ship safely without it" (Inference, M). checker row 21 and P2: HSBC API payments go "without the need for… user-tokens"; portal approval "if you need to" looks optional. brief H-9 kill: "Dependents can ship safely without it" | §2: replace with "#4 can ship without it only by building a second rights model for APIs, or by letting API payments run with no named approver. #2 avoids both (Inference, M)." Add to P0-3: "Tranche 0 also tests H-9's kill: can #4 ship safely on a simple per-credential limit?" | H |
| 2 | P0 | "Standalone service" risks reading as gold-plating for a small bank, and H-4 passes only at the margin. Web and mobile approval may be one channel layer; #11 is SC-3 (wave 2–3), likely after month 18; that leaves 2–3 consumers against a pass mark of 3. The client base that needs it is unknown (D-1) | so-what REC-1, §4 O1 "fails H-4", §5 SC-3 timing; brief H-4 kill "Fewer than 3 consumers by month 18"; research/brief "at least 4 consumers… on the roadmap" | REC-1: change "Fund a standalone entitlements service" to "Fund tranche 0 to choose between O1 (in-channel, built behind a callable boundary), O2 and O3." §4 Kept: add O1 as kept, with the trigger "fewer than 3 consumers live by month 18, or D-1 shows few multi-user clients." Add one line under H-4 listing each consumer with its wave | M |
| 3 | P1 | The ask has no number and no end date. A CEO will not sign "small" | so-what §1 ("small first tranche"), §5 SC-0 "Small; room to set the number", "Weeks `[DATE NEEDED]`"; §8(a) "partly" | §5 SC-0 Ask: "Up to [N] person-weeks of Tech and [N] weeks elapsed; stop and report at that cap." Get N from Edward before sending; do not send with the placeholder | H |
| 4 | P1 | The attack line overpromises against phase 1 and leans on a segment with no evidence. It sells API and 24/7 to exchange treasuries; phase 1 is web and mobile; 24/7 suspension and API are SC-2. Exchange voice: n=0. The HSBC comparison rests on one feature list and invites "you, out-do HSBC?" | so-what §1 attack line; §5 SC-1 vs SC-2; voc P11 "No public user voice found"; checker P2 | Rewrite the attack line to what phase 1 ships: "For corporate treasuries, SGB lets each person act only within agreed rights and amounts, approved on a phone with the amount and payee on screen, with no shared logins." Move exchanges, API and 24/7 to a "phase 2 promise" line. Cut the HSBC clause, or move it to §2 as a benchmark note | H |
| 5 | P1 | REC-2 may make #4 unusable for exchanges. Forcing a named person to approve every API payment conflicts with high-volume, 24/7, straight-through flows, and the one benchmark with API payments makes approval optional. H-2 leans fail as worded; CBB view on machine approval unread | so-what REC-2; checker row 21, H-2 verdict; competitors.md line 85 already allows "an explicitly granted machine approval credential bounded by the same limits" | REC-2: add "The matrix may also grant a bounded machine-approval rule (for example, straight-through below an agreed amount), set and approved by two client admins." Mark it subject to cr7-11 | M |
| 6 | P1 | H-1 evidence is thin for a "table stakes" claim and for putting the amount-band matrix in phase 1. 4 of 7 equals the pass mark we chose ourselves ("our choice: majority"); only Citi (2012 guide) and UOB read on the page. VoC: no review asks for amount bands (n=0) | so-what REC-1, §5 SC-1 "approval matrix (amount bands × groups × order)"; brief H-1 row; checker P1 row 74; voc H-1 row | REC-1: write "4 of 7 benchmarks, 2 read on the page; pass mark met only if DBS and HSBC hold." SC-1: split into "maker-checker, account rights, per-user limits (release 1)" and "amount-band matrix (release 1 if DBS/HSBC hold and D-1 shows multi-user clients; else release 2)" | H |
| 7 | P1 | Dropped options miss the cheapest credible path for a small bank: turning on or buying the entitlements module of the current channel vendor (not a full replacement like O4). Also no "simple maker-checker only" scope option, which is the brief's own H-1 fail branch. O4 is dropped on team fit with no cost evidence | so-what §4 options table and Kept/Dropped; brief H-1 "If false: simple maker-checker is enough; cut scope" | §4: add row "O5 Use or buy the current channel vendor's entitlements module" with veto "? (D-3)". Add a note under Kept: "Scope fallback: maker-checker only, if H-1 fails." O4 Dropped: add "cost not checked" | M |
| 8 | P2 | VoC is overclaimed. "Removes the top two app-review pains" rests on n=5 (3 of 5 from 2019–2020) and n=2. The 94% figure has no base and is about banks' entitlement processes, not the matrix | so-what §2 "What we hear", §3 maker/approver row; checker rows 42, 44 and P2 | §3: "Removes the two pains seen most often in a small sample of app reviews (n=5, n=2; public, mostly other banks)." §2: add "about banks' entitlement processes" after the 94% quote | H |
| 9 | P2 | Internal contradiction the tech team will spot: SGB has "one Authorised User level, no maker, checker or approver roles", yet O2 is "extending today's matrix" | so-what §2 vs §4 O2; brief H-7 (internal note, unverified) | §4 O2: add "(an internal note says an authorisation matrix exists behind the channel; not yet seen, H-7, D-3)" | H |
| 10 | P2 | Phase 1 is dated "Wave 1 (0–6 months)" for a large scope before any estimate. Tech and ops will read it as a commitment | so-what §5 SC-1 | SC-1 When: "Wave 1 target from the report; not estimated until tranche 0" | H |
| 11 | P2 | The break-even rule compares against doing nothing. The honest comparison is against the cheapest option that also unblocks #4 (O1 or O5), and it omits run cost | so-what §6 Rule | §6: "Fund SC-1 if its 3-year cost (build plus run) minus the cost of the cheapest option that also unblocks #4 < value of the months saved + ops cost moved + loss avoided" | M |
| 12 | P3 | The vision line ("later an AI assistant") and the SME row invite the gold-plating read for this audience | so-what §1 last paragraph; §2 segment table | Move the AI assistant to the SC-3 row only; add "(if SGB serves any)" to SME | M |

DEMOTED:
- "All 7 benchmarks score B1 = 2" in §2 and the O0 veto: the checker says B1 is maker-checker, not amount bands. The draft uses it only for the maker-checker gap, which is fair. Kept as no finding.
- No business case model: demoted, because the brief allows a direction pack with a break-even rule (J23). The real issue is the uncapped ask (finding 3).
- Missing seat verdicts in §7: process, not audience-facing.

## Open questions

1. How many SGB clients have more than one user (D-1)? If it is a handful, finding 2 becomes decisive.
2. Does the current channel vendor sell an entitlements module (finding 7)?
3. What ceiling will Edward put on tranche 0 (finding 3)?

## Sources

- deliverables/so-what.md (all sections)
- brief.md (§1 objective and audience, hypotheses table, verdict table, D-rows)
- research/brief.md (answer first, H-1, H-2, standalone, ops lines)
- reviews/checker.md (summary, claim rows 19–66, findings P0–P3, verdict changes)
- research/voc.md (summary, P11, H-1 row); research/competitors.md (line 85, DBS row); ops/ops-lane.md (summary) — read for evidence checks only
- /home/user/product-os/product-os/agents/red-team.md; /home/user/product-os/product-os/skills/seats/SKILL.md

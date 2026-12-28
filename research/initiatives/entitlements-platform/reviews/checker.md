STATUS: reviewed-by-checker

# Checker review: five research lanes, entitlements platform

Checker · 28 Dec 2026 · Budget used: 7 (5 page fetches, 2 searches) · Public sources only · Lane files and brief not edited

## Verdict

The lanes are careful and mostly honest about what they could not open. Every claim I could re-open held up. Even so, the two verdicts the lanes call "Holds" rest on thinner ground than they say. **H-1 passes 4 of 7, but only 2 of those 4 (Citi, UOB) were read on the page.** DBS and HSBC rest on search extracts. J.P. Morgan's guide, which I re-read, gives no amount condition for approval rules. So H-1 should hold only provisionally, on the benchmark side, until one more bank is read on the page. **H-5's 57% depends on how the rule types are cut.** Two equally fair merges take it to 50% or 44%. The design conclusion (roles plus attribute rules) still stands, but on the logic of how limits work, not on the count. H-2 stays not yet known. Note that the lane widened the brief's test, and under the brief's own wording 0 of 7 banks were found to scope API keys. **No lane read any CBB rule text on the page (P0).** One fresh search confirms OM-3.2.4 exists (added Jan 2020) but not its conditions. It also turned up OM-3.2.5, which lets the CBB simplify strong authentication below set thresholds. There is one real contradiction across lanes: competitors counts UOB as client self-administered, but UOB's own page routes user and approval-setting changes through a form. Three lanes also use verdict words the brief does not define ("partly supported"). These should map back to Holds / Fails / Not yet known.

## Per-lane checks

Results: **confirmed** · **weaker than stated** · **wrong** · **could not check**. "Source #" is the lane's own number.

### Competitors (`research/competitors.md`)

| Lane | Claim | Source # | Check result | Note |
| --- | --- | --- | --- | --- |
| competitors | J.P. Morgan approval rules have "rule conditions", approval categories, a set number of approvers and rule priority. Amount as a condition is not quoted | 1 | **confirmed** | Re-read the PDF. "Approval rules and rule conditions… define the approval workflow". "Manage approval settings for required number of approvers". No amount band appears in any approval-rule line. The lane is right not to count JPM in the firm H-1 tally |
| competitors | J.P. Morgan H2H files are approved "subject to their stipulated File Limit and Transaction Limit" per TPA (file type + entity). Counted as a firm H-2 pass | 1 | **weaker than stated** | The quote is exact. But this is a *person's* right over files a machine delivered ("View Only… will not be entitled to Approve, Delete, Release or Upload"), not a scope on the machine credential. It passes only the lane's widened H-2 test, not the brief's "scope API credentials by entitlement" |
| competitors | HSBC: API payments "can still be approved through the platform using the same process" | 13 | **weaker than stated** | A fresh search shows the full sentence: "if you need to approve the payment requests through the platform you are still able to follow the same process". The same page says payments go from the ERP "without the need for… user-tokens". So portal approval looks *optional* for API payments, not enforced. It is still snippet only. It should not count as a firm H-2 pass |
| competitors | J.P. Morgan Access Mobile covers "payment approvals" and "respects a user's existing Access entitlements"; user-entitlement and approval-rule reports "for you to provide to your auditor" | 1 | **confirmed** | Quotes match the PDF word for word |
| competitors | UOB is client self-administered with dual admin control. It is counted among "six of 7 benchmarks [that] run two-admin control over user and rights changes" | 23 | **weaker than stated** | UOB SG Infinity page (re-read): existing users "apply for changes to user profiles and subscribed services" by form, including "Edit user details/profiles" and "Edit transaction approval settings" ("Apply now · Sample filled form"). The registration form may give admins some powers, but user and approval changes at UOB SG are bank-form changes. Ops lane says the same. Count is at most 5 of 7 |
| competitors | H-1 firm count 4 of 7 (Citi, UOB, DBS, HSBC) | 3, 4, 23, 21, 22, 9, 14 | **weaker than stated** | Citi (2012 guide) and UOB were read on the page. The UOB page also lists "Indicate transaction approval limits" for customised settings, which supports amount tiers. DBS (tiers in the CSA guide, HK example) and HSBC (signature-group limits) rest on search extracts. I could not re-open DBS (HTTP 403 this run). HSBC's "Set Up Authorisation Matrix" line does not by itself show amount bands. **On-page count: 2 of 7. With extracts: 4 of 7.** The pass mark is met only if both extract-based rows hold |
| competitors | H-5: 13 of 23 rule types are attribute-based = 57% | own table | **weaker than stated** | Arithmetic is right (rows 11–23 = 13; 13/23 = 56.5%). The sensitivity test only drops attribute rows. Other fair cuts: merge the three per-user limit rows (12, 13, 15) → 11/21 = 52%. Merge the four approval-condition rows (16–19, which are conditions inside one Citi flow-control object) → 10/20 = 50%, exactly on the line. Do both → 8/18 = 44%, **fails**. Rows 9 and 10 (credential management, report entitlement) are admin actions more than rules. Dropping them pushes the share up again. The count cannot decide H-5 either way |
| competitors | Brief's existing evidence: "All 7 benchmarks score B1 = 2" | report | **weaker than stated** (brief, not lane) | In the report, B1 means "entitlements and maker-checker". It does not mean amount-banded approval. It cannot support the H-1 pass mark. Standard Chartered and Maybank score 2 on B1, yet the lane found no amount bands at either |

### Regulatory (`research/regulatory.md`)

| Lane | Claim | Source # | Check result | Note |
| --- | --- | --- | --- | --- |
| regulatory | OM-3.2.4 requires "a strong customer authentication process for their e-banking activities" | 3 | **weaker than stated** | A fresh search confirms the rule exists and was added Jan 2020, but the listed conditions are cut off in every snippet. New find: **OM-3.2.5 lets the CBB simplify strong authentication below quantitative thresholds, case by case.** The lane does not mention this. It matters for SME and low-value flows. Still snippet only |
| regulatory | OM-3.2.1 "authenticate the identity and authorisation of customers" = "the entitlements check itself" | 3 | **weaker than stated** | The quote matches the snippet. Reading it as a duty to run a per-user entitlement check is the lane's interpretation. It may mean authorising the customer's instruction. Mark it as Inference until Compliance reads it |
| regulatory | July 2023 RM amendment added "secured customer authentication" rules | 7 | **could not check** | The search shows "OM-3.2 07/2023 Added a new Section on secured customer authentication requirements", but in the *Financing Companies* module (Vol 5). It may or may not be the Vol 1 change the lane cites. Compliance should say which |
| regulatory | OB-5 GR-6.3 (three elements) applies to retail licensees; SGB is wholesale | 4 | **confirmed** (scope point) | The search snippet says "for conventional retail bank licensees". The benchmark report confirms "SGB holds a wholesale licence" |
| regulatory | MAS TRM 14.2.10 treats corporate maker-checker as an alternative that needs a risk assessment; 9.1.3 logs end-user account management | 8 | **could not check** | Not re-opened (budget). The lane read it on the page. Low risk: it is benchmark only |

### Voice of customer (`research/voc.md`)

| Lane | Claim | Source # | Check result | Note |
| --- | --- | --- | --- | --- |
| voc | "94% say entitlements are a major pain point", J.P. Morgan Q4 2020; base not published | 8 | **confirmed** | Re-read the PDF. The figure sits under "Frustration with external bank inefficiencies". No base n or method is given. The topic "Update entitlements and signers efficiently" is also listed. The figure is about pain with *banks'* entitlement processes, which supports self-service admin (H-10) more than the approval matrix (H-1) |
| voc | Interview group: 70% of the retail group have revenue above $2B; 80% of the industrial group use more than 5 banks | 8 | **confirmed** | Matches the PDF header figures |
| voc | Token friction: 5 reviews across 4 banks | 2–6 | **could not check** | Not re-opened (budget). Quotes are given with dates. The count matches the listed quotes. Note that 3 of the 5 are from 2019–2020 |
| voc | H-1 behaviour pass = "3 or more independent sources" | own | **weaker than stated** | This pass mark is not in the brief. The brief's behaviour test for H-1 is the share of top clients with more than 1 user (D-1). The lane's row should feed H-1 as context, not as a separate verdict |
| voc | 72% of commercial clients manage multiple logins (Datos 2026, via Backbase) | 11 | **could not check** | The lane itself flags it as not verified. Keep it out of the ExCo pack |

### Economics (`finance/economics-lane.md`)

| Lane | Claim | Source # | Check result | Note |
| --- | --- | --- | --- | --- |
| economics | No policy engine (OPA, Cedar/AVP, OpenFGA, Okta FGA, Keycloak, PlainID, Axiomatics) models approval workflows; only banking platforms do | 1–22 | **could not check** | This claims an absence, based on search extracts. It is plausible, because engines answer yes/no questions. But "no public page found" is not "does not exist". Mark it as Inference (M), not Fact |
| economics | AVP price is USD 5 per million requests since 12 Jun 2025 | 1, 2 | **could not check** | Not re-opened (budget; the lane says AWS pages were blocked). It is the only priced figure in the lane. Re-read before gate 2 |
| economics | OpenFGA "CNCF incubating since Oct 2025" | 3 | **weaker than stated** | The lane's own source is dated 11 Nov 2025. The month does not match its citation. Fix to Nov 2025, or cite the vote date |
| economics | #4 and #11 depend on #2; #9, #13, #15 sit behind #4; the report gives scores, not money | report | **confirmed** | Matches the report roadmap. The report quote "if access controls (#2) or APIs (#4) slip…" is also in the brief |
| economics | Backbase models limits and approvals | 13–15 | **weaker than stated** | One of the three sources (15) is an unofficial GitHub fork. Rely on 13 only, which was read as an extract |

### Ops (`ops/ops-lane.md`)

| Lane | Claim | Source # | Check result | Note |
| --- | --- | --- | --- | --- |
| ops | UOB still routes user and approval changes through a maintenance form | 11 | **confirmed** | Re-read the UOB page: "Edit user details/profiles", "Edit transaction approval settings", "Request for additional tokens", by form |
| ops | DBS: administrators "can only be added by DBS", about 7 working days by form | 1 | **could not check** | DBS returned HTTP 403 this run. The competitors lane read the same page and quotes a related line about the 7-day form path. The two lanes agree on the timing |
| ops | Client admins at DBS, Citi, HSBC, SC and J.P. Morgan add, change and remove users under dual control | 1–9 | **weaker than stated** | DBS was read on the page (per competitors lane). Citi, HSBC, SC and JPM come from search results (ops sources 4–9 are all marked "search result"). The verdict cell says "H for DBS", which is fair, but the summary calls all of it "Fact" |
| ops | HSBC lost-device path (deactivate by the client admin) | 9 | **weaker than stated** | The source is Hang Seng Bank, not HSBC. Hang Seng is in the HSBC group but is not one of the 7 benchmarks. Label it as such |
| ops | J.P. Morgan H2H key rotation: one Key Administrator uploads, a second activates; "No email exchange" | 10 | **could not check** | Not re-opened (budget). Page marked as fetched by the lane |

## Cross-lane findings

| Grade | Finding | Fix |
| --- | --- | --- |
| **P0** | **No CBB rule was read on the page by any lane.** The brief requires every rule to be checked on the page. H-3 (the regulatory date) and the ExCo line on what CBB requires both rest on snippets and a Google Cloud summary. OM-3.2.5 (simplified authentication below thresholds) was missed | Get the Vol 1 OM-3.2, OM-5.5/Appendix C and OM-2.1 text from SGB Compliance, or paste it in (see list below). Until then, no ExCo sentence may start "CBB requires…" |
| **P1** | **Bank self-service contradiction.** Competitors counts UOB as self-administered ("six of 7" with two-admin control). Ops says UOB uses forms. The UOB page backs ops. There is also an unreconciled DBS detail: competitors says the client sets how many admins approve an admin change, while ops says admins "can only be added by DBS". Both may be true (bank adds an admin; admins approve each other's changes), but neither lane says so | Competitors: change "six of 7" to "5 of 7; UOB SG uses forms for user and approval changes". Ops and competitors: add one shared line on DBS, saying admin creation is a bank step and changes to user rights are client steps |
| **P1** | **H-1 passes only on extract-based rows.** On the page: Citi and UOB. DBS and HSBC are extracts. JPM has no amount condition in the text | Read the DBS CSA guide (or DBS HK form guide) and the HSBCnet gl_692 guide on the page. If either fails, H-1 drops to 3 of 7 and fails the pass mark |
| **P1** | **H-5 count is not robust** (44% to 57% depending on the cut) | Change the test basis. Instead of the share of rule types, use: "the 4 most common money rules (account access, per-user limit, daily limit, amount-band approval) need an attribute at 4 or more banks each". The lane's own table already shows this. That gives the same design answer on firmer ground |
| **P1** | **Pass marks and verdict words drifted.** Competitors widened H-2 ("or platform entitlements apply to API calls"). VoC invented an H-1 behaviour pass mark. Economics, voc and ops use "partly supported", which is not in the brief | Score H-2 against the brief's wording (credential scope), and report the widened reading as context. Map "partly supported" to Not yet known with a note on which half is proven |
| **P1** | **Machine approval credential: one lane suggests it, no lane checked it.** Competitors suggests an "explicitly granted machine approval credential" as a possible differentiator. Regulatory reads OM-3.2.4 as strong *customer* authentication. Whether a machine can approve under CBB rules was not checked by anyone | Add this to the Compliance questions: does OM-3.2 allow approval by a non-human credential, or must a named person approve? Until answered, design API credentials as initiate-only by default |
| **P2** | **Exchanges and payment firms: no evidence in any lane.** It is the API-first segment that drives H-2 and #4, yet voc found n=0, competitors' benchmarks are all universal banks, and ops only infers 24/7 needs | Before gate 2, read the API docs of one exchange-facing bank (the report names DBS and SC as banking licensed exchanges) and hold 2–3 SGB exchange-client calls on API keys and 24/7 approvals |
| **P2** | **Bank-staff overrides (A-3, OPS-P10, H-6): no public evidence anywhere.** Regulatory relies on MAS 9.2.1 by analogy | Keep A-3 open. Ask Compliance whether CBB OM-5.5 PAM covers staff actions on client rights |
| **P2** | **Brief cites B1 = 2 as H-1 evidence.** B1 is "entitlements and maker-checker", not amount bands | When the brief is next updated, drop the B1 line from the H-1 evidence, or relabel it as evidence for maker-checker only |
| **P2** | **94% figure is about bank processes, not the matrix.** VoC uses it under H-1 | Move it to H-10 and A-1 as support for self-service admin. Keep it as context under H-1 |
| **P2** | **HSBC API wording suggests approval is optional for API payments** ("if you need to approve… you are still able"). This argues against "machine initiates, people approve" being the enforced pattern | Competitors: restate as "HSBC lets clients keep portal approval for API payments". Read develop.hsbc.com treasury payment initiation docs |
| **P2** | **CBB outsourcing timing (OM-2) and residency for SaaS engines** are covered by a third-party summary only. Economics leans on it for H-8 | Same Compliance paste as P0. Also check whether AVP and Okta FGA run in a Middle East region |
| **P3** | Small sourcing slips: OpenFGA date; Hang Seng labelled as HSBC; unofficial Backbase GitHub fork used as a source; competitors source 2 unused; Citi guide is from 2012 | Fix the labels in the next draft. Show Citi's date next to every Citi claim |
| **P3** | VoC review dates are old (3 of 5 token pains are from 2019–2020) | Add a date range to the P1 row so readers see the age |

## Verdict changes

| ID | Lane proposed | Checker says | Why |
| --- | --- | --- | --- |
| H-1 | Holds (M) | **Holds, provisional (L–M), benchmark side only. Behaviour side not yet known (D-1)** | Only 2 of the 4 counted banks were read on the page. JPM has no amount condition. The brief's behaviour half (top clients with more than 1 user) is still open |
| H-1 (voc row) | Partly supported | **Not a separate verdict. Feeds H-1 as context** | Its pass mark is not in the brief |
| H-2 | Not yet known (2 of 7) | **Not yet known, leaning fail on the brief's wording (0 of 7 scope API keys; widened test: 1 firm, JPM files)** | The HSBC API approval looks optional, so it should not count as firm. JPM H2H shows a person's rights over files, not a credential scope. Four API portals are unread, so this cannot fail yet |
| H-3 | Not yet known; leaning pass | **No change.** Add: OM-3.2.5 allows simplified authentication below thresholds | OM-3.2.4 exists (confirmed by search) but its text is still unread |
| H-5 | Holds (narrowly) | **Holds on design logic (M). The 57% count is not decisive (L)** | Fair alternative cuts give 44%–57%. Every money rule (limits, bands, accounts, payees, channels) needs an attribute at several banks, and that carries the conclusion |
| H-6 | Not yet known; leaning pass | No change | Nothing new found |
| H-8 | Not yet known (capped) | No change | The 3-way option framing is sound. The "no engine models approvals" point is Inference, not Fact |
| H-9 | Partly supported | **Not yet known** (dependency: holds; value: unknown) | The brief needs both halves. "Partly supported" is not a brief verdict |
| H-10 | Partly supported (capped) | **Not yet known (capped)**. Direction: work moves to clients rather than disappearing | Same vocabulary point. UOB confirms not every benchmark offers self-service |

## Paste-me list: pages a human must read

Open each in a normal browser and paste back the answer (or the text) into this review or the lane file.

1. https://cbben.thomsonreuters.com/entiresection/115824. **Q:** Paste the full text of OM-3.2.1 to OM-3.2.5. Which conditions does OM-3.2.4 list (elements, when they apply)? Does it cover API or host-to-host access? What thresholds does OM-3.2.5 allow?
2. https://cbben.thomsonreuters.com/entiresection/116037. **Q:** Does OM-5.5 / Appendix C require MFA for *customers*, or only for staff and privileged users? Does it set log retention or session time-outs?
3. https://www.cbb.gov.bh/wp-content/uploads/2024/01/Vol-1_OM_2024.pdf. **Q:** In OM-2.1, what notice or prior approval applies to a cloud-hosted or cross-border authorisation service (the 30-day and 5-working-day figures)?
4. https://cbben.thomsonreuters.com/entiresection/115036. **Q:** Does GR-6.3 bind wholesale bank licensees, or only conventional retail bank licensees?
5. https://www.dbs.com.sg/sme/pdf/IDEAL-Customer-Self-Administration-Guide.pdf. **Q:** Does the authorisation policy set tiers by "From" and "To" amount, with authoriser groups and order per tier? Paste the screen text.
6. https://www.hsbcnet.com/client-transition/-/media/hsbcnet/support/qg/gl_692.pdf. **Q:** Do signature groups carry an authorisation amount limit, and can a payment require authorisers from more than one group by amount?
7. https://develop.hsbc.com/api-overview/treasury-payment-initiation. **Q:** Can a client require that API-initiated payments wait for approval in HSBCnet? Is that the default or optional? Are API credentials scoped (view / initiate / approve)?
8. The J.P. Morgan payments developer portal (developer.payments.jpmorgan.com). **Q:** Are API credentials scoped to specific functions or accounts, and do API payments go through Access approval rules?
9. https://www.dbs.com.sg/corporate/contact-us/add-and-manage-ideal-administrators. **Q:** Paste the exact lines on who may add an administrator, the "about 7 working days" form path, and how many admins must approve an admin change.
10. https://aws.amazon.com/verified-permissions/pricing/. **Q:** Is the single authorisation request price USD 5 per million? Which regions list Amazon Verified Permissions (any Middle East region)?

## Sources

All accessed 28 Dec 2026.

1. J.P. Morgan, *Access Entitlement Descriptions, Mapping and Options Guide*, last modified 21 Mar 2023. https://www.jpmorgan.com/content/dam/jpm/ts-change-readiness/documents/JPM-Access-Entitlement-Descriptions-Mapping-and-Options-Guide-updated.pdf (re-read on the page)
2. J.P. Morgan Commercial Banking, *Quarterly Insights Q4 2020*. https://www.jpmorgan.com/content/dam/jpm/commercial-banking/insights/corporate-treasury-consulting/804632-CCBSI-Quarterly-Insight-Q4_FINAL-ADA.pdf (re-read on the page)
3. UOB Singapore, *UOB Infinity*. https://www.uob.com.sg/business/digital/infinity/index.page (re-read on the page)
4. DBS Singapore, *IDEAL Customer Self Administration Guide*. https://www.dbs.com.sg/sme/pdf/IDEAL-Customer-Self-Administration-Guide.pdf (HTTP 403, not read)
5. DBS Singapore, *Add and manage IDEAL administrators*. https://www.dbs.com.sg/corporate/contact-us/add-and-manage-ideal-administrators (HTTP 403, not read)
6. Web search, "CBB Rulebook OM-3.2.4 strong customer authentication", result snippets from https://cbben.thomsonreuters.com/entiresection/115824 and related CBB Rulebook pages (snippet only)
7. Web search, "HSBC corporate treasury APIs approved through HSBCnet", result snippets from https://business.hsbc.com.au/en-au/campaigns/innovation-digital-transformation/corporate-and-treasury-apis (snippet only)
8. SGB corporate banking benchmark and roadmap report (this repo), B1 definition and scores, licence type. ../../../SGB_corporate_banking_benchmark_roadmap.md
9. The five lane files and brief.md in this initiative folder (read, not edited)

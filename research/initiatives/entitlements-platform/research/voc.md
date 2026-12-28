STATUS: draft

# Voice of customer: entitlements, approvals and limits (H-1, behaviour side)

Lane: voc · Run date: 28 Dec 2026 · Budget: about 8 searches plus about 18 fetches (slightly over the 6 asked; several hosts were blocked, see Sources) · Outside-in only, public sources

## Answer first

Public voice of corporate users does not show people asking for an approval matrix by name. They take it as given and complain about what sits around it (Inference). The pain that comes up most in app reviews is the security token or device at login and at approval: 5 reviews across 4 banks (HSBCnet, J.P. Morgan Access, Standard Chartered Straight2Bank, DBS IDEAL) (Fact, n=5). Next comes approving blind, where the approval screen does not show enough to check the payment (n=2), and approvals that break after an app update (n=2). On the admin side, one J.P. Morgan client-interview round says "94% say entitlements are a major pain point". The base size is not published, so treat it as a strong signal of unknown weight (Fact, n=[DATA NEEDED]). AFP's own report tells firms that "dual approvals… should" be in place. No public source we could reach gives the share of firms that actually use dual approval ([DATA NEEDED]). The things users praise are the phone replacing the hardware token and biometric approval (n=3). Proposed H-1 behaviour verdict: **Partly supported, low confidence.** Users treat multi-user approval and admin-set entitlements as normal, but the public evidence cannot show that they *require* amount-banded, 2-level approval before moving main flows. Only SGB client interviews and D-1 can show that. We found nothing at all for crypto exchanges or payment firms.

## Pain table

Actors: admin = client administrator · maker = enters payments · approver = checker · machine user = API, ERP, file · bank ops = bank back office.

| # | Pain | Segment it fits (SME / mid / large / exchange) | Actor who feels it | Evidence: quote or figure | n | Source # | Tag |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P1 | Token or security device friction at login and approval: carrying a dongle, token not in sync, switching between apps to copy codes, hard registration | mid, large (Inference: SME and exchanges likely too) | approver, maker | "I really can't see the point of this mobile app if you have to carry the dongle around with you to login" (HSBCnet, Feb 2019) · "The login is to complex with token only" (HSBCnet, Apr 2020) · "User has to toggle between Access and token app to enter token number manually" (J.P. Morgan Access, Nov, year not shown) · "Mobile Token not in sync and keeps hanging" (Straight2Bank, Sep 2024) · registering the "virtual dongle" needs "dual email, then phone otp" and then fails (DBS IDEAL, Feb 2019). J.P. Morgan also lists "Manage tokens across multiple banking partners" as a key client topic (no figure) | 5 reviews, 4 banks | 2, 3, 4, 5, 6, 8 | Fact |
| P2 | Entitlements are hard to administer: updating users, rights and signers | large (the interview group is large multinationals: 70% of the retail group above $2B revenue, 80% of the industrial group use more than 5 banks) | admin, bank ops | "94% say entitlements are a major pain point". Topic listed: "Update entitlements and signers efficiently" (J.P. Morgan client interviews, Q4 2020) | [DATA NEEDED]: base not published | 8 | Fact (figure); base unknown |
| P3 | Approving blind: the approval screen hides key details such as the value | mid, large | approver | "the payment authorising screen needs more at-a-glance information to make payments easier to check before approving" (HSBCnet, Oct 2021) · "ACH file authorisation does not show value of file for approval" (HSBCnet, Jul 2018) | 2 | 2, 7 | Fact |
| P4 | Approvals break after app updates or biometric changes | mid, large | approver | "ACH payment approvals no longer work properly on my iPhone" (HSBCnet, May 2023) · "The bank just upgrade the system, now I can't get in to make payment" (DBS IDEAL, Mar 2023). A search summary also reported an HSBCnet review about a forced update blocking an urgent approval while travelling; we did not see the exact words, so it is not counted | 2 (+1 not verified) | 6, 7, 12 | Fact (2) |
| P5 | Approving or seeing accounts while travelling | mid (executive approves on a phone), large | approver | "So when I am traveling I will end up only being able to see one set of accounts" (HSBCnet, Feb 2019) | 1 (anecdote) (+1 not verified, see P4) | 2, 12 | Fact, n=1 |
| P6 | Changing admins or entitlements needs a second admin or an internal ticket, which slows changes | large | admin | Treasury peer group: a central treasury team will "require dual admin to change user entitlements", with one-over-one approval for new set-ups requested through ServiceNow. Seen only as a search snippet; the page could not be fetched | 1 company (anecdote) | 11 | Fact, n=1; low confidence |
| P7 | Some changes still need the bank: client admins must call the bank to finish set-up | SME, mid | admin, bank ops | Bank help pages (not user voice): one US bank says admins adding users to Positive Pay or remote deposit "will need to contact Treasury Services to complete setup"; another says the bank "can also add, edit, and delete business users". Seen as search snippets | 0 user voices (2 bank pages) | 11 | Inference that users feel it |
| P8 | Too many logins across bank portals | large | maker, approver, admin | A vendor page cites Datos Insights (2026): "72% of commercial clients manage multiple logins". Secondhand; we could not open the vendor page or the study | [DATA NEEDED] | 11 | Fact as reported; not verified |
| P9 | Shared logins | all | admin | No public user voice found | [DATA NEEDED] | – | – |
| P10 | Limits too rigid, or limit changes too slow | all | admin, maker | No public user voice found | [DATA NEEDED] | – | – |
| P11 | Exchange and payment-firm ops: API keys, 24/7 approvals, machine users | exchange | machine user, approver | No public user voice found (Reddit and exchange-ops forums not reached within budget) | [DATA NEEDED] | – | – |

**What is missing (Inference):** no review in the sample complains about there being *no* approval matrix or *too few* approval levels. That fits the idea that the matrix is assumed to be there (table stakes). It is not proof, because people who leave reviews already have the feature.

## Praise table

| What users praise | Actor | Evidence | n | Source # | Tag |
| --- | --- | --- | --- | --- | --- |
| The phone replaces the hardware token, which makes onboarding remote staff easy | approver, admin | "Replacement of the fob is arguably the best feature and great for new wfh team members" (HSBCnet, Oct 2021) | 1 | 2 | Fact |
| Biometric login and approval | approver | "With the improved version with biometric recognition, capabilities and efficiency of the app increased 10 folds" (Straight2Bank, Jun 2021) · "The updated UK Business app is really good as it supports facial recognition" (HSBC, Feb 2019) | 2 | 2, 5 | Fact |
| High overall ratings for corporate apps | all | HSBCnet 4.7 (2.9k ratings, UK) · DBS IDEAL 4.7 (27k, SG) · Straight2Bank 4.5 (1.9k, SG) · CitiDirect 4.8 (485, SG) · J.P. Morgan Access 4.7 (118, US) · UOB Infinity 5.0 (1, SG) | ratings, not reviews | 2, 3, 4, 5, 6, 9, 10 | Fact. Inference: ratings are high even though the written pains are real, so token friction annoys users without making them leave |
| SGB's own app | – | 5.0 from 8 ratings. The 3 visible reviews praise fiat and crypto switching ("smooth and secure"). None mention business users, approvals or roles, and the store description lists no corporate features | 8 ratings, 3 reviews | 13 | Fact. Inference: the reviews look retail; there is no public corporate voice for SGB |

## Survey figures

| Figure | Base (n) | Year (data year) | Source # | Tag |
| --- | --- | --- | --- | --- |
| 65% of organisations were victims of attempted or actual payments fraud | 471 corporate practitioners | 2023 survey (2022 data) | 1 | Fact |
| 71% of companies were victims of payments fraud via email (BEC) | 471 | 2023 (2022) | 1 | Fact |
| Wires used in 45% of BEC attempts | 471 | 2023 (2022) | 1 | Fact |
| Beneficiary validation: 53% verbal, 17% rely on bank, 16% external service, 9% do not validate | 471 | 2023 (2022) | 1 | Fact |
| Nearly 80% turn to their banking partners for guidance after payments fraud | 471 | 2023 (2022) | 1 | Fact |
| AFP advice: "Dual approvals and proper payment backup/detail protocols should" be reviewed for ACH credits. This is a recommendation, not an adoption figure | 471 | 2023 (2022) | 1 | Fact |
| 76% of organisations had attempted or actual payments fraud | [DATA NEEDED] (AFP base not seen) | 2026 (2025) | 14 | Fact, from search summary of AFP page |
| **Share of firms using dual approval / maker-checker** | – | – | – | **[DATA NEEDED]**: not in the public AFP highlights we could read. The full AFP report costs $295 or needs membership; the AFP 2024 to 2026 highlight PDFs were blocked |
| 94% say entitlements are a major pain point | [DATA NEEDED] (J.P. Morgan deep-dive client interviews, large firms) | Q4 2020 | 8 | Fact; base unknown, and the data is 6 years old |
| 72% of commercial clients manage multiple logins | [DATA NEEDED] | Datos Insights 2026, cited by a vendor | 11 | Not verified |
| Banks (not corporates): dual control/approval is among the top 3 wire authentication methods, each used by more than 80% of FIs | [DATA NEEDED] (snippet cut off) | 2017 (2016) | 15 | Fact as seen in snippet; bank side, low confidence |

## Proposed verdict row: H-1, behaviour side only

| ID | Statement | Test | Proposed verdict | Evidence (confidence) | So what for SGB |
| --- | --- | --- | --- | --- | --- |
| H-1 (behaviour) | Corporate and exchange clients expect an approval matrix (at least 2 approval levels by amount, rights per account) before they move main flows | Public user voice shows that clients ask for or assume multi-level, amount-banded approval and per-account rights, and that missing it stops them adopting. Pass = 3 or more independent sources | **Partly supported** (behaviour); **not proven** for the "2 levels by amount band" and "before moving main flows" parts | Entitlement admin is a top pain for large corporates: 94%, base unknown (J.P. Morgan 2020; M on direction, L on size). Users assume admins entitle approvers ("Users must be entitled to mobile by their organization's Security Administrators", J.P. Morgan Access store page; H). AFP advises dual approval (n=471; H). Zero reviews ask for amount bands or say that missing approval levels made them leave (n=0). Adoption share of dual approval [DATA NEEDED]. Exchanges: nothing (n=0). **Overall: low** | Build maker-checker plus admin-set rights as table stakes. The amount-band matrix is likely needed for mid and large clients, but confirm it with D-1 and interviews before making it a release 1 gate. Spend design effort on the approval moment (token-free phone approval, full payment details) where users actually complain |

## So what for SGB

- **Approval matrix = table stakes, not the selling point (Inference).** No public user praises or asks for the matrix itself. They praise easy approval. SGB should ship it in release 1 for mid and large clients, but sell "approve safely from your phone in seconds".
- **Token-free mobile approval is the biggest experience win (Fact, n=5 pains + n=3 praise).** Use device binding plus biometrics so no separate token app or dongle is needed for approvals. This fits the executive who approves on a phone (mid-market) and SGB's existing Face ID / Touch ID.
- **Show the full payment at approval (Fact, n=2).** Amount, payee, account, file total, and new-beneficiary flag on the approval screen. This lowers fraud risk (AFP: 71% hit by BEC, n=471) and stops blind approvals.
- **Self-service admin with dual admin control (Inference from P2, P6, P7).** Large clients want to change entitlements themselves, under a second admin's approval, with no bank forms. That supports H-10 (ops savings) and A-1.
- **Do not break approvals on release (Fact, n=2).** Mobile approval must survive app updates and phone changes. Plan a fallback approver path (web, or a second approver) for when a phone fails.

## Open questions

- **Only SGB client interviews can answer:**
  - Do current SGB clients share one login today? How do they change users now (form, email, RM)? How long does a change take? (A-1, D-2)
  - Would a client hold back main flows without 2 amount-banded approval levels, or is simple maker-checker enough for SMEs? Answer per segment.
  - For exchanges and payment firms: do API keys need approval scopes (view, start, approve)? Do ops need 24/7 approvers? Who approves a key? (H-2, P11)
  - How often do approvers travel? Do they approve on the phone, and what do they do when the phone fails?
  - What limits do clients set (per user, per day, per payee, per currency, stablecoin vs fiat), and how often do they change them? (P10)
- **Data:** share of corporate firms using dual approval (full AFP report, $295 or membership). Base size behind J.P. Morgan's 94%. Datos Insights 2026 study method.
- **Sources blocked in this session** (they need network allowance to retry): afponline.org, truist.com, citigroup.com, play.google.com, connect.neugroup.com, kdpconsulting.ch, nomentia.com, backbase.com. Google Play reviews, the AFP 2024 to 2026 highlights and the NeuGroup article would add the most.
- Reddit and treasury forums (r/Accounting, r/FinancialCareers, crypto ops) were not reached within budget.

## Sources

Dates are publication or review dates where shown. All accessed 28 Dec 2026. Reviewer names are left out on purpose.

1. AFP, *2023 Payments Fraud and Control Survey Report: Key Highlights* (471 responses, Jan 2023 survey, 2022 data), hosted by J.P. Morgan: https://www.jpmorgan.com/content/dam/jpm/commercial-banking/insights/cybersecurity/download-payments-fraud-Survey-key-highlights-ada.pdf (2023)
2. HSBCnet Mobile, Apple App Store UK, reviews dated 10 Feb 2019 and 21 Oct 2021; 4.7 from 2.9k ratings: https://apps.apple.com/gb/app/hsbcnet-mobile/id887385854
3. HSBCnet Mobile, Apple App Store Netherlands (English), reviews dated 29 Jun 2022 and 3 Apr 2020; 4.5 from 57 ratings: https://apps.apple.com/nl/app/hsbcnet-mobile/id887385854?l=en-GB
4. J.P. Morgan Access, Apple App Store US, reviews "Nov 16" (year not shown) and 10 Apr 2024; 4.7 from 118 ratings: https://apps.apple.com/us/app/j-p-morgan-access/id1569795303
5. Straight2Bank (Standard Chartered), Apple App Store Singapore, reviews dated 15 Jun 2021 and 30 Sep 2024; 4.5 from 1.9k ratings: https://apps.apple.com/sg/app/straight2bank/id1169270682
6. DBS IDEAL Mobile, Apple App Store Singapore, reviews dated 1 Feb 2019 and 18 Mar 2023; 4.7 from 27k ratings: https://apps.apple.com/sg/app/dbs-ideal-mobile/id445770685
7. HSBCnet Mobile, Apple App Store Australia, reviews dated 18 Jul 2018 and 24 May 2023; 4.5 from 339 ratings: https://apps.apple.com/au/app/hsbcnet-mobile/id887385854
8. J.P. Morgan Commercial Banking, *Quarterly Insights Q4 2020* (deep-dive client interviews): https://www.jpmorgan.com/content/dam/jpm/commercial-banking/insights/corporate-treasury-consulting/804632-CCBSI-Quarterly-Insight-Q4_FINAL-ADA.pdf (2020)
9. CitiDirect, Apple App Store Singapore; 4.8 from 485 ratings, no relevant reviews: https://apps.apple.com/sg/app/citidirect/id1306057136
10. UOB Infinity, Apple App Store Singapore; 5.0 from 1 rating, no reviews: https://apps.apple.com/sg/app/uob-infinity/id1527530783
11. Web search result snippets (pages not fetchable in this session): NeuGroup, "Talking Shop: Changing a Bank Portal User Access Review Process", https://connect.neugroup.com/public/blogs/talking-shop-changing-a-bank-portal-user-access-review-process (date not seen) · American National Bank, admin help, https://resources.american.bank/anb-go-business/administration · Harborstone, business banking guide, https://www.harborstone.com/wph/workarea/wp-content/uploads/2025/02/BookletBBBanking-GuideHarborstone.pdf (2025) · Backbase citing Datos Insights, https://www.backbase.com/digital-banking/commercial-banking-renewal (2026)
12. HSBCnet Mobile, Apple App Store Australia: review about a forced update blocking an urgent approval while travelling, seen only as a search summary, not verbatim: https://apps.apple.com/au/app/hsbcnet-mobile/id887385854
13. Singapore Gulf Bank, Apple App Store Bahrain, reviews dated 10, 11 and 27 Sep 2025; 5.0 from 8 ratings: https://apps.apple.com/bh/app/singapore-gulf-bank/id6702016631
14. AFP, *2026 Payments Fraud and Control Survey Report* page (from search summary): https://www.financialprofessionals.org/publications-data-tools/reports/survey-research-economic-data/Details/payments-fraud (2026)
15. Federal Reserve Bank of Minneapolis, *2017 FI Payments Fraud Mitigation Report* (from search snippet): https://www.minneapolisfed.org/~/media/files/about/what-we-do/frb-mpls-2017-fi-pymts-fraud-mitigation-report.pdf (2017)

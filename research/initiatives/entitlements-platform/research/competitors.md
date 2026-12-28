STATUS: draft

# Competitors lane: approval matrix, machine-channel rights and rule types at 7 benchmarks

Lane: competitors · Hypotheses: H-1, H-2, H-5 · Accessed 28 Dec 2026 · Public sources only

## Answer first

The approval matrix is table stakes. At least 4 of 7 benchmarks (Citi, UOB, DBS, HSBC) document amount-banded, multi-level approval with approver groups, and J.P. Morgan very likely makes 5. So **H-1 holds** (M). Most rules a client admin can set carry an attribute beyond the role: 13 of 23 rule types (57%) need an account, amount, currency, payment type, payee, channel or time. So **H-5 holds**, but narrowly (M): the share drops to about 52% if two marginal rule types are dropped. **H-2 is not yet known.** Two benchmarks firmly put machine channels inside the people rights model (J.P. Morgan for host-to-host files, HSBC for API payments). That is one short of the pass mark. No benchmark publicly documents an API key scoped to view, initiate or approve. The common pattern is different: the machine channel *initiates*, and named people *approve* under the same matrix and limits in the portal. Several bank and API-portal hosts could not be opened from this session, so the API gap may be one of access, not of fact.

Method note: J.P. Morgan, Citi, UOB and DBS rows rest on bank documents read on the page. HSBC, Standard Chartered and Maybank rows rest mostly on search extracts of bank pages, because those hosts were blocked in this session. Search extracts carry confidence M at best; a page or guide not opened is marked as such.

## Per-bank table

Cell tags: F = Fact, I = Inference. Source numbers refer to the Sources list.

| Bank (platform) | Admin model | Roles offered | Account-level rights | Limit types | Approval matrix | Mobile approval | API / file credential scoping | Audit and entitlement reports |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **J.P. Morgan** (Access, H2H) | Client self-administers through Security Administrators in Access Manager. Every admin action (user, user group, account group, approval rule, limit, credential) has a separate "Approve" function, so dual admin is built in (F) [1] | No fixed role list. Function-level entitlements, bundled into user groups that can be cloned (F) [1] | Account groups; entitlements set per account and product (F) [1] | Payment limit, batch limit and daily limit per user; company default user limits; FX daily and individual limits; H2H file limit and transaction limit (F) [1] | Approval rules with "rule conditions", approval categories (approver groups), required number of approvers, rule priority (F) [1]. Amount as a rule condition not quoted in the text read (I, M) | Yes. Access Mobile covers "payment approvals" and "respects a user's existing Access entitlements" (F) [1] | Host-to-host files are approved and released by entitled users "subject to their stipulated File Limit and Transaction Limit", per file type and originating entity (TPA); uploader cannot approve own file (F) [1]. Developer-portal API key scopes: not found (host blocked) | "User entitlement reports and approval rules reports for you to provide to your auditor"; admin report templates; Global ACH audit log (F) [1] |
| **Citi** (CitiDirect BE, CitiConnect) | Client self-administers. "A minimum of two Security Managers are required", three advised (F) [5]. Dual approval is "already mandatory" for user profile or entitlement changes (F) [4] | Access profiles defining "functions and data"; authorisation level (1 to 9) held in the access profile (F) [3]. eBAM adds Security Officer, Corporate Secretary, Designated Authorizer, Request Initiator (F) [5] | Entitlements can be limited "to specific account numbers, payment methods, transaction types" (F) [3] | Transaction limits per user, set by Security Managers and "not monitored or validated by the Bank" (F) [5]. Amount ranges in flow controls (F) [3] | Flow controls: input criteria include "account, amount, creation method, payment currency, payment method, payment type and processing location"; output = levels, number of authorisers. "Up to nine levels of authorization, with up to nine authorizations at each level"; levels "required in ascending order" (F, guide dated 2012) [3]. 9 levels confirmed in 2018 article (F) [4] | Approver verifies "on an independent device (desktop, tablet or phone)" (F) [4]. Mobile processes set per access profile (F) [3] | CitiConnect: exchanged certificates at the client gateway; security is per connection, not per user (F) [5]. Flow controls can differ by "creation method" (F) [3], so file-created items can get their own approval flow (I, M) | Audit Log Summary and Detail, User Profile and Entitlements Report, Access Profile Detail, Logon Activity (F) [3] |
| **Standard Chartered** (Straight2Bank, S2B APIs) | Client self-administration. A group "can be set as single or dual controlled"; dual needs two different admins as maker and checker (F, search extract) [6] | Entitlements chosen from "profiles presented during onboarding" (F, search extract) [6]; Approver role (F, third-party mirror, L) [8] | not found | not found | "Multi-level authorisation matrix available"; approval requests emailed to approvers (F, search extract, M-L) [7]. Batch shows "Partially Signed" or "Fully Signed" by matrix (L, third-party mirror) [8]. Amount bands: not found | not found (an S2B mobile app exists; approval not confirmed) [7] | not found (host blocked) | not found |
| **HSBC** (HSBCnet, BIB HK, develop.hsbc.com) | Client self-administers through System Administrators. Profile is sole or dual control; under dual control, user and limit changes wait for a second admin (F, search extract) [9]. HK BIB: "Activate / Approve New User", "Create Secondary User" (F) [14] | System Administrator and end users with permissions; signature groups (F, search extract) [9][10] | Account permissions set before payments (F, search extract) [11]; account signature limits (F, search extract) [9] | Per-user authorisation limit by signature group; account signature limit; daily limits "for profiles or users" (F, search extract) [9][10] | Signature groups with authorisation limits; for more than one authoriser, sequence "set by a System Administrator or allowed in any order" (F, search extract) [9]. HK BIB "Set Up Authorisation Matrix" and "Change Daily Transaction Limit" (F) [14] | HK: "Modify & Authorise Payment" on both web and mobile; entitlement set-up web only (F) [14] | API payment requests "can still be approved through the platform using the same process" as non-API payments (F, search extract, M) [13]. Admin must grant end users entitlements to instruct third-party providers (F, search extract) [12]. Sandbox profiles simulate multi-authorisation (F, search extract) [15] | Activity Log (F) [14]; HSBC prompts admins to review users' access levels and daily limits (F, search extract) [10] |
| **DBS** (IDEAL, RAPID) | Customer Self Administration (CSA): "You should have at least two administrators"; client sets how many administrators must approve another admin's change. Without CSA, changes go through a bank form (about 7 working days) (F) [16] | Administrator, Enquiry, Transaction Maker, Transaction Authoriser; approval groups A to E (F) [16][17] | "Grant access to All or Specific accounts" (F) [17][20] | Amount tiers inside approval policy (F, search extract) [21]. Per-user transaction or daily limits: not found | Policy tiers by "From" and "To" amount, approval order and flow, authoriser groups per tier (F, search extract, M) [21]. HK example: 2 group A approvers up to 10,000; above that 2A + 1B in sequence (F, search extract, M) [22]. Approvers needed "can vary for different payment types" (F) [18] | Yes, in the IDEAL app with biometrics (F) [18]. CSA admin is desktop only (F) [17] | RAPID API scoping: not found. File exchange approval exists (title only, L) [21] | not found |
| **UOB** (Infinity, UOB APIs) | Company Administrator; admin approval "Dual Control" (two admins, default) or "Single Control" (F) [23]. Admin change approval routed to a second admin (F, search extract) [25] | Enquirer, Maker, Authoriser, Administrator, optional Verifier and Sender, Payroll Maker and Authoriser, FSCM roles, eFX Authorised Dealer; authoriser groups A to E (F) [23] | Per user "All Accounts" or "Specific Account(s)"; account mandates per account and per transaction class (payment, payroll, collection, trade) (F) [23] | Company "Transaction Approval Limit" tiers; per-authoriser "Daily Approval Limit"; bulk limit checked on total value or highest item (F) [23]. "Daily limit per signatory" (F, search extract) [24] | Amount tier × number of authorisers from groups, e.g. "1A and 1B, 2B and 1D"; optional "Sequential Approval"; maker > verifier > authoriser > sender (F) [23]. Foreign currency converted to SGD-equivalent (F) [23] | Access "via all platforms (desktop, tablet and mobile app)" (F) [23]; mobile approval as such not quoted (I, M) | Bulk files validated against approval limits (F) [23]. API key scoping: not found | not found |
| **Maybank** (Maybank2u Biz, M2E) | M2U Biz: up to 5 users, each holds "one type of access only" (F, search extract) [26]. M2E: user access set by bank form (F, search extract, L) [27]. Client self-admin: not found | Maker and Checker for bulk and transfer types (F, search extract) [26] | "Different levels of access to the account" (F, search extract, M) [26] | Bank-set caps, e.g. RM50,000 for third-party transfers (F, search extract) [28]. Client-set limits: not found | M2E: "workflow and user access matrix can be configured" (F, search extract, L; marketing page) [27]. Amount bands: not found | M2U Biz app: monetary transactions need "approval within the same day" (F, search extract, M) [28] | not found | not found |

## H-1 tally: amount-banded, multi-level approval

| Bank | Amount-banded and multi-level? | Confidence |
| --- | --- | --- |
| Citi | Yes: amount ranges, 9 levels, ascending order | H (2012 guide plus 2018 article) |
| UOB | Yes: amount tiers × authorisers from groups, sequential option | H |
| DBS | Yes: From/To tiers, groups per tier, order | M (search extracts of DBS guides; SG pages confirm groups and policies) |
| HSBC | Yes: signature groups with limits, sequence or any order; "Set Up Authorisation Matrix" | M |
| J.P. Morgan | Multi-level with rule conditions and approver categories; amount condition not quoted | M (I) |
| Standard Chartered | "Multi-level authorisation matrix"; amount bands not found | L |
| Maybank | Configurable matrix claimed for M2E; nothing on amount bands | L |

Firm count: 4 of 7. Likely count: 5 of 7.

## Rule-type classification (H-5)

One list of the rule types a client admin can set, seen across the 7 benchmarks. "Attribute-based" means the rule needs more than a role to evaluate: account, amount, currency, payment type, payee, channel, time or network location.

| # | Rule type | Seen at | Class | Attribute |
| --- | --- | --- | --- | --- |
| 1 | Assign a user a role or user type (enquirer, maker, authoriser, admin) | UOB, DBS, Citi, Maybank [23][16][3][26] | Role-only | – |
| 2 | Bundle entitlements into a user group or template, clone it | JPM, Citi [1][3] | Role-only | – |
| 3 | Product or service entitlement (payments, trade, FX, payroll) | JPM, DBS, UOB, Citi [1][16][23][3] | Role-only | – |
| 4 | Place a user in an approver group or level (A to E, level 1 to 9, approval category) | UOB, DBS, Citi, JPM, HSBC [23][17][3][1][9] | Role-only | – |
| 5 | Approval sequence: sequential or any order | UOB, HSBC, DBS, Citi [23][9][21][3] | Role-only | – |
| 6 | Single or dual control for transactions; self-approval allowed | DBS, UOB, Citi [19][23][3] | Role-only | – |
| 7 | Admin dual control; number of admins to approve an admin change | DBS, UOB, Citi, JPM, HSBC, SC [16][23][4][1][9][6] | Role-only | – |
| 8 | Optional verifier and sender steps | UOB [23] | Role-only | – |
| 9 | Credential and token management (assign, reset, unlock) | JPM, UOB, Citi [1][23][5] | Role-only | – |
| 10 | Report entitlement (which report formats a user sees) | JPM, Citi [1][3] | Role-only | – |
| 11 | Account access per user (all or specific accounts, account groups) | JPM, Citi, DBS, UOB, HSBC [1][3][17][23][11] | Attribute | account |
| 12 | Per-transaction limit per user | JPM, Citi, HSBC [1][5][9] | Attribute | amount |
| 13 | Daily limit per user or per approver | JPM, UOB, HSBC [1][23][10] | Attribute | amount, time |
| 14 | Batch, bulk or file limit | JPM, UOB [1][23] | Attribute | amount, channel |
| 15 | Company default user limit | JPM [1] | Attribute | amount |
| 16 | Approval rule by amount band (tier → number of approvers per group) | Citi, UOB, DBS, HSBC [3][23][21][9] | Attribute | amount |
| 17 | Approval rule by payment type, method or currency | Citi, DBS, UOB [3][18][23] | Attribute | payment type, currency |
| 18 | Approval rule or mandate by account | Citi, UOB, HSBC [3][23][9] | Attribute | account |
| 19 | Approval rule by creation method (free-format, template, file) | Citi [3] | Attribute | channel |
| 20 | Channel entitlement (mobile on or off; mobile processes) | JPM, Citi [1][3] | Attribute | channel |
| 21 | Payee library control (who may add or change payees; approval levels for libraries) | Citi [3][5] | Attribute | payee |
| 22 | File approve and release rights per file type and originating entity | JPM [1] | Attribute | channel, entity |
| 23 | IP filtering by location group | JPM [1] | Attribute | network location |

**Share: 13 of 23 rule types are attribute-based = 57%** (Fact for each listing; the cut into 23 types is our Inference). Sensitivity: drop the two most marginal types (15 and 23) and the share is 11 of 21 = 52%. Either way it clears the 50% pass mark, but not by much. Pattern (Inference): the rules about *who* (roles, groups, admin control) are role-only. Every rule about *money* (limits, approval bands, accounts, payees, channels) is attribute-based.

## Proposed verdict rows

| ID | Statement | Test and pass mark | Proposed verdict (Holds / Fails / Not yet known) | Evidence (confidence H/M/L) | So what for SGB |
| --- | --- | --- | --- | --- | --- |
| H-1 | Corporate clients expect an approval matrix with at least 2 levels by amount band and rights per account | Count benchmarks with amount-banded, multi-level approval; pass ≥ 4 of 7 | **Holds** | Citi: 9 levels, amount ranges [3][4] (H). UOB: amount tiers × authoriser groups, sequential option [23] (H). DBS: From/To tiers, groups, order [21][22] (M). HSBC: signature groups with limits, sequence or any order, "Set Up Authorisation Matrix" [9][14] (M). JPM likely a 5th [1] (M). Per-account rights at 5 of 7 [1][3][17][23][11] (H). Overall M | The matrix is release 1 and table stakes, not a differentiator. Plain maker-checker leaves SGB below every benchmark |
| H-2 | API and file users carry the same rights model as people | Benchmarks where API or file credentials are scoped to view, initiate or approve, or platform entitlements apply to API calls; pass ≥ 3 of 7 | **Not yet known** (2 firm of 7) | JPM: H2H files approved and released only by entitled users within file and transaction limits, per file type and entity [1] (H). HSBC: API payments approved in HSBCnet by the same process [13] (M). Citi: approval flows can vary by creation method [3] (I, M; not counted). No benchmark found that scopes an API key to approve. JPM developer portal, S2B APIs, DBS RAPID and UOB APIs not read (hosts blocked) | Do not wait for proof of scoped API keys. Design so API and file payments enter the same matrix and limits, with approval by named people or by a scoped machine credential. Reading 3 API portals closes this |
| H-5 | Roles alone are not enough; most admin rules need an attribute | Classify benchmark admin rule types; pass ≥ 50% need an attribute beyond the role | **Holds** (narrowly) | 13 of 23 rule types attribute-based = 57%; 52% on a stricter cut (this file, table above). Each type sourced to a bank document [1][3][9][17][23] (M overall: the cut into types is a judgement) | Plain RBAC fails. Model = roles for who, plus policy rules over account, amount, currency, payment type, payee and channel. Approval matrix is its own policy object |

## So what for SGB

- **Ship the matrix in release 1, as a policy object, not a role.** Every documented matrix has the same shape: amount tier → N approvers from named groups → sequential or any order, optionally per account and per payment type (Citi, UOB, DBS, HSBC). SGB can copy this shape; inventing a new one gains nothing (Inference).
- **Model limits as three separate things.** Benchmarks keep per-user transaction limits, per-user daily limits, and company approval tiers apart (JPM, UOB, HSBC). Folding them into one "limit" field will break the first time a client asks for a daily cap on one approver (Inference). Add currency conversion to a base currency for tiers; UOB already does this for SGD (Fact) [23]. SGB needs it for USD and for stablecoin.
- **Route API and file payments into the same matrix.** The proven pattern is "machine initiates, people approve within their limits" (JPM files, HSBC APIs). For API-first exchanges and payment firms, that means API credentials scoped to initiate only by default, with approval either in the portal or the mobile app, or by an explicitly granted machine approval credential bounded by the same limits (Inference). This lets #4 APIs ship on #2's rules instead of a second rights model.
- **Dual admin by default, configurable.** Six of 7 benchmarks run two-admin control over user and rights changes, and DBS lets the client set how many admins must approve (Fact) [16]. Make dual admin the default. Allow single control only with a recorded risk acceptance, as DBS and UOB do (Fact) [19][23].
- **Build the entitlement and approval-rule reports on day one.** JPM and Citi both ship user-entitlement and approval-rule reports "for your auditor" (Fact) [1][3]. They are cheap once rules are data, and they help with the CBB audit question in the regulatory lane (Inference).

## Open questions

- J.P. Morgan: does an Access approval rule condition accept amount bands? Read the "Complete Guide to Manager" (not opened). [DATA NEEDED]
- H-2: what do the J.P. Morgan payments developer portal, Standard Chartered S2B APIs, DBS RAPID and UOB API docs say about credential scope and approval of API-initiated payments? These hosts were blocked in this session; allowing them, or reading them in a browser, would settle H-2.
- HSBC, Standard Chartered and Maybank rows rest on search extracts. Re-read the HSBCnet signature-limit guide (gl_692), the S2B client self-admin page and the M2E feature page on the page before external use.
- Standard Chartered and Maybank: do they offer amount-banded tiers? Not found either way.
- Citi: the Security Manager Guide read is dated December 2012. Current CitiDirect BE screens may differ; the 2018 article confirms the 9-level model.
- Audit and entitlement reports at DBS, UOB, Standard Chartered and Maybank: not found.
- Does any benchmark let a machine credential *approve*? None found. If none does, SGB offering it to API-first clients would be a differentiator, and a risk the regulatory lane must clear.

## Sources

1. J.P. Morgan, *J.P. Morgan Access Entitlement Descriptions, Mapping and Options Guide*, last modified 21 Mar 2023. https://www.jpmorgan.com/content/dam/jpm/ts-change-readiness/documents/JPM-Access-Entitlement-Descriptions-Mapping-and-Options-Guide-updated.pdf (read on the page, accessed 28 Dec 2026)
2. (not used)
3. Citi Treasury and Trade Solutions, *CitiDirect BE Security Manager Guide*, Dec 2012. https://www.citibank.com/tts/sa/cybersecurity-toolkit/assets/docs/best-practices/CDBE_Security_Manager.pdf (read on the page, accessed 28 Dec 2026)
4. Citi Treasury and Trade Solutions, *Why Dual Approval Matters*, 03/2018. https://www.citibank.com/tts/sa/cybersecurity-toolkit/assets/docs/best-practices/Dual_Approval_Fraud_Article.pdf (read on the page, accessed 28 Dec 2026)
5. Citi, *Security Procedures* (Kazakhstan, English), undated. https://www.citibank.com/icg/sa/emea/kazakhstan/english/assets/docs/Security_Procedures_ENG.pdf (read on the page, accessed 28 Dec 2026)
6. Standard Chartered, *Straight2Bank Client Self Administration*. https://www.sc.com/s2b/support/client-self-admin.html (search extract only; page returned 404 on fetch, accessed 28 Dec 2026)
7. Standard Chartered, *Straight2Bank support: Payments*. https://sc.com/s2b/support/payments.html (search extract only; host blocked, accessed 28 Dec 2026)
8. *Straight2Bank Approver User Guide*, third-party mirror. https://manualzz.com/doc/o/cf985/straight2bank-approver-user-guide-purpose (search extract only, L, accessed 28 Dec 2026)
9. HSBC, *HSBCnet: maintain signature limits* quick guide (gl_692), c. Mar 2021. https://www.hsbcnet.com/client-transition/-/media/hsbcnet/support/qg/gl_692.pdf (search extract only; host blocked, accessed 28 Dec 2026)
10. HSBC US, *System Administrators: we're making it easier for you to manage your transaction authorisers*, Mar 2021; and *reminder to review your HSBCnet users' access levels*, 2021. https://connect-content.us.hsbc.com/hsbc_pcm/onetime/2021/March/21_sig_auth_limit_changes.html · https://connect-content.us.hsbc.com/hsbc_pcm/onetime/2021/July/21_ut_review_useraccess.html (search extracts only, accessed 28 Dec 2026)
11. HSBC, *HSBCnet: Getting started*. https://www.hsbcnet.com/hsbcnet-getting-started (search extract only, accessed 28 Dec 2026)
12. HSBC Mauritius, *e-Channels application form: add System Administrator*. https://www.business.hsbc.co.mu/-/media/library/markets/mauritius/pdf/e-channels-application-form-add-system-administrator.pdf (search extract only, accessed 28 Dec 2026)
13. HSBC Australia, *Corporate and treasury APIs*. https://business.hsbc.com.au/en-au/campaigns/innovation-digital-transformation/corporate-and-treasury-apis (search extract only; host blocked, accessed 28 Dec 2026)
14. HSBC Hong Kong, *HSBC CMB Digital Solution feature list*, Aug 2026 edition, as read in the benchmark report (`research/SGB_corporate_banking_benchmark_roadmap.md`, read 27 Dec 2026). https://www.online-banking.business.hsbc.com.hk/portalserver/hsbc/content/commercial/online/gbb/userguide/HSBC_CMB_Digital_Solution_feature%20list_EN.pdf
15. HSBC Developer Portal, *Open Banking Sandbox Customer Test Profiles*. https://develop.hsbc.com/node/770 (search extract only, accessed 28 Dec 2026)
16. DBS Singapore, *Add and manage IDEAL administrators*. https://www.dbs.com.sg/corporate/contact-us/add-and-manage-ideal-administrators (read on the page, accessed 28 Dec 2026)
17. DBS Singapore, *Create and manage IDEAL approval groups*. https://www.dbs.com.sg/corporate/contact-us/create-and-manage-ideal-approval-groups (read on the page, accessed 28 Dec 2026)
18. DBS Singapore, *Approve local or overseas payments*. https://www.dbs.com.sg/sme/contact-us.page/approve-local-or-overseas-payments (read on the page, accessed 28 Dec 2026)
19. DBS Singapore, *Apply for single control (self-approval) in IDEAL*. https://www.dbs.com.sg/corporate/contact-us/apply-for-single-control-self-approval-in-ideal (read on the page, accessed 28 Dec 2026)
20. DBS Singapore, *Update IDEAL user's services, roles and contact information*. https://www.dbs.com.sg/corporate/contact-us/update-ideal-users-services-roles-and-contact-information (read on the page, accessed 28 Dec 2026)
21. DBS Singapore, *IDEAL Customer Self Administration Guide*. https://www.dbs.com.sg/sme/pdf/IDEAL-Customer-Self-Administration-Guide.pdf (search extract only; file too large to fetch, accessed 28 Dec 2026)
22. DBS Hong Kong, *DBS IDEAL Online IDEAL Maintenance Form User Guide*. https://dbs.com.hk/sme/IDEAL/DBS_IDEAL_Online_IDEAL_Maintenance_Form_User_Guide_EN.pdf (search extract only; host blocked, accessed 28 Dec 2026)
23. UOB Singapore, *UOB Infinity registration form (customised, full)*, PDF modified 5 Nov 2026. https://www.uob.com.sg/assets/web-resources/business/pdf/registration-customise-full.pdf (read on the page, accessed 28 Dec 2026)
24. UOB Singapore, *UOB Infinity: Cash Management*. https://www.uob.com.sg/corporate/infinity/cash-management.html (search extract only, accessed 28 Dec 2026)
25. UOB Malaysia, *Infinity user management guide*. https://www.uob.com.my/infinity/pdf/guides/infinity-user-management.pdf (search extract only; host blocked, accessed 28 Dec 2026)
26. Maybank Malaysia, *Maybank2u Biz* product page. https://www.maybank2u.com.my/maybank2u/malaysia/en/business/payment_solutions/maybank2u_biz/maybank2u_biz.page (search extract only; page returned 503, accessed 28 Dec 2026)
27. Maybank Indonesia, *Fitur M2E*. https://www.maybank.co.id/en/Business/transaction-banking/cash-management/business-channels/maybank2e/fitur-m2e (search extract only; host blocked; marketing page, L, accessed 28 Dec 2026)
28. Maybank Malaysia, *M2U Biz app FAQ*. https://www.maybank2u.com.my/iwov-resources/pdf/personal/digital_banking/m2ubiz-app_faq.pdf (search extract only, accessed 28 Dec 2026)

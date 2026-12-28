STATUS: draft

# Ops lane: back-stage processes and H-10

Lane: ops (capped) · Hypothesis: H-10 · Prefix: OPS-P · Date: 28 Dec 2026 · Outside-in only, public sources

## Answer first

The benchmarks support the direction of H-10 but not its size. At DBS, Citi, HSBC, Standard Chartered and J.P. Morgan, the client's own administrators can add, change, suspend and remove users. They can also unlock users or devices and, at DBS, change limits and the authorisation policy, all under dual control between two client admins (Fact, sources 1-9). The bank keeps the gatekeeper steps: capturing the mandate and signatories, adding or changing an administrator ("can only be added by DBS", about 7 working days by form), and turning on features such as online key renewal (Fact, 1, 2, 10). UOB still routes user and approval changes through a maintenance form (Fact, 11). So self-service *moves* the high-volume, low-risk changes from bank ops to the client admin. It does not *remove* ops work. It also adds new work: admin set-up, lockout recovery when only one admin is left, support for the admins, and access review reports (Inference). Whether the saving is worth counting depends on today's monthly change volume at SGB, which no public source shows (D-2, [DATA NEEDED]). **Proposed verdict: partly supported, capped.** Exchange clients run 24/7, so emergency suspension and lockout recovery need 24/7 cover. Ordinary changes can stay in business hours once client admins hold them (Inference).

## Process table

Who acts: CA = client admin · CU = client user · BO = bank ops · BS = bank security · CO = compliance.

| OPS-Pn | Process | Default path | Exception path | Cadence | Who acts | Self-service at benchmarks? (which, source #) | Ops load driver |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OPS-P1 | Capture mandate, board resolution, authorised signatories | Client signs a set-up or maintenance form, plus a board resolution and signatory list. BO checks it against KYB and loads it (Inference from forms, 2, 12, 13) | Signatory change mid-relationship. Wet-ink supporting documents are posted (DBS, Fact, 2) | At onboarding, then on each change of signatory or mandate | Client signatories; BO; CO for KYB | **No.** It is a bank form at every benchmark checked: DBS maintenance form (2), SC set-up and maintenance form signed by approving signatories (12, 13) | New clients a month; mandate changes a month; document defects |
| OPS-P2 | Set up first client admin (single or dual) | Client nominates admins on a form. Bank creates them. DBS: "can only be added by DBS", about 7 working days (Fact, 1, 2) | Client picks single admin (SC offers "Single Administrator" or "Dual Control", Fact, 13). With a single admin, maker and checker are one person (SC, Fact, 4) | At onboarding, then on each admin change | Client signatories; BO | **No.** DBS (1, 2), SC (13). DBS advises "at least two administrators" (Fact, 1) | Admin adds and changes a month; share of clients on single admin |
| OPS-P3 | Add, change, remove users and their rights per account | CA starts the change and a second CA approves it. No bank step (Fact: DBS 2, 3; Citi 6; HSBC 8) | Client without self-admin uses a bank form (DBS non-CSA path, 3; UOB maintenance form, 11) | Ongoing; volume per client [DATA NEEDED] | CA (two); BO only on the form path | **Yes** at DBS (2, 3), Citi (6), HSBC (8, 16), SC (4), J.P. Morgan (5). **No** at UOB (11). Maybank not checked | User changes per client a month; share of clients on self-service vs form |
| OPS-P4 | Issue, replace, reset security devices or soft tokens; unlock users | CA assigns the device or token and unlocks users. User resets own PIN online (Fact: DBS "unlock security devices", 2; HSBC online PIN reset, 9; SC unlock, 4; J.P. Morgan token assigned at user set-up, 5) | Lost device: user tells CA, who deactivates it (Hang Seng, HSBC group, 9). New device: DBS blocks high-risk payments for 12 hours after token set-up (Fact, search result, 3). Security-question lockout goes to a separate reset process (HSBC, 9) | Ongoing, peaks after go-live and device changes | CU; CA (dual where set, 9); BO or helpdesk when the CA is the one locked out (Inference) | **Mostly yes** at DBS (2), HSBC (9), SC (4), Citi (mobile token change needs a second Security Manager to authorise, 7). Physical token stock and dispatch is bank-side (Inference) | Lockouts and resets a month; admin self-lockouts; hardware token stock |
| OPS-P5 | Change limits and the approval matrix | DBS: CA can "manage your company's authorisation policy, change limits" online (Fact, 2). HSBC lists "Set Up Authorisation Matrix" and "Change Daily Transaction Limit" as admin tools (Fact, brief/HSBC list) | DBS authorisation policy changes by form take about 7 working days (Fact, 1). UOB: "Edit transaction approval settings" by form (Fact, 11). Rises above the bank's mandate cap may need signatories (Inference) | Rare per client: at set-up and at reorganisations [DATA NEEDED] | CA (dual); client signatories when above mandate; BO on form path | **Split.** Self-service at DBS (2) and HSBC (brief); form at UOB (11) and DBS form path (1) | Matrix changes a month; changes that breach the mandate cap |
| OPS-P6 | API credential issue, rotation, revocation | J.P. Morgan host-to-host: one Key Administrator uploads the replacement key and a second activates it; expiry alerts in Access; "No email exchange" (Fact, 10) | Online key renewal must first be enrolled via the Relationship Team (Fact, 10). Revocation is not described publicly (gap) | Issue at onboarding; rotation per key expiry [DATA NEEDED]; revocation on leaver or compromise | CA (Key Admins, two); BO to enrol; BS on compromise (Inference) | **Yes for rotation** at J.P. Morgan (10). Other benchmarks not checked in this lane (competitors lane, H-2) | Keys per client; rotation cycle; revocations |
| OPS-P7 | Dormant-user review and periodic access review | Citi runs a daily Inactive User Inquiry for users with no login in 60 days (Fact, search result, 14). HSBC sends System Administrators reminders to review users' access levels (Fact, search result, 15) | Bank disables dormant users itself: no public evidence found (gap) | Daily report (Citi); recurring reminders (HSBC, cadence not stated) | CA reviews; bank sends reports or reminders; CO sets the policy (Inference) | **Yes**, the client does the review at Citi (14) and HSBC (15). No benchmark shows a bank-run recertification | Reports produced; follow-up on clients that do not respond |
| OPS-P8 | Offboarding when a client employee leaves | CA suspends or deletes the user, and a second CA approves (Fact: DBS, 3). Citi lists "de-activate users when an employee leaves" (Fact, 17) | Leaver is the only admin, or the leaver is a signatory: needs a bank form signed by signatories (DBS non-CSA path, 3) | Per leaver [DATA NEEDED] | CA (two); BO when admin or signatory leaves | **Yes** for users (DBS 3, Citi 17, HSBC 16). **No** for admins and signatories (DBS 1) | Leavers a month; admin and signatory leavers |
| OPS-P9 | Emergency suspension (suspected compromise) | CA suspends the user; a second CA approves (DBS, 3). Organisation-wide suspension at HSBC: "contact your HSBC representative" (Fact, search result, 16) | Client cannot reach a second admin, or both admins are compromised: bank must act. DBS gives no emergency path; BusinessCare is Mon-Fri 8.30am-8.30pm, scam reporting 24/7 (Fact, 3). SC: "contact us immediately" via security@sc.com (Fact, 18) | Rare, urgent [DATA NEEDED] | CA; BS; BO; CO if fraud is suspected | **Partly.** User-level yes (DBS 3, Citi 6). Whole-client suspension is a bank action (HSBC 16) | Incidents a year; out-of-hours calls; time to suspend |
| OPS-P10 | Bank staff override on a client's rights | No public benchmark evidence on how staff overrides are controlled or logged (gap). The brief's A-3 says staff actions on client rights must be logged in this platform | Override on an instruction outside the client's own admins, such as a court order or a fraud freeze (Inference) | Rare [DATA NEEDED] | BO (maker); BS or a second BO (checker); CO reviews the log (Inference) | **Not applicable.** Bank-only process; regulatory lane to check CBB rules (H-3, H-6) | Overrides a month; log reviews |

## Capacity drivers

Count these at SGB before any ops saving joins the case:

- New client onboardings a month, by segment [DATA NEEDED]
- Mandate and signatory changes a month [DATA NEEDED]
- Admin adds, changes and removals a month [DATA NEEDED]
- User adds, changes and removals per client a month, by segment [DATA NEEDED]
- Contact-detail changes a month that need an ID copy and a video call (today's path, SGB FAQ via report) [DATA NEEDED]
- Bank ops minutes per change today, from request to done [DATA NEEDED]
- Lockouts and device or token resets a month [DATA NEEDED]
- Limit and approval matrix changes a month [DATA NEEDED]
- API keys live per client, and how often they rotate [DATA NEEDED]
- Leavers a month, and how many are admins or signatories [DATA NEEDED]
- Suspected compromise incidents a year, and how many fall out of hours [DATA NEEDED]
- Share of client requests that arrive outside Bahrain business hours, by segment [DATA NEEDED]

## Proposed verdict row

| ID | Statement | Test | Proposed verdict | Evidence (confidence) | So what for SGB |
| --- | --- | --- | --- | --- | --- |
| H-10 | Self-service rights changes remove bank ops work | Benchmarks: which processes the client admin does alone. SGB: user-change requests a month and minutes per request (D-2), against the kill criterion | **Partly supported (capped).** Benchmarks move user changes, unlocks, suspensions and, at some, limits to client admins. Mandate, signatories and admin set-up stay with bank ops. The size of the saving is unknown | DBS, Citi, HSBC, SC and J.P. Morgan let client admins change users under dual control (1-10; H for DBS, from fetched pages; M for Citi and HSBC, from search results). UOB still uses forms (11; M). SGB volumes: none (L) | Count D-2 before claiming a saving. Plan for ops work to shift, not vanish: admin onboarding, lockout recovery, a 24/7 suspension path for exchanges, and override logging. The stronger case for the platform is control and unlock value (H-9), not headcount |

## Ops version (for SGB ops staff)

- Client admins, not ops, will add, change, unlock and remove their own users, with a second admin approving.
- Ops still owns mandates, signatories, admin set-up and changes, and all bank-side overrides, which must be logged.
- Expect new work: setting up two admins per client, recovering locked-out admins, and chasing access reviews.
- Exchange clients need a 24/7 route to suspend a user or the whole client after a suspected compromise.
- Please start counting user-change requests and minutes per request now (D-2).

## Open questions (what SGB ops must count)

1. How many user and rights change requests come in each month, and how many ops minutes each takes? (D-2)
2. How many clients have more than one user, and so would need a second admin? (D-1)
3. How many changes are contact-detail changes needing an ID copy and video call, and does that check stay for admin changes?
4. Who unlocks a client admin today, and in what hours?
5. What is today's route, and response time, to suspend a client's access out of hours?
6. Can bank staff change a client's rights today, and is each change logged with maker and checker? (A-3)
7. Does SGB support a single-admin set-up for SMEs, and who approves that admin's changes?
8. How are API credentials issued and revoked today, and by whom?

## Sources

All accessed 28 Dec 2026. "Search result" means the text came from a search result summary, not a full page read (medium confidence).

1. DBS, Add and manage IDEAL administrators. https://www.dbs.com.sg/corporate/contact-us/add-and-manage-ideal-administrators
2. DBS, IDEAL Easy Maintenance. https://www.dbs.com.sg/corporate/solutions/ideal/easy-maintenance
3. DBS, Suspend or remove IDEAL user. https://www.dbs.com.sg/corporate/contact-us/suspend-or-remove-ideal-user
4. Standard Chartered, Straight2Bank Client Self Administration (search result; page returned 404 on fetch). https://www.sc.com/s2b/support/client-self-admin.html
5. J.P. Morgan, Access Quick Start Tip Sheet (search result). https://digital.jpmorgan.com/j-p-morgan-access-quick-start-tip-sheet/index.html
6. Citi, CitiDirect customer security and security management (search result). https://citidirect.com/cdhome/login-help/customer-security
7. Citi, Mobile Token Enablement Guide for Security Managers (search result). https://citibank.com/tts/docs/2027048_GTS26915-Mobile-Token-Enablement-Guide-for-Security-Managers.pdf
8. HSBC, New user creation, India (search result). https://www.business.hsbc.co.in/-/media/media/india/pdf/new-user-creation.pdf
9. Hang Seng Bank (HSBC group), Security Device guide (search result). https://origin-www.hangseng.com/content/dam/hase/en_hk/business/online-services/PDF/Guide_SDA.pdf
10. J.P. Morgan, Host-to-Host for Access. https://www.jpmorgan.com/payments/client-resource-center/h2h/h2hforaccess
11. UOB, Infinity. https://www.uob.com.sg/business/digital/infinity/index.page
12. Standard Chartered, Straight2Bank Setup and Maintenance Form, Singapore, June 2016 (search result). https://www.sc.com/global/av/sg-straight2bank-setup-form-full-services-june-2016.pdf
13. Standard Chartered, Straight2Bank application form, Thailand (search result). https://www.sc.com/global/av/th-sc-straight2bank-application-form.pdf
14. Citi, CitiDirect Inactive User Inquiry help page (search result). https://citidirectonline.citidirectportal.citidirect.com/web/content/cd5/helpdocs/acm15000.htm
15. HSBC, System Administrators: reminder to review your HSBCnet users' access levels, July 2021 (search result). https://connect-content.us.hsbc.com/hsbc_pcm/onetime/2021/July/21_ut_review_useraccess.html
16. HSBC, HSBCnet user management reminder, 2020 (search result). https://connect-content.us.hsbc.com/hsbc_pcm/onetime/2020/July/20_ut_review_useraccess.html
17. Citi, CitiDirect BE user management (search result). https://citibank.com/tts/sa/cdbe/user-management
18. Standard Chartered, Security centre. https://www.sc.com/en/support-centre/security-centre/
19. HSBC admin tools list (16 functions) and SGB FAQ, as cited in brief.md and the SGB benchmark report. https://www.sgb.com/faq

**Gaps:** Maybank not checked. Several HSBC and Citi help hosts could not be reached from this session (hsbcnet.com, connect-content.us.hsbc.com, citidirect.com, the HSBC HK feature list PDF). Their points rest on search results only. No benchmark publishes how bank staff overrides are controlled.

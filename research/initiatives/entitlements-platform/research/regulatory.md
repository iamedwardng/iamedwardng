STATUS: draft

# Regulatory lane: CBB rules for the client entitlements platform (H-3, H-6, Q-3)

**Answer first.** I could not read any CBB rule text on the page in this run. Both official CBB sources refused the fetch: the CBB Rulebook site (cbben.thomsonreuters.com) and the CBB's own PDF copy (cbb.gov.bh) returned HTTP 403 from the site itself. The official Bahrain law portal for the PDPL is not reachable from this session's network. So every CBB row below is **snippet only**. The snippets point to binding rules that cover client e-banking users. The candidates are Volume 1 **OM-3.2 "Secure Authentication"**: "Licensees must take appropriate measures to authenticate the identity and authorisation of customers" (OM-3.2.1) and "a strong customer authentication process for their e-banking activities" (OM-3.2.4). Next to it, **OM-5.5 / Appendix C (Cyber Security Risk Management)** is described as requiring MFA, privileged access management and 1-hour reporting of major cyber incidents. Outsourcing and cloud rules sit in **OM-2** (a third-party summary seen on its page). If OM-3.2.4 reads as the snippet suggests, H-3 passes: a basic single-user, password-only set-up would not meet "strong customer authentication". That is not yet proven on the page. On H-6, nothing seen (snippets, or the MAS text read on the page) forces client entitlements and bank-staff access into one system. The MAS access-control rules are written for staff, and its online-banking rules are written for customers, which points to two systems. Both verdicts stay **not yet known** until SGB Compliance, or a session that can reach cbb.gov.bh, confirms the text. The benchmark report's Gate 1 test, "access controls pass CBB cyber review", has no matching CBB pass standard in anything seen so far: [DATA NEEDED].

## Access log (what was refused)

| Source | Result | Note |
| --- | --- | --- |
| cbben.thomsonreuters.com (module page, section page, PDF) | HTTP 403 | Refused by the site. Not worked around |
| www.cbb.gov.bh (Vol-1_OM_2024.pdf and home page) | HTTP 403 from the site's load balancer | Refused by the site. Not worked around |
| www.lloc.gov.bh (PDPL English text) | Blocked by this session's network settings | Needs the host allowed |
| www.mola.gov.bh (PDPL PDF) | Not resolvable from this session | Needs the host allowed |
| www.mas.gov.sg (TRM Guidelines PDF) | Read in full | Seen on page |
| cloud.google.com CBB compliance page | Read | Seen on page; third-party summary, not rule text |

## Obligations table

| OB-n | Rule reference | Short quote | Applies to client entitlements? | What the platform must do | Seen on page or snippet only | Source # |
| --- | --- | --- | --- | --- | --- | --- |
| OB-1 | CBB Vol 1 OM-3.2.1 (OM-3 Electronic Money and Electronic Banking Activities) | "take appropriate measures to authenticate the identity and authorisation of customers" | yes | Check both who the user is and what that user may do, on every e-banking action. This is the entitlements check itself | snippet only | 3 |
| OB-2 | CBB Vol 1 OM-3.2.4 | "a strong customer authentication process for their e-banking activities" | yes | Strong (multi-element) login for every corporate user; no shared logins. Exact elements and triggers: [DATA NEEDED] | snippet only | 3 |
| OB-3 | CBB Vol 1 OM-5.5 and Appendix C (Cyber Security Risk Management) | Third-party summary: "Multi-Factor Authentication (MFA), Privileged Access Management (PAM)… reporting of major cyber incidents to the CBB within 1 hour" | partly (MFA may reach customer channels; PAM is bank-side) | Strong auth for admin and API credentials; feed security events to SGB monitoring so incidents can be reported within the deadline. Whether OM-5.5 MFA covers customers or only staff: [DATA NEEDED] | seen on page (third-party summary); rule text snippet only | 5, 6 |
| OB-4 | CBB Vol 1 OM-2.1 (Outsourcing Arrangements) | Third-party summary: "prior CBB approval (at least 30 calendar days in advance)" for cross-border outsourcing; "5-working-day post-notification" for third-party cloud data services (OM-2.1.7) | partly (only if a SaaS policy engine or cloud hosting is used) | If the policy engine or store is SaaS or cloud: file the notice or approval, and hold SLA, audit and access rights and an exit plan | seen on page (third-party summary); rule text not read | 6 |
| OB-5 | CBB Vol 1 GR-6.3.14 (Security of Communication Sessions and Authentication) | "adequate security features for customer authentication including the use of three elements" | no / unclear: the snippet says *retail* bank licensees; SGB is wholesale | Check whether GR-6.3 binds a wholesale bank. If it does, treat it as the detailed authentication spec | snippet only | 4 |
| OB-6 | CBB Risk Management (RM) module, July 2023 amendment | CBB annual report: amended RM "to add new regulatory requirements on secured customer authentication requirements when using online or digital platforms" | yes, likely | Read the amended RM text. It may set the current customer-authentication bar: [DATA NEEDED] | snippet only | 7 |
| OB-7 | Bahrain PDPL, Law 30 of 2018, Art. 8(3); Arts. 12–13 | Third-party summary: written processor contracts "committing to technical and organizational security measures (Article 8(3))"; "cross-border data transfer rules (Articles 12 to 13)" | yes (user names, contact details and device data held in the entitlement store) | Treat user records as personal data: a processor contract with any vendor, security measures, and a check on cross-border transfer if hosted outside Bahrain | seen on page (third-party summary); law text not read | 6, 9 |
| OB-8 | Dual control, maker-checker, transaction signing, session time-out, log retention | No CBB rule text found in any snippet | [DATA NEEDED] | Do not claim these as CBB-mandated until rule text is read. Today they rest on client need and the MAS benchmark | none | – |

## MAS comparison (benchmark, not binding)

All rows: MAS Technology Risk Management Guidelines, January 2021. **Benchmark, not binding** on SGB. Seen on page (source 8).

| MAS para | Short quote | Who it covers | Relevance to this build |
| --- | --- | --- | --- |
| 14.2.1 | "Multi-factor authentication should be deployed at login for online financial services" | Customers | MFA for every corporate user at login |
| 14.2.3 | "transaction-signing… for authorising high-risk activities", incl. "registration of third party payee details, high value funds transfers and revision of funds transfer limits" | Customers | Payee set-up, large payments and **limit changes** need signing: core entitlement events |
| 14.2.9 | "an online session should be automatically terminated after inactivity for a pre-defined time" | Customers | Session time-out |
| 14.2.10 | "Where alternate controls and processes (e.g. maker-checker function) are implemented for corporate or institutional customers… perform a security risk assessment" | Corporate customers | Maker-checker for corporates is recognised but not mandated; it needs a risk assessment |
| 9.1.1 | "'never alone', 'segregation of duties', and 'least privilege' should be applied when granting staff access" | Bank staff | Staff side: supports a separate staff IAM product |
| 9.1.3 | "records of user access and user management activities are uniquely identified and logged for audit" | All users (fn 19: "including end or business user accounts") | Log every rights change, including client-admin changes |
| 9.1.5 | "Multi-factor authentication should be implemented for users with access to sensitive system functions" | Users of FI systems | Bank admins who can change client rights |
| 9.2.1 | Privileged accounts "only be granted on a need-to-use basis; activities of these accounts should be logged and reviewed" | Bank staff | Bank staff actions on client rights: log in the platform (A-3) |
| 12.2.2 | "collect, process, review and retain system logs… protected against unauthorised access" | Systems | Tamper-protected logs; no retention period is set |

## Proposed verdict rows

| ID | Statement | Test and pass mark | Proposed verdict | Evidence (confidence) | So what for SGB |
| --- | --- | --- | --- | --- | --- |
| H-3 | CBB rules set controls on customer authentication, dual control or audit trail that a basic single-user set-up does not meet | At least one binding CBB rule, read on the page, with a control a basic single-user set-up would not meet | **Not yet known; leaning pass** | OM-3.2.1 and OM-3.2.4 require authenticating customers' "identity and authorisation" and "strong customer authentication… for e-banking" (snippet only; L). OM-5.5 MFA and PAM (third-party summary; L). No CBB text found on dual control, signing, session or log retention (gap) | Strong authentication and a per-user authorisation check probably have a regulatory basis. Maker-checker and the approval matrix probably do not: their case is client value. Confirm OM-3.2 and the July 2023 RM text before giving release 1 a regulatory date |
| H-6 | Client entitlements and bank-staff access are separate products | No CBB rule or audit need forces one system; pass = no such rule found | **Not yet known; leaning pass (keep separate)** | No snippet or summary mentions a single-system rule (L, CBB text not read). MAS separates staff access (ch. 9) from customer authentication (ch. 14) (seen on page; M as a benchmark) | Keep the scope tight. But log bank-staff actions on client rights in the platform, with MFA for those staff (MAS 9.1.5, 9.2.1; CBB OM-5.5 PAM per summary) |

## So what for SGB

- 🟠 **Strong authentication for every corporate user and API credential is likely a CBB must** (OM-3.2.4, snippet only). Release 1 must end shared logins and use multi-element authentication for people, with an equivalent for machine credentials. Confirm the exact text with Compliance.
- 🟠 **The approval matrix and maker-checker are a client-value case, not a CBB mandate, on current evidence.** No CBB dual-control text was found. Do not write "CBB requires maker-checker" in the ExCo pack.
- 🟠 **A SaaS policy engine or cloud store triggers OM-2 outsourcing steps** (30-day prior approval for cross-border outsourcing, or 5-working-day notice for cloud data services, per a third-party summary). Build this into the H-8 buy timeline.
- 🟠 **The entitlement store holds personal data under the PDPL.** It needs processor contracts and a cross-border check if hosted outside Bahrain.
- 🟢 **No rule seen forces client and staff access into one system.** Keep them separate, and log staff actions on client rights in this platform.

## Open questions (for SGB Compliance)

1. Please share the current Volume 1 text of OM-3.2 (Secure Authentication), especially OM-3.2.4. Does it name the authentication elements, and does it cover API and host-to-host access?
2. Does GR-6.3 (Security of Communication Sessions and Authentication) bind SGB as a wholesale bank, or only retail licensees?
3. What did the July 2023 RM module amendment on "secured customer authentication" add, and does it apply to wholesale corporate channels?
4. Does OM-5.5 / Appendix C require MFA for customers, or only for staff and privileged users? Does any CBB rule set log retention periods or session time-outs?
5. What does the benchmark report's Gate 1 test, "access controls pass CBB cyber review", refer to: a CBB inspection, an annual cyber report, or an internal review? Is there a written pass standard?
6. Has SGB filed under OM-2 for any existing cloud service, and would a SaaS policy engine need 30-day prior approval or 5-day notice?

## Sources

1. CBB Rulebook Volume 1, cbben.thomsonreuters.com (OM module, OM-5.5 section page, Vol_1_OM_July_2021.pdf). **Refused: HTTP 403.** Accessed 28 Dec 2026.
2. CBB, Rulebook Volume 1 Operational Risk Management PDF, https://www.cbb.gov.bh/wp-content/uploads/2024/01/Vol-1_OM_2024.pdf (2024 edition). **Refused: HTTP 403 from the site.** Accessed 28 Dec 2026.
3. CBB Rulebook Vol 1, OM-3.2 Secure Authentication, https://cbben.thomsonreuters.com/entiresection/115824 (version 01/2020 per snippet). **Snippet only.** Accessed 28 Dec 2026.
4. CBB Rulebook Vol 1, GR-6.3 Security of Communication Sessions and Authentication, https://cbben.thomsonreuters.com/entiresection/115036 (version not seen). **Snippet only.** Accessed 28 Dec 2026.
5. CBB Rulebook Vol 1, OM-5.5 Cyber Security Risk Management, https://cbben.thomsonreuters.com/entiresection/116037 (10/2022 per snippet). **Snippet only.** Accessed 28 Dec 2026.
6. Google Cloud, "Central Bank of Bahrain" compliance page, https://cloud.google.com/security/compliance/cbb (no date shown). **Seen on page; third-party summary, not rule text.** Accessed 28 Dec 2026.
7. CBB Annual Report 2023, https://www.cbb.gov.bh/wp-content/uploads/2024/03/CBB-Annual-Report-2023-EnglishCBB-Finacial.pdf. **Snippet only.** Accessed 28 Dec 2026.
8. MAS, Technology Risk Management Guidelines, January 2021, https://www.mas.gov.sg/-/media/MAS/Regulations-and-Financial-Stability/Regulatory-and-Supervisory-Framework/Risk-Management/TRM-Guidelines-18-January-2021.pdf. **Seen on page.** Accessed 28 Dec 2026.
9. Bahrain Law No. 30 of 2018 (PDPL), English text, https://www.lloc.gov.bh/FullEn/K3018.docx. **Not reached: host not allowed in this session.** https://www.mola.gov.bh/MediaManager/Media/Documents/Laws/Batch3/L3018.pdf did not resolve. Accessed 28 Dec 2026.
10. CBB Rulebook Vol 1, OB-2.2 Standards for Authentication and Communication, https://cbben.thomsonreuters.com/entiresection/506859. **Snippet only** (2-factor rule for AISPs and PISPs; open banking, not used above). Accessed 28 Dec 2026.

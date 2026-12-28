STATUS: draft

# Economics lane: build vs buy (H-8) and unlock value (H-9)

Lane: economics (capped). Hypotheses: H-8, H-9 from [brief.md §4](../brief.md). Research date: 28 Dec 2026. Outside-in only, public sources only.

**Answer first.** H-8 is **not yet known (capped)**. The early read is that "buy an engine, build the screens" is incomplete. Every policy engine found (OPA, Cedar / Amazon Verified Permissions, OpenFGA / Okta FGA, Keycloak, PlainID, Axiomatics) answers "may this user do this?" from roles, attributes or relationships. None of the public pages found describes the maker-checker approval matrix (approval levels by amount band, sequential or parallel approvers). That part is what corporate clients check first, and SGB would still build it. Only the digital corporate banking platforms (Backbase, Oracle OBDX, Finastra, and Temenos in marketing terms) describe limits and approval workflows as standard. So the real choice is three-way: **extend** a banking platform's entitlement module, **buy an engine and build screens plus the approval workflow**, or **build all of it**. No public source gives a build effort or a 3-year cost for any of them, so the cost test cannot run until Tech's estimate and vendor quotes land (D-4). H-9 is **partly supported**. The report confirms that #4 APIs and #11 AI assistant need #2, and that #9 collections, #13 ERP connectors and #15 tokenised interoperability need #4, so they sit behind #2. But the report gives these builds scores (1–5), not money values. The break-even below is a formula with [DATA NEEDED] inputs, not a result.

**Evidence caveat.** Most vendor pages could not be opened directly from this session (network allowlist). Facts below come from search-result extracts of the cited pages, and the confidence ratings reflect that. Each one should be re-read on the page before gate 2.

---

## 1. Options table

Legend: Y = the source says it models this; N = it does not, or no public source says it does; ? = not found. "Approvals" means a multi-step maker-checker workflow (levels, amount bands, sequence), not a single yes/no permission check.

| Option | Type | Models: roles / attributes / relationships / approvals | Deployment | Public price | Banking references | Outsourcing and residency fit | Source # |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Open Policy Agent (OPA) | (a) Open-source policy engine, CNCF graduated (Feb 2021) | Y / Y / Y, written by hand in policy code / N | Self-hosted, runs next to each service | None. Open source, no licence fee | Goldman Sachs is named as a production adopter by CNCF (Fact; use case not stated) | **Strong (Estimate).** Runs on SGB's own infrastructure, so data stays in Bahrain. No vendor outsourcing, but SGB carries all support | 7 |
| AWS Cedar / Amazon Verified Permissions (AVP) | (a) Open-source language (Cedar) + managed AWS service (AVP) | Y / Y / ? / N (Assumption: Cedar is role and attribute based; cedarpolicy.com could not be reached this run) | AVP: AWS SaaS. Cedar: library, can be self-hosted. AVP in an AWS Bahrain or UAE region: [DATA NEEDED] | AVP: USD 5 per million single authorisation requests since 12 Jun 2025, down from USD 150 per million. Batch from USD 0.00015 per request for the first 40m a month. Policy management prices unchanged (Fact) | None found | **Conditional (Estimate).** AVP is outsourcing to a cloud provider, so it needs a CBB outsourcing review and an in-region check. Cedar self-hosted avoids both | 1, 2 |
| OpenFGA | (a) Open-source relationship engine (Zanzibar style), CNCF incubating since Oct 2025 | Y / partial / Y / N | Self-hosted. Apache 2.0 | None. Free to self-host (Fact, third-party review) | None found | **Strong (Estimate)**, as for OPA | 3, 4 |
| Keycloak authorisation services (Red Hat build of Keycloak for support) | (a) Open-source identity server with an authorisation module | Y / Y (through JavaScript policies) / N / N. Also time-based policies (Fact) | Self-hosted | Keycloak: none. Red Hat support: [DATA NEEDED] | None found | **Strong (Estimate).** Self-hosted. It also does login, which overlaps with H-6 (staff vs client identity) | 8 |
| Okta FGA (Auth0 FGA) | (b) Commercial SaaS built on OpenFGA | Y / partial / Y / N | SaaS. 99.99% SLA (Fact). Hosting region: [DATA NEEDED] | Not public. "Reach out to your account executive." Production needs an enterprise contract (Fact) | None found | **Weak until proven (Estimate).** SaaS outside Bahrain unless a region is confirmed. Fallback: the same engine self-hosted (OpenFGA) | 5, 6, 21 |
| Ping Identity (authorisation) | (b) Commercial | ? / ? / ? / ? | [DATA NEEDED] | [DATA NEEDED] | Not researched this run. Ping appears only as PingFederate inside a PlainID case | [DATA NEEDED] | 10 |
| PlainID | (b) Commercial policy-based access control | Y / Y / ? / N | SaaS management console. Listed on AWS Marketplace (Fact). On-premises decision points: [DATA NEEDED] | Not public | **Bank Leumi** (Israel): authorisation for Open Banking APIs. A global financial institution: 2,400+ applications (Fact, vendor-written) | **Conditional (Estimate).** Banking references help an outsourcing review. Where policy data and decisions run must be confirmed | 9, 10, 22 |
| Axiomatics | (b) Commercial attribute-based access control (XACML heritage) | Y / Y / ? / N | Policy server, self-hosted (Fact for the bank case). SaaS option: [DATA NEEDED] | Not public | **"Largest European bank"**, unnamed: central policy decisions for a data protection law (Fact, vendor-written). Can layer jurisdiction rules on one central model | **Good (Estimate)** if self-hosted, as in the bank case | 11, 12 |
| Backbase Identity & Entitlements | (c) Module inside a digital banking platform | Y / Y (accounts, limits) / partial / **Y.** Markets "Limits & Approvals" rules, user permissions and service agreements. Admins can be bank staff or the client's own (Fact) | Platform deploy, self-hosted or cloud: [DATA NEEDED] | Not public | Backbase customer list: not checked this run [DATA NEEDED] | **Depends on the hosting model** (Estimate). A big platform choice, not a component | 13, 14, 15 |
| Temenos (Infinity / Digital corporate) | (c) Module inside a digital banking platform | Y / ? / ? / ? Marketing names "digital entitlements" for corporate clients. No public admin guide found | [DATA NEEDED] | Not public | [DATA NEEDED] | [DATA NEEDED] | 16 |
| Finastra Corporate Channels (Fusion) | (c) Module inside a digital banking platform | Y / ? / ? / **Y.** Maker-checker by client segment; set-up delegated to the client's administrators (2019 brochure); "shared entitlements" across web and mobile (2026) (Fact) | [DATA NEEDED] | Not public | [DATA NEEDED] | [DATA NEEDED] | 17, 18 |
| Oracle Banking Digital Experience (OBDX) | (c) Module inside a digital banking platform (found during the search, public docs) | Y / Y (daily and monthly limits per user and per transaction) / N / **Y.** Approval rules per party or per rule; sequential or parallel; multiple levels (Fact, Oracle docs) | Oracle cloud service or on-premises (product names exist for both) | Not public | [DATA NEEDED] | **Depends on the hosting model** (Estimate) | 19, 20 |
| Build in-house | Build | Whatever SGB designs | Self-hosted | Effort: [DATA NEEDED] (D-4) | – | **Strongest residency fit; largest delivery risk** (Estimate) | – |
| Extend today's platform | Extend (H-7) | Today: one "Authorised User" level, no maker or checker roles (report, public terms) | As today | [DATA NEEDED] | – | As today | report |

**What the table says (Estimate):**
- **Only the banking platforms model approvals.** All six engines stop at the permission check. With an engine, SGB still builds the approval matrix, the client-admin screens, the audit trail and the API key scopes.
- **Prices are almost all private.** The only public price is AVP's, which is per request. At SGB's scale, request charges are unlikely to be the main cost; the people cost of build and run is (Assumption).
- **Banking references are thin and vendor-written.** PlainID (Bank Leumi) and Axiomatics (an unnamed European bank) are the only banks found by name or type. Goldman Sachs uses OPA, but no source says for what.
- **Residency rules out nothing yet.** Every engine can be self-hosted, as open source or as a policy server, so no engine fails the CBB residency veto for certain (H-8 kill criterion). SaaS-only variants (Okta FGA, AVP) need a region check.

---

## 2. Build vs buy vs extend

Every number is [DATA NEEDED] unless sourced. The rows are qualitative.

| Factor | A. Build all | B. Buy or adopt an engine + build screens and approval workflow | C. Extend a banking platform's entitlement module |
| --- | --- | --- | --- |
| What SGB builds | Policy model, decision service, approval matrix, admin screens, audit, API scopes | Admin screens, approval matrix, audit, API scopes, integration with the engine | Integration with SGB's channels and core; set-up |
| Time to release 1 | [DATA NEEDED] (D-4) | [DATA NEEDED]. Saves the decision-service part only (Estimate) | [DATA NEEDED]. Likely fastest **if** SGB's channel vendor already has the module (Assumption; core banking and channel vendor unknown per report) |
| 3-year cost | [DATA NEEDED] | Licence: AVP USD 5 per million requests (Fact, 1); others not public. Build: [DATA NEEDED] | Licence and implementation: [DATA NEEDED] |
| Approval matrix covered? | Built | **Built** (no engine covers it) | **Included** (Backbase, OBDX, Finastra) |
| Serves web, mobile, API and AI from one place (H-4) | Yes, by design | Yes, by design | Partly. Platform modules serve the platform's own channels first; API and AI access must be checked |
| CBB outsourcing and residency | Simplest: no third party | Simple if self-hosted (OPA, OpenFGA, Cedar, Keycloak, Axiomatics); review needed if SaaS | Review needed. A material outsourcing decision if hosted by the vendor |
| Lock-in | None | Low for open source; medium for commercial | High: entitlements tie to the platform |
| Main risk | Delays the critical path (#2 → #4) | Teams think "bought" means "done", but the approval workflow is still to build | Module may not cover API keys or the AI assistant's delegated authority |

**Public build-effort figures:** none found with a source. Build effort for an entitlement or authorisation system: [DATA NEEDED]. Vendor case studies report outcomes (for example PlainID: 2,400+ applications connected), not effort.

**Decision rule for H-8 (to fill once D-4 lands):**

> Option X beats option Y if  (C₃(Y) − C₃(X)) + V_m × (T₁(Y) − T₁(X)) > 0

- C₃ = 3-year cost (build or implementation + licence + run) [DATA NEEDED]
- T₁ = months to release 1 [DATA NEEDED]
- V_m = monthly value of the dependents that wait on release 1 (from section 3) [DATA NEEDED]

H-8 passes only if option B beats option A on **both** terms, cost and time, as the brief's pass mark states.

---

## 3. H-9: dependencies and break-even

### 3a. What the report says depends on #2 (Fact, from the report only)

Report scores are analyst estimates on a 1–5 scale ("not SGB data"). The report gives **no money value** for any initiative.

| # | Initiative | Link to #2 | Report score (value / fit / effort → score) | Wave | Why it matters, per the report |
| --- | --- | --- | --- | --- | --- |
| 4 | Developer portal, sandbox and webhooks | **Direct:** "Needs #2 (API security model)" | 4 / 5 / 3 → 4.0 | 1 | On the critical path. The Bahrain Open Banking Framework, extended to corporates from Sep 2024, makes an API layer "a compliance item as well as a product". Gate 1 (month 6): "APIs live with 3+ digital-asset clients". KPI: payments by API or file 30% (wave 1) → 60% (wave 3), because "integration creates switching costs" |
| 11 | AI treasury assistant and cash forecasting | **Direct:** "Needs #2 (authority model) and #5 (data)" | 3 / 4 / 3 → 3.3 | 2 | Build-first: where SGB differentiates. Report: 70% of treasurers use AI in treasury (EY) |
| 9 | Collections automation | **Through #4** | 4 / 4 / 3 → 3.7 | 2 | Grows operating accounts of non-crypto corporates, which ease the deposit-outflow (liquidity) cost |
| 13 | ERP and host-to-host connectors | **Through #4** (and #5) | 4 / 3 / 4 → 3.1 | 2 | Gate 2 (month 18): "ERP connectivity live for 5+ corporates". Also builds non-crypto operating accounts |
| 15 | Tokenised-deposit interoperability | **Through #4** | 3 / 5 / 4 → 3.3 | 3 | Deepens the digital-asset moat |
| (2) | Mobile approvals | **Inside #2** (closes L1) | – | 1 | Part of #2's own scope in the report |

The report's own words: "If access controls (#2) or APIs (#4) slip, collections automation, ERP connectivity and tokenised-money interoperability all slip with them." "Access controls and APIs are the critical path: three later builds wait on them."

**Scope note (Fact):** the report's #2 is broader than this platform. It also covers soft token, payee verification and fraud scoring. Unlock value belongs to the whole of #2. The entitlements platform is the part that #4 (API security model) and #11 (authority model) actually name.

### 3b. Break-even logic

**Value of shipping dependents earlier**

> V_unlock = Σᵢ  vᵢ × ΔNᵢ × pᵢ

- vᵢ = net monthly value of dependent i once live (fees + deposit margin + liquidity benefit − run cost) [DATA NEEDED] for #4, #9, #11, #13, #15
- ΔNᵢ = months dependent i ships earlier because the platform is in wave 1 rather than later [DATA NEEDED]
- pᵢ = chance that dependent i would really slip without the platform (0–1). It is 0 if the dependent can ship safely without it, which is the H-9 kill criterion. H-2 tests this for #4 [DATA NEEDED]

**Funding test (fund in wave 1 if true)**

> V_unlock + R + O ≥ C_platform − C_alt

- C_platform = 3-year cost of the chosen option (section 2) [DATA NEEDED]
- C_alt = cost of the alternative: copying rights rules into each channel (H-4) [DATA NEEDED]
- R = risk avoided: control or audit failures, CBB findings [DATA NEEDED]
- O = ops saving from self-service rights changes (H-10, D-2) [DATA NEEDED]

**Break-even months** (how many months earlier the dependents must ship to pay for the platform on unlock value alone):

> N* = (C_platform − C_alt − R − O) / Σᵢ (vᵢ × pᵢ)

H-9 "most value is unlock value" passes if V_unlock > R + O, that is, unlock value exceeds the platform's own risk and ops value.

**Worked example (illustration only, not a forecast).** Inputs are invented to show the arithmetic and must not be quoted: if C_platform − C_alt = 1.0 (assumed), R + O = 0.2 (assumed) and dependents earn 0.1 a month (assumed) with p = 1 (assumed), then N* = 0.8 / 0.1 = 8 months. The platform pays back if the dependents ship at least 8 months sooner.

---

## 4. Proposed verdict rows

| ID | Statement | Test and pass mark | Proposed verdict | Evidence (confidence) | So what for SGB |
| --- | --- | --- | --- | --- | --- |
| H-8 | Buying a policy engine and building the client-admin screens reaches release 1 sooner and costs less over 3 years than building it all | Vendor scorecard + Tech estimate; pass = option B beats option A on both 3-year cost and time to release 1 (section 2 rule). Kill = no vendor passes CBB outsourcing and residency | **Not yet known (capped).** Early read: the hypothesis is framed too narrowly. No engine covers approvals, so B still builds the approval matrix. The kill criterion is not met: self-hosted engines exist | No engine models approval workflows; Backbase, OBDX and Finastra do (search extracts of vendor pages; M). Only public price: AVP USD 5 per million requests (AWS, Jun 2025; H). No public build-effort figure (L). Banking references vendor-written (L–M) | Compare **three** options, not two. Add "extend a banking platform module" and ask SGB's channel vendor first. D-4 (Tech estimate + quotes) lifts the cap |
| H-9 | Most of the platform's value is unlock value: #4 APIs, #11 AI assistant and mobile approvals cannot ship without it | Dependency confirmed, and V_unlock > R + O, with V_unlock + R + O ≥ C_platform − C_alt (section 3b) | **Partly supported.** Dependency: supported (report). Value: not yet known; the report has scores, not money | #4 and #11 name #2 directly; #9, #13 and #15 sit behind #4 (report; M, analyst view, not SGB data). No money values for any dependent (report; H that they are absent) | The case for wave 1 rests on dates, not on fees. Finance needs vᵢ for #4 and #13 first: they carry Gate 1 and Gate 2 targets |

---

## 5. So what for SGB

- **Ask for three quotes, not two.** Build, engine + build, and extend. The approval matrix is the heaviest client-facing part, and only banking platforms ship it ready-made.
- **Start with what SGB already owns.** If today's channel vendor has an entitlements module with limits and approvals, "extend" may be fastest. This needs D-3 (Tech walk-through) and the vendor name the report also asks for.
- **Prefer self-hostable engines for the CBB review.** OPA, OpenFGA, Cedar, Keycloak and Axiomatics can all run in SGB's own estate. This keeps the residency question simple and turns outsourcing into a support contract, not a data transfer (Estimate; the regulatory lane confirms).
- **Price the delay, not the platform.** The platform earns no fee. Its value is in #4 and #13 shipping on time. Finance should put a monthly value on those two first, then compute N*.
- **Licence fees are unlikely to decide it.** The one public price (AVP) is per request and small at SGB's volumes (Assumption). People, time and approval-workflow build will dominate.

---

## Open questions

1. Which digital banking or channel platform does SGB run today, and does it include an entitlements, limits and approvals module? (links D-3, H-7; the report also asks for the core banking vendor)
2. Tech build estimate in person-months for options A, B and C, and the run cost per year (D-4).
3. Is Amazon Verified Permissions offered in an AWS Middle East region (Bahrain or UAE)? Where is Okta FGA hosted? Does PlainID offer on-premises decision points? [DATA NEEDED]
4. Which CBB outsourcing and third-party risk rules apply to a SaaS authorisation service, and is notice or approval needed? (regulatory lane, Q-3)
5. Monthly value of #4, #9, #11 and #13 once live, and how many months each would slip without the platform (vᵢ, ΔNᵢ, pᵢ).
6. Can #4 ship with separate API keys that do not use the platform (H-2)? If yes, p for #4 falls and H-9 weakens.
7. Ping Identity, and Backbase, Temenos and Finastra customer lists in the Gulf: not researched this run.

## Sources

Accessed 28 Dec 2026 through web-search extracts. Direct page fetches were blocked by this session's network allowlist, so pages should be re-read before gate 2.

1. AWS, "Amazon Verified Permissions reduces authorization request price by up to 97%", 12 Jun 2025. https://aws.amazon.com/about-aws/whats-new/2025/06/amazon-verified-permissions-reduces-price/
2. AWS, Amazon Verified Permissions pricing page, current. https://aws.amazon.com/verified-permissions/pricing/
3. CNCF, "OpenFGA becomes a CNCF incubating project", 11 Nov 2025. https://www.cncf.io/blog/2025/11/11/openfga-becomes-a-cncf-incubating-project/
4. OpenFGA project page, current. https://openfga.dev/project
5. Okta, "Auth0 FGA vs OpenFGA", current. https://docs.fga.dev/openfga-vs-auth0-fga
6. Auth0 Community, "Frequently asked questions on Okta Fine Grained Authorization", undated. https://community.auth0.com/t/frequently-asked-questions-on-okta-fine-grained-authorization/129768
7. CNCF, "Cloud Native Computing Foundation announces Open Policy Agent graduation", 4 Feb 2021. https://www.cncf.io/announcements/2021/02/04/cloud-native-computing-foundation-announces-open-policy-agent-graduation/
8. Red Hat, Red Hat build of Keycloak 26.0, Authorization Services Guide, "Managing policies", current. https://docs.redhat.com/en/documentation/red_hat_build_of_keycloak/26.0/html/authorization_services_guide/policy_overview
9. PlainID, "Bank Leumi case study" (PDF), undated. https://go.plainid.com/hubfs/Data%20Sheets/PlainID%20-%20Bank%20Leumi%20Case%20Study.pdf
10. PlainID, "Case study for global financial institution" (PDF), undated. https://go.plainid.com/hubfs/Data%20Sheets/PlainID%20Case%20Study%20for%20Global%20Financial%20Institution%20CI.pdf
11. Axiomatics, "European bank achieves proactive data security compliance with ABAC", undated. https://axiomatics.com/resources/use-cases/european-bank-achieves-proactive-data-security-compliance-abac
12. Axiomatics, "Dynamic authorization for financial services", current. https://axiomatics.com/solutions/policy-driven-authorization-for-financial-services
13. Backbase, "Identity & Entitlements Services", current. https://www.backbase.com/engagement-banking-platform/identity-entitlements-services
14. Backbase blog, "How AI solves commercial bank onboarding", undated. https://www.backbase.com/blog/how-ai-solves-commercial-bank-onboarding-from-document-chaos-to-activation
15. Unofficial Backbase data-setup notes (GitHub fork of bb-fuel), undated; low confidence. https://github.com/MikhailChurakov/bb-fuel/blob/master/docs/CAPABILITY_DATA_SETUP.md
16. Temenos, "Digital Banking: corporate", current. https://www.temenos.com/en-us/solutions/suites/corporate/
17. Finastra, "Fusion Corporate Channels" brochure (PDF), Mar 2019. https://www.finastra.com/sites/default/files/documents/2019/03/brochure_fusion-corporate-channels.pdf
18. Finastra, "Unified, modern digital experience for corporates" (PDF), Jul 2026. https://www.finastra.com/sites/default/files/file/2026-07/resource-unified-modern-digital-experience-corporates_0.pdf
19. Oracle, OBDX Corporate Admin, "Approvals", webhelp, undated. https://docs.oracle.com/cd/E92727_01/webhelp/Content/obdx/corpadmin/approvalconfig/approvals.htm
20. Oracle, "User Manual Oracle Banking Digital Experience Core – Corporate Admin" (PDF), current. https://docs.oracle.com/cd/G27931_01/um_docs/User%20Manual%20Oracle%20Banking%20Digital%20Experience%20Core%20-%20Corporate%20Admin.pdf
21. WorkOS, "Auth0 FGA vs WorkOS" (competitor comparison; treat with care), undated. https://workos.com/blog/auth0-fga-vs-workos-agent-authorization-enterprise-authentication
22. AWS Marketplace, "The PlainID Authorization Platform" listing, current. https://aws.amazon.com/marketplace/reviews/reviews-list/prodview-4ieyv5xonesgi
23. SGB corporate banking benchmark and roadmap report (this repo), Dec 2026. ../../../SGB_corporate_banking_benchmark_roadmap.md
24. Frame for this initiative (this repo), 27 Dec 2026. ../brief.md

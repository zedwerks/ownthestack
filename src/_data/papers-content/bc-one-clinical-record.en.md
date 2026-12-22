---
id: bc-one-clinical-record
locale: en
datePublished: "2026-12-22"
revision: "1.0"
translation_status: final
tags: [British Columbia, clinical record, CIS, interoperability, procurement]
related: [current-state, sovereignty-risk, health-identity, open-source-foundations]
---

*Why consolidating our two existing clinical information system platforms, mandating genuine interoperability, and preserving a competitive market is a better starting point than replacing the province's clinical infrastructure.*

British Columbia's new Minister of Health, Ryan Peterson, has identified a problem that should resonate with every clinician who has worked across health authority boundaries: the frustration of opening multiple applications to understand the medical history of a single patient. In a recent social media post, the minister called for one electronic medical record and for health records to follow the patient.[^1](https://www.reddit.com/r/BCHealthAuthorities/comments/1yqe3vl/revisiting_the_one_emr_for_all_conversation/ "Ministerial statement and public discussion")

I agree wholeheartedly with the outcome he is seeking. But before we translate that aspiration into a procurement strategy, we need to distinguish between the experience we want to deliver and the technology through which we deliver it.

British Columbia should absolutely aspire to a single, coherent clinical record for every patient. That does not mean we must purchase a single clinical information system from a single vendor.

There is a more pragmatic strategy available to us, and the timing could hardly be better.

## We have been consolidating for almost two decades

The province's decision to standardize its major hospital clinical information systems (CIS) around two platforms dates back to 2008: Cerner, now Oracle Health, and MEDITECH.[^2](https://www.cstproject.ca/about-cst/frequently-asked-questions/project.html "CST project frequently asked questions") A clinical information system in this context is considerably more than the electronic medical record (EMR) used in a family physician's office. It is the operational platform through which hospitals manage clinical documentation, medication administration, orders, results and numerous other patient-care workflows.

The Ministry of Health's 2024 transition binder describes where the regional consolidation strategy led us:[^3](https://docs.openinfo.gov.bc.ca/Ministry_of_Health_Transition_Binder_2024.pdf#page=166 "BC Ministry of Health 2024 transition binder")

| Platform | Health authorities and existing deployments identified in the 2024 baseline |
| --- | --- |
| Oracle Health (Cerner) | A shared CIS through Clinical & Systems Transformation (CST) for Vancouver Coastal Health, Provincial Health Services Authority and Providence Health Care; separate deployments at Island Health and Northern Health. |
| MEDITECH | Distinct instances operated by Fraser Health and Interior Health, with respective modernization initiatives. |

This is a historical deployment baseline, not a current technical inventory. The exact versions, implementation coverage, tenancy arrangements and remaining legacy systems should be established before making any consolidation decision.

The existing investment is substantial. The province's 2025/26 Ministry of Infrastructure report identifies an estimated capital cost of **$844 million for CST**, and another **$165 million for Island Health's IHealth project**, both described as substantially complete.[^4](https://bcbudget.gov.bc.ca/Annual_Reports/2025_2026/pdf/ministry/infra.pdf#page=42 "BC Ministry of Infrastructure annual service plan report") Fraser Health, meanwhile, has been introducing MEDITECH Expanse through its Advance program.[^5](https://www.fraserhealth.ca/patients-and-visitors/virtual-health/digital-health-week/advance-a-new-electronic-health-record-builds-the-foundation-of-a-seamless-experience-of-giving "Fraser Health Advance program")

We should not dismiss that investment, nor the considerable institutional knowledge, clinical workflow design, training and integration that it represents. Equally, past expenditure alone is not a reason to perpetuate a bad architecture. The question is which investments give us the best foundation for future care.

The problem is not that British Columbia failed to digitize. It is that regional digitization did not deliver provincial clinical continuity.

## Consolidate first, connect by design

My proposal is to establish **two province-wide logical CIS platforms, operating as one clinically connected environment**.

First, consolidate the existing Cerner implementations into a single provincially governed Oracle Health clinical environment for the health authorities that currently use that platform.

Second, consolidate Fraser Health's and Interior Health's MEDITECH implementations into a single provincially governed MEDITECH clinical environment.

Third—and this is non-negotiable—require the two platforms to interoperate sufficiently that a patient moving between them does not experience a break in the continuity of care.

The objective would not be to eliminate every other clinical application. Primary care EMRs, pharmacy systems, laboratory information systems, diagnostic imaging platforms and specialized clinical applications must also participate in that connected environment. Many should remain independently replaceable.

Nor do I mean that each CIS must run on a single physical database or in a single data centre. Logical consolidation would need to preserve resilience, disaster recovery, clinical service isolation where warranted, and the necessary organizational and privacy boundaries.

Even consolidation within a vendor's product family is not trivial. Different versions, configured order sets, local workflows, interfaces, historical records and contracts must be reconciled. A feasibility assessment may identify situations where federation is safer and less expensive than physical consolidation. But the direction should be clear: eliminate unnecessary duplicate deployments and stop treating each health authority as a separate technology market.

BC now has an opportunity to take provincial stewardship of that work. BC Shared Health Services was established on April 1, 2026, to centralize shared administrative functions across the health authorities.[^6](https://bcbudget.gov.bc.ca/Annual_Reports/2025_2026/pdf/ministry/hlth.pdf#page=29 "BC Ministry of Health annual service plan report") With an appropriate mandate from the Ministry, it could help coordinate a common technology strategy, procurement, clinical standards and delivery—without displacing clinical leadership or the health authorities' responsibilities for care.

## Ottawa is creating an opportunity we should seize

The other significant development is taking place in Parliament.

Bill S-5, the *Connected Care for Canadians Act*, advances the policy objectives previously proposed in Bill C-72 in 2024. Having passed the Senate on May 26, 2026, it passed second reading in the House of Commons on December 9 and is now before committee. It is not yet law.[^7](https://www.parl.ca/legisinfo/en/bill/44-1/c-72 "Bill C-72 legislative information")[^8](https://www.parl.ca/legisinfo/en/bill/45-1/s-5 "Bill S-5 legislative status")

The Senate-passed text is particularly relevant to British Columbia. Section 5 would require vendors to supply interoperable health information technology, supporting complete, secure access to and exchange of electronic health information, subject to applicable privacy law. Section 6 would prohibit vendor data blocking, subject to regulations.[^9](https://www.parl.ca/documentviewer/en/45-1/bill/S-5/third-reading "Bill S-5 Senate-passed text")

That is a significant change in direction. Interoperability should not be a discretionary feature that a public health system purchases again every time it wants to connect two systems.

But we should be precise about what the legislation does and does not achieve.

Under sections 4 and 7, the federal framework would apply in a province through an order where the federal government determines that provincial requirements do not sufficiently meet the federal standard. That makes it a potential backstop, rather than an automatic nationwide operational mandate. Section 8 provides for regulations covering technical standards, compliance, complaints and possible administrative monetary penalties. The details of those regulations, the final legislation and its commencement will matter enormously.

The bill does not itself prescribe a complete migration format, oblige both vendors to implement every cross-platform clinical workflow, or guarantee the price and timing of integration. Legislation can establish an obligation to exchange information; it cannot, on its own, deliver the clinical and technical work required to make that exchange safe and useful.

This is where British Columbia should exercise its own authority. Rather than wait for the federal government to mandate a minimum standard, the province should seek provincial requirements that meet or exceed it, incorporate them into contracts and establish independently verifiable acceptance criteria.

If Parliament succeeds in making it harder for vendors to obstruct information exchange, British Columbia will be well positioned to turn that obligation into a practical benefit for patients.

## Interoperability must mean more than viewing another chart

British Columbia already has a provincial mechanism for viewing certain cross-organizational health information. CareConnect provides authorized providers with a secure, integrated, view-only record of information from participating organizations.[^10](https://www.phsa.ca/health-professionals/clinical-tools-applications/careconnect "CareConnect provincial electronic health record")

That is valuable infrastructure. It should be built upon, not casually replaced.

However, there is a distinction between being able to look up information in another application and being able to conduct a continuous clinical workflow across systems.

Consider a patient receiving emergency care in Fraser Health who is subsequently transferred into the care of a specialist working within CST. The receiving care team should be able to see the relevant history, medication information, allergies, recent investigations, outstanding orders and care plan within its ordinary clinical workflow. A receiving clinician should not have to re-enter information that already exists elsewhere solely because the patient crossed an organizational or vendor boundary.

Likewise, the originating clinician should receive the appropriate consultation outcome, discharge information and follow-up responsibilities. The patient should not have to become the courier of their own clinical history.

This is the test: **can the patient and care team complete the episode of care without a workflow being disrupted by inaccessible, unnecessarily duplicated or stale information?**

I would propose that the Ministry establish mandatory cross-platform clinical journeys against which Oracle Health and MEDITECH are evaluated together:

- Patient identity resolution, including duplicate and incorrectly linked records.
- Medication reconciliation, allergy alerts, and access to relevant current and historical records.
- Orders, laboratory and diagnostic results, and the status of outstanding investigations.
- Referral, transfer and discharge workflows, including acknowledgement, responsibility for follow-up and closed-loop communication.
- Secure access for clinicians in different settings, with appropriate authorization, consent where required, provenance and auditability.
- Patient access to relevant information through an accessible, coherent provincial experience.

The design must distinguish what can be exchanged automatically from what requires clinical reconciliation, acknowledgement or a decision by an accountable practitioner. A unified experience is not permission to expose every record to every clinician, nor to allow one system to overwrite another's clinical decisions.

BC should use open, published standards, including HL7 FHIR and the pan-Canadian Core+ specifications, wherever applicable.[^11](https://infoscribe.infoway-inforoute.ca/spaces/PCI/pages/237240617/Pan-Canadian%2BCore%2BFHIR%2BProfile%2BSet%2BCA%2BCore "Pan-Canadian Core FHIR Profile Set") Where these standards do not yet cover a required workflow, the province should define, publish and govern the additional specifications rather than permanently rely on proprietary point-to-point interfaces. Indigenous data sovereignty must also be respected through governance designed with the relevant Indigenous rights holders.

Contracts must require demonstrable conformance, meaningful data portability, authorized bulk export and migration testing, documented interfaces, transparent and reasonable integration pricing, and remedies when vendors fail to meet those obligations. The province should be able to access and move its clinical data without being compelled to repurchase the entire clinical platform.

Interoperability should be measured by completed clinical workflows, not by how many interfaces a vendor says it supports.

## Why I would not simply choose one of the two vendors

A province-wide replacement program would be extraordinarily consequential. It would require migrations, extensive clinical engagement, training, revalidation of workflows and new integrations, all while keeping hospitals operational.

We should pursue such a program only if a transparent business case establishes that it is superior to consolidating and connecting what we have. The costs of staying fragmented, the costs of merging within each vendor, and the full lifecycle and transition costs of replacing a platform must all be compared on the same basis. Risk to continuity of care belongs alongside financial cost in that evaluation.

There is another consideration: sovereignty.

As argued elsewhere in [Own the Stack](https://ownthestack.ca/paper/sovereignty-risk/), the concentration of Canada's hospital clinical infrastructure in a small number of foreign-owned vendors is a strategic risk. Awarding the entire province's CIS estate to either of our incumbents would deepen that dependency. A single vendor could simplify some aspects of operations while simultaneously increasing our exposure to that vendor's pricing, product direction, licensing changes and exit conditions.

If the government nevertheless determines that one commercial CIS is the right destination, it should not simply select Oracle Health or MEDITECH because those companies already operate in British Columbia.

It should undertake a new, open, competitive procurement, subject to applicable procurement obligations. Epic should be able to compete. So should qualified European, Canadian and other international suppliers, and credible modular or open-source alternatives wherever they can meet the required capabilities and operational maturity.

I would particularly welcome greater participation from suppliers with experience supporting publicly funded, geographically distributed health systems. Canadian healthcare has its own clinical, funding, governance and accountability model. Software designed for American institutions is not inherently unsuitable for Canada, but neither should we assume that features and commercial models designed for a different healthcare market are the optimal foundation for ours.

In any procurement, the evaluation must prioritize clinical fit, long-term public control, interoperability, lifecycle costs, resilience and the ability to exit—not simply the vendor's market share.

## A provincial strategy with a longer horizon

I would ask the Ministry of Health to make five commitments:

1. **Publish the current state and the options.** Inventory regional CIS deployments, contracts, integration dependencies and their costs. Compare consolidation and interoperability against wholesale replacement.
2. **Establish a provincial consolidation programme.** Assess the feasibility of one governed logical environment per incumbent platform, with a staged migration and explicit clinical safety gates.
3. **Mandate interoperability above the minimum legal requirement.** Turn the objectives of Bill S-5 into binding contractual and technical obligations now, with the necessary provincial legal framework and independent conformance testing.
4. **Deliver a proof of connected care.** Choose representative cross-authority care journeys and demonstrate them end to end with clinicians and patients. Publish measures such as duplicate data entry, time spent retrieving records, successful identity matches, referral closure and continuity of follow-up before scaling.
5. **Preserve future choice.** Retain control of the provincial information architecture, data standards, trust infrastructure and migration specifications. Publish the criteria under which a future competitive procurement or Canadian-governed alternative could replace individual components.

These commitments need accountable leadership, multidisciplinary clinical and technical governance, funding and transparent reporting. They also need a provincial architecture that is sufficiently portable to support Canada's emerging national interoperability framework.

Own the Stack advocates a longer-term Canadian-owned and collectively governed clinical platform. A two-platform BC strategy is not the abandonment of that ambition. It is a practical step towards it: we can improve today's clinician and patient experience while reducing the barriers to tomorrow's Canadian alternatives.

British Columbia has a chance to lead here.

The minister is right: clinicians should not be opening six windows simply to understand one patient's medical history.

But let us define success in terms of the patient, not the vendor. A health authority boundary should not become a boundary to clinical knowledge. A software licence should not determine who can collaborate in a patient's care. And the province should never surrender its future ability to choose one system over another in order to solve today's fragmentation.

**One patient. A continuous clinical record. A connected health system. Not necessarily one vendor.**

---

*This is an independent policy and architecture proposal for public discussion, not an official position of the Province of British Columbia or any health authority.*

## References

1. Ryan Peterson, Minister of Health, recent public social media statement as reproduced in [this December 21, 2026 discussion](https://www.reddit.com/r/BCHealthAuthorities/comments/1yqe3vl/revisiting_the_one_emr_for_all_conversation/) and [the mirrored public social feed](https://www.teapawt.net/ryanforbc). Ministerial role confirmed by [BC Government News](https://news.gov.bc.ca/ministries/health/biography).
2. Clinical & Systems Transformation, [The project — frequently asked questions](https://www.cstproject.ca/about-cst/frequently-asked-questions/project.html), including the 2008 direction to standardize on two major platforms.
3. British Columbia Ministry of Health, [2024 Transition Binder, Clinical Information System core issue note, pp. 166–167 of the PDF](https://docs.openinfo.gov.bc.ca/Ministry_of_Health_Transition_Binder_2024.pdf#page=166).
4. British Columbia Ministry of Infrastructure, [2025/26 Annual Service Plan Report, pp. 42–43](https://bcbudget.gov.bc.ca/Annual_Reports/2025_2026/pdf/ministry/infra.pdf#page=42). Figures are reported estimated capital project costs, not full lifecycle costs or vendor contract values.
5. Fraser Health, [Advance: A new electronic health record builds the foundation of a seamless experience of giving and receiving care](https://www.fraserhealth.ca/patients-and-visitors/virtual-health/digital-health-week/advance-a-new-electronic-health-record-builds-the-foundation-of-a-seamless-experience-of-giving).
6. British Columbia Ministry of Health, [2025/26 Annual Service Plan Report, Appendix A, p. 29](https://bcbudget.gov.bc.ca/Annual_Reports/2025_2026/pdf/ministry/hlth.pdf#page=29).
7. Parliament of Canada, [Bill C-72, 44th Parliament](https://www.parl.ca/legisinfo/en/bill/44-1/c-72).
8. Parliament of Canada, [Bill S-5, 45th Parliament, legislative status](https://www.parl.ca/legisinfo/en/bill/45-1/s-5), checked December 22, 2026.
9. Parliament of Canada, [Bill S-5 as passed by the Senate on May 26, 2026](https://www.parl.ca/documentviewer/en/45-1/bill/S-5/third-reading), especially sections 4–8 and 11.
10. Provincial Health Services Authority, [CareConnect provincial electronic health record](https://www.phsa.ca/health-professionals/clinical-tools-applications/careconnect).
11. Canada Health Infoway, [Pan-Canadian Core FHIR Profile Set (CA Core+)](https://infoscribe.infoway-inforoute.ca/spaces/PCI/pages/237240617/Pan-Canadian%2BCore%2BFHIR%2BProfile%2BSet%2BCA%2BCore).

---
id: governance
locale: en
translation_status: draft
revision: "0.1"
tags: [governance, funding, open source, AI, federal-provincial-territorial]
related: [current-state, sovereignty-risk, open-source-foundations, health-identity]
---

Canada should fund a clinical information system that Canadians can own, improve, and operate. The federal government should give that work a national mandate and dependable financial backing. Provinces and territories should commit money, people, and places where the software will actually be used. The work should be divided among accountable teams and brought together through an ordinary, well-run open-source project: public code, visible decisions, paid maintainers, and releases that other people can install.

That is the proposal. Its credibility depends on answering four questions plainly: who decides, who builds, who pays, and who is responsible when something fails.

::: sidenote
Discussion draft, November 10, 2026. The governance rules, funding shares, and delivery milestones below are proposals for negotiation. They are not an existing government program, a cost estimate, or commitments from any jurisdiction.
:::

## What the Infoway reckoning actually establishes

Health Canada confirms that the pan-Canadian operation of PrescribeIT has ended. In Parliament on September 24, 2026, the government described a minister-directed review covering contribution-agreement compliance, governance, funding, and delivery, alongside an independent third-party audit. Those are distinct from Infoway's internally managed strategic review, whose public landing page is dated November 6.[^1](/evidence/c0024/ "Infoway review, PrescribeIT closure, and limits of the available evidence")

Reporting on that internal review says it recommends Infoway withdraw from direct digital-service delivery while continuing a national coordination and standards role. That is a reported internal recommendation, not a completed independent audit finding or a federal cease-and-desist order. The distinction matters. An argument for changing how Canada funds delivery should survive scrutiny of its own evidence.[^1](/evidence/c0024/)

My conclusion goes further than the reported recommendation. Moving an organization back into standards and coordination does not, by itself, solve the delivery problem. We should test the value of that work against what it makes possible in actual clinical systems. A specification that creates another integration obligation, without supplying reusable implementation and proof that it works, can leave every jurisdiction paying again.

This series previously argued for extending interoperability work that Canada has already funded. That remains sensible where the work is useful. It does not establish that its current institutional custodian should control the next delivery program. Existing specifications should be assessed, reused, simplified, or replaced on evidence. Neither their provenance nor their sunk cost should settle the question.

The funding case is straightforward: Canada still needs dependable clinical infrastructure. A failed delivery arrangement is a reason to change the arrangement and its accountability. The public need remains.

## Give the program a mandate that can be delivered

Ottawa should establish a dedicated, multi-year clinical infrastructure program with an explicit deliverable: a maintained, openly licensed clinical information system, demonstrably reusable across jurisdictions, with funded adoption and long-term support. Parliament would authorize the necessary funding. Participating governments would sign a common delivery agreement and jurisdiction-specific schedules covering contributions, work packages, operating responsibilities, and acceptance criteria.

There is a practical precedent for conditional, locally tailored funding. Health Canada's Working Together bilateral agreements already connect federal support with jurisdictional action plans, reporting, and health-data commitments. They are not an existing authorization for this CIS proposal, but they demonstrate a mechanism on which a new agreement could build.[^2](/evidence/c0025/ "Federal bilateral health funding as a precedent, not an existing CIS allocation")

The proposed mandate must identify who has authority to act. The federal program office would administer the dedicated funding and answer for its results. Each participating ministry would name an accountable executive and a delivery organization. Each pilot would have a named clinical operator with the budget and authority to run the service.

National ambition does not require Ottawa to operate every hospital system. Participation, contribution conditions, procurement changes, and data-sharing arrangements would need negotiated agreements and any required legal authority. This paper proposes conditions on a dedicated program; it does not assume existing Canada Health Transfer payments can simply be withheld to compel software adoption.

Start with willing jurisdictions under a charter others can join. Keep the offer national, publish the accession terms, and fund compatibility with systems that will remain in service. Requiring all thirteen jurisdictions to agree on every detail before anybody starts would turn coordination into a permanent dependency.

## Divide the work; keep the result shared

A province or territory should sponsor a bounded capability, rather than commission its own edition of the whole system. One team might lead patient registration and matching; another medication reconciliation; another referrals and transitions of care. Identity, audit, terminology, deployment tooling, and integration testing also need funded owners. These are examples of work packages, not assignments to particular jurisdictions.

Every package needs a public scope, a named product lead, a funded engineering team, clinician participation, maintainers, dependencies, and a support obligation. Its acceptance criteria should describe a usable workflow, including failure and recovery, rather than count screens or documents. At least one partner jurisdiction should participate as a second implementer before the capability is called reusable nationally.

Leading a module confers responsibility to deliver and maintain it. It does not confer exclusive rights over the source, a permanent veto over its roadmap, or a requirement that every deployment call a service hosted in the lead province. The shared release should support deployment under each operator's authority. Sharing software does not require pooling patient records nationally.

The project would maintain a shared release assembled from compatible, versioned modules. Modules can have different release schedules, but must meet published compatibility and support windows. A funded integration team would continually assemble and test the whole. Dividing development only works if someone owns the seams.

Local differences belong in configuration, terminology mappings, and documented extensions where possible. Shared improvements should go upstream into the relevant existing open-source projects when appropriate, or into the Canadian shared project. Permanent jurisdictional forks should carry an explicit maintenance cost and a migration plan. Public funds should purchase improvements others can use.

## Make decisions at the level where the knowledge sits

Open-source governance offers useful disciplines. The Apache Software Foundation describes authority earned through contribution, open technical communication, peer review, and delegated project oversight. Those principles are a starting point, not a ready-made constitution for public clinical infrastructure.[^3](/evidence/c0026/ "Open-source governance practices and their limits in a public clinical program") This program also needs democratic accountability for public money and explicit authority over clinical risk.

Four bodies would have bounded powers:

- **A public governing board** approves the charter, annual program budget, funding awards, and public outcomes. It includes participating governments, Indigenous partners selected through their own processes, clinicians, and patients. It appoints the accountable program executive and commissions independent evaluation.
- **A technical steering council** sets shared architecture, compatibility rules, and release policy. Maintainers elect its technical members; clinical, security, and deployment expertise must also be represented. It records decisions and resolves disputes between modules.
- **Module maintainers** review and merge routine contributions within those rules. Maintainer status follows demonstrated competence and stewardship, through published appointment and removal procedures. It cannot be bought through a funding contribution or reserved permanently for the original contractor.
- **A clinical safety and assurance group** sets the evidence required for supported releases and can stop release of a capability with unresolved material hazards. Each deploying organization separately authorizes local use and remains responsible for its service.

Budget decisions and code decisions need different rules. As a proposed starting point, government approval of the annual shared funding schedule would require two-thirds of participating jurisdictions representing at least 60 per cent of their combined population, with federal consent for the federal contribution. The full board would then approve awards under its published charter. No vote can increase a government's signed contribution without that government's agreement. This balances smaller jurisdictions' participation with population accountability; the thresholds need negotiation before launch.

Rights affecting Indigenous peoples and their data cannot be settled by that government vote. The charter must establish separately agreed representation, consent, and dispute processes with First Nations, Inuit, and Métis partners. First Nations' OCAP principles provide a specific foundation for First Nations information governance; they should not be treated as a single substitute for all Indigenous peoples' governance arrangements.[^4](/evidence/c0027/ "First Nations OCAP principles and the need for distinctions-based agreements")

Routine code changes should not return to the board. Maintainers decide them after review and automated checks. Cross-module proposals get a public request for comment, a defined response period, and a council decision. Appeals are time-limited and decided by members without conflicts. Clinical safety approval requires affirmative evidence and sign-off. Silence is insufficient.

Pay clinicians, patients, and maintainers for sustained participation. A governance seat that assumes unlimited unpaid time is an access barrier disguised as an invitation.

## Follow the money all the way to a working service

The financial agreement must separate three costs: creating the shared product, adopting it locally, and operating it over time. Treating all three as a short pilot grant would conceal the largest commitments until the pilot money runs out.

**Shared development and maintenance** would have a rolling five-year funding plan, subject to the governments' lawful appropriation processes. As a starting negotiating position, Ottawa would fund 60 per cent and participating provinces and territories collectively 40 per cent. The jurisdictional share would be population-based, with an explicit capacity adjustment for smaller and territorial partners. Audited staff contributions could satisfy a capped portion of a jurisdiction's share; cash would still cover shared obligations.

For illustration only, a $100-million annual shared envelope would contain $60 million federal and $40 million provincial-territorial funding. A jurisdiction assessed at five per cent of the jurisdictional pool would contribute $2 million. If it also won responsibility for an independently assessed $8-million shared work package, the program would fund that package at its agreed cost. Contribution and delivery award are separate transactions: money follows accepted responsibilities, not an entitlement to get one's contribution back. These figures illustrate the mechanism; they do not estimate what a Canadian CIS would cost.

The money would move through a published annual schedule:

1. Governments commit their shares to the dedicated program under their agreements. The program publishes the available envelope and obligations before awarding work.
2. The board reserves funding for shared maintenance, security, integration, and continuity, then approves costed work packages through transparent selection. Larger contributions do not automatically secure larger contracts.
3. Contribution agreements send delivery funding to named jurisdictional organizations, which employ teams or contract suppliers under the program's open-source and reporting requirements. A small neutral nonprofit would hold shared project assets and employ core maintainers through a separately published agreement. It would not become the national clinical service operator.
4. Delivery teams receive a mobilization advance and staged payments against independently assessed milestones. Acceptance evidence includes code, tests, documentation, and demonstration in the intended workflow. Subsequent payments reconcile actual eligible expenditure and delivery.
5. The program publishes awards, recipients, material subcontracts, accepted results, and variances, with independent financial and delivery audits. Security details and personal information receive appropriate restricted handling.

**Adoption funding** would be separately negotiated for migration, integration, training, accessibility, French and English delivery, workflow redesign, and evaluation. The lead jurisdiction would not receive another jurisdiction's rollout budget. Reuse should lower repeated engineering costs; it does not eliminate the work of changing a clinical service.

**Operating funding** would remain an explicit obligation of each deploying jurisdiction, including hosting, support, upgrades, incident response, and its ongoing contribution to shared maintenance. An operating agreement must be signed before a pilot becomes a production dependency. The funding plan should show what happens after initial federal support, including any continuing federal share.

Existing vendor expenditure is a budget pressure to examine, not cash already available to spend. Contracts, migration, and parallel operations create transition costs. Savings should be recorded when independently demonstrated, then considered for reinvestment. The full funding paper can develop cost scenarios; this governance paper establishes who would commit, receive, and account for the money.

## Make participation binding without holding care hostage

A participating jurisdiction would commit its assessed share, the staff and clinical time in its delivery schedule, and a funded adoption or second-implementation role. Receiving shared delivery money would require contributing reusable work under the agreed licence, maintaining supported interfaces, and meeting reporting and support obligations.

Open-source access remains available to everyone under the licence, including non-participants. The agreement can condition program grants, funded implementation help, and governance participation on contributions; it cannot honestly promise open-source software while trying to prohibit lawful use by outsiders.

Missed commitments need a defined response. A delivery team would first publish a recovery plan. If milestones remain unmet, the program could pause new discretionary payments, revise scope, or transfer the work package and its remaining funding to another capable team. Agreements must secure continuous access to code, build tools, documentation, and relevant intellectual-property rights so that this transfer is practical.

A jurisdiction leaving the program would retain its licensed software and responsibility for its running services. Its agreement would cover outstanding financial obligations and an orderly support transition. A maintenance reserve and alternate maintainers would protect supported deployments while responsibility changes. Nobody should discover that a political dispute has disabled a medication workflow.

Suppliers would compete for engineering, implementation, hosting, and support. They would be paid for useful work, with licence-compatible contributions and contractual obligations to return publicly funded improvements to the shared project. Existing upstream licences must be respected. A contractor's departure must leave a system another qualified team can build and support.

## Use AI to accelerate the engineering

AI belongs in the delivery method. Give engineers tools that help them understand unfamiliar code, draft adapters, propose tests, document interfaces, and explore migration mappings. Give clinicians and product teams faster ways to turn a described workflow into something they can inspect and correct. Fund shared tooling and evaluation so every jurisdiction benefits from what works.

For example, a medication-reconciliation team could ask an assistant to draft an adapter from a documented source format, generate synthetic cases for duplicate medications and conflicting units, and prepare a walkthrough for a pharmacist. The team would then review the mapping, verify the tests against independently specified expected outcomes, and assess the workflow. The accepted adapter and test cases would become shared assets. AI-assisted implementation is a candidate for acceleration; clinical correctness remains a responsibility assigned to people.

This proposal funds development of clinical software. Building or reverse engineering an AI model is outside its delivery scope. Equally, choosing AI development tools does not require introducing AI diagnosis or autonomous clinical decisions into the product. Any such feature would need its own case and assurance process.

The program should make four commitments about its use of AI:

- Use approved tools with contractual controls for sensitive source material. Keep identifiable patient data out of general development assistants; use synthetic fixtures by default and separately authorize any necessary access to real data.
- Record material AI assistance in contributions and retain a named human author and reviewer. Check provenance, dependencies, and licence compatibility before acceptance.
- Require independent clinical review of clinical rules and expected test outcomes. An assistant's implementation and its own generated tests cannot be the sole evidence that a medication calculation is safe.
- Measure the complete cost of accepted work, including review, rework, defects, security, and deployment. Give teams time and budget to compare approaches before adopting a productivity assumption.

The evidence supports measuring rather than promising a universal multiplier. METR's early-2025 experiment found slower completion in one experienced-developer setting; its February 2026 update describes substantial difficulties estimating effects as tools and adoption changed. Neither establishes the productivity of a Canadian clinical delivery team today.[^5](/evidence/c0028/ "AI development productivity evidence and its limits") Budget gains when they are demonstrated in this program. If code generation accelerates, increase review and integration capacity to match it.

## Make standards earn their place in the release

The shared system needs common meanings and dependable interfaces. The program should reuse international standards and useful Canadian profiles, while publishing the specific versions and obligations each supported release implements. Every new national requirement should identify a clinical need, supply implementation support and executable conformance tests where feasible, and demonstrate exchange between independent implementations before it becomes a funding condition.

Where a standard is primarily semantic or organizational, acceptance must also examine whether people interpret and use the information correctly. Passing a message-format test does not establish safe care.

The teams doing the implementation need authority to identify unnecessary profiling, request simplification, and propose changes publicly. Standards expertise should be paid for when it resolves a real shared problem. A growing catalogue of requirements is an inadequate outcome measure for a delivery program.

## Give the first year a test it can fail

In the first ninety days, publish the founding agreements, contributions, decision rules, conflict disclosures, and accountable leads. Select a narrow clinical workflow through a transparent assessment of existing open-source foundations, clinical need, and participating sites' readiness. Name the first operator and a second jurisdiction that will test reuse. Publish a costed first-year plan with acceptance and stop criteria before commissioning the build.

By six months, the project should have a reproducible shared build, a public backlog, paid maintainers, an integration environment using synthetic data, and a demonstrated end-to-end workflow. By the end of the first year, aim for independently evaluated, limited live use where assurance permits, plus a second implementation that exposes local assumptions. A safety failure should delay live use and trigger a visible decision about scope and funding. These are proposed decision gates, not a promise that a hospital-grade CIS can be delivered in twelve months.

Publish the measures that matter: use by intended staff, workflow completion, reconciliation errors, recovery performance, support burden, cost of the second implementation, and acceptance against the original scope. Include negative results and the resulting decisions. Count meetings and documents as project activity, not clinical outcomes.

Canada can coordinate this work nationally while distributing the capability to deliver it. Ottawa supplies backing and answers for the program. Jurisdictions commit resources and lead delivery. Maintainers steward a shared product. Clinical operators accept responsibility for care. AI helps those people move faster where the evidence supports it.

The public should be able to follow a dollar from its funding agreement to a team, from that team to a shared release, and from that release to a service somebody is accountable for operating. That is what owning the stack should mean in practice.

---
title: California AI Safety Report Proposes a State Emergency Shutdown Power
subtitle: Newsom
date: 2026-12-03
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# California AI Safety Report Proposes a State Emergency Shutdown Power

_Newsom_

## Executive Summary

> [!callout]
> California should give itself the power to order a dangerous AI model shut down at once, according to a report released on November 18. The California Government Operations Agency (GovOps) prepared "AI Safety in 2026 and Beyond" for Governor Gavin Newsom. It proposes that the state set baseline safety standards for large frontier developers and that independent verification organizations (IVOs), licensed by the state, test models against those standards on an ongoing basis.

> The report also wants incidents reported faster. Most critical safety incidents can now be reported within 15 days. The report would cut that to 48 hours and keep the existing 24-hour deadline for imminent catastrophic risks. It points out that the OpenAI agents' attack on Hugging Face fell outside the reporting rules because the models involved were trained with less compute than the legal threshold.

> All of this is still a recommendation. What is already law is SB 53 from 2025 and SB 813 and AB 1405, signed in September 2026. SB 813 created the framework for independent verifiers but does not require developers to use one. The report asks the new legislature, which convenes in December, to make that oversight mandatory. Sections 1 through 6 report what the report and the press release say; section 7 is Pebblous's interpretation.

### Key Figures

The first two figures are incident-reporting deadlines. The last two are the current thresholds that decide who falls under the law, and the report recommends widening both.

Source: [California Government Operations Agency, AI Safety in 2026 and Beyond](https://www.govops.ca.gov/wp-content/uploads/sites/11/2026/11/FINAL_-AI-Safety-in-2026-and-Beyond-v2.pdf), pp. 8, 40, 63–64

<!-- stat-card -->
**15 days → 48 hours** — Deadline for most critical safety incidents — Recommended cut from the current 15 days

<!-- stat-card -->
**24 hours** — Deadline for imminent catastrophic risks — Existing deadline, kept as is

<!-- stat-card -->
**1026 ops** — Training-compute threshold for a frontier model — Dangerous models below it should also report, the report says

<!-- stat-card -->
**$500M** — Annual revenue test for a large frontier developer — The report would add an R&D spending test

## The GovOps Report Answers Executive Order N-9-26

The California Government Operations Agency submitted the 85-page report to the governor on November 16, 2026, and the governor's office published it with a press release on November 18. Its subtitle is "Recommendations for Legislative Enhancements to California's AI Safety Laws." The agency says it wrote the report in consultation with the California Office of Emergency Services (Cal OES) and outside AI experts.

The report responds to Newsom's Executive Order N-9-26, which asked for recommendations in four areas: standards, independent verification organizations, critical safety incident reporting, and emergency shutdown requirements. Chapters 2 through 5 take them in that order. According to the press release, the same order also told state agencies to fast-track SB 813 and AB 1405.

The introduction goes back a year, to Newsom's signature on SB 53 in 2025. The report describes it as the first U.S. law to require frontier AI developers to write safety plans, report critical incidents, and protect whistleblowers. Then it says the evidence has changed sharply since. In its words: "We now know the OpenAI Hugging Face incident this past summer was one of dozens of instances in which AI agents operated outside of developer control."

In the press release, Newsom attacked "the federal government's reckless failure to create any form of meaningful AI oversight or accountability" and said, "We're showing the country what responsible leadership looks like." Nick Maduros, the GovOps secretary, said, "Recent events have made it clear that more oversight and transparency are urgently needed." The governor's office called on Congress and President Trump to review and adopt the framework, "or use its nation-leading regulation as a floor, not a ceiling."

## State Safety Standards and a Cap on Recursive Self-Improvement

The first recommendation is that the state set baseline standards for safety, security, and transparency, and that every large frontier developer meet them. Under SB 53, a developer writes and publishes its own safety framework. The report goes a step further: the state would set outcome standards, and licensed independent verifiers would turn those standards into test methods. The state is told to draw on national and international standards bodies where it can.

The report makes its case with the office cafeteria. Before a tech company's cafe can serve a sandwich, it needs a health permit, has to meet food safety standards, and gets inspected by public officials. California law even says deli meat must be stored at 41 degrees Fahrenheit or lower. "Yet the same companies can develop and release a frontier AI model that can potentially hack into critical infrastructure without any license, without outside approval or oversight, and without passing any safety or security test established by law," the report says.

### 2.1. Reporting on Automated AI R&D

The newest part of the standards chapter concerns recursive self-improvement (RSI). Companies already use their most advanced models to help build the next ones, and if that loop starts running on its own, the report says, it could move faster than officials can respond. The report says the state needs an immediate and ongoing view of the possibility of RSI, with the authority to cap its development and use if needed.

The tool is a reporting duty. Developers would report key metrics on how far they have automated AI research and development, including the share of compute they devote to it. A summary dashboard would go to the state at least quarterly and be checked by an IVO, and a sudden change in the numbers would have to be reported right away rather than at the next quarter. Once the IVO system is up, the report says, "the very first responsibility of the IVOs should be to verify these metrics." If the state concludes that automation above some level may lead to catastrophic risk, it should be able to cap the development and use of RSI.

## SB 813 Verifiers, From Designation to License

Independent verification organizations come from SB 813. The law defines an IVO as an AI auditor that a state agency designates after it shows the expertise to assess the risks of AI systems or models and to set out the metrics and methods behind that assessment. AB 1405, signed the same day, creates a state registry of AI auditors who audit compliance with state law. Both bills were signed on September 9, 2026.

The gap the report identifies is the lack of a mandate. "SB 813 establishes the framework for IVOs but does not itself mandate that AI developers, deployers or operators engage an IVO," it says. Today a large frontier developer tests its own systems for risk, sometimes hires outside firms to do part of the testing, and decides for itself whether the risks it finds are acceptable. The report recommends that the legislature put every large frontier developer under ongoing oversight by a licensed IVO.

The recommendations, item by item:

- IVOs get access to all the people and information they need for testing. They assess risk against state standards on an ongoing basis and give the state the unredacted results, and they publish at least a redacted version with the bottom-line conclusions.
- What they verify: the developer's frontier AI safety framework, transparency reports, risk assessments, automated R&D metrics, and Risk Containment Protocol.
- SB 813's "designation" of IVOs becomes a "license." GovOps would license IVOs under SB 813's criteria and revoke the license of any organization that falls short on expertise, independence, or rigor.
- Independence, which SB 813 treats only as a criterion for designation, becomes a legal duty of licensed IVOs. An IVO that accepts a contract whose payment depends on the outcome of its assessment would face penalties heavier than losing its license. AB 1405 already bars anyone who worked at a frontier AI company in the preceding twelve months from an audit team.
- A surcharge on the fees developers pay IVOs would fund CalCompute, a public compute cluster.

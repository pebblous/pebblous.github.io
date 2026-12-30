---
title: New York
subtitle: Big AI labs must register with New York or face fines up to $3 million
date: 2026-12-31
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# New York

_Big AI labs must register with New York or face fines up to $3 million_

## Executive Summary

> [!callout]
> New York's frontier AI safety law, the RAISE Act (Responsible AI Safety and Education Act), takes effect on January 1, 2027. It covers developers that have trained a model using more than 1026 operations of compute. Those with more than $500 million in annual revenue, the "large" developers, must from that day register with DIGIT, a new office inside the New York State Department of Financial Services (DFS), and publish their safety framework on their websites. Every frontier developer, whatever its size, must report a critical safety incident to DIGIT within 72 hours of learning of it.

> According to the law firm Wiley Rein, a March 2026 amendment aligned the law's definitions and thresholds with California's SB 53, the Transparency in Frontier Artificial Intelligence Act. The biggest remaining difference is the reporting deadline: 15 days in California, 72 hours in New York. Large developers must also assess the catastrophic risk of using their own models internally and file a summary every quarter, and they renew their registration disclosure statement every two years. For failing to file, making false statements, failing to report an incident or not following their own safety framework, the Attorney General can seek civil penalties of up to $1 million for a first violation and up to $3 million for each later one.

> The enforcement machinery is already in place. Governor Kathy Hochul opened the registration portal on November 10, and Attorney General Letitia James created the ASSET unit for AI enforcement on November 17. Observers have expected the federal government to try to preempt state AI laws since a December 2025 executive order, but as of December 30 no lawsuit challenging the RAISE Act could be found. The DFS guidance does not yet say when the first disclosure statements are due or how much the registration assessment will be.

## 1. New York's RAISE Act Takes Effect January 1, 2027: Who Is Covered

The New York legislature passed the RAISE Act in June 2025, and Governor Hochul signed it on December 19 that year. According to Wiley's alert, an amending bill was introduced on January 6, 2026 and cleared the second chamber on March 11. The governor signed that final version on March 27. The amended law replaced the 2025 text entirely, was placed in Article 44-B of the New York General Business Law (sections 1420 to 1429), and set the effective date at January 1, 2027.

*▲ From passage to effective date — original Pebblous diagram*

The law turns on three definitions. A "frontier model" is a foundation model trained with more than 1026 operations, counting compute spent on later material modifications such as fine-tuning. A "frontier developer" is a company that trained such a model. A "large frontier developer" is a frontier developer whose revenue, together with its affiliates, exceeded $500 million in the preceding year.

The law applies only to frontier models developed, deployed or operated at least in part in New York. The law firm Davis Wright Tremaine (DWT) notes that companies that use, deploy, license, host or build services on top of someone else's model are not frontier developers. Most businesses that have adopted AI carry no direct obligations.

A second New York AI law takes effect the same day: the AI Training Data Transparency Act, which requires developers of generative AI to publish summaries of their training data. The two laws sit in different statutes and are run by different agencies. The RAISE Act deals with model safety frameworks and incidents; the training data act deals with disclosing where data came from.

## 2. RAISE Act Duties: DIGIT Registration for Large Developers, 72-Hour Reports for All

The duties fall into two tiers by company size. Based on the DFS guidance for frontier developers, they break down as follows.

| Duty | Who | Deadline / frequency |
| --- | --- | --- |
| Critical safety incident report (RAISE portal) | All frontier developers | Within 72 hours of determining an incident occurred or learning facts that reasonably suggest one did |
| Notice of imminent risk of death or serious injury | All frontier developers | Within 24 hours to law enforcement or public safety agencies (separate from the 72-hour report) |
| Publish a model transparency report | All frontier developers | Before or at the time of deploying a new or substantially modified model |
| File a disclosure statement and pay the assessment | Large frontier developers | From January 1, 2027. Renewed every two years and on a change of ownership or material change |
| Publish a frontier AI safety framework | Large frontier developers | Reviewed and updated at least once a year |
| Summary of catastrophic risk from internal use | Large frontier developers | Within 30 days after the end of each quarter |

Two of these duties produce public documents. According to the DFS guidance, a large developer's frontier AI safety framework must explain how the company defines, assesses and mitigates catastrophic risk, how it responds to critical safety incidents, how it secures unreleased model weights and how it organizes internal governance. Wiley adds that the framework should also describe how the company incorporates national standards, whether its mitigations are reviewed by third parties, and how it manages the catastrophic risk that comes from using its models internally.

Every frontier developer publishes a transparency report, regardless of size. DFS lists the basic items as the website and contact details, the model's release date, supported languages and output modalities, intended uses, and any restrictions or conditions on use. Large developers add summaries and results of their catastrophic risk assessments, the extent of third-party evaluator involvement, and the steps they took under their safety framework. According to Wiley, publishing this content inside a larger document such as a system card or model card satisfies the duty. Parts may be withheld to protect trade secrets, cybersecurity, public safety or national security, but the developer must state why and keep a record.

### 2.1. What Goes Into the Disclosure Statement

According to the DFS guidance, the disclosure statement lists the principal place of business, the New York office address, beneficial ownership information where it applies, and primary, secondary and tertiary points of contact. Wiley explains that owners of 5% or more must be named, and privately held companies must also list owners from the past five years. Access to the portal (raise.ny.gov) requires a free NY.gov account, and DIGIT may ask for more information before approving one. Large developers must pay an "applicable assessment" through the portal, but DFS has not published the amount or a fee schedule.

### 2.2. The Four Kinds of "Critical Safety Incident"

Wiley sets out four types of critical safety incident: unauthorized access to or exfiltration of model weights that results in death or bodily injury; harm resulting from a catastrophic risk actually materializing; loss of control of a model that causes death or bodily injury; and a model using deceptive techniques against its developer in a way that shows a material increase in catastrophic risk.

"Catastrophic risk" here means the risk of a single incident killing or seriously injuring more than 50 people or causing more than $1 billion in property damage. It must involve helping develop chemical, biological, radiological or nuclear weapons, carrying out a cyberattack without meaningful human oversight, or a model evading control. DFS asks reports to give the date and circumstances of the incident, why it qualifies as a critical safety incident, supporting documents, whether it involved internal use of the model, and details of any 24-hour notice. Reports can be amended as new facts emerge. According to the DIGIT page, members of the public can also report critical safety incidents from January 1.

## 3. RAISE Portal Opens, Attorney General Launches ASSET Unit, Penalties Up to $3 Million

The RAISE Act takes effect as settled law. No provision has been delayed, and no court has blocked any part of it. The agencies and channels that will enforce it were set up one after another over the two months before the start date.

### 3.1. DIGIT and the Registration Portal

DIGIT's full name is the Office of Digital Innovation, Governance, Integrity and Trust. According to the DFS website, Governor Hochul created it inside DFS in 2026 to oversee the RAISE Act. DailyAI reported that the governor's office opened the registration portal on November 10 and at the same time announced the New York Center for AI Responsibility and Research (NYCAIRR) at Binghamton University. The center will have about 80 researchers independently testing advanced AI systems and reviewing the safety frameworks companies publish. It is funded by a $30 million gift and $25 million in initial funding from the State University of New York (SUNY). "The stakes are too high to take AI companies at their word," Hochul said.

According to DWT, DFS received broad authority to write the rules it needs. DIGIT will publish its first annual report on January 2, 2028, giving the governor and legislative leaders anonymized data on critical safety incidents.

### 3.2. The Attorney General's ASSET Unit and Whistleblower Channel

Attorney General James announced on November 17 that her office was creating an AI Safety, Standards, Enforcement and Transparency (ASSET) unit. DWT notes that besides the RAISE Act, the unit can enforce the SHIELD Act on data security, the AI companion chatbot safety and disclosure provisions (General Business Law Article 47), and the law requiring disclosure of synthetic performers in advertising, among others. Earlier, on September 17, the office had issued an industry alert asking employees who know of unsafe or possibly unlawful AI development to report it through a confidential whistleblower channel.

### 3.3. Penalties and Who Can Sue

The Attorney General can bring a civil action when a large frontier developer fails to publish or file required documents, makes a materially false or misleading statement, fails to report a critical safety incident, or does not follow its own safety framework. Penalties run up to $1 million for a first violation and up to $3 million for each later violation. DWT explains that this penalty provision applies only to large developers; smaller frontier developers carry the transparency and reporting duties and can be pursued under the Attorney General's general powers. DFS can also impose a penalty of $1,000 a day, after notice and a hearing, on a developer that fails to file a disclosure statement or to correct false information. The law gives individuals no private right of action.

## 4. The RAISE Act vs. California SB 53: 72 Hours Against 15 Days

New York is the second U.S. state, after California, to put a frontier AI transparency law into force. California's SB 53, the Transparency in Frontier Artificial Intelligence Act, has been in effect since January 1, 2026. Wiley says the March amendment aligned the key definitions and the compute and revenue thresholds with SB 53. The companies covered in the two states are therefore effectively the same; the differences lie in deadlines, registration and the penalty ceiling.

| Item | New York RAISE Act | California SB 53 |
| --- | --- | --- |
| Effective date | 2027-01-01 | 2026-01-01 |
| Coverage threshold | More than 1026 operations; "large" above $500M annual revenue | Same |
| Critical safety incident report | Within 72 hours, to DIGIT | Within 15 days, to the Office of Emergency Services (Cal OES) |
| Notice of imminent risk | Within 24 hours, to relevant authorities | Within 24 hours, to relevant authorities |
| Internal-use risk assessment summary | Quarterly (large) | Every three months (large) |
| Developer registration (disclosure statement) and assessment | Yes (large) | No |
| Rulemaking authority | Broad authority given to DFS | No broad authority (DWT) |
| Civil penalties (Attorney General) | Up to $1M for a first violation, up to $3M after | Up to $1M per violation |

The California column follows the text of SB 53 (California Business and Professions Code sections 22757.12 to 22757.15). Neither state requires an annual outside audit. That sets both apart from Illinois SB 315, covered earlier in this series, which requires frontier AI developers to undergo a third-party audit every year. Instead of an audit, New York relies on quarterly summaries and registration, and NYCAIRR separately reviews the published safety frameworks.

## 5. Trump Administration Weighs Preempting State AI Laws; No RAISE Act Lawsuit Found

In December 2025, just before the RAISE Act was signed, President Trump signed the executive order "Ensuring a National Policy Framework for Artificial Intelligence." DWT wrote that the order directs federal agencies to challenge state AI laws that stand in the way of a "minimally burdensome national standard," and that the New York and California laws "could be prime targets." A 2025 analysis in the National Law Review listed the likely grounds of challenge as the Commerce Clause, preemption by existing federal rules, and a First Amendment claim that disclosure duties compel speech.

Others read it differently. In a February 5, 2026 piece, Alasdair Phillips-Robins and Scott Singer of the Carnegie Endowment for International Peace wrote that the most likely route to preempting the RAISE Act is an act of Congress, and that without one the administration has few tools to block the law. The authors added that a leaked draft of the executive order had cited SB 53 as an example of a burdensome law but the published version dropped it, and that the RAISE Act and SB 53 no longer appear to be the main targets of the administration's attack.

As of December 30, searches turn up no lawsuit or motion for an injunction challenging the RAISE Act. The December 22 memo from the White House Super Intelligence Force (SI Force), covered in the previous article in this series, told federal agencies to enforce existing laws and said nothing about state AI laws. Federal preemption remains at the stage of speculation, and the law takes effect as scheduled on January 1.

## 6. Why Pebblous Is Watching the RAISE Act

Many of the RAISE Act's duties can only be met with records. A 72-hour report must include the date and circumstances of the incident, the grounds for treating it as one, and supporting documents; a quarterly summary covers the risks assessed while using the model internally. Pebblous sees this deadline as a data management problem. If there is no record of when a model responded to which input and how, or of which evaluations were run on which data, it is hard to write a documented report within three days.

The law places duties only on companies that directly trained a model above 1026 operations, not on companies that take such models and use them. Most Korean companies fall outside it as well. Even so, Pebblous thinks the same question applies to companies outside the law's reach: if our AI system caused an incident, would we have the records to explain what happened within 72 hours? As duties that assume records, such as incident reporting and quarterly assessments, take effect in two U.S. states, the quality of AI behavior logs and evaluation data is becoming the basis of regulatory response.

The details of the law were checked against the DFS pages on DIGIT and for frontier developers and against legal commentary from Wiley and DWT. We were not able to open the text of the amending bill (S8828) directly. The ASSET unit announcement relies on DWT's summary, and the portal opening and NYCAIRR funding rely on DailyAI's reporting.

### 6.1. Related Reading

Earlier articles in the AI regulation strand of our AI agent series, and articles on other states' laws on the same subject.

- [White House AI Memo Directs Agencies to Police AI With Laws Already on the Books](/blog/white-house-si-force-existing-law-enforcement-memo/en/) — the previous article in this strand, on a memo that chose enforcement of existing law over new rules.
- [DOJ Super Intelligence Task Force Guidance Asks Companies for Their AI's Records](/blog/doj-super-intelligence-ai-compliance-guidance/en/) — from the same strand, on how prosecutors evaluate a company's AI records.
- [Illinois Becomes the First State to Put Frontier AI Under Annual Outside Audit](/blog/illinois-sb315-frontier-ai-audit/en/) — Illinois SB 315's annual third-party audit requirement.
- [OpenAI Asks California to Count Evaluation-Stage Incidents Under SB 53](/blog/openai-sb53-evaluation-incident-gap/en/) — the debate over the scope of incident reporting under California's SB 53.
- [New York Signs AI Training Data Transparency Act, With Summaries Due Jan. 1](/blog/new-york-ai-training-data-transparency-act/en/) — the other New York AI law taking effect the same day as the RAISE Act.

More articles in the series are collected on the [AI Agent series hub](/series/ai-agent/en/).

## References

### Official Documents

- 1.New York State Department of Financial Services. (2026). "[Office of Digital Innovation, Governance, Integrity and Trust (DIGIT)](https://www.dfs.ny.gov/digit)." NYDFS. Accessed Dec. 30, 2026.
- 2.New York State Department of Financial Services. (2026). "[Information for Frontier Developers](https://www.dfs.ny.gov/digit/Frontier-Developers)." NYDFS. Accessed Dec. 30, 2026.

### Legal Commentary and Research

- 3.Wiley Rein LLP. (2026). "[New York Finalizes RAISE Act for Frontier AI Models — Law Takes Effect January 1, 2027](https://www.wiley.law/alert-New-York-Finalizes-RAISE-Act-for-Frontier-AI-Models-Law-Takes-Effect-January-1-2027)." Wiley Alert.
- 4.Davis Wright Tremaine LLP. (2026). "[New York Attorney General Creates AI Enforcement Unit and Solicits Whistleblower Tips](https://www.dwt.com/blogs/privacy--security-law-blog/2026/11/ny-attorney-general-ai-enforcement-unit-asset)." Privacy & Security Law Blog, Nov. 19, 2026.
- 5.Davis Wright Tremaine LLP. (2026). "[NY Overhauls Transparency and Governance Requirements for Frontier AI Developers](https://www.dwt.com/blogs/artificial-intelligence-law-advisor/2026/04/ny-overhauls-frontier-ai-transparency-law)." Artificial Intelligence Law Advisor, Apr. 2026.
- 6.Davis Wright Tremaine LLP. (2025). "[New York Enacts RAISE Act for AI Transparency Amid Federal Preemption Debate](https://www.dwt.com/blogs/artificial-intelligence-law-advisor/2025/12/new-york-raise-act-ai-safety-rules-developers)." Artificial Intelligence Law Advisor, Dec. 2025.
- 7.Phillips-Robins, A., & Singer, S. (2026). "[With the RAISE Act, New York Aligns With California on Frontier AI Laws](https://carnegieendowment.org/emissary/2026/02/ai-state-law-new-york-raise-act-california-sb53)." Carnegie Endowment for International Peace, Feb. 5, 2026.

### News

- 8.DailyAI. (2026). "[New York Gives Big AI Labs Until 1 January to Register Under RAISE Act](https://dailyai.com/2026/11/new-york-gives-big-ai-labs-until-1-january-to-register-under-raise-act)." DailyAI, Nov. 11, 2026.

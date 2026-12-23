---
title: ISO 25058 and 25059: International Standards for AI Quality Evaluation
subtitle: Quality model and test guidance behind Samsung and KTC AI evaluations
date: 2026-12-22
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# ISO 25058 and 25059: International Standards for AI Quality Evaluation

_Quality model and test guidance behind Samsung and KTC AI evaluations_

## Executive Summary

> [!callout]
> ISO/IEC 25059:2023 and ISO/IEC TS 25058:2024 address the quality of AI systems. ISO 25059 organizes quality characteristics such as functional correctness, robustness and user controllability. TS 25058 guides evaluation using that quality model. [[1]](#ref-1) [[2]](#ref-2)

> Samsung’s AI appliances and KTC’s industrial AI testing services illustrate their use in product and service evaluation. Preparing a test requires more than a model accuracy figure: teams need operating conditions, acceptable errors and reviewable evidence. [[4]](#ref-4) [[5]](#ref-5)

> As of 22 December 2026, the published edition of ISO 25059 remains the 2023 edition. Its second edition is a Final Draft International Standard, or FDIS, and has not been published. Tests against the current edition and preparations for the revision need separate records. [[3]](#ref-3)

## ISO 25059: Quality Beyond an Accuracy Figure

ISO/IEC 25059 provides a quality model so developers and users can specify needs in consistent terms. It covers product quality and quality in use, adapting the SQuaRE software quality model to AI systems. The scope of an actual product test can include deployment hardware, software and user interfaces as well as the model. [[1]](#ref-1)

Consider an AI system inspecting manufactured parts. If almost every part is good, labelling everything good can produce high overall accuracy. Evaluation needs to distinguish missed defects from false alarms, and also examine changes in lighting and situations requiring human intervention. The questions below illustrate how selected characteristics can be applied; they are not a universal test checklist.

| Selected ISO 25059 characteristic | Question for a parts-inspection system |
| --- | --- |
| Functional correctness | Does it produce correct results within specified limits? How often does it miss defects or flag good parts? |
| Robustness | Does it maintain the required level under unfamiliar parts or changed lighting and inputs? |
| User controllability | Can the responsible user intervene and correct its operation when needed? |
| Transparency | Can stakeholders find the operating conditions, limitations and information needed to understand its behaviour? |
| Functional adaptability | Where adaptive behaviour is required, does the system adapt as intended? |

More adaptability is not automatically better. ISO 25059 discusses how earlier decisions can reinforce unwanted outcomes. Continuous learning is also not the only way to implement adaptability. The intended use should determine whether adaptation is needed and what changes are acceptable. [[1]](#ref-1)

## TS 25058: From Quality Needs to Repeatable Evaluation

ISO/IEC TS 25058 is a Technical Specification guiding evaluation using the quality model. It complements the SQuaRE evaluation process in ISO/IEC 25040 and helps select suitable measurements and tests for each characteristic. It does not prescribe one numerical pass mark for every AI system. [[2]](#ref-2)

Its guidance on functional correctness considers task-specific measures, stakeholder objectives, different representative datasets and conditions for applying a model. A manufacturing process with costly missed defects may need different limits from a recommendation service. [[2]](#ref-2)

The following is a hypothetical test-design example for parts inspection. It reports no measured values or certification result. This particular set of fields is not a mandatory standard form.

| Question | Test conditions and evidence |
| --- | --- |
| Are defects missed? | Define defects and verified reference labels; use the actual number of defective parts as the denominator for the missed-defect rate. |
| Are good parts rejected? | Report false rejection separately and record its reinspection cost. |
| Does it withstand field changes? | Separate conditions such as lighting, cameras and part types, and retain results for each. |
| Are results timely? | Fix deployment hardware and input load; measure latency and resource use. |
| Can a person intervene? | Define intervention scenarios and permissions, then test requests, intervention and recovery. |

Changing acceptance limits after seeing the result undermines before-and-after comparison. The customer and laboratory should clarify purpose, scope and decision criteria and retain the dataset, model and configuration versions used.

## ISO 5259 and 25059/25058: Connecting Data and Systems

ISO/IEC 5259-2 addresses the quality of data used for analytics and machine learning. ISO 25059 and TS 25058 address AI-enabled systems. Well-prepared training data does not by itself establish adequate deployment speed or effective human intervention. [[9]](#ref-9) [[1]](#ref-1) [[2]](#ref-2)

| Standard | Main question | Evidence to connect |
| --- | --- | --- |
| ISO/IEC 5259-2 | Is the data fit for its intended use? | Data and label manifests, customer criteria and measurement evidence |
| ISO/IEC 25059 | Which qualities should the AI system be required to provide? | Intended use, quality characteristics and stakeholder requirements |
| ISO/IEC TS 25058 | Under what conditions and methods should those qualities be evaluated? | Test plans, environment, inputs, references and result records |

ISO/IEC 42001 addresses an organization’s AI management system. Management-system certification, laboratory accreditation and a test report for specified conditions address different subjects and evidence. One result must not be presented as a different kind of assurance. [[10]](#ref-10)

Assessing data improvement therefore takes two stages: measure the data change, then evaluate the AI system under fixed, separate test conditions and check for regressions elsewhere. An improved data-quality measure alone does not establish improved system quality.

## Samsung, KTC and an Industrial Vision Case

Samsung announced AI+ certification for its system air conditioners in July 2024. Its release describes product quality tests referencing ISO 25023, 25051 and 25059 alongside an on-site management assessment referencing ISO 42001. Appliance manufacturers are therefore a concrete user group for AI quality assessment. This is an AI+ scheme referencing several standards. [[4]](#ref-4)

In July 2025, KTC’s designation as an industrial AI testing institution included system quality evaluation using TS 25058. The Etoday report distinguishes the testing institution’s evaluation from certificate issuance by a separate certification body. [[5]](#ref-5)

A research case offers a closer view of implementation. Albertini and colleagues reported an assessment of an AI system analyzing available space in oil-platform deck images in IEEE IT Professional in 2026. The study examines how to operationalize functional correctness and acceptable limits and how evaluation samples represent operating conditions. [[6]](#ref-6)

For Pebblous, these examples point beyond AI developers alone. Manufacturers supplying AI-enabled products, organizations purchasing solutions and teams operating them in specific environments all have a role in defining what evidence is needed.

## The ISO 25059 Revision: Draft and Published Editions

The official ISO page states that ISO 25059:2023 is expected to be replaced. On 22 December 2026, the successor is ISO/IEC FDIS 25059, listed as under development at approval stage 50.00. FDIS means Final Draft International Standard; it does not mean that publication or a specific effective date has been confirmed. [[3]](#ref-3)

Adam Leon Smith’s May 2026 account of the DIS describes alignment with revised SQuaRE models, an AI service quality model and environmental sustainability. These are directions in the revision. Final wording and application dates need checking against the published text and official procedures. [[7]](#ref-7)

TS 25058:2024 is also listed for revision, with a successor CD 25058 under development. Test documentation should identify editions and applicable clauses, not only standard numbers. Transition arrangements for accreditation require confirmation through the relevant scheme and laboratory procedures. [[2]](#ref-2)

## Customer Evidence to Prepare Before Testing

Turning TS 25058 guidance into a field test requires concrete conditions and criteria. Customers need not arrive with every document finished, but the laboratory needs evidence that can support an agreed test design. The following is a practical preparation proposal. [[2]](#ref-2)

- **Intended use and users:** specify the task, the people involved and how outputs are used.
- **Operating environment:** record hardware, sensors, input load, lighting and other influential conditions.
- **Test inputs and references:** connect provenance, label rules and verified references to model and configuration versions.
- **Acceptance criteria:** distinguish success, error and deferral; specify units, denominators and limits.
- **Exceptions and human roles:** define intervention, stopping and recovery for insufficient evidence or malfunction.
- **Review and change records:** retain who reviewed the criteria and which versions were tested.

Missing evidence and a poor measured result are different situations. Record observable facts, keep assumptions needing customer confirmation separate, and preserve actual histories. Demonstrations using simulated capture, review or operational records cannot be presented as real test evidence.

International practice guides stress the same connection. DeepInspect’s ISO 25059 guide recommends tracing requirements through measures, acceptance criteria, owners and evidence. [[8]](#ref-8)

## The Pebblous Perspective

**Editor's note.** In September 2026 the Pebblous AI Test Center was accredited by KOLAS as a testing laboratory (KT1362) with a scope of ISO/IEC 5259-2:2024 and ISO/IEC 25024:2015. Whether accredited testing under ISO 25059 or TS 25058 is available must be checked against a laboratory's current scope and detailed test items. What interests Pebblous in these two standards lies before and after the test: reducing the work customers must do to prepare, and connecting findings to improvement and retesting on the same evidence. Data Greenhouse's quality-management support and the laboratory's independent review, authorization and report issuance remain separate roles.

1. **Greenhouse drafts:** propose intended-use statements, data dictionaries and supplementary test evidence from raw data, labels and observations, retaining provenance and assumptions.
2. **The customer reviews:** correct operating conditions, reference rules and error limits and confirm the submitted evidence.
3. **The laboratory tests:** freeze inputs and criteria under the applicable scope and approved methods, then review and authorize results before issuing a report.
4. **Explanation and improvement:** use DataClinic observations and charts to explain affected conditions and propose data diet, synthesis or correction where justified.
5. **Independent retesting:** connect revised versions to evaluation inputs and check effects and regressions, retaining earlier reports and original records.

The same structure can extend to work agents: defining observable tests not only for task completion but for appropriate deferral when information is insufficient and for respect of human approval boundaries. Specific measures and acceptance criteria still need separate design and validation.

Automating evidence preparation, computation and records does not mean test reports are issued automatically. How much this connection actually helps customers prepare and decide on improvements remains to be shown in reproducible cases.

## References

### Official Standards and Revision Status

- 1.ISO/IEC (2023). [ISO/IEC 25059:2023 — Quality model for AI systems](https://www.iso.org/standard/80655.html).
- 2.ISO/IEC (2024). [ISO/IEC TS 25058:2024 — Guidance for quality evaluation of artificial intelligence (AI) systems](https://www.iso.org/standard/82570.html).
- 3.ISO/IEC (2026). [ISO/IEC FDIS 25059 — Second edition, under development](https://www.iso.org/standard/88234.html) · Final draft; status checked 2026-12-22.
- 9.ISO/IEC (2024). [ISO/IEC 5259-2:2024 — Data quality measures](https://www.iso.org/standard/81860.html).
- 10.ISO/IEC (2023). [ISO/IEC 42001:2023 — Artificial intelligence management system](https://www.iso.org/standard/81230.html).

### Applications and Practitioner Accounts

- 4.Samsung Electronics (2024). [삼성전자 시스템에어컨, 한국표준협회 AI+ 인증 취득](https://news.samsung.com/kr/삼성전자-시스템에어컨-한국표준협회-ai-인증-취득).
- 5.Seung-gil Noh (2025). [KTC, 산업AI 시험기관 지정…국제표준 기반 품질·신뢰성 평가 본격화](https://www.etoday.co.kr/news/view/2489720).
- 7.Adam Leon Smith (2026). [ISO/IEC 25059 gets a rewrite: AI quality models expand beyond the product](https://adamleonsmith.substack.com/p/isoiec-25059-gets-a-rewrite-ai-quality).
- 8.DeepInspect (2026). [ISO/IEC 25059: Turn AI Quality Characteristics into Acceptance Evidence](https://www.deepinspect.ai/blog/iso-iec-25059-ai-quality).

### Research Article

- 6.Albertini et al. (2026). [Practical Insights Into AI System Product Quality Evaluation](https://doi.org/10.1109/MITP.2025.3646118).

The references can be downloaded for use in test plans and review records.

## Related Reading

Further reading on data-quality measurement and testing procedures.

- [ISO/IEC 5259 Series](/project/ISO5259/en/)
- [Pebblous AI Test & Evaluation Center](/project/AITestCenter/en/)

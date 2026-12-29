---
title: CAICT Proposes Five Readiness Grades for AI Training Data
subtitle: A 69-page guide scores datasets on 47 indicators; no grader is named
date: 2026-12-30
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# CAICT Proposes Five Readiness Grades for AI Training Data

_A 69-page guide scores datasets on 47 indicators; no grader is named_

## Executive Summary

> [!callout]
> The China Academy of Information and Communications Technology (中国信息通信研究院, CAICT), a research institute under China's Ministry of Industry and Information Technology (MIIT), has published a guide that sorts AI training datasets into five grades of readiness. On December 8, CAICT's Institute of Artificial Intelligence released the 69-page _Guide to Building High-Quality AI Datasets (2026)_ (人工智能高质量数据集建设指南) together with a Tsinghua University lab and the data committee of the Artificial Intelligence Industry Alliance of China. The guide splits dataset building into five stages: system planning, platform building, dataset development, long-term operation, and quality control with readiness assessment. For the last stage it sets out 47 assessment indicators and grades running from L0 (raw) to L4 (excellent).

> The guide itself is not binding. It contains no obligations or penalties, and its indicator table labels itself "(partial)". The binding weight sits in the policy and standards above it. According to the guide, China's National Data Administration (国家数据局) issued an implementation plan in June 2026 that calls for building "AI-Ready high-quality datasets", and the MIIT industry standard YD/T 6486-2025 sets out a general method for assessing dataset quality. The records the guide asks data producers to keep are specific: collection logs, cleaning logs, de-identification logs, version change histories, and a data dictionary covering every field.

> Who assigns the grades has not been settled. The guide gives no rule for turning indicator scores into a grade and names no body that recognizes grades. A quality assessment report from a third party or independent team appears as one of the 47 indicators. In its recommendations, the guide proposes a system of "test once, recognized nationwide", built on evaluation schemes such as CAICT's own "Trustworthy AI" (可信AI) dataset quality assessment. The institute that designed the grades also runs an evaluation scheme for them.

## 1. CAICT and Tsinghua Publish the 2026 Edition of Their Dataset Guide

The cover of the [original PDF](https://www.caict.ac.cn/kxyj/qwfb/ztbg/202612/P020261208387426129978.pdf) is dated December 2026 and lists three institutions: CAICT's Institute of Artificial Intelligence, Tsinghua University's Computational Social Science and National Governance Lab (清华大学计算社会科学与国家治理实验室), and the data committee of the Artificial Intelligence Industry Alliance of China (中国人工智能产业发展联盟数据委员会). The body runs to 69 pages. The preface says this 2026 edition is a rewrite based on the 2025 guide.

The Chinese security outlet [Anquan Neican (安全内参)](https://www.secrss.com/articles/96357) and the financial outlet [Cailian Press (财联社)](https://www.cls.cn/detail/2555758) reported the release and the five-stage framework on December 8. Neither report covered the grade table or the indicators in detail.

The preface gives industry problems as the reason for the revision. Delivering a static dataset once cannot keep up with the changing needs of AI agents, quality assessment criteria are not unified, and copyright compliance is underdeveloped. Citing National Data Administration figures, the guide says that as of August 2026 China had built more than 126,000 high-quality datasets totalling over 1,815 PB. At the local level, it counts more than 40 regional rules and working documents on high-quality datasets, about 30 of them issued in 2025.

## 2. CAICT's Five Stages, From System Planning to Readiness Assessment

Chapter 3 of the guide sets out five stages for building an AI-Ready dataset: system planning, platform building, dataset development, long-term operation, and quality control with readiness assessment (体系规划—平台建设—数据集开发—长效运营—质量控制和就绪度评估). The guide says the framework draws on the World Bank's three pillars of AI-Ready data: data systems, high-quality data and metadata, and governance and collaboration.

*▲ The five stages the CAICT guide sets for building an AI-Ready dataset | Pebblous original diagram*

In system planning, the builder first fixes the capability baseline of the target AI task, the scenario type, and the target readiness grade, then works backward to the knowledge and data resources needed. Platform building calls for a data resource catalogue, a single entry point that accepts data in many formats, and an automated readiness check. That check looks at completeness, format compliance, label consistency, and biased or harmful samples, and produces a readiness assessment report. Dataset development is split into five tasks: collection, cleaning, labelling, augmentation and synthesis, and de-identification and compliance processing. Long-term operation covers interim validation (testing the dataset with a model), dynamic updates, and version control. The final stage is the indicators and grades covered in section 3 below.

Within dataset development, labelling is where the guide sets different requirements for different tasks. Reasoning tasks need labels that capture the full chain of thought (CoT). Agent tasks need labels for tool-call trajectories and environment state. Retrieval-augmented generation (RAG) tasks need structured labels that make knowledge units findable and citable. The guide recommends having a model label first and a person review the result, and sending complex labels such as chains of thought to expert teams. Augmented or synthesized samples are to be screened for quality, and only those that meet an "AI-Ready threshold" go into the dataset. The guide never says what that threshold is.

### 2.1. The Records the Guide Requires at Each Stage

What data producers must keep on record is scattered across the dataset development and long-term operation stages. Gathered from the guide's text and indicator definitions, the record-keeping requirements are these:

- Collection: log every collection in a collection log (采集日志) with time, data volume, and first-pass quality check results, and attach source metadata labels to incoming data.
- Cleaning: keep work logs for format unification, outlier correction, de-duplication, and missing-value handling, so every processing step can be traced and reproduced.
- De-identification: keep de-identification logs for audit, and run re-identification attack tests afterwards.
- Versioning: from the dataset's creation onward, record every change with a version number and change log, so any past state can be restored and audited.
- Documentation: provide a data dictionary giving each field's name, data type, value range, business meaning, example values, and whether it may be empty, plus a collection specification describing equipment, environmental variables, time windows, and sampling strategy (indicator 29).
- Sample metadata: give every sample an ID, source, collection time, equipment and environment, preprocessing record, quality score, and version number (indicator 31).
- Quality report: provide a quality assessment report from a third party or independent team (indicator 33).

Interim validation comes with records too. The guide asks builders to test the dataset with an industry-recognized reference model, pull the wrong predictions out of the validation logs, sort them into types such as label errors, missing scenarios, ambiguous features, and unclear boundaries, and pass the corrected version to the next round of validation.

Quality control in the final stage carries over the 2025 edition's approach and runs as three loops: planning before production, monitoring during it, and a review afterwards. Before production, the builder sets the target task and target readiness grade, and from them sets collection specifications, labelling rules, quality criteria for synthetic data, and an intake threshold. During production, a real-time monitoring system checks that task execution trajectories, tool-call paths, and multi-turn dialogue states are complete, and raises an alert for human review when a reasoning chain breaks, an action trajectory is missing, or the error rate exceeds its limit. After production, the builder measures the gap between target and result against the readiness indicators and works out why it arose.

## 3. 47 Indicators and Grades L0–L4: How CAICT Defines AI-Ready

The guide separates quality assessment from readiness assessment. Quality assessment asks whether the data itself is good, using indicators such as completeness, accuracy, consistency, and timeliness. Readiness (就绪度) assessment builds on that and asks whether the data can be used directly for a specific AI task. The guide says its readiness indicators draw on the ISO 8000 data quality series, the Chinese national standard _Information Technology: Data Quality Evaluation Indicators_, YD/T 6486-2025, and the "Trustworthy AI" dataset quality assessment scheme (ADAQ) developed by CAICT's Institute of Artificial Intelligence.

Table 3 groups the indicators into seven categories: scenario fit (6), AI task fit (5), model interaction (9), knowledge density (8), delivery and comprehension (5), ready-to-use (6), and compliance and trust (8). The numbering runs to 48, but number 38 is missing, so there are 47 items. The table title carries the label "(partial)".

Most items ask whether something is in place. Scenario description (no. 1) checks whether the dataset's metadata describes its application scenario in enough detail for someone else to reproduce it independently. Counterexample coverage (no. 9) checks for failure samples, counterfactual samples, and refusal samples, and agent trajectory completeness (no. 18) checks whether the record links task goal, environment observation, model decision, tool call, and execution result. Few items carry numeric thresholds. Distributed training support (no. 37) requires distributed loading efficiency loss under 15%, and mainstream framework compatibility (no. 34) requires support for at least two deep learning frameworks. Bias testing (no. 44) asks whether bias metrics such as demographic parity fall within an "industry-accepted threshold" but does not set that threshold.

The grades were built separately from the indicators. The guide reasons that its dimensions are parallel, so a weighted total could hide a problem in one of them. It says it therefore adapted the four-level assessment model of the US National Oceanic and Atmospheric Administration (NOAA) into five grades, L0 to L4. The table below combines the grade definitions in the guide's text with the application scenarios in its Table 4.

| Grade | Definition in the guide (summary) | Application scenarios |
| --- | --- | --- |
| **L0** Raw (原始级, Not Ready) | Data as collected, with no systematic processing for AI use | Storage only |
| **L1** Basic (基础级, Minimally Ready) | Missing values and outliers handled, formats unified, personal identifiers de-identified, basic documentation present. No complete metadata or standard interfaces | Small experiments, proofs of concept, internal exploratory research |
| **L2** Standardized (规范级, Moderately Ready) | Documentation, labelling specifications, metadata, label quality checks, copyright notices, and source records in place, so a third party can understand and use the data independently | Fine-tuning and evaluating general-purpose industry models |
| **L3** High-performing (优效级, Highly Ready) | Beyond L2: split into training, validation, and test sets with the test set strictly isolated. Loads directly into mainstream frameworks, supports standard APIs and distributed training, and has passed checks for bias, harmful samples, and adversarial samples | Training and deploying production models |
| **L4** Excellent (卓越级, Optimally Ready) | Beyond L3: supports incremental updates and container deployment bundling data with its runtime environment, and experts have verified the completeness of its chain-of-thought (CoT) labels. Can be transferred to related scenarios | Core business systems and scenarios needing high reliability |

The guide says most corpora in use today have already reached L2. The grade definitions are descriptive. The guide has no rule saying how many of the 47 indicators must be met, and to what level, for a dataset to earn a given grade.

## 4. CRRC's Rail Vehicle Dataset Tests ERNIE Models on 300,000 Instructions

The guide includes five case studies from different industries. Case 2 is a dataset for rail transit equipment manufacturing. According to the guide, this industry handles technical documents, standards, process images, and equipment records across design and R&D, production, and operation and maintenance. For years nobody had a clear picture of what data existed, management rules varied, and expert labelling was hard. Data quality assessment and model training ran separately, so it was hard to tell how much data quality contributed to model performance, the guide says.

The work was led by the CRRC Industrial Research Institute (中车工业研究院). It covered 13 typical scenarios in three domains and followed a path of needs analysis, data collection, processing, expert labelling, quality assessment, model validation, and feedback-driven improvement. Collection followed four principles: driven by scenarios, gathered as needed, traceable to source, and clear on rights. Data pulled from business systems was given traceability links, and text, structured, and image-text data were each cleaned, standardized, and de-identified.

The output was 300,000 text instruction fine-tuning records and 1,000 image-text multimodal pairs. The guide says the dataset completed validation with the ERNIE-0.3B and ERNIE-21B models across six typical scenarios. The case does not say which of the L0–L4 grades the dataset earned, or what performance figures the model validation produced.

Some of the other cases give more numbers. Case 1, a humanoid robot real-world manipulation dataset, reports delivering 9,967.74 hours of real-robot data, 616,836 records, and 2,273 tasks over more than eight months of operation, with a 95% acceptance rate. Case 3, a legal dataset, says a model built on it became more than 20% more accurate at analyzing complex legal questions, without saying what it was compared against. None of the five cases is given an L0–L4 grade. In Pebblous's reading, the guide proposes grades but presents its own cases without them.

## 5. The National Data Administration Plan Is Policy; CAICT's Guide Is Non-Binding Advice

The policy document the guide cites as its basis is the National Data Administration's _Implementation Plan on Advancing the Industry High-Quality Dataset Building Initiative_ (关于推进行业高质量数据集建设行动的实施方案), issued in June 2026. The guide describes the plan as setting out six actions and as the first systematic national-level arrangement for using data to support AI development. The plan explicitly calls for building "AI-Ready high-quality datasets", and the guide reports that the National Data Administration defined the core requirements of an AI-Ready dataset as "technically feasible, convenient to use, and quality-assured". Pebblous has not seen the plan's original text.

The guide names two standards as assessment benchmarks: the national standard _High-Quality Datasets: Quality Evaluation Specification_ (高质量数据集 质量评测规范) and the formally published MIIT AI industry standard _General Requirements for Quality Evaluation Methods of Datasets for AI_ (YD/T 6486-2025). The guide describes YD/T 6486-2025 as formally published but does not state the publication status of the national standard.

The guide itself is a report from three research institutions. Nowhere does it contain obligations, penalties, or compliance deadlines. Its copyright page asks only that reprints cite the source. It does not name who it applies to either. The organizations most likely to use the framework first are those picked by the National Data Administration. According to the guide, the administration selected 72 supply-chain lead organizations (链主单位) in February 2026 and had them sign task agreements. Their fields are scientific research, industrial manufacturing, financial services, healthcare, and embodied intelligence (AI with a physical body, such as robots).

What is settled and what is still a draft divide as follows. The settled items are the National Data Administration plan (policy) and YD/T 6486-2025 (industry standard). The 47 indicators are an incomplete list that the authors themselves mark "(partial)", and the L0–L4 grades are a model this guide proposes for the first time. There is no grading body and no certification procedure. In its recommendations chapter, the guide calls for unifying "AI-Ready readiness assessment standards" and for a "test once, recognized nationwide" (一次测评、全国互认) system built on dataset quality evaluation schemes such as "Trustworthy AI". Unifying readiness assessment standards remains an open task.

## 6. Why Pebblous Is Watching This

An attempt to measure "AI-Ready" in stages and grades has come from a research institute tied to national policy. The guide cites ISO 8000 as its international reference for indicator design and does not mention ISO/IEC 5259, the international standard series on data quality for AI training. Pebblous sees the two systems asking overlapping questions. Among the [quality characteristics in ISO/IEC 5259-2](/project/ISO5259/5259-2-cheetsheet-01/en/), completeness, accuracy, and consistency overlap with what CAICT classes as quality assessment, while traceability and balance overlap with the readiness indicators for traceability (no. 47) and bias testing (no. 44).

In Pebblous's view, the part of this guide practitioners can use now is the record list, not the grades. Collection logs, cleaning logs, version histories, and data dictionaries count as quality evidence under any country's rules. The grades are a different matter. Without a scoring rule or a grading body, the producer of a dataset can call it L3 while its user calls the same dataset L2. Korea's [public data quality certification](/blog/public-data-quality-certification-2026-metadata/en/) is reviewed directly by the Ministry of the Interior and Safety, which publishes the list of certified organizations. CAICT's guide leaves that role empty and puts out grades first.

Pebblous DataClinic diagnoses a dataset's distribution, duplicates, empty regions, and outliers, and maps the results to the ISO/IEC 5259-2 quality characteristics. Those diagnostic results supply measurements for CAICT indicators such as core scenario coverage (no. 3), peripheral scenario coverage (no. 4), and bias testing (no. 44). Pebblous believes readiness grades will earn trust only if each grade is published together with how each indicator was measured.

The regulation and standards strand (DQ-3) of our data quality series follows what rules require people to record about training data. The previous post, "[NIST AI 300-1 Draft Leaves Data Quality Evidence Optional](/blog/nist-ai-300-1-dataset-documentation-draft/en/)", covered how the quality assessment field in the US National Institute of Standards and Technology's dataset documentation framework ended up optional. "[EU AI Act Training Data Standard prEN 18284 Is Still a Draft](/blog/pren-18284-eu-ai-act-article10-data-standard/en/)" tracked the progress of Europe's training data standard. Other posts in the series are on the [data quality series hub](/series/data-quality/en/).

<!-- stat-card -->
**Editor's Note** — The names of the five stages, the record-keeping requirements, the indicator definitions and numbering in Table 3 (including the missing no. 38), the L0–L4 definitions, Table 4, the labelling and quality control requirements, the figures in cases 1 to 3, the National Data Administration figures, and the "test once, recognized nationwide" proposal in the recommendations chapter were checked against the original PDF of the guide. We did not see the original texts of the National Data Administration plan, YD/T 6486-2025, or the national standard _High-Quality Datasets: Quality Evaluation Specification_; their content follows the guide's description. The Anquan Neican and Cailian Press reports were used only to confirm the release and the names of the five stages. English names of Chinese documents and grades are our translations, except the English grade labels (Not Ready to Optimally Ready), which appear in the guide itself.

## References

### Primary Document

- 1.CAICT AI Research Institute, Tsinghua University Institute for Computational Social Science and National Governance, China AI Industry Development Alliance Data Committee. (2026). "[人工智能高质量数据集建设指南（2026年）](https://www.caict.ac.cn/kxyj/qwfb/ztbg/202612/P020261208387426129978.pdf) [Guide to Building High-Quality AI Datasets (2026)]." 69 pp.
- 2.Ministry of Industry and Information Technology of China. (2025). _General Requirements for Common Evaluation Methods of AI-Oriented Dataset Quality_. YD/T 6486-2025.

### News Coverage

- 3.Anquan Neican (安全内参). (2026-12-08). "[信通院联合发布《人工智能高质量数据集建设指南（2026年）》](https://www.secrss.com/articles/96357)."
- 4.Cailian Press (财联社). (2026-12-08). "[中国信通院人工智能所联合发布《人工智能高质量数据集建设指南（2026年）》](https://www.cls.cn/detail/2555758)."

### Foreign Frameworks Cited by the Guide

- 5.National Oceanic and Atmospheric Administration (NOAA). _Enterprise Data Management Handbook_.
- 6.World Bank. (2025-07-21). "[From open data to AI-ready data: Building the foundations for responsible AI in development](https://blogs.worldbank.org/en/opendata/from-open-data-to-ai-ready-data--building-the-foundations-for-r)." World Bank Blogs.

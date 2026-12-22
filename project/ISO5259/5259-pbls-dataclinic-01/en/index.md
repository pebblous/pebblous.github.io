---
title: How DataClinic Maps to the Global AI Data Quality Standard
subtitle: QM definitions and conditions for mapping DataClinic observations
date: November 16, 2025
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# How DataClinic Maps to the Global AI Data Quality Standard

_QM definitions and conditions for mapping DataClinic observations_

Contents

- [Abstract](#summary)
- [1. Background](#section-1)
- [2. ISO/IEC 5259 Series](#section-2)
- [3. ISO/IEC 5259-2 QM Analysis](#section-3)
- [4. Quantitative Mapping](#section-4)
- [5. Technical Implementation](#section-5)
- [6. Case Studies](#section-6)
- [7. Policy Recommendations](#section-7)
- [References](#references)
- [PDF Download](#pdf-download)

Quantitative Mapping Analysis with ISO/IEC 5259-2 Quality Measures (QM)

> [!callout]
> Correction, 22 December 2026: quality characteristics (DQCs) and individual quality measures (QMs) are distinguished below. DataClinic observations are separated from ISO/IEC 5259-2:2024 measurement results. Earlier pass/fail judgements based only on charts are withdrawn. This article is an explanatory guide, not an accredited test report or a certificate.

ISO/IEC 5259-2:2024 covers 23 data quality characteristics (DQCs), with individual quality measures (QMs) beneath them. The number 23 is not a QM count: there are five inherent, six inherent-and-system-dependent, three system-dependent and nine additional characteristics. Confidentiality from ISO/IEC 25012 should not be added as a twenty-fourth characteristic.

## Abstract

This report provides an in-depth analysis of the technical correlation between the international AI data quality standards represented by the **ISO/IEC 5259 series** and
                                **Pebblous DataClinic**.
                                The performance of AI models directly depends on the quality of training data, and data quality management has become a mandatory requirement rather than an option.

**ISO/IEC 5259-2** defines 7 core Data Quality Characteristics (DQC) and
                                over 60 quantitative Quality Measures (QM) for AI/ML datasets, and Pebblous DataClinic implements these through
                                **DNN-based DataLens** and **Data Imaging** technologies.

DataClinic manifests and feature-space observations can support ISO/IEC 5259-2 investigations. Charts and QMs are not equivalent one-to-one. A standard result requires checked inputs and a separate computation using the applicable function, denominator and customer requirements.

## 1. Background: The Importance of AI Data Quality

Data quality is one factor affecting AI reliability and fairness. Regulatory examples in this historical article provide background; determine current obligations from the applicable jurisdiction, system use and current legislation.

### Regulatory Landscape

- ▸**EU AI Act**: Mandates data quality for high-risk AI systems
- ▸**U.S. EO 14110**: AI safety standards and data governance
- ▸**Korea's Intelligence Information Act**: AI ethics standards and data management

### Technical Challenges

- ▸**Biased Data**: Produces discriminatory AI outcomes
- ▸**Incomplete Data**: Fails to learn specific classes
- ▸**Excessive Similar Data**: Causes overfitting

**Key Message:**
                                AI data quality management is an essential technical infrastructure not only for regulatory compliance but also for ensuring model performance, fairness, and reliability.
                                Pebblous DataClinic is an international standards-based solution that addresses these requirements.

## 2. ISO/IEC 5259 Series Overview

The **ISO/IEC 5259** series is the international standard for data quality management
                        for AI/ML systems, consisting of three parts.

Part 1

### Overview and Terminology

Defines core concepts including Data Quality Characteristics (DQC),
                                Quality Measures (QM), and evaluation methodologies

Part 2

### Data Quality Measures

Presents 7 DQCs and over 60 quantitative QMs.
                                **The core analysis subject of this report**

Part 3

### Data Quality Management Framework

Provides organizational data quality management processes,
                                roles, responsibilities, and quality improvement procedures

### 7 Data Quality Characteristics (DQC)

#### Inherent DQC

- **Accuracy**
- **Completeness**
- **Consistency**

#### Additional DQC

- **Balance**
- **Diversity**
- **Representativeness**
- **Similarity**

## 3. QM definitions and computation conditions

DataClinic reveals structure and examples worth reviewing. A standards-based test must identify the same input, labels, split and features and check its measurement function and denominator. Chart interpretations, computed measures and unverified hypotheses must remain distinct. Adaptations under Annex A require a documented definition, rationale and implementation.

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Com-ML-1 | Value completeness | Non-null items / evaluated items; define the required items first. |
| Com-ML-5 | Label completeness | Unlabelled or incompletely labelled samples / all samples; lower means fewer omissions. |
| Con-ML-1 | Data record consistency | Count duplicate records; embedding neighbours alone do not establish duplication. |
| Con-ML-2 | Data label consistency | Label agreement for similar item pairs; record the similarity rule and compared pairs. |
| Con-ML-3 | Data format consistency | Evaluate conformance to specified format requirements. |
| Acc-ML-7 | Data label accuracy | Proportion of labels providing correct information; requires a verified reference or review evidence. |
| Bal-ML-1 / Bal-ML-2 | Brightness / resolution balance | Apply the specified functions to brightness and resolution, respectively; these are not names for style or background balance. |
| Bal-ML-3 | Balance of images between categories | Uses category image counts. A largest/smallest count ratio is an auxiliary statistic, not the specified QM value. |
| Div-ML-1 | Label richness | Distinct labels / data items; distinct from feature-space dimension or density. |
| Div-ML-2 | Relative label abundance | Individual data with target labels / all individual data; specify target labels first. |
| Div-ML-3 | Category size diversity | Categories below a required size threshold / all categories. There is no universal minimum of 300 images. |
| Eft-ML-1 | Feature effectiveness | Samples with acceptable features / all samples; specify the features and acceptance criteria. |
| Eft-ML-2 | Category size effectiveness | Proportion of categories below the required size threshold; not class separability or annotation presence. |
| Idn-ML-1 | Identifiability ratio | Proportion of records usable for personal identification; not the ability to distinguish classes. |
| Rep-ML-1 | Representativeness ratio | Relevant target-population attributes represented in the dataset / relevant target attributes; requires population evidence. |
| Sim-ML-1 | Sample similarity | Uses the number of clusters from clustering; record the algorithm, features and conditions. A density histogram alone is insufficient. |
| Sim-ML-2 | Samples tightness | Uses the largest and smallest eigenvalues of a normalized dataset; not a code for inter-class distance. |
| Sim-ML-3 | Samples independency | Concerns dimensionality reduction using PCA; document the lens and dimension-selection conditions. |

## 4. Connecting DataClinic observations to standard measures

DataClinic reveals structure and examples worth reviewing. A standards-based test must identify the same input, labels, split and features and check its measurement function and denominator. Chart interpretations, computed measures and unverified hypotheses must remain distinct. Adaptations under Annex A require a documented definition, rationale and implementation.

| DataClinic evidence | Investigation supported | Needed for an ISO result |
| --- | --- | --- |
| File, label and category manifests | Completeness, class balance and label richness | Define items, denominator and measurement function, then compute |
| Neighbour images and density charts | Similar samples and candidate label conflicts | Verify duplicates or compute the required pairs/clusters separately |
| PCA, dimensions and lens-specific distributions | Feature structure and lens sensitivity | Check normalization, function and dimension conditions for Sim-ML-2/3 |
| Low- and high-density examples | Investigate label accuracy and population gaps | Verified labels and target-population evidence are needed for the corresponding results |

## 5. Computation and review workflow

First draft the intended use, label rules, target labels and data dictionary for customer review. Build manifests from observations and compute applicable QMs. Measures requiring capture, review, delivery or audit histories need actual records to be reported as real measurements. Simulated inputs and their results must be separated. Missing evidence is recorded as unmeasured, not zero or a pass.

Acceptance criteria come from the intended use and quality requirements. Example thresholds and DataClinic scores are not universal ISO pass marks. Diet, bulk-up and label correction are candidate interventions; assess their effects through comparable remeasurement and appropriate downstream tests. Automated recommendations do not guarantee model improvements.

## 6. What to verify before and after intervention

Acceptance criteria come from the intended use and quality requirements. Example thresholds and DataClinic scores are not universal ISO pass marks. Diet, bulk-up and label correction are candidate interventions; assess their effects through comparable remeasurement and appropriate downstream tests. Automated recommendations do not guarantee model improvements.

| DataClinic evidence | Investigation supported | Needed for an ISO result |
| --- | --- | --- |
| File, label and category manifests | Completeness, class balance and label richness | Define items, denominator and measurement function, then compute |
| Neighbour images and density charts | Similar samples and candidate label conflicts | Verify duplicates or compute the required pairs/clusters separately |
| PCA, dimensions and lens-specific distributions | Feature structure and lens sensitivity | Check normalization, function and dimension conditions for Sim-ML-2/3 |
| Low- and high-density examples | Investigate label accuracy and population gaps | Verified labels and target-population evidence are needed for the corresponding results |

## 7. Policy Recommendations and Conclusion

### Policy Recommendations

#### 1. Accelerate Domestic Adoption of ISO/IEC 5259

Rapidly adopt the ISO/IEC 5259 series as national standards (KS) as a core element of the national AI strategy,
                                        and designate them as mandatory compliance requirements for public AI projects

#### 2. Foster a Data Quality Verification Tool Ecosystem

Support development of ISO/IEC 5259-compliant tools like DataClinic and
                                        introduce a public dataset quality certification system

#### 3. Integrate Data Quality into AI Governance Frameworks

Data quality is one factor affecting AI reliability and fairness. Regulatory examples in this historical article provide background; determine current obligations from the applicable jurisdiction, system use and current legislation.

#### 4. Cultivate Data-Centric AI Talent

Develop ISO/IEC 5259-based data quality training curricula and
                                        establish a data quality professional certification framework

### Conclusion

This report demonstrates through the technical mapping between **ISO/IEC 5259-2** Quality Measures (QM) and
                                    **Pebblous DataClinic** that
                                    international standards-based AI data quality management is practically implementable.

DataClinic's **DNN-based DataLens** and
                                    **Data Imaging** technologies
                                    quantitatively measure core DQCs including Completeness, Similarity, and Representativeness, while
                                    the **Data Diet** and
                                    **Data Bulk-Up** prescriptions based on diagnostic results
                                    align precisely with the quality improvement activities required by ISO standards.

In an era where AI is deeply integrated across society, data quality management goes beyond technical excellence to become
                                    a matter of **social trust** and **ethical responsibility**.
                                    Pebblous DataClinic serves as a
                                    **standards-based data quality solution** that meets these demands of our time,
                                    contributing to strengthening the international competitiveness of Korea's AI ecosystem.

## References

### International Standards, Laws & Policies

- 1.ISO/IEC JTC 1/SC 42. (2024). [ISO/IEC 5259-1:2024 — Artificial intelligence — Data quality for analytics and machine learning (ML) — Part 1: Overview, terminology, and examples](https://www.iso.org/standard/81088.html).
- 2.ISO/IEC JTC 1/SC 42. (2024). [ISO/IEC 5259-2:2024 — Part 2: Data quality measures](https://www.iso.org/standard/81653.html).
- 3.ISO/IEC JTC 1/SC 42. (2024). [ISO/IEC 5259-3:2024 — Part 3: Data quality management requirements and guidelines](https://www.iso.org/standard/81654.html).
- 4.European Parliament. (2024). [Regulation (EU) 2024/1689 on Artificial Intelligence (AI Act)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj).
- 5.The White House. (2023). [Executive Order 14110 on Safe, Secure, and Trustworthy Artificial Intelligence](https://www.whitehouse.gov/briefing-room/presidential-actions/2023/10/30/executive-order-on-the-safe-secure-and-trustworthy-development-and-use-of-artificial-intelligence/).
- 6.Ministry of Science and ICT, Korea. (2024). AI Ethics Standards and Trustworthiness Guidelines.
- 7.National Information Society Agency (NIA), Korea. (2023). AI Data Quality Management Guidelines v2.0.

### Academic Papers

- 8.Sambasivan, N., et al. (2021). "Everyone wants to do the model work, not the data work": Data Cascades in High-Stakes AI. _CHI 2021_. [doi.org/10.1145/3411764.3445518](https://dl.acm.org/doi/10.1145/3411764.3445518)
- 9.Gebru, T., et al. (2021). Datasheets for Datasets. _Communications of the ACM_, 64(12), 86–92. [arXiv:1803.09010](https://arxiv.org/abs/1803.09010)
- 10.Mitchell, M., et al. (2019). Model Cards for Model Reporting. _FAT* 2019_. [arXiv:1810.03677](https://arxiv.org/abs/1810.03677)

Historical PDFs are preserved as published records. They do not incorporate these definition and mapping corrections; use this web page for the corrected guidance.

## PDF Download

Download the full report as a PDF for offline reading.

[PDF Download](/project/ISO5259/source/AI 데이터 품질 표준과 페블러스 데이터클리닉.pdf)

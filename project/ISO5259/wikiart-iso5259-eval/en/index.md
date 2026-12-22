---
title: What Can We See When Art Becomes Data
subtitle: Historical observations and ISO/IEC 5259-2 measurement conditions
date: April 4, 2026
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# What Can We See When Art Becomes Data

_Historical observations and ISO/IEC 5259-2 measurement conditions_

> [!callout]
> Correction, 22 December 2026: quality characteristics (DQCs) and individual quality measures (QMs) are distinguished below. DataClinic observations are separated from ISO/IEC 5259-2:2024 measurement results. Earlier pass/fail judgements based only on charts are withdrawn. This article is an explanatory guide, not an accredited test report or a certificate.

## Summary

The input analyzed in historical DataClinic report #115 is WikiArt with 81,444 images and 27 style classes. Do not substitute the size of a different public release. The existing DataClinic score of 53 is tool-specific, not an ISO score or acceptance decision.

Photographic or printed media in Pop Art and multiple style labels for one artist raise review questions. Medium differences or an artist’s familiar association with one movement do not by themselves establish mislabelling. Work-level classification rules and verified references are needed to compute Acc-ML-7.

## Dataset and analysis scope

The input analyzed in historical DataClinic report #115 is WikiArt with 81,444 images and 27 style classes. Do not substitute the size of a different public release. The existing DataClinic score of 53 is tool-specific, not an ISO score or acceptance decision.

![WikiArt dataset collage](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/wikiart/level-1/english/collage.png)
*Historical DataClinic evidence: WikiArt dataset collage*

## Separating measures from chart interpretations

| DataClinic evidence | Investigation supported | Needed for an ISO result |
| --- | --- | --- |
| File, label and category manifests | Completeness, class balance and label richness | Define items, denominator and measurement function, then compute |
| Neighbour images and density charts | Similar samples and candidate label conflicts | Verify duplicates or compute the required pairs/clusters separately |
| PCA, dimensions and lens-specific distributions | Feature structure and lens sensitivity | Check normalization, function and dimension conditions for Sim-ML-2/3 |
| Low- and high-density examples | Investigate label accuracy and population gaps | Verified labels and target-population evidence are needed for the corresponding results |

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Con-ML-2 | Data label consistency | Label agreement for similar item pairs; record the similarity rule and compared pairs. |
| Div-ML-1 | Label richness | Distinct labels / data items; distinct from feature-space dimension or density. |
| Div-ML-2 | Relative label abundance | Individual data with target labels / all individual data; specify target labels first. |
| Div-ML-3 | Category size diversity | Categories below a required size threshold / all categories. There is no universal minimum of 300 images. |
| Rep-ML-1 | Representativeness ratio | Relevant target-population attributes represented in the dataset / relevant target attributes; requires population evidence. |
| Sim-ML-1 | Sample similarity | Uses the number of clusters from clustering; record the algorithm, features and conditions. A density histogram alone is insufficient. |
| Sim-ML-2 | Samples tightness | Uses the largest and smallest eigenvalues of a normalized dataset; not a code for inter-class distance. |
| Sim-ML-3 | Samples independency | Concerns dimensionality reduction using PCA; document the lens and dimension-selection conditions. |

## What file and pixel observations establish

RGB distributions help inspect brightness, colour and clipping. They are not Con-ML-2 (data label consistency) values. File readability and correct labels are separate facts. Count missing items, records and labels and format conformance against defined manifests and rules.

![L1 Pixel Histogram RGB](../ko/image/chart-115-L-3.png)
*Historical DataClinic evidence: L1 Pixel Histogram RGB*

## How to interpret category counts

An approximately 133-fold count difference between Impressionism and Analytical Cubism warrants review of minority-style training and evaluation coverage. This largest/smallest count ratio is not the Bal-ML-3 measurement function. Define the required style coverage and category sizes before computing that measure.

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Bal-ML-1 / Bal-ML-2 | Brightness / resolution balance | Apply the specified functions to brightness and resolution, respectively; these are not names for style or background balance. |
| Bal-ML-3 | Balance of images between categories | Uses category image counts. A largest/smallest count ratio is an auxiliary statistic, not the specified QM value. |

## Feature effectiveness and personal identifiability

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Eft-ML-1 | Feature effectiveness | Samples with acceptable features / all samples; specify the features and acceptance criteria. |
| Eft-ML-2 | Category size effectiveness | Proportion of categories below the required size threshold; not class separability or annotation presence. |
| Idn-ML-1 | Identifiability ratio | Proportion of records usable for personal identification; not the ability to distinguish classes. |

Overlap in two-dimensional PCA does not establish that classes are inseparable in the original feature space. Acceptable-feature criteria and personal-identification risk are separate tests.

## Questions raised by similar images

Review minority styles alongside visually similar neighbours from different styles. Artist, period and medium manifests can help investigate whether subject concentration fits the intended use. Provenance and usage rights require separate evidence.

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Con-ML-1 | Data record consistency | Count duplicate records; embedding neighbours alone do not establish duplication. |
| Sim-ML-1 | Sample similarity | Uses the number of clusters from clustering; record the algorithm, features and conditions. A density histogram alone is insufficient. |
| Sim-ML-2 | Samples tightness | Uses the largest and smallest eigenvalues of a normalized dataset; not a code for inter-class distance. |
| Sim-ML-3 | Samples independency | Concerns dimensionality reduction using PCA; document the lens and dimension-selection conditions. |

![L2 Contour Density Clusters](../ko/image/chart-115-L-9.png)
*Historical DataClinic evidence: L2 Contour Density Clusters*

![L2 PCA full distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/wikiart/level-2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: L2 PCA full distribution*

![L2 Density Histogram](../ko/image/chart-115-L-13.png)
*Historical DataClinic evidence: L2 Density Histogram*

## Selected examples versus population representativeness

The historical L2 lens is recorded as Wolfram ImageIdentify Net V2 with 1,280 dimensions and L3 as BLIP-based with 56 dimensions. Seven of 12 displayed L3 high-density examples are Paris scenes by Antoine Blanchard. This suggests concentration of the lens-selected examples around an artist and subject, not an estimate of that artist’s prevalence or art-historical representativeness in the full dataset.

Rep-ML-1 requires a manifest of relevant target-population attributes. The earlier Rep-ML-3 label was not a measure code in the 2024 edition and has been removed. Lens-specific densities and selected images are auxiliary diagnostics.

![L2 Box Chart Class Density](../ko/image/chart-115-L-15.png)
*Historical DataClinic evidence: L2 Box Chart Class Density*

![L3 PCA full distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/wikiart/level-3.2/Lens-1.10/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: L3 PCA full distribution*

![L3 Density Histogram](../ko/image/chart-115-L-23.png)
*Historical DataClinic evidence: L3 Density Histogram*

## Label richness and visual diversity

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Div-ML-1 | Label richness | Distinct labels / data items; distinct from feature-space dimension or density. |
| Div-ML-2 | Relative label abundance | Individual data with target labels / all individual data; specify target labels first. |
| Div-ML-3 | Category size diversity | Categories below a required size threshold / all categories. There is no universal minimum of 300 images. |

Visual variation, capture conditions and artist concentration are separate observations. Dimension counts or density plots must not be substituted for Div-ML-1 results.

![L3 Contour](../ko/image/chart-115-L-20.png)
*Historical DataClinic evidence: L3 Contour*

![L3 Box Chart Class Density](../ko/image/chart-115-L-24.png)
*Historical DataClinic evidence: L3 Box Chart Class Density*

## Lens-dependent observations

The historical L2 lens is recorded as Wolfram ImageIdentify Net V2 with 1,280 dimensions and L3 as BLIP-based with 56 dimensions. Seven of 12 displayed L3 high-density examples are Paris scenes by Antoine Blanchard. This suggests concentration of the lens-selected examples around an artist and subject, not an estimate of that artist’s prevalence or art-historical representativeness in the full dataset.

Rep-ML-1 requires a manifest of relevant target-population attributes. The earlier Rep-ML-3 label was not a measure code in the 2024 edition and has been removed. Lens-specific densities and selected images are auxiliary diagnostics.

## Next review and improvement proposals

Review minority styles alongside visually similar neighbours from different styles. Artist, period and medium manifests can help investigate whether subject concentration fits the intended use. Provenance and usage rights require separate evidence.

This guide proposes questions to investigate from existing observations. It reports no accredited-test pass count, average ISO score or proven improvement effect. Earlier pass/fail totals and claims that ISO confirmed the DataClinic score are withdrawn.

## Sources and correction scope

[ISO/IEC 5259-2:2024](https://www.iso.org/standard/81860.html) Clauses 5.2 and 6 and Annex A were checked. Definitions here are paraphrases; an actual test must use the applicable measurement function and context.

Evidence preparation, measurement, logging and report drafting can be automated. Customers review supplementary data; the laboratory reviews and authorizes results and issues reports under its applicable scope and procedures. This does not mean automatic report issuance or product/dataset certification.

[DataClinic report #115](https://dataclinic.ai/en/report/115)

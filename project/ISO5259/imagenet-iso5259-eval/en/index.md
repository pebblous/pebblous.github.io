---
title: Reading ImageNet Quality Through DataClinic and ISO 5259
subtitle: Historical observations and ISO/IEC 5259-2 measurement conditions
date: April 4, 2026
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Reading ImageNet Quality Through DataClinic and ISO 5259

_Historical observations and ISO/IEC 5259-2 measurement conditions_

> [!callout]
> Correction, 22 December 2026: quality characteristics (DQCs) and individual quality measures (QMs) are distinguished below. DataClinic observations are separated from ISO/IEC 5259-2:2024 measurement results. Earlier pass/fail judgements based only on charts are withdrawn. This article is an explanatory guide, not an accredited test report or a certificate.

## Summary

DataClinic report #123 describes ImageNet (ILSVRC) as 1,431,167 images and 1,000 classes. This page interprets that report; it is not a new ISO test of every image. Its existing DataClinic score of 60 is a tool-specific diagnostic result, not an ISO total.

## Dataset and analysis scope

DataClinic report #123 describes ImageNet (ILSVRC) as 1,431,167 images and 1,000 classes. This page interprets that report; it is not a new ISO test of every image. Its existing DataClinic score of 60 is a tool-specific diagnostic result, not an ISO total.

![ImageNet dataset collage](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/imagenet/level-1/english/collage.png)
*Historical DataClinic evidence: ImageNet dataset collage*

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

![L1 Pixel Histogram - RGB channel distributions](../ko/image/L1_pixel_histogram.png)
*Historical DataClinic evidence: L1 Pixel Histogram - RGB channel distributions*

## How to interpret category counts

The presence of 120 dog-breed classes among 1,000 categories is a taxonomy question, separate from balance in category image counts. It does not establish a Bal-ML-3 failure. First determine whether that taxonomy fits the deployment task.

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

Similar poses among the peacock and tarantula examples suggest candidates for duplicate review. Verify actual duplicates using file fingerprints, and inspect both labels and visual features where different objects share shapes such as handles. Removal and augmentation decisions need task requirements and remeasurement.

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Con-ML-1 | Data record consistency | Count duplicate records; embedding neighbours alone do not establish duplication. |
| Sim-ML-1 | Sample similarity | Uses the number of clusters from clustering; record the algorithm, features and conditions. A density histogram alone is insufficient. |
| Sim-ML-2 | Samples tightness | Uses the largest and smallest eigenvalues of a normalized dataset; not a code for inter-class distance. |
| Sim-ML-3 | Samples independency | Concerns dimensionality reduction using PCA; document the lens and dimension-selection conditions. |

## Selected examples versus population representativeness

The historical report records a 1,280-dimensional Wolfram ImageIdentify lens at L2 and a 122-dimensional BLIP-based lens at L3. Among 12 displayed high-density examples, ten are peacocks at L2 and ten are tarantulas at L3. This shows lens-dependent neighbourhoods. Those 12 examples are not a random sample for estimating population or class proportions.

Rep-ML-1 requires a manifest of relevant target-population attributes. The earlier Rep-ML-3 label was not a measure code in the 2024 edition and has been removed. Lens-specific densities and selected images are auxiliary diagnostics.

![L2 density histogram](../ko/image/L2_density_histogram.png)
*Historical DataClinic evidence: L2 density histogram*

![L3 density histogram](../ko/image/L3_density_histogram.png)
*Historical DataClinic evidence: L3 density histogram*

![L2 PCA distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/imagenet/level-2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: L2 PCA distribution*

![L3 PCA distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/imagenet/level-3.2/Lens-1.10/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: L3 PCA distribution*

## Label richness and visual diversity

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Div-ML-1 | Label richness | Distinct labels / data items; distinct from feature-space dimension or density. |
| Div-ML-2 | Relative label abundance | Individual data with target labels / all individual data; specify target labels first. |
| Div-ML-3 | Category size diversity | Categories below a required size threshold / all categories. There is no universal minimum of 300 images. |

Visual variation, capture conditions and artist concentration are separate observations. Dimension counts or density plots must not be substituted for Div-ML-1 results.

## Evidence and scope for label accuracy

Northcutt, Athalye and Mueller (2021) reported 2,916 human-validated label issues in the 50,000-image ImageNet ILSVRC 2012 validation set: 5.83%, approximately 6%. The earlier claim of 85,870 empirically established errors came from incorrectly extrapolating that rate to 1,431,167 images and is withdrawn. Validation-set issues can affect benchmark interpretation; this count does not measure training-set errors or prove that every pretrained model inherited them.

[Northcutt et al. (2021), 원문 / original paper](https://arxiv.org/abs/2103.14749)

## Next review and improvement proposals

Similar poses among the peacock and tarantula examples suggest candidates for duplicate review. Verify actual duplicates using file fingerprints, and inspect both labels and visual features where different objects share shapes such as handles. Removal and augmentation decisions need task requirements and remeasurement.

This guide proposes questions to investigate from existing observations. It reports no accredited-test pass count, average ISO score or proven improvement effect. Earlier pass/fail totals and claims that ISO confirmed the DataClinic score are withdrawn.

## Sources and correction scope

[ISO/IEC 5259-2:2024](https://www.iso.org/standard/81860.html) Clauses 5.2 and 6 and Annex A were checked. Definitions here are paraphrases; an actual test must use the applicable measurement function and context.

Evidence preparation, measurement, logging and report drafting can be automated. Customers review supplementary data; the laboratory reviews and authorizes results and issues reports under its applicable scope and procedures. This does not mean automatic report issuance or product/dataset certification.

[DataClinic report #123](https://dataclinic.ai/en/report/123)

[Northcutt, Athalye & Mueller (2021)](https://arxiv.org/abs/2103.14749)

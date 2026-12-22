---
title: Image Dataset Quality Has Two Layers
subtitle: QM definitions and conditions for mapping DataClinic observations
date: 2026-04-04
category: project
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Image Dataset Quality Has Two Layers

_QM definitions and conditions for mapping DataClinic observations_

> [!callout]
> Correction, 22 December 2026: quality characteristics (DQCs) and individual quality measures (QMs) are distinguished below. DataClinic observations are separated from ISO/IEC 5259-2:2024 measurement results. Earlier pass/fail judgements based only on charts are withdrawn. This article is an explanatory guide, not an accredited test report or a certificate.

## Two views of image quality

Pixel-level versus task-level quality, and the A/B/C grouping into unannotated images, annotated images and image–text pairs, are Pebblous explanatory models. They are not ISO-mandated diagnostic levels or characteristic groups. Inspect file/pixel condition alongside task-specific labels and references.

## Input types and supplementary evidence

Classification needs category manifests and label rules; detection needs box and object criteria; image–text evaluation needs paired text and reference-review rules. CLIP scores and IoU are useful auxiliary metrics, not automatically the specified Acc-ML-2 or Acc-ML-6 values.

## Common QM definitions and denominators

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

## Investigations supported by DataClinic

| DataClinic evidence | Investigation supported | Needed for an ISO result |
| --- | --- | --- |
| File, label and category manifests | Completeness, class balance and label richness | Define items, denominator and measurement function, then compute |
| Neighbour images and density charts | Similar samples and candidate label conflicts | Verify duplicates or compute the required pairs/clusters separately |
| PCA, dimensions and lens-specific distributions | Feature structure and lens sensitivity | Check normalization, function and dimension conditions for Sim-ML-2/3 |
| Low- and high-density examples | Investigate label accuracy and population gaps | Verified labels and target-population evidence are needed for the corresponding results |

## From requirements to interpretation

Do not confuse the standard’s 23 characteristics with the selected QMs in this guide. ISO does not set one pass mark for every image task. Connect observations to customer-reviewed criteria and compute the specified functions; preserve unmeasured status where review, audit or other required records are absent.

## How to read support claims

Distinguish manifest-based calculation, feature/clustering computation, and tests needing customer criteria or real evidence. An L1/L2/L3 chart does not by itself prove that a QM test has been completed. Comparable before/after measurements need the same input identity, lens and split.

## Sources and correction scope

[ISO/IEC 5259-2:2024](https://www.iso.org/standard/81860.html) Clauses 5.2 and 6 and Annex A were checked. Definitions here are paraphrases; an actual test must use the applicable measurement function and context.

Evidence preparation, measurement, logging and report drafting can be automated. Customers review supplementary data; the laboratory reviews and authorizes results and issues reports under its applicable scope and procedures. This does not mean automatic report issuance or product/dataset certification.

[Northcutt et al. (2021)](https://arxiv.org/abs/2103.14749): a study of label issues in the 50,000-image ImageNet validation set, not a census of training-data errors.

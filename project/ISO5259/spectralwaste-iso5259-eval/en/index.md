---
title: When ISO 5259 Diagnoses a Recycling Dataset
subtitle: Historical observations and ISO/IEC 5259-2 measurement conditions
date: April 4, 2026
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# When ISO 5259 Diagnoses a Recycling Dataset

_Historical observations and ISO/IEC 5259-2 measurement conditions_

> [!callout]
> Correction, 22 December 2026: quality characteristics (DQCs) and individual quality measures (QMs) are distinguished below. DataClinic observations are separated from ISO/IEC 5259-2:2024 measurement results. Earlier pass/fail judgements based only on charts are withdrawn. This article is an explanatory guide, not an accredited test report or a certificate.

## Summary

The public SpectralWaste description lists 2,794 images. The Level I observations quoted here from DataClinic report #223 describe an input of 1,709 images and six classes. They must not be presented as measurements of all 2,794 images. The images and charts are historical report materials; no new census test was run for this article.

Low-density filament and cardboard examples help prioritize review. Low density alone is not an error; similar video_tape photos are not counted as duplicate files before fingerprint checks. Without actual label-review records, label accuracy is not reported as measured.

## Dataset and analysis scope

The public SpectralWaste description lists 2,794 images. The Level I observations quoted here from DataClinic report #223 describe an input of 1,709 images and six classes. They must not be presented as measurements of all 2,794 images. The images and charts are historical report materials; no new census test was run for this article.

![SpectralWaste dataset collage](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/collage.png)
*Historical DataClinic evidence: SpectralWaste dataset collage*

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

![bag mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/bag.png)
*Historical DataClinic evidence: bag mean*

![basket mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/basket.png)
*Historical DataClinic evidence: basket mean*

![cardboard mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/cardboard.png)
*Historical DataClinic evidence: cardboard mean*

![filament mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/filament.png)
*Historical DataClinic evidence: filament mean*

![film mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/film.png)
*Historical DataClinic evidence: film mean*

![video_tape mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/video_tape.png)
*Historical DataClinic evidence: video_tape mean*

![filament low-density outlier](https://cdn.dataclinic.ai/datasets/618/train/filament/train__20230609_03_133801_ins1.jpg)
*Historical DataClinic evidence: filament low-density outlier*

![cardboard low-density outlier](https://cdn.dataclinic.ai/datasets/618/train/cardboard/train__20221025_05_093705_ins1.jpg)
*Historical DataClinic evidence: cardboard low-density outlier*

![video_tape high density](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins1.jpg)
*Historical DataClinic evidence: video_tape high density*

![video_tape high density 2](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins3.jpg)
*Historical DataClinic evidence: video_tape high density 2*

## How to interpret category counts

The reported largest/smallest category count ratio of 19.6:1 is an auxiliary statistic showing unequal category sizes, not an ISO acceptance decision. Required category sizes depend on use and requirements; a minimum of 300 images per class is not a universal rule.

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Bal-ML-1 / Bal-ML-2 | Brightness / resolution balance | Apply the specified functions to brightness and resolution, respectively; these are not names for style or background balance. |
| Bal-ML-3 | Balance of images between categories | Uses category image counts. A largest/smallest count ratio is an auxiliary statistic, not the specified QM value. |

![L2 density box chart](../ko/charts/l2-density-box.png)
*Historical DataClinic evidence: L2 density box chart*

![L3 density box chart](../ko/charts/l3-density-box.png)
*Historical DataClinic evidence: L3 density box chart*

![bag L3 density](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/densityPlot/bag.png)
*Historical DataClinic evidence: bag L3 density*

![filament L3 density](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/densityPlot/filament.png)
*Historical DataClinic evidence: filament L3 density*

![film L3 density](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/densityPlot/film.png)
*Historical DataClinic evidence: film L3 density*

![video_tape L3 density](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/densityPlot/video_tape.png)
*Historical DataClinic evidence: video_tape L3 density*

## Questions raised by similar images

Use capture manifests and operational requirements to check coverage of conveyor lighting, backgrounds and times. Where gaps are established, propose acquisition or synthesis and remeasure with a separate evaluation set. Adding more visually varied photos does not automatically improve Div-ML-1.

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Con-ML-1 | Data record consistency | Count duplicate records; embedding neighbours alone do not establish duplication. |
| Sim-ML-1 | Sample similarity | Uses the number of clusters from clustering; record the algorithm, features and conditions. A density histogram alone is insufficient. |
| Sim-ML-2 | Samples tightness | Uses the largest and smallest eigenvalues of a normalized dataset; not a code for inter-class distance. |
| Sim-ML-3 | Samples independency | Concerns dimensionality reduction using PCA; document the lens and dimension-selection conditions. |

![L2 density histogram](../ko/charts/l2-density-histogram.png)
*Historical DataClinic evidence: L2 density histogram*

![L3 density histogram](../ko/charts/l3-density-histogram.png)
*Historical DataClinic evidence: L3 density histogram*

![vt1](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins1.jpg)
*Historical DataClinic evidence: vt1*

![vt3](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins3.jpg)
*Historical DataClinic evidence: vt3*

![vt4](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_10_114317_ins1.jpg)
*Historical DataClinic evidence: vt4*

![vt5](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins13.jpg)
*Historical DataClinic evidence: vt5*

## Selected examples versus population representativeness

The historical report compares a general 1,280-dimensional L2 lens with a domain-specific 32-dimensional L3 lens. Density boxes, contours and PCA plots help investigate concentration in capture patterns and features. A single cloud or apparent cluster does not establish a failure of environmental diversity, original-space separability or a standard clustering measure.

Rep-ML-1 requires a manifest of relevant target-population attributes. The earlier Rep-ML-3 label was not a measure code in the 2024 edition and has been removed. Lens-specific densities and selected images are auxiliary diagnostics.

![L2 PCA distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: L2 PCA distribution*

![L3 PCA distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: L3 PCA distribution*

![L2 density contour](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-2/Lens-1.6/english/gXYZ5.png)
*Historical DataClinic evidence: L2 density contour*

![L3 density contour](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/gXYZ5.png)
*Historical DataClinic evidence: L3 density contour*

## Label richness and visual diversity

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Div-ML-1 | Label richness | Distinct labels / data items; distinct from feature-space dimension or density. |
| Div-ML-2 | Relative label abundance | Individual data with target labels / all individual data; specify target labels first. |
| Div-ML-3 | Category size diversity | Categories below a required size threshold / all categories. There is no universal minimum of 300 images. |

Visual variation, capture conditions and artist concentration are separate observations. Dimension counts or density plots must not be substituted for Div-ML-1 results.

![L2 density contour](../ko/charts/l2-density-contour.png)
*Historical DataClinic evidence: L2 density contour*

![L3 density contour](../ko/charts/l3-density-contour.png)
*Historical DataClinic evidence: L3 density contour*

![Pixel histogram](../ko/charts/pixel-histogram.png)
*Historical DataClinic evidence: Pixel histogram*

## Feature effectiveness and personal identifiability

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Eft-ML-1 | Feature effectiveness | Samples with acceptable features / all samples; specify the features and acceptance criteria. |
| Eft-ML-2 | Category size effectiveness | Proportion of categories below the required size threshold; not class separability or annotation presence. |
| Idn-ML-1 | Identifiability ratio | Proportion of records usable for personal identification; not the ability to distinguish classes. |

Overlap in two-dimensional PCA does not establish that classes are inseparable in the original feature space. Acceptable-feature criteria and personal-identification risk are separate tests.

## Measures requiring additional records

Measures requiring audit, review, capture, delivery-time or usage-right evidence cannot be computed from charts alone. Demonstration results based on simulated histories must be separated from real measurements. Missing evidence is an unmeasured reason, not zero or a pass.

## Next review and improvement proposals

Use capture manifests and operational requirements to check coverage of conveyor lighting, backgrounds and times. Where gaps are established, propose acquisition or synthesis and remeasure with a separate evaluation set. Adding more visually varied photos does not automatically improve Div-ML-1.

This guide proposes questions to investigate from existing observations. It reports no accredited-test pass count, average ISO score or proven improvement effect. Earlier pass/fail totals and claims that ISO confirmed the DataClinic score are withdrawn.

## Sources and correction scope

[ISO/IEC 5259-2:2024](https://www.iso.org/standard/81860.html) Clauses 5.2 and 6 and Annex A were checked. Definitions here are paraphrases; an actual test must use the applicable measurement function and context.

Evidence preparation, measurement, logging and report drafting can be automated. Customers review supplementary data; the laboratory reviews and authorizes results and issues reports under its applicable scope and procedures. This does not mean automatic report issuance or product/dataset certification.

[DataClinic report #223](https://dataclinic.ai/en/report/223)

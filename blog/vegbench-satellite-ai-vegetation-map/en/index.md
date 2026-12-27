---
title: VegBench: Satellite AI Spots Forests but Stumbles on Plant Communities
subtitle: MIT-led team scores satellite AI on 43,227 California field surveys
date: 2026-12-28
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# VegBench: Satellite AI Spots Forests but Stumbles on Plant Communities

_MIT-led team scores satellite AI on 43,227 California field surveys_

## Executive Summary

> [!callout]
> VegBench, a new benchmark, measures how finely AI models can tell vegetation types apart from satellite imagery. A team led by MIT professors Sara Beery and Sherrie Wang posted the paper to arXiv on December 24, and it has been accepted to ICLR 2027. The answer key is 43,227 vegetation surveys that California ecologists recorded on foot between 1978 and 2023.

> The researchers tested 33 combinations of recent geospatial models, such as AlphaEarth and OlmoEarth, and older methods. The models mostly got broad distinctions right, like forest versus desert. Accuracy fell across the board once they had to name one of 359 plant alliances, the level used in conservation planning. On the project site's numbers, expert-made vegetation maps reach 81.4% hierarchical accuracy, while geospatial models built on annual imagery reach 44.3%.

> The test covers one state, California, and one classification system, the U.S. National Vegetation Classification (USNVC). Models were not fine-tuned; each was scored by training a simple classifier on top of its frozen output. The paper does not check whether the same gap appears in other regions or with fine-tuned models.

### Key Figures

Sources: [Gillespie et al., arXiv:2612.40122](https://arxiv.org/abs/2612.40122) · [VegBench project site](https://vegbench.csail.mit.edu)

<!-- stat-card -->
**43,227** — Expert field vegetation surveys — California, 1978–2023

<!-- stat-card -->
**81.4% · 44.3%** — Hierarchical accuracy: expert maps · geospatial AI — Annual-imagery model family

<!-- stat-card -->
**~10** — Training samples per alliance, minimum — Below this, accuracy nears zero

<!-- stat-card -->
**$300M+** — Cost to close the gap with surveys — Assuming ~$1,000 per survey

## 1. MIT Team Builds VegBench From 43,227 Field Surveys

Lauren E. Gillespie and Elena Sierra are co-first authors, with Sherrie Wang and Sara Beery as co-senior authors. They are affiliated with MIT and the University of Michigan. The paper is titled "VegBench: Evaluating the Ecological Resolution of Geospatial Models with Expert Field Surveys," and the team has released its code on GitHub and its data on Hugging Face. The dataset pairs the survey locations with NAIP aerial photographs and Sentinel-2 and Landsat satellite imagery.

The ground truth comes from VegCAMP, the vegetation classification and mapping program of the California Department of Fish and Wildlife (CDFW). Each record is an expert's on-site note of which plants grow at a spot and in what amounts. According to the abstract, the 43,227 surveys span 359 plant alliances. What sets the benchmark apart is that its answers are classifications people confirmed on the ground.

Satellites photograph the same land several times a year, so imagery keeps piling up. A confirmed record of which plant alliance occupies one pixel grows by one only when someone walks to that spot. Forty-six years of fieldwork in California produced about 43,000 such records. The researchers use them as an answer key to measure how far down the classification ladder satellite AI can go, which the paper's title calls "ecological resolution."

## 2. Eight USNVC Levels, Down to 359 Plant Alliances

The survey records carry labels from the eight-level hierarchy of the U.S. National Vegetation Classification (USNVC). The top level has 6 formation classes. The branches multiply further down, reaching 359 alliances and 1,659 associations. Only 34,192 of the records carry an association-level label.

Scoring each level separately shows where a model starts to go wrong. Separating forest from shrubland at the top level is a far coarser task than deciding which tree species dominates inside a conifer forest at the alliance level. A single accuracy number blurs that difference, so VegBench reports accuracy for every level in the table below.

| Level | Number of classes |
| --- | --- |
| Formation class | 6 |
| Formation subclass | 10 |
| Formation | 17 |
| Division | 22 |
| Macrogroup | 41 |
| Group | 85 |
| Alliance | 359 |
| Association | 1,659 |

Source: Gillespie et al. (2026), Figure 2 caption.

Every model went through the same test. The researchers froze the per-location features (embeddings) each model produces and trained a single linear classifier on top to predict each of the eight levels. They did not evaluate fine-tuning, in which the model itself is retrained on the data, and the paper lists this as a limitation.

## 3. OlmoEarth and 32 Other Setups Falter at Fine Levels

The models under test include geospatial foundation models (geoFMs) such as AlphaEarth, OlmoEarth v1.3, TESSERA v1, Prithvi v2, CLAY, SatCLIP and DINOv3, along with conventional remote-sensing and environmental-variable methods. Pairing models with input data gave 33 combinations. The project site says all 33 lost substantial performance at finer levels, and that accuracy at the alliance and association levels was uniformly low regardless of model.

The reference point is the set of vegetation maps California experts have already made and published. According to the paper, those maps significantly outperformed every model tested and beat the closest competitor, OlmoEarth, by 36.1% in hierarchical accuracy. The project site compares by model family instead and gives 81.4% for expert maps and 44.3% for geospatial models using annual imagery. Because the two comparisons use different baselines, the gaps do not match (81.4 − 44.3 = 37.1). The paper's wording also leaves unclear whether 36.1% is a percentage-point difference.

*▲ Original Pebblous diagram (concept illustration) — bar heights are for illustration, not per-level data. The paper's reported overall hierarchical accuracy is 81.4% for expert maps and 44.3% for annual-imagery geospatial AI.*

Hierarchical accuracy gives credit for getting the levels above and below the correct class right. A model that is right at a broad level but wrong at a detailed one earns partial credit. Per-level accuracy appears in the paper's Figure 3, and the researchers report that performance declines steadily from formations down to alliances and associations.

## 4. Sentinel-2 Resolution and Thin Samples Behind the Errors

The paper names three causes. The first is spatial resolution. A Sentinel-2 or Landsat pixel covers 10 to 30 meters, so different alliances end up mixed inside one pixel. Sparsely spaced plants such as Joshua trees show up in high-resolution NAIP aerial photos but are too small to see in Sentinel-2.

The second is confusion between similar plants. The paper's Figure 5 shows annual-imagery geospatial models mixing up closely related species growing together, such as knobcone pine and Douglas fir. The third is signal left unused. The researchers note that no geospatial model yet combines sub-meter aerial imagery and LiDAR structure data with time series.

Sample size also split the results. According to the paper, when an alliance has fewer than about 10 training samples, even the strongest model scores close to zero on it. Many of the 359 alliances are rare vegetation types with few survey records. Only 18 of VegCAMP's 122 projects include accuracy-assessment surveys, so many rare alliances were evaluated only on a stratified test set.

## 5. Closing the Gap With Surveys Would Cost Over $300 Million

By extending the trend of accuracy gains as training samples increase, the researchers estimate that annual-imagery geospatial models would need 1,154 to 1,326 training surveys per alliance to match expert maps. The discussion section puts this as "nearly 1,000" per alliance. At about $1,000 per survey, the researchers calculate that closing the gap through surveys alone would cost more than $300 million. The paper does not show how it arrived at that total.

The researchers argue that models need work as well as data: models that handle high-resolution imagery together with seasonal change, and training methods that generalize to alliances with few survey records. They also flag that the surveys were collected for mapping, not for benchmarking. Sampling design, timing and methods vary by project, and survey locations were not drawn evenly across California.

## 6. Carbon Credit Rules Ask for 85% Classification Accuracy

The paper lists uses for vegetation maps including endangered species habitat management, wildfire response, the California State Wildlife Action Plan, the Kunming-Montreal Global Biodiversity Framework and California's 30x30 initiative. Carbon and biodiversity credit markets do not appear in the paper.

Credit certifiers set accuracy thresholds for satellite analysis. In technical guidance on remote sensing for nature-based solution projects, published in November 2025, the Global Carbon Council requires land classification to reach at least 85% overall accuracy and a kappa coefficient of at least 0.75, and has verification bodies confirm it. One worked example in the guidance fails a project at 84% accuracy.

That threshold applies to plain land-cover classification accuracy, which is calculated differently from VegBench's hierarchical accuracy, so the numbers cannot be compared directly. Still, if a credit project goes beyond forest versus non-forest and uses specific plant alliances or habitats as its units, VegBench's low accuracy at fine levels is something to check when that project's map is verified.

## 7. Why Pebblous Is Watching This Benchmark

In VegBench, what decided a model's score was how detailed and how plentiful the answer records were, more than how much satellite imagery existed. The same model scored high at broad levels and low at the alliance level. How finely the labels were divided set the range of accuracy that could be measured at all.

Teams adopting an AI model have two things to check. When a model is said to get the answer right, who built that answer data, and to what standard? And are the answers divided down to the units the work actually needs, with enough samples in each unit? VegBench answers those questions with concrete numbers: 10 samples, roughly a thousand surveys per alliance, and $1,000 per survey.

## References

### Papers and Data

- 1.Gillespie, L. E., Sierra, E., Valencia, K., Wang, S., & Beery, S. (2026-12-24). VegBench: Evaluating the Ecological Resolution of Geospatial Models with Expert Field Surveys. arXiv:2612.40122. Accepted to ICLR 2027. [arxiv.org](https://arxiv.org/abs/2612.40122)
- 2.VegBench project site. MIT CSAIL. [vegbench.csail.mit.edu](https://vegbench.csail.mit.edu)
- 3.Sierra, E. VegBench code repository. GitHub. [github.com](https://github.com/elenagsierra/VegBench)
- 4.Sierra, E. VegBench dataset. Hugging Face. [huggingface.co](https://huggingface.co/datasets/elenagsierra/VegBench)

### Official Documents

- 5.Global Carbon Council. (2025-11). GCC Technical Guidance on Remote Sensing for Nature-Based Solution Projects, V1.0. [globalcarboncouncil.com](https://globalcarboncouncil.com/wp-content/uploads/2025/11/GCC-Technical-Guidance-on-Remote-Sensing-for-Nature-Based-Solution-Projects_V1.0.pdf)

Per-model and per-level accuracy figures appear only as charts in the paper and are not reproduced here. The credit threshold in Section 6 comes from outside the VegBench paper.

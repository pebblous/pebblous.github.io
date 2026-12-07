---
title: ATLAS Label Audit Finds a Biodiversity Credit Score Inflated 65%
subtitle: Score-first auditing cut expert checks on Kenyan labels 26% vs random
date: 2026-12-08
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# ATLAS Label Audit Finds a Biodiversity Credit Score Inflated 65%

_Score-first auditing cut expert checks on Kenyan labels 26% vs random_

## Executive Summary

> [!callout]
> When the species labels on wildlife photos from a Kenyan biodiversity credit project were swapped for expert-verified labels, the project's species diversity index fell from 8.16 to 4.94. Fangyuan Lin, Noah Krever, Jakub Černý and Lily Xu of Columbia University report the gap as a 65% inflation of the downstream score in their arXiv paper "[Not All Mislabels Are Equal: Efficient Task-Aware Auditing with Confidence Sequences](https://arxiv.org/abs/2610.33262)" (v2, November 17, 2026). The authors explain that a single label recording a cow as a lion creates a rare species that was never there and pushes the diversity score up.

> The authors' label audit method, ATLAS, sends the groups of labels with the most uncertainty about the final score to experts first, and stops auditing as soon as it reaches the target precision. Certifying the error rate of 33,403 labels to within ±2 percentage points took a median of 603 audits with ATLAS's priority sampling. Picking records at random within the same framework took 814, so priority sampling needed about 26% fewer. On the public benchmark CIFAR-10N the count was 790 against 980, about 19% fewer.

> The Kenya analysis replays historical data. In their ethics statement the authors say it does not independently verify any credit or payment. Treating expert-verified labels as ground truth is an assumption the authors acknowledge, and the paper's appendix includes an experiment in which priority sampling becomes slower than random when the model that predicts each group's error risk is overconfident.

## 33,403 Kenyan Camera-Trap Labels Put Diversity at 8.16; Experts Put It at 4.94

The paper starts from biodiversity credits, a scheme that scores the biodiversity observed on a piece of land and pays out according to that score. The raw material is species labels that people attach to animals photographed by unattended cameras, known as camera traps. The authors used 33,403 Kenyan camera-trap records supplied by an NGO partner. Each record pairs the species label submitted from the field with the label an expert corrected, and species names were harmonized into 50 categories. The paper does not name the NGO or the project.

The score is the Hill–Shannon diversity index: the exponential of the Shannon entropy of species proportions, usually read as the effective number of species. A value of 8 means the community is as diverse as eight evenly mixed species. According to the paper, the index computed from submitted labels was 8.16 and the index computed from expert-verified labels was 4.94. The authors call this a "65% inflation" of the downstream score; (8.16 − 4.94) ÷ 4.94 is about 0.652.

The authors give an example of how the inflation arises. Record a cow as a lion and a rare species appears on land where it never lived, raising both species richness and the diversity estimate. A single error that invents a rare species moves the diversity score more than a single error that swaps one common species for another. The paper's title, "Not All Mislabels Are Equal," refers to this asymmetry.

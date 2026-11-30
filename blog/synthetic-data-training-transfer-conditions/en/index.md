---
title: When Does Synthetic Data Training Work? A Proof, and a Model That Misses 99% of Real Photos
subtitle: TU Berlin researchers build an image classifier that is wrong on 0.5% of synthetic images and on 99.25% of real ImageNet photos
date: 2026-12-01
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# When Does Synthetic Data Training Work? A Proof, and a Model That Misses 99% of Real Photos

_TU Berlin researchers build an image classifier that is wrong on 0.5% of synthetic images and on 99.25% of real ImageNet photos_

## Executive Summary

> [!callout]
> A new paper proves mathematically when a classifier trained on synthetic data also works on real data. Leroy Odunlami, Tobias Riedlinger and Hanno Gottschalk of the Institute of Mathematics at Technische Universität Berlin posted "When Does Training on Synthetic Data Provably Work?" to arXiv on October 20. The authors sort the problem by how much of the space where real data lives is also covered by synthetic data, and show where the guarantee holds and where it breaks. They also prove that if the model satisfies a Lipschitz condition (a small change in the input can only produce a small change in the output), the excess real error is capped by the probability that a real sample falls outside the reach of the synthetic training data.

> As evidence for the side where the guarantee breaks, the team used four image generators to produce 32,200 synthetic images, each paired with one of 10,400 ImageNet photos. From this data they built a classifier that gets only 0.5% of synthetic images wrong and 99.25% of real photos wrong. Scored on synthetic data alone, the model's failure stays invisible. The authors say such a model is very unlikely to come out of ordinary training, and across 90 network designs trained only on synthetic images, synthetic error and real error moved closely together.

> Some points need care. The paper has no experiment that adds the same amount of real data to the synthetic set. The authors recommend generating very large amounts of synthetic data and then validating the trained model thoroughly on real data. Why ordinary training ends up far better than the worst case is a question they leave open. Sections 1 to 8 report what we read in the paper itself; Section 9 is Pebblous's interpretation as a company that builds synthetic data.

### Key Figures

The four cards fall into two groups. The first two belong to the counterexample: 99.25% is the real-photo error of the adversarial classifier the team built on purpose, and 32,200 is the number of synthetic images made for the experiment. The last two come from models trained normally on synthetic images alone, where synthetic error and real error moved together. The worst case and the ordinary case sit side by side in the same paper.

Source: [When Does Training on Synthetic Data Provably Work?](https://arxiv.org/abs/2610.28036) (arXiv 2610.28036).

<!-- stat-card -->
**99.25%** — Real-photo error of the adversarial classifier — The same model errs on 0.5% of synthetic images

<!-- stat-card -->
**32,200** — Synthetic images from four generators — Paired with 10,400 real photos from 8 ImageNet classes

<!-- stat-card -->
**0.92** — Highest r² between synthetic and real error — Qwen-Image synthetic data, 90 designs

<!-- stat-card -->
**14 families** — Network designs in the correlation test — 90 sampled at random from CNN, ResNet, ViT and others

## Odunlami and Colleagues Split Synthetic Training Into Three Cases by Coverage

The paper works on binary classification. Inputs are drawn separately from a real distribution (PX) and a synthetic distribution (QX), and both share the rule that sets the probability of each label given an input. The authors call this shared rule the concept map. In this setup the synthetic labels are correct; the only problem is where the inputs land.

Using the Lebesgue decomposition, the authors split the real distribution into the part the synthetic distribution covers and the part it misses. That yields three cases that decide whether synthetic training succeeds.

| Case | Real vs. synthetic distribution | The paper's conclusion |
| --- | --- | --- |
| 1. Absolutely continuous | Wherever real data can appear, the synthetic distribution also puts probability. The density ratio of the two is controlled | Convergence rates from same-distribution learning carry over to synthetic-to-real transfer (Theorem 3) |
| 2. Mixed | The synthetic distribution covers only part of the real distribution | Error on the uncovered region is not controlled by the synthetic risk (Theorem 4) |
| 3. Fully singular | The synthetic distribution covers none of the real distribution | A classifier exists that is optimal on synthetic data and close to worst-possible on real data (Corollary 5) |

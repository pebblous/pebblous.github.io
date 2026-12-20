---
title: Cityscapes Model Rankings Flip When Test Images Are Reweighted
subtitle: Weighting some test images up to 2x can reverse 40 of 135 model pairs
date: 2026-12-21
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Cityscapes Model Rankings Flip When Test Images Are Reweighted

_Weighting some test images up to 2x can reverse 40 of 135 model pairs_

## Executive Summary

> [!callout]
> Model rankings on Cityscapes, the standard street-scene test for self-driving perception, can reverse when the relative weight of its test images shifts only slightly. In a paper posted to arXiv on December 17 (2612.28719), researchers at the University of Sydney recomputed segmentation model comparisons on three datasets: Cityscapes, MUSES and Foggy Driving. They left predictions and ground truth untouched and allowed only one change: any image could count up to twice as much as any other.

> Under that constraint, 40 of 135 model pairs could swap places. Even with the shares of groups such as cities and weather conditions locked at their original values, 39 of those 40 could still reverse. When only the group shares moved and the weights inside each group stayed fixed, just 6 pairs reversed. Which images sit inside a group, and how heavily they count, moved the rankings far more than the balance between groups.

> The authors also propose a bound calculation that proves whether one model's lead stays above a required margin under every allowed weighting. The guarantee covers the predictions already recorded, and the authors say it is not yet known how often the method would change real decisions on other benchmarks.

## University of Sydney Team Tests the Hidden Assumption in Cityscapes Scores

Cityscapes is a dataset of urban street footage labeled pixel by pixel with classes such as road, car and person. Segmentation models, which decide what every pixel in an image shows, usually report their results on its 500 validation images. The headline metric is mIoU: for each class, how much the model's predicted region overlaps the true region, averaged across classes.

The paper's authors, Trong Cuong Tran and Binh Minh Tran, focus on pooled mIoU, where all images are combined and scored in one pass. That calculation quietly assumes every image carries equal weight. Yet how many frames come from each city, or how many foggy scenes are included, was decided by whoever built the dataset. The authors asked whether a ranking would survive if that composition had been a little different.

Their method assigns each image a weight between 1 and Λ. With Λ set to 2, no image can count more than twice as much as any other. If a weighting inside that range flips the ranking, the authors record a counterexample. If they can prove no weighting flips it, they record a certificate. Claims where neither succeeds stay open.

## Across Cityscapes, MUSES and Foggy Driving, 40 of 135 Pairs Can Reverse

The models tested are public segmentation networks, including SegFormer B0 to B5, Mask2Former Swin-T, Swin-S and Swin-L, and OneFormer Swin-L. The Cityscapes validation set's 500 images split into three city groups of 267, 59 and 174. MUSES contributes 1,500 frames drawn from 107 driving recordings that differ in weather and time of day. Foggy Driving has 101 images, 21 of which form a dense-fog subset.

With Λ at 2, the search found a ranking-reversing weighting for 40 of the 135 model comparisons across the three datasets. The authors then split the perturbation in two. In one setting, the city or weather group shares stay at their original values and only the weights of images within each group move. In the other, only the group-level shares move and the weights inside each group stay fixed.

| How weights were allowed to change (up to 2x) | Pairs whose ranking can reverse |
| --- | --- |
| Each image freely | 40 of 135 |
| Group shares fixed, image weights within groups vary | 39 of those 40 (1 open) |
| Group shares vary, weights within groups fixed | 6 |

Source: Tran & Tran, arXiv 2612.28719 (2026)

On these numbers, balancing cities or weather conditions does not keep a ranking safe. Within the same group shares, changing which scenes count more was enough to make 39 of the 40 pairs reversible. The authors add that the three datasets differ in size and in how much influence individual images carry, so their reversal rates should not be compared with one another directly.

Statistical confidence intervals did not screen out this fragility either. At the 2x cap, 146 comparisons had bootstrap confidence intervals entirely above zero, the usual sign of a real lead. Of those, 25 reversed under some weighting, 120 were certified and 1 remained open.

## SegFormer B2's 3.083-Point Lead on Foggy Driving Shrinks to 0.602

The paper sets up a hypothetical rule: a benchmark operator approves replacing a model only if the newcomer improves mIoU by more than 1 point. On Foggy Driving's 101 images, SegFormer B2 leads B0 by 3.083 points, roughly three times the required margin.

Treat the 21 dense-fog images and the remaining 80 as two groups and let only the group weights vary within the 2x cap, and B2's lead is certified at no less than 2.179 points. Doubling the dense-fog group's weight raises its share from 20.8% to 34.4%. Hold the group shares fixed and move the weights of individual images instead, and the lead can fall to 0.602 points, below the 1-point bar.

The lower end of the 95% bootstrap confidence interval for the same comparison was 1.131 points, which the authors describe as "just above" the bar. The raw gap, the confidence interval and the weighting bound each point to a different verdict on the same comparison.

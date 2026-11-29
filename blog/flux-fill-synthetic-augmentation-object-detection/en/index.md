---
title: FLUX.1-Fill Augmentation Helps Object Detection on Four Datasets, Hurts Two
subtitle: AI images added to six small datasets; quality scores miss the gains
date: 2026-11-30
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# FLUX.1-Fill Augmentation Helps Object Detection on Four Datasets, Hurts Two

_AI images added to six small datasets; quality scores miss the gains_

## Executive Summary

> [!callout]
> Adding synthetic images from the image generation model FLUX.1-Fill to six object detection datasets with little training data raised detection accuracy on four of them and lowered it on two. The result comes from "Synthetic Augmentation for Data-Scarce Object Detection," a paper João Félix, Atabak Dehban and Rodrigo Ventura posted to arXiv on November 23. The researchers attached a separately trained LoRA adapter for each class to FLUX.1-Fill and used it to replace objects in real photos with newly painted ones.

> The largest gain came on an MRI dataset, where mAP@50:95 rose 10.18 points, from 21.40 to 31.58. A Road Traffic dataset fell 2.79 points, from 44.77 to 41.98. A step that filtered out low-quality synthetic images after generation improved performance in only 7 of 18 comparisons, and five image quality metrics, including FID, KID and LPIPS, did not reliably track the change in detection performance. The authors conclude that image quality alone cannot tell which samples are useful.

> Some points need care. The experiments used three detector seeds and a single batch of synthetic images per condition, and on the Robotmaster dataset the standard deviation across seeds was 18.90 points, larger than the mean change. There is no condition that adds the same number of real photos in place of synthetic ones. Sections 1 through 7 report what we verified in the paper itself; Section 8 is Pebblous's interpretation as a company that works with synthetic data.

### Key figures

Source: [Synthetic Augmentation for Data-Scarce Object Detection: Allocation, Dose, and Filtering Across Six Datasets](https://arxiv.org/abs/2611.31515) (arXiv 2611.31515).

<!-- stat-card -->
**+10.18** — MRI mAP@50:95 change — 21.40 → 31.58, with 50 synthetic images added

<!-- stat-card -->
**−2.79** — Road Traffic mAP@50:95 change — 44.77 → 41.98, with 100 synthetic images added

<!-- stat-card -->
**7 / 18** — Comparisons where filtering helped — The other 11 fell below the unfiltered result

<!-- stat-card -->
**0.41** — Largest quality-metric correlation (absolute) — Generative recall, negative (−0.41). FID: 0.12

## Félix's Team Pairs FLUX.1-Fill With Per-Class LoRA to Make Detection Training Images

FLUX.1-Fill is an inpainting model: it repaints a chosen region of an image. Félix, Dehban and Ventura trained a separate LoRA module on it for each class. LoRA adapts a large model to a specific target by training only small auxiliary matrices while leaving the original weights untouched. The paper lists a rank of 32 and a scaling factor of 32. It does not say which release of FLUX.1-Fill was used.

The LoRA training material is object crops cut from existing annotations, along with their masks. The MRI dataset is the exception: there the researchers used full frames with per-class masks instead of object crops. A request for one synthetic image consists of a source object, a mask, a class prompt and a seed. The model repaints the masked region, the region is composited back into the original scene, and the image inherits the original scene's annotations.

The output is therefore not a scene drawn from scratch but a real photo with one object swapped out. Box coordinates and class labels carry over from the source, so no new annotation is needed. Whether the repainted object actually sits inside the original box is checked by the filtering step covered in Section 4.

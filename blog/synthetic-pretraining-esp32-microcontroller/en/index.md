---
title: Synthetic Pre-Training for Tiny-Chip AI Pays Off Only When Real Photos Run Short
subtitle: An ESP32-S3 and RP2040 replication finds no detectable gain with all real photos and a 2.7-point gain for the smallest model at 10%
date: 2026-12-08
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Synthetic Pre-Training for Tiny-Chip AI Pays Off Only When Real Photos Run Short

_An ESP32-S3 and RP2040 replication finds no detectable gain with all real photos and a 2.7-point gain for the smallest model at 10%_

## Executive Summary

> [!callout]
> Synthetic pre-training, where a model first learns from rendered images, did not raise the accuracy of small image classifiers built for microcontrollers once enough real photos were available, according to a new replication study. In a paper posted to arXiv on November 15, Achintya Yadav of RMIT University in Australia trained five classifiers with and without a synthetic stage, shrank them to 8-bit integers (INT8), and measured accuracy, latency and energy on two chips, the ESP32-S3 and the RP2040. The study being replicated is a 2018 paper by Bird and colleagues that reported a gain from the synthetic stage on a six-class scene photo task.

> With all real photos, the synthetic stage changed the main model's accuracy by +0.312 percentage points, and the 95% confidence interval included zero. The +1.6-point benchmark the author recomputed from the original study fell outside that interval. The smallest model, a CNN with 61,000 parameters, lost 0.445 points. When only 10% of the real photos were used, the same CNN gained 2.715 points on average over three seeds, the only one of 16 exploratory comparisons to survive correction for multiple testing. The synthetic stage did not change inference time or energy on the chips.

> Some points remain open. The author could not explain why the gain appears at 10%: two alternative explanations were ruled out, and the remaining hypothesis was not tested. The paper has no comparison that adds the same amount of extra real photos in place of the synthetic images. It is a single-author preprint that has not been peer reviewed, and it states that data, weights and firmware are available on request.

## Yadav Replicates Bird et al.'s Scene Classifier With Five Models on Two Chips

The paper is titled "Does synthetic pre-training pay off on a microcontroller? Accuracy, latency and energy across two MCUs" (arXiv 2611.19931). Its data is the environment recognition dataset Bird and colleagues released on Kaggle: 2,995 real photos and 5,928 rendered images covering six scene classes. Synthetic pre-training here means training first on the rendered images and then training again (fine-tuning) on real photos. The comparison is training that skips the rendered-image stage.

The author built a five-step ladder of model sizes. At the top (row 0) is a full-width MobileNetV2 taking 224-pixel input. Rows 1 to 3 fix the input at 96 pixels and narrow MobileNetV2 to widths of 1.0, 0.5 and 0.35. At the bottom (row 4) is a small CNN with 61,000 parameters that takes 48-pixel input. The paper names the width-0.35 MobileNetV2 (row 3, about 420,000 parameters) as the primary model and the small CNN as the secondary model. Row 0 serves as an anchor, checking whether a gain at the original study's level appears in this pipeline at all. Trained models were quantized to INT8 and deployed to the two microcontrollers.

The author gave two reasons to expect the original gain might disappear at microcontroller scale. The first is capacity: earlier work found that in very small CNNs, the difference between a pre-trained model and one trained from scratch falls within the run-to-run spread from retraining. The second is precision: quantizing to 8-bit integers costs accuracy, and nothing guarantees that two models with different initializations lose the same amount.

The chips are Espressif's ESP32-S3 (ESP32-S3-N16R8, 240 MHz, 16 MB flash, 8 MB PSRAM) and the RP2040 (133 MHz) on a Raspberry Pi Pico H. Each model was trained along four initialization paths, and the central comparison is the accuracy of the path with the synthetic stage (D) minus the path without it (B).

Path A starts from random weights and path B from ImageNet weights, and both train only on real photos. Paths C and D start the same way as A and B but first train on the 5,928 rendered images. B and D share a starting point and differ only in the synthetic stage, so their difference is the effect of that stage. No public ImageNet weights exist for the small CNN, so the author pre-trained it on Imagenette, a 10-class subset of ImageNet, and labeled those two paths B′ and D′.

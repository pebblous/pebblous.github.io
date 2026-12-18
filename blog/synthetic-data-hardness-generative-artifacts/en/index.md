---
title: Synthetic Data Hardness Scores Can
subtitle: EDM and GAN images skew hard; the easiest ones nearly double accuracy
date: 2026-12-17
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Synthetic Data Hardness Scores Can

_EDM and GAN images skew hard; the easiest ones nearly double accuracy_

## Executive Summary

> [!callout]
> Synthetic training images from diffusion models and GANs lean toward samples that classifiers find harder than real images, according to a new study. The paper, "Rethinking Synthetic Data Hardness," was posted to arXiv by researchers at Poznań University of Life Sciences in Poland, Fondazione Bruno Kessler in Italy and Queen Mary University of London. The authors trained the class-conditional diffusion model EDM and the GAN StyleGAN2-ADA on CIFAR-100 and Tiny ImageNet, and at each checkpoint compared the difficulty distribution of the generated images with that of real images. Methods that target difficulty in synthetic data assume generators mostly produce easy samples. The authors conclude that assumption is wrong.

> On CIFAR-100, both generators' difficulty distributions moved closer to the real one as training went on, but even after convergence they never filled the easiest band of the real data. When the generated images were grouped by difficulty and used to train classifiers, the classifier trained on the easiest 200 images per class reached nearly twice the test accuracy of the one trained on the hardest 200. The authors read this as a sign that classifier-based hardness scores lump together informative examples near the decision boundary and unrealistic generator flaws.

> The paper gives no exact figure for that accuracy gap in its text; the numbers appear only in Figure 3. The classifier experiments were run on CIFAR-100 alone, and the authors did not repeat them on Tiny ImageNet because of compute limits. The paper has no comparison with classifiers trained on real images or with adding the same amount of real data. EDM training on Tiny ImageNet collapsed partway through, sending FID as high as 324.8. The paper is a non-archival submission to a WACV 2027 workshop, and no outside replication has been published.

## How the Paper Scores Hardness in EDM and StyleGAN2-ADA Images

The full title is "Rethinking Synthetic Data Hardness: Generative Models Favour Hard Samples." Its three authors are Paweł Pukowski of Poznań University of Life Sciences, Raffaele Marchesi of Fondazione Bruno Kessler and Venet Osmani of Queen Mary University of London. The paper was posted to arXiv on December 16, 2026, and appears as a non-archival paper at the Data4VFM workshop of WACV 2027.

The authors set out to test one premise of synthetic data research. Methods that build or oversample the hard cases a classifier struggles with assume that, left alone, a generator turns out mostly easy, typical samples. The authors argue this assumption has been used without being measured, so they tracked the difficulty distribution across the whole course of generator training.

The paper groups earlier methods into three families: changing the generator's loss function so it produces more hard samples, training the generator only on the hard part of the real data, and conditioning generation on a target difficulty score. The authors write that these methods have run into unstable training when aiming at hard distributions from scratch, and into worse performance when sampling from the extreme difficulty bins. Behind them lies work on real data. According to the earlier studies the authors cite, hard real samples often give the strongest training signal for generalization, and prioritizing them during training improves both efficiency and performance.

### 1.1. The Hardness Score: The Logit Gap Between the Right Answer and the Strongest Wrong One

Difficulty is measured by the negative logit margin. It takes the logit a classifier gives the correct class, subtracts the largest logit among the wrong classes, and flips the sign, so a higher value marks a sample the classifier had more trouble separating from a wrong answer. The score is averaged over three ResNet-18 models trained on real data for 200 epochs. This ensemble reaches 78.03% top-1 accuracy on CIFAR-100.

The authors also checked whether the result depended on this one measuring instrument. They tried combinations of four metrics, including ones based on confidence and softmax probability, and measured again with a weaker ensemble trained for only 20 epochs, at 56.03% top-1 accuracy. According to the paper, the trend held in every case.

### 1.2. Four Subsets Cut by Per-Class Rank

The two generators are class-conditional EDM, a diffusion model, and StyleGAN2-ADA, a GAN. They generated 500 images per class for CIFAR-100 and 250 per class for Tiny ImageNet. On CIFAR-100, the dataset used for the classifier experiments, the authors ranked each class's 500 images by difficulty and split them into four subsets by rank rather than by quantile. Subset 0 is the easiest 200 images, subset 1 covers ranks 100 to 300, subset 2 covers ranks 200 to 400, and subset 3 is the hardest 200. Subsets 1 and 2 share ranks 200 to 300.

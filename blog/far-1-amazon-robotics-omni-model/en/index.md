---
title: Amazon
subtitle: 62B model predicts images, depth and robot actions; flawed tests fixed
date: 2026-12-16
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Amazon

_62B model predicts images, depth and robot actions; flawed tests fixed_

## Executive Summary

> [!callout]
> FAR, Amazon's robotics research group, has released [FAR-1](https://far.amazon/blog/far-1-base/), a 62-billion-parameter (62B) model. It turns text, images and video, depth maps, segmentation masks that outline objects, and robot actions into discrete tokens from a single vocabulary, then predicts the next token. In a December 4 blog post, Amazon FAR said FAR-1 already powers about 500 robots in production with Amazon Robotics, and that it plans to scale the deployment tenfold next year. The 61-page technical report is on arXiv (2612.06623).

> The paper reports that FAR-1 scored highest on all six tests in a comparison against six vision-language models used inside robot policies. On the embodied-reasoning test ERQA, FAR-1's direct-answer mode scored 55.1, 7.1 points ahead of the runner-up Molmo2-ER (48.0). Before running the tests, the authors fixed the tests themselves. They reviewed six public benchmarks and corrected wrong answer keys and questions that allowed more than one answer; on ERQA they corrected 28 of the 400 answer keys. Every score in the table comes from re-grading all models on these cleaned versions, which are published separately on GitHub.

> Several points remain unverified. The paper lists robot actions as one of its training data types but includes no experiment that measures robot-action prediction. The authors say they will show locomotion, navigation and manipulation results in future work. The 500 robots and the tenfold expansion appear only in the blog, which does not say which robots they are, where they work or what they do. For the roughly 10 trillion pretraining tokens, only the data types are described; dataset names, mix ratios and the source of the robot-action data are not disclosed. The model weights have not been released either.

## Amazon FAR Publishes the FAR-1 Technical Report and Blog

The Amazon FAR team posted the technical report "FAR-1: a robotics-native omni-model" to arXiv on December 3, 2026, and revised it in a second version on December 11. The author line names no individuals, only "FAR Technical Staff." On December 4 the team published an introductory post on its blog. The technical-report PDF linked from the blog is the same document as the arXiv paper. The paper is licensed under CC BY-NC-SA 4.0, which allows non-commercial use only.

The blog describes the deployment this way: "we have shipped FAR-1 to power about 500 robots in production." The partner it names is Amazon Robotics, which it describes as having deployed robots at scale for more than a decade, and it adds that "we will scale the deployment by an order of magnitude next year." The blog gives no specific robot count for that expansion. That tenfold would mean roughly 5,000 robots is Pebblous's own calculation.

Neither the blog nor the paper uses the words "warehouse" or "fulfillment center." Amazon Robotics is known as the group that builds robots for Amazon's fulfillment centers, but the type of robot running FAR-1 and where it works have not been disclosed. The model itself has not been released. The blog says only that "FAR-1 is not generally available yet" and that the team hopes to make models available to robotics developers in the future.

## FAR-1's Inputs and Outputs, Robot Actions Included, as Tokens From One Vocabulary

According to Section 2 of the paper, FAR-1 is an autoregressive any-to-any model. Its 62 billion parameters are the sum of three parts. The core is a 60-billion-parameter mixture-of-experts (MoE) Transformer, joined by a 1-billion-parameter vision encoder and a set of vision decoders totaling 1 billion parameters. The vision encoder and the MoE alone add up to 61 billion.

The data it handles covers text, images and video (RGB), depth maps, segmentation masks, camera pose and robot actions. The authors turn all of these into discrete tokens and split a single vocabulary into token ranges, one per data type. The paper's central claim is a "fully discrete" design with no continuous features and no diffusion generator. Image tokens are built with BSQ, a bit-level quantization method, and the authors raised the bit count to 64, giving up to 2 to the 64th power possible codes. A typical language model's vocabulary is on the order of 2 to the 18th power (262,144 entries). The paper reports that the gap against continuous features shrank as the bit count grew, and that the gap was largest for depth estimation. Segmentation masks use a 14-bit codebook and depth maps a 15-bit one.

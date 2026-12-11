---
title: Judge Before You Train Uses a VLM to Catch Mislabeled Synthetic Images
subtitle: Amazon-led researchers drop generated images of the wrong class; with two real photos, ResNet-50 gains 3.1 points
date: 2026-12-12
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Judge Before You Train Uses a VLM to Catch Mislabeled Synthetic Images

_Amazon-led researchers drop generated images of the wrong class; with two real photos, ResNet-50 gains 3.1 points_

## Executive Summary

> [!callout]
> A new method has a vision-language model (VLM) pick out which generated training images actually show the class they were meant to show. The paper, "Judge Before You Train," was posted to arXiv on December 6 by researchers at Amazon Prime Video, Tel Aviv University and the Hebrew University of Jerusalem. The authors first generate a pool larger than the training budget, then keep only as many images as the budget allows, ranking them by a VLM's label-correctness score together with how different the images are from one another. The target is fine-grained classification, where each class has only a handful of real photos.

> According to the paper, classifiers trained on the selected images beat classifiers trained on randomly chosen images in every setting. With five real photos per class, average accuracy across three backbones rose 0.4 to 2.0 points; with two, ResNet-50 rose 3.1 points. A VLM fine-tuned as the classifier gained up to 4.7 points with a single real photo. The fewer the real photos, the larger the gain, and a smaller selected set beat the full unfiltered pool of 500 in 7 of 12 ResNet-50 settings.

> The baseline is randomly chosen synthetic images. The paper does not compare against collecting the same number of extra real photos. The authors say the judge itself may weaken in fields where a VLM has thin fine-grained knowledge, such as industrial defect detection or medical imaging, and that the method does not yet cover tasks with continuous targets such as regression. The paper appeared in December 2026, and no outside replication exists yet.

## 29% of BOB's Aircraft Images Carry the Wrong Label

The full title is "Judge Before You Train: Selecting Label-Correct Synthetic Data with a VLM." It has seven authors, led by Liav Hen and Omer Sela, who did the work during Amazon internships. The problem they target is the label on a generated image. Ask a generator to draw a Newfoundland and the image is labeled Newfoundland. Nobody checks whether the dog in it is really a Newfoundland.

Figure 2 of the paper shows two ways this goes wrong. In the first, the image looks like a neighboring class: the intended Newfoundland comes out closer to a Leonberger. In the second, the image belongs to no class at all: the intended Scottish Terrier contains no recognizable dog. The authors explain that in fine-grained classification the cues separating classes are subtle and only a few real photos are available, so generators easily miss them.

The authors measured how often this happens. A "committee" of three classifiers, each trained on the full real dataset, labeled the 500 images per class produced by the generator BOB. With five real photos per class, the committee judged 29% of the images wrong on the aircraft dataset FGVC-Aircraft, 19% on the bird dataset CUB-200, 13% on the car dataset Stanford Cars and 11% on the pet dataset Oxford-IIIT Pet. The authors note that raising the real photos from five to ten changes these rates only modestly. Showing the generator more real photos, by itself, does not make the label errors go away.

Earlier work mostly attacked the problem on the generator side. DataDream fine-tunes the generator on the few real photos, and BOB borrows backgrounds and poses from real photos to add diversity. Some methods filter after generation. DISEF keeps only images whose CLIP prediction matches the intended class, while SaSPA and ALIA discard images based on the confidence of a classifier trained on the few real photos. The authors argue that such filters catch obvious failures but miss subtle confusions between classes, because the classifier doing the filtering was itself trained on a handful of photos.

Section 2 of the paper also reviews earlier uses of VLMs for checking data. CoDA uses a VLM to verify generated images, but compares them only against text features and ignores the diversity of the chosen set. NoiseGPT resembles this paper in showing the VLM contrasting examples. NoiseGPT, however, looks for wrong labels in real data, not for which synthetic images to use for training.

## How Judge Before You Train Picks Images

The authors leave the generator alone. They keep existing generators as they are and add only a selection step on top. For each class they generate 500 images and choose 100, the training budget. Selection weighs two things: the VLM's score for whether an image shows the intended class, and how different the chosen images are from one another. Diversity is the mean pairwise cosine distance between images in the embedding space of DINOv2, a self-supervised model.

The two scores are multiplied, with the label-correctness score raised to the fourth power so that it outweighs diversity. Selection is greedy: at each step the method adds the image that raises the score of the whole chosen set the most, until it has 100.

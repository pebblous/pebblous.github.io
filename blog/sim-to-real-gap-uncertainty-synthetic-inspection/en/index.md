---
title: Model Disagreement Misses Most of Factory AI
subtitle: RWTH Aachen
date: 2026-12-29
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Model Disagreement Misses Most of Factory AI

_RWTH Aachen_

## Executive Summary

> [!callout]
> Factories that build vision AI to recognize parts can train it on synthetic images rendered from 3D models instead of real photos that people have labeled by hand. Labeling costs fall, but a model trained this way loses accuracy once it faces a real camera on the shop floor. That loss is called the sim-to-real gap. Real footage from the floor carries no ground-truth labels, so one proposed workaround is to train several copies of the same model and treat how much they disagree as a warning signal.

> Researchers at the Laboratory for Machine Tools and Production Engineering (WZL) at RWTH Aachen University in Germany measured how much that disagreement reveals about the sim-to-real gap. They trained 25 copies each of four sizes of the YOLOv8 object detector, 100 models in all, on 40,000 synthetic images from T-LESS, a public dataset of 30 industrial parts. They then ran every model on 10,080 frames taken from real video and compared accuracy and the score spread across each group of 25 with the results on a synthetic test set.

> According to the paper, all four sizes lost accuracy on real video. The smallest model dropped 35.38 points, while the spread between its copies grew by only 2.72 points. Across the four sizes, the accuracy drop was roughly 13 to 34 times the growth in spread. The authors attribute the remaining drop to a systematic bias that makes every model wrong in the same way. The task, however, was part detection, which is simpler than defect inspection, and the spread was computed once per test set rather than per image. The study includes no model trained with real data mixed in.

> Pebblous reads this result as evidence that deciding whether to deploy a model trained on synthetic data cannot rest on disagreement between models alone. Where synthetic training data and floor data differ is, in Pebblous's view, a question to check separately on the data side.

## 1. RWTH Aachen Measures the Sim-to-Real Gap With 100 YOLOv8 Models

The paper is titled "Exploring the link between predictive uncertainty and the sim-to-real gap in deep learning models utilizing synthetic data." Its four authors are Alexander Moriz, Lukas Krebs, Amon Göppert and Robert H. Schmitt. All four belong to the Chair for Intelligence in Quality Sensing (IQS) at WZL, RWTH Aachen, and Professor Schmitt also holds a post at the Fraunhofer Institute for Production Technology (IPT). The paper went up on arXiv in November 2026, and a second version followed two days later.

The authors asked how two quantities relate. One is the accuracy a model trained on synthetic images loses on real images, which is the sim-to-real gap. The other is predictive uncertainty, a measure of how unsure the model is about its own predictions. If the two moved together, a factory without ground-truth labels could estimate the accuracy loss from uncertainty alone.

### 1.1. Deep Ensemble Uncertainty: The Score Spread Across 25 Copies of One Model

Uncertainty was measured with a deep ensemble. When a model of the same architecture is trained several times independently, random initialization and training order make each copy come out slightly different. The authors trained 25 copies for each of the four YOLOv8 sizes (n, s, m and l) and used the standard deviation of the 25 copies' mAP scores (a standard accuracy metric for object detection) as the effective predictive uncertainty. The more the copies disagree, the larger the spread.

What this method captures is uncertainty on the model side, known in the field as epistemic uncertainty. It grows when data is scarce or an unfamiliar input exposes the parts each copy learned differently. The abstract summarizes the finding as a performance loss from the sim-to-real gap that far exceeds this estimated uncertainty.

## 2. 40,000 Synthetic T-LESS Images and 20 Real Video Scenes

The experiment uses T-LESS, a dataset from the BOP Challenge on 6D object pose estimation. It contains 30 textureless industrial parts that look alike and are hard to tell apart. The synthetic set consists of 50,000 images that the dataset providers rendered while randomly varying conditions such as lighting, background and camera angle. Rendering with scattered conditions like this is called domain randomization, and it is meant to keep a model from relying on any particular lighting or background. The authors split the 50,000 images into 40,000 for training, 5,000 for validation and 5,000 for testing. All three splits are synthetic images made the same way.

The real data consists of 10,080 frames extracted from video of 20 scenes of varying complexity. Every model trained on synthetic images only, and the real images were used solely for evaluation. Training used the default Ultralytics YOLOv8 optimizer and default data augmentation, a batch size of 8 and an input size of 640×640. Each run trained for up to 150 epochs with early stopping, and the weights from the epoch with the highest validation mAP were kept.

The evaluation is simple. All 100 models are run on the 5,000 synthetic test images and on the 10,080 real images to get mAP, and the mean and standard deviation of the 25 copies are computed for each size. How far the mean falls between the two datasets is the sim-to-real gap, and how much the standard deviation grows is the uncertainty response.

## 3. YOLOv8 Accuracy Drops Up to 35 Points on Real Video

Table 1 of the paper gives results for the four sizes. On the synthetic test set, mean mAP for the YOLOv8 models ranged from 78.83 (n) to 85.64 (l). On real video it fell to between 43.45 (n) and 81.28 (l). The standard deviation across the 25 copies was 0.05 to 0.28 on the synthetic test set and widened to 0.30 to 2.78 on real video. The last column divides the two changes in Table 1 and is Pebblous's own calculation.

| YOLOv8 size | mAP synthetic | mAP real | Accuracy drop | Spread synthetic | Spread real | Spread increase | Drop ÷ spread increase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| n | 78.83 | 43.45 | 35.38 | 0.06 | 2.78 | 2.72 | ~13× |
| s | 81.77 | 71.45 | 10.32 | 0.07 | 0.71 | 0.64 | ~16× |
| m | 83.87 | 78.83 | 5.04 | 0.05 | 0.30 | 0.25 | ~20× |
| l | 85.64 | 81.28 | 4.36 | 0.28 | 0.41 | 0.13 | ~34× |

Source: Moriz et al. (2026), arXiv:2611.21365, Table 1. 25 models per size; units are mAP points. Last column calculated by Pebblous.

*▲ Pebblous original diagram (reinterpreting Table 1) — the dashed line is the mAP drop from synthetic test to real video; the short orange segment is the spread (±1 standard deviation) across 25 models on real video. YOLOv8n has the longest drop yet a spread too narrow to notice at this scale. Source: Moriz et al. (2026), [arXiv:2611.21365](https://arxiv.org/abs/2611.21365), Table 1.*

### 3.1. What Changed With Model Size

Model size changed the outcome a great deal. The smallest, YOLOv8n, lost 35.38 mAP points on real video, keeping a little over half of its synthetic test score. The largest, YOLOv8l, lost 4.36 points. The spread on real video was also largest for n at 2.78, against 0.41 for l. All four sizes moved in the same direction: accuracy went down and spread went up when they moved to real video.

One cell stands out in the synthetic spread. For n, s and m it was 0.05 to 0.07, but for l it was 0.28. The authors do not explain the difference. As a result, l has a higher real-video spread than m (0.41 against 0.30), yet the smallest spread increase of the four, at 0.13.

### 3.2. What Did Not Change With Model Size

The mismatch between accuracy drop and spread increase did not narrow at any size. Dividing the drop by the spread increase gives about 13 for n, 16 for s, 20 for m and 34 for l. The small models that lost the most accuracy also gained the most spread, but not enough to keep pace with the drop. Larger models lost less accuracy, but their spread increase shrank even faster, so the multiple actually grew.

In the body text, the authors write that the performance gap is "several orders of magnitude" larger than the increase in uncertainty. The multiples that follow from Table 1 are 13 to 34, roughly one order of magnitude. The direction matches what the authors say, but the table gives the more accurate size.

## 4. The Authors' Reading: A Systematic Bias All 100 Models Share

The authors attribute the share of the performance gap that rising uncertainty does not explain to "systematic distributional bias." They describe the models as exhibiting "systematic shared error" that produces no disagreement among ensemble members. All 25 copies learned from the same synthetic images, so if they all absorbed the difference between synthetic images and real video in the same wrong way, they will all be wrong on real video in the same way. When every copy gives the same answer, the spread stays small.

In their conclusion, the authors call the influence of model-side uncertainty factors "comparatively negligible." They also write that predictive uncertainty could serve as a tool for gauging domain shift, meaning the difference in distribution between training data and floor data. Because the spread grew at all four sizes on real video, the fact that the spread rose can serve as a signal that the distribution has changed. Whether the size of that rise can tell you how much accuracy will fall is something Table 1 does not show.

The authors conclude that the sim-to-real gap affects performance but say they could not fully quantify that effect. They make no recommendation on whether such models are safe to deploy.

## 5. No Comparison With Real Data Mixed Into Training

Every model in the study trained on synthetic images only. There is no comparison with a model that had an equal amount, or any amount, of real video mixed into training, nor with one trained on real video alone. The authors mention domain adaptation methods that need real target data as related work, but they did not use them in the experiments. So whether adding a little real data shrinks the sim-to-real gap, and whether the relationship between spread and drop changes when it does, cannot be answered from this study.

The authors also state limits of their own. Figure 1 shows mean detection performance and within-class spread for each part class as box plots, but gives no numbers. The authors write that they could not separate the effect of class imbalance in the real data from the sim-to-real effect. They leave analysis by data-generation method and by use case for future work.

Two more points call for care when reading. First, the body text says predictive uncertainty on real data is higher by "at least 0.41 mAP points," but the lowest real-video spread in Table 1 is 0.30, for YOLOv8m. The 0.41 figure belongs to YOLOv8l. Second, uncertainty in this study is how widely the test-set mAP score varies across 25 copies. That is a different unit of calculation from an uncertainty alarm that fires on each image in a factory. The task is also not visual inspection for defects but object detection, finding where each part is and which part it is.

## 6. Why Pebblous Is Watching This Study

Pebblous diagnoses the quality of training data. For anyone deciding whether to put an inspection model trained on synthetic data onto the floor, this result is a case where disagreement between models exposes only part of the accuracy loss. In the T-LESS experiment, the 100 models learned from the same synthetic images, so they erred in the same direction, and that error barely registered in the spread.

The question a manufacturing team is likely to ask is: if the uncertainty alarm stays quiet, can we deploy the synthetic-data model? On Pebblous's reading of Table 1, the grounds for that judgment are weak. The spread did grow on real video at all four sizes, but its increase was only 1/13 to 1/34 of the accuracy drop. For the largest model, YOLOv8l, the spread rose by just 0.13 points while accuracy fell by 4.36. A 0.13-point rise in spread on its own gives little hint of a 4.36-point drop.

Pebblous believes this shared error starts in the data rather than in the model. Where the lighting, texture and background of synthetic images diverge from floor footage does not show up by training the model further; it shows up only by comparing the two datasets directly. Since this study ran no experiment with real data mixed in, Pebblous judges that labeling even a small amount of floor footage and holding it out as a separate validation set is the most direct check available today. This study, though, covers part detection on a single dataset, and no one has yet measured whether defect inspection or other processes produce the same multiples.

## References

- 1.Moriz, A., Krebs, L., Göppert, A., Schmitt, R. H. (2026). "[Exploring the link between predictive uncertainty and the sim-to-real gap in deep learning models utilizing synthetic data](https://arxiv.org/abs/2611.21365)." arXiv:2611.21365 (v2). Chair for Intelligence in Quality Sensing (IQS), WZL, RWTH Aachen University; Fraunhofer IPT.

<!-- stat-card -->
**📚 Synthetic Data Series** — A theoretical study of when models trained on synthetic data also hold up on real photos was covered in an earlier post, [When Does Synthetic Data Training Work? A Proof, and a Model That Misses 99% of Real Photos](/blog/synthetic-data-training-transfer-conditions/en/). The problem of classifier hardness scores mistaking generator flaws for hard samples is in [Synthetic Data Hardness Scores Can't Tell Hard Samples From Generator Flaws](/blog/synthetic-data-hardness-generative-artifacts/en/). Every article in the series sits at the [Synthetic Data series hub](/series/synthetic-data/en/).

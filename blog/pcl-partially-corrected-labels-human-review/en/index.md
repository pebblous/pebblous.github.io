---
title: PCL Learns From Label Fixes, Recovering Accuracy With a 1% Review
subtitle: Reviewing 1% of a noisy image set lifts accuracy from 66.7% to 86.3%
date: 2026-12-29
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# PCL Learns From Label Fixes, Recovering Accuracy With a 1% Review

_Reviewing 1% of a noisy image set lifts accuracy from 66.7% to 86.3%_

## Executive Summary

> [!callout]
> Having people re-check and fix the labels in a training set is expensive, so teams usually review only part of it. When the review is done, the corrected label is kept and the label it replaced is usually thrown away. Researchers at the University of Tokyo and the Japanese AI company SB Intuitions posted an arXiv paper on December 22 describing PCL (Learning from Partially Corrected Labels), a method that reuses that before-and-after record as a training signal.

> According to the paper, before-and-after records for just 1% of the training data lifted classification accuracy on CIFAR-10N Worst, the image set whose human labels are wrong most often, from 66.72% to 86.27%. On Clothing1M, a set of clothing photos from online shops, accuracy went from 57.13% to 67.24%. The authors state that these results carry a mathematical guarantee only if the samples sent for review are chosen by a rule that does not depend on the unknown true label. In a trial on SB Intuitions' review of Japanese multiple-choice questions, reviewers guided by a model trained on past review records missed none of the faulty questions (0 of 80). Reviewers working the usual way missed 9 of 82.

> The gains did not hold everywhere. On AlleNoise, a product-categorization text set with many label classes, PCL scored 41.64% at a 1% review rate, below the 61.46% of plain training that ignores the review records. The common practice of fixing only what looks suspicious breaks the assumption behind the guarantee. The deployment trial involved eight reviewers, and the authors themselves limit it to evidence of feasibility. Pebblous reads the study as a reason to keep review logs, rather than delete them, in work that links data diagnosis to human review.

## 1. PCL Targets Labels That Go Wrong Differently for Each Sample

The paper has four authors: Ren Yin, affiliated with both the University of Tokyo and SB Intuitions, and Katsuhiko Ishiguro, Masaharu Hirose and Keita Higuchi of SB Intuitions. Its title is "[Learning from Partially Corrected Labels: A Framework for Human-in-the-Loop Data Curation with Statistical Guarantees](https://arxiv.org/abs/2612.37605)," and v1 went up on December 22, 2026. No peer-reviewed version exists yet.

The defect it addresses is instance-dependent label noise. The chance that a cat photo gets a "dog" label is not the same for every cat photo; it rises when the photo is blurry or ambiguous. That is closer to real human labeling than the easier noise model, which assumes each class is mislabeled at a fixed rate.

To catch such errors, labeling teams have reviewers look at part of the data again. A reviewer either keeps the existing label or changes it, and each decision produces a pair: the original label and the corrected one. The authors point out that most noisy-label research does not use these pairs. Methods either estimate errors from the noisy labels alone or set aside a small reviewed, clean subset. PCL instead takes what was changed into what as its training material.

## 2. PCL Rests on EAR, a Rule That Picks Review Samples Blind to the True Label

The paper first shows, in Theorem 2, that noisy labels alone cannot solve this problem. When labels go wrong in a sample-specific way, several different combinations of true labels and error processes can produce exactly the same distribution of noisy labels. Looking only at the observed labels, there is no way to tell which combination is real. The authors say this is why existing methods add assumptions about the error structure.

PCL changes the data observed instead of adding assumptions. If part of the dataset has before-and-after pairs, then under two conditions the probability of each true label given the input and its assigned label is uniquely determined (Theorem 3). The first condition, EAR (Edits at Random), requires that whether a sample is reviewed depends only on its input and its assigned label, not on the still-unknown true label. The second, coverage, requires that every case has a probability above zero of being reviewed.

EAR is where practice gets caught. In its limitations section the paper notes that reviewers who pick out and fix only what looks like an error can break EAR and introduce selection bias. If the only pairs kept are samples chosen because someone already suspected them, those pairs do not represent the error structure of the whole dataset. Getting the guarantee requires random sampling or review by a rule fixed in advance.

*▲ Original Pebblous diagram — EAR condition and selection bias, redrawn from the paper's Theorem 3 assumptions*

## 3. PCL's Two-Stage Training, Tested on Five Datasets Including CIFAR-10N and Clothing1M

PCL trains in two stages. Stage 1 uses the subset with before-and-after pairs to fit a correction model, which takes an input and its assigned label and outputs a probability distribution over the true label. Stage 2 applies that model to the full dataset and trains the final classifier on those distributions (soft targets) in place of each sample's noisy label.

*▲ Original Pebblous diagram of PCL's two-stage training, redrawn from the paper's method section*

The authors prove an upper bound showing that the method's excess risk, its performance gap to the best possible classifier, shrinks as the number of reviewed samples grows. The paper states that this bound holds under an additional condition on how fast the correction model can be estimated. It is not an unconditional guarantee.

The experiments use five datasets. CIFAR-10N and CIFAR-100N are versions of the CIFAR image-classification sets relabeled by human workers so that they carry real human mistakes. CIFAR-10N was tested in two forms: Aggregate, which combines several workers' labels, and Worst, which takes the label most likely to be wrong. Clothing1M is a set of clothing photos from online shops, and AlleNoise is a product-categorization text set. The models were PreAct ResNet-18 for the CIFAR sets, an ImageNet-pretrained ResNet-50 for Clothing1M, and a four-layer Transformer for AlleNoise. The metric is classification accuracy on cleaned test data.

Baselines were plain training on the noisy labels (Noisy CE) and existing methods such as GLC, L2RW, DivideMix and CleanNet. DivideMix splits samples into those whose labels look trustworthy and those that do not, then handles them with semi-supervised learning; the authors also report PCL's soft targets combined with DivideMix. The review rate ρ is the share of the training data that comes with before-and-after pairs.

## 4. At 1% Review, CIFAR-10N Worst Gains 19.6 Points While AlleNoise Drops

The 1% review-rate rows of the paper's Table 1 are summarized below by dataset. PCL helped most where labels were most often wrong, and on AlleNoise, with its many label classes, accuracy went down.

| Dataset | Plain training (Noisy CE) | PCL | PCL + DivideMix | PCL − plain |
| --- | --- | --- | --- | --- |
| CIFAR-10N Worst | 66.72 | 86.27 | 94.38 | +19.55 |
| Clothing1M | 57.13 | 67.24 | 76.30 | +10.11 |
| CIFAR-100N | 53.69 | 63.05 | 76.04 | +9.36 |
| CIFAR-10N Aggregate | 89.33 | 89.56 | 94.41 | +0.23 |
| AlleNoise | 61.46 | 41.64 | 71.99 | −19.82 |

Source: Yin et al. (arXiv:2612.37605 v1), Table 1. Review rate 1%; mean classification accuracy (%) on cleaned test data. The last column was calculated by Pebblous.

On CIFAR-10N Worst, PCL beat plain training by 19.55 points and reached 94.38% when combined with DivideMix. On the Aggregate version of the same CIFAR-10N, where label errors are rarer, the gap was only 0.23 points. There the baseline CleanNet scored slightly above PCL, which the authors read as a sign that noisy-label learning is already strong on that set and leaves little room to improve.

AlleNoise is the counter-example. At a 1% review rate, PCL alone scored 41.64%, 19.82 points below plain training that used no review records at all (61.46%). In its limitations section the paper says PCL can do worse than simpler methods when before-and-after pairs are scarce and the label space is large. The authors also note that on AlleNoise they truncated each distribution to the top 16 classes as an approximation, which may have added error. On the same dataset, PCL combined with DivideMix reached 71.99%, 10.53 points above plain training. The authors add that the benefit of combining with DivideMix is uneven across datasets. In the 1% rows of Table 1, what the combination adds on top of PCL alone ranges from 4.85 points on CIFAR-10N Aggregate to 30.35 points on AlleNoise.

Table 1 also reports 5% and 10% review rates. In the HTML version Pebblous checked, the values in those two rows were extracted in a way that did not line up with the column count, so this article carries only the 1% rows, whose alignment was confirmed. The authors also list as a limitation that the real cost of review can differ between datasets even at the same number of reviewed samples.

## 5. In SB Intuitions' Japanese Quiz Review, Missed Errors Fall to 0 of 80 From 9 of 82

The authors also applied PCL's idea to a live workflow at SB Intuitions. The company has people review machine-generated multiple-choice question candidates based on Japanese Wikipedia and accept, edit or reject each one. According to the paper, a Japanese BERT model was trained on 684 past review records (156 question groups) to predict accept, edit or reject. Its predictive performance was modest (macro-F1 0.3974), but when candidates were ranked by likelihood of rejection, the top 10% held 27.39% of past rejections. The paper calculates that as 2.69 times the share a random 10% would catch.

What ran in this trial was not the two-stage training described above. The output of a question review is a structured object, a rewritten question rather than a single label, so the paper says it did not estimate the correction model directly. Instead it trained a model that looks only at the candidate before review and predicts what the reviewer will do, and put that model into the pipeline. The authors leave extending PCL's formal model to such structured corrections for future work. What the trial tested is the idea of learning from past correction records, which is separate from the mathematical guarantee behind the 1% review experiments.

Eight reviewers took part in the user study. Each did one model-guided block and one block done the usual way, in counterbalanced order, and 510 question candidates were shown in total (235 model-guided, 275 usual). In the model-guided block, the trained model set the review order and showed a recommended action (accept, edit or reject). The usual block presented candidates in random order with no recommendation. The results are in the paper's Table 2.

| Measure | Model-guided | Usual way | Fisher's exact test p |
| --- | --- | --- | --- |
| Missed errors (factually wrong question accepted) | 0/80 (0%) | 9/82 (11.0%) | 0.0031 |
| Accuracy of finally accepted questions | 193/193 (100%) | 197/210 (93.8%) | 0.0002 |
| Failed edits | 0/113 (0%) | 4/128 (3.1%) | Not reported |

Source: Yin et al. (arXiv:2612.37605 v1), Table 2.

The scale is small. There were eight participants, and because the model-guided condition had no missed errors at all, the paper says the mixed-effects analysis that accounts for differences between participants only confirmed the direction of the effect. The authors call the result feasibility evidence. In Pebblous's view, the two conditions changed the review order and the recommended action at the same time, so this trial alone cannot say which of the two produced the difference in Table 2. The past review records, trial logs and production system are internal and were not released. Code for PCL and some baselines was submitted only as supplementary material for review, and the paper gives no public repository address.

## 6. PCL and ISO/IEC 5259-2: Label Accuracy and Value Traceability

The PCL paper does not mention ISO/IEC 5259, the data quality standard series for machine learning. The mapping below is Pebblous's interpretation, setting the paper's defect and method against the quality characteristics of ISO/IEC 5259-2. Characteristic names follow the Pebblous [ISO 5259-2 cheat sheet](/project/ISO5259/5259-2-cheetsheet-01/en/).

| What the paper handles | Closest ISO/IEC 5259-2 characteristic | Fit |
| --- | --- | --- |
| Instance-dependent label noise | Accuracy · data label accuracy (does the label match the true value?) | Direct |
| Keeping before-and-after pairs | Traceability · data value traceability (is there a record of how a value changed?) | Partial |
| EAR condition (rule for choosing what to review) | No dedicated characteristic (a question of review sampling design) | None |

Pebblous interpretation. The PCL paper does not address ISO/IEC 5259.

Pebblous treats the defect PCL handles as a data label accuracy problem. The paper did not measure the accuracy of the labels themselves; it measured the final classifier's accuracy on cleaned test data. The link to traceability is looser. The standard's data value traceability asks whether a record of changes to values is kept, and PCL goes a step further by training on that record. This link is one Pebblous draws; the paper does not discuss traceability.

Two questions follow for practitioners. Does the review tool store only the final corrected label and overwrite the original? And are review targets chosen only because they look suspicious? The first removes the raw material a method like PCL needs, and the second breaks the premise of the guarantee the paper proves. Whether reviewing 1% is enough depends on the data. In the paper's results, the effect was large where labels were often wrong and the number of classes moderate, and applying PCL alone was a loss on the dataset with many classes.

<!-- stat-card -->
**Editor's Note** — The paper's authors, affiliations and submission date, Theorems 2 and 3 with the EAR and coverage conditions, the 1% review-rate figures in Table 1, the Table 2 figures from the Japanese quiz-review trial, the limitations and the scope of code release were checked against the arXiv abstract page and the HTML full text (v1). The macro-F1 of the model trained on past review records, the top-10% capture rate and its 2.69-fold enrichment, the difference between the two trial conditions (review order and recommended action versus random presentation), and the statement that the deployment did not directly estimate the correction model come from the same text. The 5% and 10% rows of Table 1 were left out because the column alignment of the HTML extraction was uncertain. The paper has not been peer reviewed. The ISO/IEC 5259-2 mapping and the remarks on keeping review logs are Pebblous's interpretation. Pebblous [DataClinic](https://dataclinic.ai) covers the step of handing data diagnosis results over to human review, and Pebblous sees this paper as grounds for checking review sampling and correction-history retention as diagnostic items.

## Data Quality Series

This article belongs to the papers strand (DQ-2) of the Pebblous [Data Quality series](/series/data-quality/en/). The previous post in the same strand, "[Deleted Timestamps Still Leak Into CIC-IDS2017 Intrusion Detection Data](/blog/cic-ids2017-ntlflowlyzer-timestamp-leakage/en/)," covered a paper that measured how detection scores change when defects left in a public intrusion-detection dataset are fixed. Before that, "[Removing Duplicates From Face Dataset MS1MV3 Cuts Training Steps by 23.7%](/blog/ms1mv3-face-recognition-training-data-audit/en/)" looked at the effect of removing duplicates from a public dataset that had already been cleaned once.

## References

### Primary Source

- 1.Yin, R., Ishiguro, K., Hirose, M., & Higuchi, K. (2026). "[Learning from Partially Corrected Labels: A Framework for Human-in-the-Loop Data Curation with Statistical Guarantees](https://arxiv.org/abs/2612.37605)." arXiv:2612.37605.

### Related Pebblous Material

- 2.Pebblous. "[ISO/IEC 5259-2 Quality Characteristics and Measures](/project/ISO5259/5259-2-cheetsheet-01/en/)." Pebblous Blog.

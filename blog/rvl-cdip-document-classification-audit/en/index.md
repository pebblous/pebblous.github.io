---
title: RVL-CDIP Audit Finds One in Ten Document Labels Wrong
subtitle: A page-by-page check finds a third of test pages also sit in training
date: 2026-12-01
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# RVL-CDIP Audit Finds One in Ten Document Labels Wrong

_A page-by-page check finds a third of test pages also sit in training_

## Executive Summary

> [!callout]
> About 10.5% of the labels in RVL-CDIP, the standard benchmark for document image classification, are wrong, according to a full audit of the dataset. Stefan Larson and Kevin Leach of the University of Michigan reported the result in "[Data Quality in RVL-CDIP: A Systematic Audit](https://arxiv.org/abs/2610.32126)," posted to arXiv on October 23, 2026, after checking all 400,000 pages one by one. The same audit found that 35.2% of the test set is identical or nearly identical to documents in the training set, and that about 16,000 pages still carry personal data such as birth dates and home addresses.

> The paper cites [LayoutLLM](https://arxiv.org/abs/2403.14252)'s 98.8% as the best accuracy reported on the benchmark. Its 1.2% error rate is roughly one ninth of the label error rate the authors measured. "A model cannot be correct more often than the labels against which it is scored," they write, and they argue that score gaps among the top models cannot be read straight as differences in classification skill. A classifier that looks only at the ID codes stamped in page margins gets 69% of the 16 categories right.

> The authors retrained 13 models on a version with corrected labels, ID codes removed and duplicated test pages dropped. Accuracy rose by 0.9 to 2.9 points depending on the model, and LayoutLMv3 reached 96.5%. LayoutLLM, the 98.8% model, was not among those retrained, and the paper gives no label error rate for the test set alone. Pebblous maps the five defects onto the label accuracy, record consistency, relevance, representativeness and identifiability items of ISO/IEC 5259-2. The paper does not mention the ISO standard; the mapping is Pebblous's interpretation.

### Key Figures

Source: [arXiv 2610.32126](https://arxiv.org/abs/2610.32126), abstract and full text

<!-- stat-card -->
**10.51%** — Label error rate — All 400,000 pages checked. 31.26% in the letter category

<!-- stat-card -->
**35.2%** — Test pages also in training — Identical or near-identical; a lower bound

<!-- stat-card -->
**69%** — Accuracy from ID codes alone — 16 categories; random guessing gets 6.25%

<!-- stat-card -->
**+0.9–2.9 pts** — Accuracy gain after cleanup — 13 models. LayoutLMv3 94.8→96.5%

## All 400,000 RVL-CDIP Pages Checked, 10.51% Mislabeled

RVL-CDIP is a document image classification dataset released in 2015. Its 400,000 grayscale images were drawn from document scans made public during US tobacco litigation and sorted into 16 categories, including letter, memo, resume and specification, with 25,000 pages each. The split is 320,000 pages for training, 40,000 for validation and 40,000 for testing. The authors surveyed 34 papers that report document classification results on RVL-CDIP and found that 23 of them used no other dataset to report classification performance.

The audit covered every page rather than a sample. Seven undergraduate researchers worked through the 400,000 pages over about two years, one category at a time in batches of 1,000. Each page's label was judged "yes," "no" or "unsure," and the project lead reviewed every "no" and "unsure" and a share of the "yes" calls. On 1,500 pages from five categories seen by several reviewers, agreement reached a Fleiss' κ of 0.74, which the authors classify as substantial.

Wrong labels came to 10.51% of the dataset. Pages that fit none of the 16 categories made up 5.17%, pages filed under the wrong category 3.84%, and pages mixing several categories 1.49%. Counting "unsure" pages raises the figure to 11.48%. A [2023 EACL paper](https://aclanthology.org/2023.eacl-main.195/) by the same authors estimated 8.1% from a sample. The authors cite the gap as evidence that sample estimates can undercount errors.

Error rates varied widely by category, from 31.26% for letter to 1.48% for resume. The errors also had a direction: 83.9% of the relabeled letter pages moved to memo. The line between a letter and an internal memo is the blurriest boundary in the dataset.

| Type of label error | Share |
| --- | --- |
| Fits none of the categories | 5.17% |
| Filed under the wrong category | 3.84% |
| Mixes several categories | 1.49% |
| **Total** (11.48% with "unsure") | **10.51%** |

The 10.51% figure covers all 400,000 pages. The authors report a separate rate for the training set (8.97% without mixed pages, 10.45% with them) but none for the test set alone. The paper therefore has no test-set figure to set directly against the 1.2% error rate of the 98.8% model.

## 35.2% of RVL-CDIP Test Pages Also Appear in Training

The second defect is overlap between test and training pages. The authors first used CLIP image embeddings to pick the 10 training pages most similar to each test page. They then matched keypoints between the two images with SuperPoint and LightGlue and kept a pair as a duplicate only if at least 100 points matched and a text comparison (Ratcliff/Obershelp similarity) scored 0.2 or higher.

---
title: SafeDecontam Removes Leaked Test Questions Under a Cap on Wrong Deletions
subtitle: On MMLU, it caught 67 of 82 leaked documents and deleted no clean ones
date: 2026-12-19
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# SafeDecontam Removes Leaked Test Questions Under a Cap on Wrong Deletions

_On MMLU, it caught 67 of 82 leaked documents and deleted no clean ones_

## Executive Summary

> [!callout]
> A new rule for removing benchmark questions from AI training data fixes, in advance, how many legitimate documents it is allowed to delete by mistake. Chuhong Xu (Sony), Hang Xiao (Fortinet) and Zhaoyi Li (Intuit) call the rule SafeDecontam in their arXiv paper "[SafeDecontam: Risk-Controlled Benchmark Decontamination](https://arxiv.org/abs/2612.15610)." A retriever first pulls documents that look like benchmark questions. For each one, the rule combines lexical similarity, agreement on constraints such as numbers and units, answer evidence, timing and other signals into a single score, then calibrates the deletion threshold so that the share of clean documents it deletes stays under a chosen limit. If the calibration data are too thin to back that limit, it deletes nothing and abstains.

> According to the paper, in a human-judged MMLU audit SafeDecontam deleted 67 of 82 contaminated documents (81.71% recall), and every document it deleted was in fact contaminated (100% precision). Of 71 clean documents, it deleted none. From 0 out of 71, the one-sided 95% upper bound on the true wrongful-deletion rate is 4.13%. Moved to other benchmark families, the same rule's recall dropped to 41.18% on Reasoning Challenge, 46.51% on C-Eval and 63.64% on HellaSwag. In a cross-lingual test that applied an English-trained classifier to translated and rewritten documents, it deleted only 4.63% of the variants.

> The authors state that SafeDecontam is a corpus deletion policy and does not establish whether a model actually learned a question or whether its score was inflated. Scores are the subject of a separate paper, TRACE (arXiv:2612.13256), posted a day earlier. TRACE trained two copies of a model on the same recipe and exposed benchmark questions to only one, chosen at random. It reports that SmolLM3-3B's GSM8K accuracy rose 10.4 points under standard exposure and 18.0 points under 64-fold exposure, and changed by close to zero under light exposure. In the MMLU audit, one uncertain item was dropped from the count after the authors had seen model outputs, and the web-search audit was scored from search-result titles and snippets rather than the source pages.

## MMLU Copies and Legitimate Neighbors: The Two Groups SafeDecontam Separates

Benchmark contamination is the defect of test questions reaching a model's training data before the test does. Pretraining corpora scraped from the web pick up questions from public benchmarks such as MMLU, sometimes verbatim, sometimes paraphrased or translated, sometimes as fragments that carry the answer. A model trained on such documents can score higher on the test than its ability warrants. So before training, teams search for documents that overlap with benchmark questions and delete them, a step called decontamination.

The SafeDecontam paper argues that this cleanup brings a second defect with it. A loose rule leaves contaminated documents behind; an aggressive one also deletes related material that should stay. The authors define four kinds of documents as the "retain" class: variants edited so the answer changes, different questions on the same topic, original sources published before the benchmark, and unrelated control documents. They count the rate at which these are wrongly deleted separately, as the collateral deletion rate.

The paper targets contamination that arises by accident or careless reuse: copies, paraphrases, translations and answer-bearing fragments. The authors state that adversaries who deliberately hide contamination are out of scope. SafeDecontam acts only after the retriever has returned candidates, deciding which of them to delete. Documents the retriever misses stay missed.

## SafeDecontam's Five Evidence Signals and One-Sided Tolerance Calibration

### 2.1. Five Signals for Scoring a Candidate Document

SafeDecontam looks at each candidate document through five kinds of evidence, which the paper calls evidence adapters.

- **Lexical similarity**: 4-gram containment, 3-shingle Jaccard similarity, BM25, word- and character-level TF-IDF cosine, and 64-dimensional latent semantic cosine, taken together.
- **Constraint agreement**: whether the question's numbers, relational words, target terms, entities and units also match in the document.
- **Answer evidence**: whether the concluding part of the document contains support for the correct answer.
- **Timing**: used only when there is a reliable record that the document predates the benchmark.
- **Page-level grouping**: candidates from the same source question are treated as one group, and the maximum, top-2 mean and overall mean of each feature are concatenated.

When metadata is missing or weak, it does not count as grounds for deletion. A missing date does not push the score toward "probably contaminated." The scoring classifier is frozen before calibration. The paper's main experiments use the margin score of a multilayer perceptron (MLP).

### 2.2. Choosing a Threshold That Stays Within the Deletion Cap

The threshold is computed from calibration data, not picked by hand. For each source question, the rule takes the highest score among its retain-class documents. It sorts those maxima and uses an exact binomial calculation (a beta-distribution quantile) to decide how many groups may sit above the threshold. The user sets a collateral deletion limit ε and a significance level α, and the rule picks the lowest threshold for which the probability that the true collateral deletion rate exceeds ε is at most α. When there are several benchmark families, it computes a threshold for each and uses the highest.

With too little calibration data, the calculation does not hold. According to the paper, with ε and α both at 0.05, a family needs at least 59 clean calibration groups. In the raw web-search experiment, 106 retain groups allowing one exceedance produced a threshold of 0.61848 and an upper bound on collateral deletion of 4.397%.

SafeDecontam abstains from deletion in three cases: when the retain calibration data cannot support the requested limit, when the evidence schema for that family has not been validated, and when no allowance satisfies the limit. Documents covered by an abstention are kept. The authors built abstention into the rule by design.

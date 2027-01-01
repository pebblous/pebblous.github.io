---
title: Audit Scores Barely Predict Accuracy in Synthetic Data Selection for African Languages
subtitle: AlpaGasus-style picks outscore the method an AI judge rated cleanest
date: 2027-01-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Audit Scores Barely Predict Accuracy in Synthetic Data Selection for African Languages

_AlpaGasus-style picks outscore the method an AI judge rated cleanest_

## Executive Summary

> [!callout]
> When a language has only a few dozen labeled examples, teams building a classifier often ask a large language model (LLM) to generate many more, then let a second LLM score them and keep the best. The scoring checks whether each example's label is right and whether the text is usable. Papers call this an audit and report audit scores as evidence of synthetic data quality. Researchers at RMIT University Vietnam and Ho Chi Minh City University of Technology (HCMUT) have posted a paper on arXiv that tests whether those audit scores actually predict classifier performance, using Amharic, Hausa, Swahili and Yoruba.

> The team gave five synthetic-example selectors the same budget. For each language, a classifier was trained on 64 real examples plus 64 synthetic ones, across news topic classification and sentiment classification, for eight cells in total. According to the paper, within a cell the Spearman correlation between the selectors' rank on LLM-judged label correctness and their rank on Macro-F1 averaged 0.04 across the eight cells, with a median of 0.00. The authors' own method, CoSDA-V2, had the highest label correctness (0.904) but a mean Macro-F1 of 0.163, below the AlpaGasus-style selector that simply keeps the top judge scores (0.202).

> The experiment used a single random seed, and the paper itself states that the bootstrap confidence intervals for each selector's gap over the no-selection baseline include zero. Dropping three cells where the classifier collapsed raises the correlation to +0.50. There is no arm that adds the same amount of real data, and the multi-seed retraining results described in one press report do not appear in the paper. Pebblous reads the result as evidence that an audit pass rate alone cannot prove the training value of synthetic data. Because the authors released their audit logs and per-selector example pools, anyone can rerun the same calculation.

## 1. CoSDA Study Runs Five Selectors on One Budget

The paper is titled "When Audit Quality Fails to Predict Downstream Utility: A Counterfactual Study of Synthetic-Data Selectors for Low-Resource African NLP" (arXiv:2609.18960). Its three authors are Son Ha Xuan of RMIT University's Ho Chi Minh City campus, and Phat T. Tran-Truong and Xuan-Bach Le of the Faculty of Computer Science and Engineering at Ho Chi Minh City University of Technology (VNU-HCM). It is a preprint that has not been peer reviewed, and arXiv lists only a v1.

What the authors built is a controlled replication experiment. Five selectors each pick 64 examples from the same pool of generated candidates, and for every selected batch the team measures both the audit metrics and classifier performance. The targets are two tasks in four African languages: news topic classification on MasakhaNEWS and sentiment classification on AfriSenti. Four languages times two tasks gives eight cells. The paper does not say why it chose these languages. It does say that it tests assumptions about audit scores in low-resource multilingual classification, where only a few dozen examples are kept and that choice drives the training signal.

Appendix A lists the setup. Qwen2.5-14B-Instruct generates the examples and Qwen2.5-32B-Instruct-AWQ scores them. The classifier is XLM-RoBERTa base. Each cell starts from 64 real examples (gold examples, in the paper's terms), and the generator produces up to three times as many synthetic candidates. A selector keeps 64 of them, and the classifier is fine-tuned on the 64 real plus 64 synthetic examples, 128 in all. Five selectors across eight cells makes 40 fine-tuning runs. The random seed was fixed at 13.

The AlpaGasus-style selector borrows the idea from the 2023 AlpaGasus paper by Chen et al. That paper had an LLM score 52,000 instruction-tuning examples, kept the top-scoring 9,000, and reported that a model trained on the subset beat one trained on the full set. In this study it is reimplemented as picking the 64 candidates with the highest judge quality scores. The five selectors are listed below.

| Selector | How it picks 64 examples |
| --- | --- |
| Naive (no selection) | The first 64 in generation order; a baseline that ignores audit scores |
| AlpaGasus-style | Top 64 by the judge's quality score |
| DEITA-style | Top 64 by a weighted sum of quality, complexity and embedding diversity |
| CoSDA-EQ | The authors' original design: discard candidates that fail audit criteria, then fill at random from the rest |
| CoSDA-V2 | The authors' proposal: discard first, then re-rank by audit-channel scores and take the top 64 |

▲ The five synthetic-example selectors compared in the paper. Source: arXiv:2609.18960, Section 3

## 2. CoSDA-V2 Leads on Label Correctness, Ranks Third on Macro-F1

The audit metrics come from the judge LLM. The main one is judged label correctness (LC): the share of selected examples whose label the judge rules correct. The others are a quality score and the hard-reject rate, the share of examples that trip an audit criterion and would be dropped outright. On the performance side the metric is Macro-F1, the average across classes of F1, which combines precision and recall. A perfect score is 1.

The test rests on comparing rankings. Within each cell, the authors ranked the five selectors once by label correctness and once by Macro-F1, then computed the Spearman correlation between the two rankings. If selectors with better audit scores also performed better, the value would sit near +1. Across the eight cells the mean was 0.04 and the median 0.00. Ranking the five selectors by their eight-cell averages gave a correlation of +0.10. The averages are below.

| Selector | Label correctness | Hard-reject rate | Macro-F1 |
| --- | --- | --- | --- |
| Naive (no selection) | 0.767 | 0.486 | 0.167 |
| AlpaGasus-style | 0.890 | 0.246 | 0.202 |
| DEITA-style | 0.869 | 0.299 | 0.128 |
| CoSDA-EQ | 0.836 | 0.109 | 0.133 |
| CoSDA-V2 | 0.904 | 0.162 | 0.163 |

▲ Eight-cell averages. Higher is better for label correctness and Macro-F1, lower is better for the hard-reject rate. Source: arXiv:2609.18960, Table 1

CoSDA-V2 had the highest label correctness at 0.904, and the AlpaGasus-style selector had the highest Macro-F1 at 0.202. CoSDA-V2's Macro-F1 of 0.163 ranks third of five, slightly below the naive baseline that uses no audit scores (0.167). The AlpaGasus-style batches had a hard-reject rate of 0.246, higher than CoSDA-V2's 0.162. In other words, they mixed in more examples the audit would flag and still performed better. DEITA-style (0.128) and CoSDA-EQ (0.133) both scored below the naive baseline on Macro-F1.

*▲ Pebblous original diagram, redrawn from the paper's Table 1 rankings. CoSDA-V2 moves from first on audit to third on performance, while the AlpaGasus-style selector moves from second on audit to first on performance. Source: arXiv:2609.18960, Table 1*

The authors also computed a separate audit metric, counterfactual consistency (CC). At the selector level, the Spearman correlation between CC and Macro-F1 was −0.20. The paper cautions that with only five selectors, this value should be read qualitatively, for the direction of the ranking only.

## 3. Four Cells Correlate Positively, Four Negatively

The 0.04 average is the sum of cells pulling in opposite directions. According to Section 4.2 of the paper, the correlation is positive in four cells, Swahili news (+0.87), Hausa sentiment (+0.90), Amharic news and Hausa news, and negative in the other four. The per-cell values for each selector are below.

| Cell | Naive | AlpaGasus-style | DEITA-style | CoSDA-EQ | CoSDA-V2 |
| --- | --- | --- | --- | --- | --- |
| Amharic news | 0.286 | 0.342 | 0.105 | 0.105 | 0.105 |
| Hausa news | 0.102 | 0.195 | 0.039 | 0.039 | 0.066 |
| Swahili news | 0.069 | 0.184 | 0.109 | 0.012 | 0.198 |
| Yoruba news | 0.128 | 0.065 | 0.065 | 0.065 | 0.065 |
| Amharic sentiment | 0.154 | 0.067 | 0.067 | 0.067 | 0.069 |
| Hausa sentiment | 0.168 | 0.339 | 0.196 | 0.349 | 0.375 |
| Swahili sentiment | 0.248 | 0.248 | 0.253 | 0.248 | 0.248 |
| Yoruba sentiment | 0.178 | 0.176 | 0.185 | 0.176 | 0.176 |

▲ Per-cell Macro-F1. Bold marks the best value in each cell. Source: arXiv:2609.18960, Table 4 (Naive, AlpaGasus-style, CoSDA-V2) and Appendix C, Table 11 (DEITA-style, CoSDA-EQ)

The cells that moved most with the choice of selector were Hausa sentiment and Swahili news. CoSDA-V2 beat the naive baseline by 0.206 on Hausa sentiment and by 0.129 on Swahili news. The same CoSDA-V2 trailed naive by 0.181 on Amharic news, where DEITA-style, CoSDA-EQ and CoSDA-V2 all landed on an identical 0.105. One selector swung between the best and worst positions depending on the cell.

Some cells did not move. In Yoruba news, Swahili sentiment and Yoruba sentiment, the classifier barely responded to differences in selection. The paper describes these three as effectively degenerate cells, where five of six baselines (the five selectors plus a Gold-only reference trained on real examples alone) collapse to the same value. The table shows it too: four selectors share 0.248 on Swahili sentiment and 0.065 on Yoruba news. When the authors dropped these three cells and recomputed on the remaining five, the Spearman correlation between label correctness and Macro-F1 rose to +0.50, and the AlpaGasus-style lead over CoSDA-V2 held by a wider margin.

Appendix Table 9 counts wins over the naive baseline. The AlpaGasus-style and DEITA-style selectors each won four of eight cells, CoSDA-V2 two, and CoSDA-EQ one. Table 3, which pits AlpaGasus-style against CoSDA-V2 head to head, reports three wins each and two ties. Counting the per-cell values in the same paper's Table 4 gives AlpaGasus-style two wins (Amharic and Hausa news), CoSDA-V2 three (Swahili news, Amharic and Hausa sentiment), and three ties, so the two tables disagree. The paper does not state the rule it used to call a win.

## 4. Gold-Only Baseline at 0.116, No Matched Real-Data Arm

The paper includes a Gold-only reference fine-tuned on the 64 real examples alone. According to Appendix Table 9, its mean Macro-F1 is 0.116 (standard deviation 0.074), and it beat the naive baseline in two of eight cells. All five selectors average above that value, so every condition that added 64 synthetic examples to the 64 real ones outscored real-only training on mean Macro-F1. In the five-cell calculation that leaves out the collapsed cells, Gold-only scored 0.087.

The paper leaves Gold-only out of the main comparison on the grounds that it has no synthetic data to audit. It contains no arm that adds 64 more real examples in place of the synthetic ones, training on 128 real examples. What the paper shows, then, is a comparison of selectors drawing on the same synthetic candidates. It does not test how well synthetic examples substitute for real ones.

## 5. Press Report's Multi-Seed Rankings Missing From the Paper

theprimary.com covered the paper on December 3. The report says that data pools receiving top scores from automated audit tools often failed to deliver better performance, and its selector names and averages match the paper. It also carries an interview with corresponding author Xuan-Bach Le, who offers an explanation for why audit scores and performance diverge. In his account, a sentence that fails an automated audit is not necessarily a bad training example, and dozens of polished but uniform sentences may teach a classifier little that is new. The audit scores sentences one at a time, while the classifier learns from the selected batch as a whole.

The report and the paper part ways in one place. The report states that retraining with seeds 13, 21 and 42 dropped CoSDA-V2 from second place to sixth, last of all, giving specific ranks. Appendix A of the paper's v1 says the seed was fixed at 13, and it lists multi-seed confidence intervals, alongside human annotation, swapping the generator and varying the budget, among experiments the paper does not claim as completed results. In the interview, the author said rankings from a single seed cannot be considered stable. The source of the three-seed results in the report cannot be found in the paper.

The report's headline is also stronger than the paper. The paper calls itself "a controlled diagnostic study rather than a universal rule" and notes in its limitations section that the confidence intervals on each selector's gap over the naive baseline include zero. In the report, those limits appear in the back half of the article.

## 6. The Authors' Stated Limits and Proposals

The authors list the following limits. The experiment covers eight cells and one seed, and the bootstrap confidence intervals for both CoSDA-V2's and the AlpaGasus-style selector's gap over naive include zero. For that reason, the paper says it focuses on the claim that the two rankings disagree within a cell, not on any claim that a given selector beats naive. There are only two task types, both classification, and one judge LLM with one prompt. Only the Qwen2.5-14B generator and XLM-R base classifier pairing was tested, and weights were tuned on Setswana development data.

The comparison set comes with caveats too. The AlpaGasus-style and DEITA-style selectors are the authors' reimplementations, not runs of the original papers' code. Selectors that use a validation set, such as LESS, were left out. The leakage and shortcut detectors catch only visible contamination and cannot prove whether the generator memorized its pretraining data. The three hypotheses the paper offers for why audit scores and performance diverge are explanations that follow the logs, not findings confirmed by causal experiments that remove one factor at a time.

Section 5 of the paper sets out those three hypotheses. The first (H1) is that selectors applying strict audits prune away examples the classifier needs. According to the paper, in the five cells where CoSDA-V2 lost to naive, the pools V2 kept had an average hard-reject rate of 0.23, against 0.08 in the two cells it won. The Pearson correlation between each cell's hard-reject rate and the V2-minus-naive Macro-F1 gap was −0.56, but the two-sided permutation test gave p = 0.15, short of conventional significance. The second (H2) is that the AlpaGasus-style lead does not come from variety. Its batches scored 0.590 on diversity, the lowest of the five and below even naive (0.593), while the highest, DEITA-style (0.649), had the weakest performance. The third (H3) is that label correctness has hit a ceiling and lost resolution. Judged label correctness is at least 0.77 for every selector and stops rising near 0.90, and the quality score is bunched between 0.66 and 0.75. At the selector level, the two audit metrics' rankings correlate at +0.90.

H2 runs against the corresponding author's interview explanation quoted in Section 5. The interview said polished but uniform sentences teach a classifier little that is new, yet in the paper's numbers the least diverse batch came first on performance. Pebblous's view is that diversity alone struggles to explain this reversal. If H3 holds, the judge cannot separate the selectors well around 0.90, and the label correctness ranking itself may be close to noise.

In their conclusion, the authors propose that evaluations of synthetic data report audit metrics and performance metrics together on the same held-out set. They also write that the next generation of selectors should pair audit criteria with coverage or validation-based utility. They speculate that the same gap may appear in pretraining data filtering, instruction-data curation and preference data collection, while noting that this paper did not test it. The authors say they released per-candidate audit records, the example pools kept by each selector, and a claims ledger that cites the source of every number, in an anonymous repository (anonymous.4open.science).

## 7. Why Pebblous Is Watching This Work

When synthetic data changes hands, the first number offered as proof of quality is usually the inspection pass rate. In this paper's Table 1, the batch with the best such number came third on Macro-F1. The questions Pebblous works on in data quality diagnosis sit in the same place. Whether each example is clean and what the selected batch as a whole teaches a model are two separate properties that have to be measured separately.

Pebblous does not read this result as proof that audits are useless. In the five cells where the classifier responded, the correlation was +0.50, and the confidence intervals on the gaps include zero. What a one-seed, eight-cell experiment can support is narrower: ranking selectors by audit score alone can put them in a different order from their performance. Teams using synthetic data can check three things.

- •**Was performance measured on the same batch?** When reporting an audit pass rate, put the performance of a model trained on that passing batch in the same report.
- •**Was batch diversity checked?** Even when per-sentence scores are high, check separately, through class balance and variety of expression, whether near-identical examples have clustered together.
- •**Are the seeds and the comparison point stated?** Record whether selector rankings hold across several seeds, and whether a gain is measured against unselected synthetic data or against adding the same amount of real data.

<!-- stat-card -->
**Editor's Note** — Even the best selector in this experiment averages a Macro-F1 of 0.202. On a metric where 1 is perfect, that is low, and in three cells the classifier did not respond to selection at all. The 0.04 correlation between audit scores and performance comes from this low-performance range. Whether the same gap appears on tasks with hundreds of real examples, or with larger classifiers, has not yet been measured. Even so, the audit records and kept pools the authors released offer a starting point for running the same ranking comparison on one's own data.

## References

### Academic

- 1.Son, H. X., Tran-Truong, P. T., Le, X.-B. (2026). "[When Audit Quality Fails to Predict Downstream Utility: A Counterfactual Study of Synthetic-Data Selectors for Low-Resource African NLP](https://arxiv.org/abs/2609.18960)." arXiv:2609.18960. RMIT University Vietnam, Ho Chi Minh City University of Technology (VNU-HCM).
- 2.Chen, L., et al. (2023). "[AlpaGasus: Training A Better Alpaca with Fewer Data](https://arxiv.org/abs/2307.08701)." arXiv:2307.08701. ICLR 2024.
- 3.Liu, W., et al. (2023). "[What Makes Good Data for Alignment? A Comprehensive Study of Automatic Data Selection in Instruction Tuning](https://arxiv.org/abs/2312.15685)." arXiv:2312.15685. (DEITA)

### Press and Released Materials

- 4.theprimary.com. (2026-12-03). "[Synthetic data audits and classifiers](https://theprimary.com/ai-tech/2026-12-03/synthetic-data-audits-classifiers)."
- 5.CoSDA released materials (audit tables, per-selector kept pools, claims ledger). "[CoSDA-5D27 README](https://anonymous.4open.science/r/CoSDA-5D27/README.md)." anonymous.4open.science.

<!-- stat-card -->
**📚 Synthetic Data Series** — An earlier post, [Judge Before You Train Uses a VLM to Catch Mislabeled Synthetic Images](/blog/judge-before-you-train-vlm-synthetic-labels/en/), covered using an AI judge to check and select synthetic image labels before training. Another case where a quality score diverged from real usefulness is in [Synthetic Data Hardness Scores Can't Tell Hard Samples From Generator Flaws](/blog/synthetic-data-hardness-generative-artifacts/en/). Every post in the series is collected on the [Synthetic Data series hub](/series/synthetic-data/en/).

---
title: StruggleTab: All Five Tabular Synthesis Models Fail on Crypto Order Books
subtitle: Wisconsin team tests five generators on seven messy, rule-bound tables
date: 2026-12-15
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# StruggleTab: All Five Tabular Synthesis Models Fail on Crypto Order Books

_Wisconsin team tests five generators on seven messy, rule-bound tables_

## Executive Summary

> [!callout]
> StruggleTab is a new benchmark that tests tabular synthetic data models on messy real tables. Four researchers from the University of Wisconsin–Madison and GE HealthCare posted the paper to arXiv on November 30. They picked seven tables, each with at least one of three hard properties: free-text columns, columns heavily skewed toward one value, and mathematical or physical rules every row must obey. The authors argue that the current impression that synthetic tables are nearly as good as real ones comes from tidy benchmark data such as Adult, which holds only numbers and a few categories.

> The team tested five models: the diffusion models TabDiff and TabDLM, the language-model generators Tabby and ICL, and the GAN-family CTAB-GAN+ (written CTGANP in the paper). A discriminator that tries to tell real rows from synthetic ones (C2ST, where 0.5 means indistinguishable and 1 means perfectly separated) averaged 0.87 across the 33 cells of the results table. On a cryptocurrency exchange limit order book (LOB), forecasting models trained only on synthetic data reached an R² of −0.04 to −0.05 for all five generators, which is worse than always predicting the mean. The baseline trained on real data reached only 0.09, so the task is hard to begin with.

> The three kinds of test moved independently. On the particle-collision (CERN) table, TabDiff matched the baseline's predictive score of 0.75, yet the discriminator separated its rows perfectly and 65% of them broke the mass formula. The paper has no comparison that mixes synthetic data into real data or adds the same amount of real data. Each model generated about 2,000 synthetic rows in most cases, while the baseline trained on the full real training split, and the paper does not say the two sides were matched in size.

## StruggleTab's Seven Real Tables, With Free Text, Rare Values and Fixed Rules

The paper is titled "StruggleTab: A Challenging Benchmark for Tabular Synthesis Models." Its authors are Sonia Cromp, Satya Sai Srinath Namburi GNVV, Garv Pundir and Frederic Sala. The code and evaluation tools are public on GitHub at [soCromp/struggletab](https://github.com/soCromp/struggletab). The authors write that an existing synthesis model can be evaluated by adding about four lines of Python.

The authors' target is the test data. The paper's appendix lists the datasets that tabular synthesis research has conventionally used: Adult (a table for predicting whether a U.S. adult earns more than $50,000 a year), Diabetes, Travel, Shoppers and House. The authors say these datasets lean heavily on continuous numbers and columns with only a few categories. Their own earlier model, Tabby, matched real-data predictive performance on five of eight such datasets, and the authors write that results like these created the impression that tabular synthesis is "nearly solved."

StruggleTab's seven tables were chosen to have at least one of three difficult properties. The first is free-text columns, which the authors define as columns with 200 or more unique values or more unique values than 10% of the row count. The second is columns heavily skewed toward one value. In the Stroke table, fewer than 5% of patients had a stroke, and in the Museum of Modern Art (MoMA) collection table, 98.98% of works are in storage rather than on display. The third is rules that must hold. In the order table of Olist, a Brazilian e-commerce company, the delivery time cannot come before the purchase time.

| Dataset | Domain | Text columns | Skewed columns | Fixed rules | Rows |
| --- | --- | --- | --- | --- | --- |
| Honeypot | Cybersecurity access logs | ✓ | ✓ | ✓ | 7,199 |
| Stroke | Medical (stroke) |  | ✓ |  | 5,110 |
| MoMA | Museum collection | ✓ | ✓ |  | 12,962 |
| Bayesian | Logic (built by the authors) |  |  | ✓ | 100,000 |
| CERN | Physics (particle collisions) |  |  | ✓ | 99,915 |
| LOB | Finance (crypto order book) |  |  | ✓ | 17,108 |
| Olist | E-commerce orders |  | ✓ | ✓ | 113,314 |

▲ The StruggleTab datasets. Source: Cromp et al., arXiv 2612.00511, Table 1 and Appendix B

One of the seven, Bayesian, was built by the authors. They explain that the design rules out the chance that a pretrained language model has already memorized a public dataset. In this table, the third column must equal the sum of the first two within a tolerance of 0.35. In the CERN table, the invariant mass computed from two electrons' momenta and angles must match the recorded mass within 0.05. In the LOB table, volumes cannot be negative, ask prices must sit above the mid price, and bid prices below it. The other six tables are real data available for free. The authors say they left out tables that require an access application, such as the MIMIC-III medical dataset, for this reason.

## TabDiff, Tabby and Three Other Models Face Four Evaluations

The five models under test represent three families of tabular synthesis. The diffusion models are TabDiff (Shi et al., 2025) and TabDLM (Cai et al., 2026). The language-model generators are the authors' earlier Tabby (built on Llama 3.2 1B) and ICL. The GAN-family model is CTAB-GAN+ (Zhao et al., 2024). ICL is a baseline the authors implemented themselves: it shows Llama 3 8B five real rows as examples and asks it to write one new row. Of the five, Tabby, ICL and TabDLM can handle text columns. TabDiff and CTAB-GAN+ filled text columns with empty strings, and on Honeypot, where three of five columns are text, those two models were not tested.

Each table was split 75% for training, 10% for validation and 15% for testing. Honeypot, LOB and Olist were split in time order, with a two-hour gap between LOB splits. Every model except CTAB-GAN+ had its hyperparameters tuned per dataset. The authors note that the tuning score included a penalty for rule violations, so the models were tuned in a direction that favored obeying the rules. Results are averages over three random seeds.

The evaluation has four parts. The first two check whether the synthetic data resembles the real table and whether it is useful as training data. The last two check whether the synthetic data copied training rows and whether it broke the table's rules. The authors packaged all four into one tool and ran them together on the same synthetic data.

- •**Fidelity (C2ST).** A random-forest discriminator tries to separate real rows from synthetic rows, and its success is reported as a 0.5 to 1.0 score (AUC). Closer to 0.5 is better.
- •**Downstream utility (MLE).** A predictive model is trained only on synthetic data and scored on the real test split (TSTR). Classification tasks use macro F1, and regression tasks use R².
- •**Memorization and leakage.** A membership inference attack (MIA) checks whether an attacker can tell that a given row was used in training, and the distance from each synthetic row to its closest training row (DCR) is compared with the same distance for the real test split.
- •**Rule-violation rate.** The tool counts how often synthetic rows break deterministic rules set for each dataset: JSON format, an additive relation, the mass formula, non-negativity and time order.

The authors changed two common evaluation practices. Scoring classification utility by accuracy rewards a model that always predicts the majority value on a skewed table, so they used macro F1. Natural DCR values differ by dataset (0.11 for Bayesian, 2.13 for LOB), so a blanket rule such as "smaller is better" does not hold, and they reported the real test split's DCR alongside as a reference line.

## C2ST Averages 0.87 as Text Columns and Numeric Rules Split the Five Models

The abstract's "average 87% on C2ST" is the mean of the 33 cells in the table below. Pebblous recalculated it from the values in the paper's Table 3 and also got 0.870. A score of 1.00 means the discriminator caught every synthetic row, and 11 of the 33 cells scored 1.00.

| Model | Honeypot | Stroke | MoMA | Bayesian | CERN | LOB | Olist |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CTAB-GAN+ | – | 0.74 | 1.00 | 0.58 | 0.90 | 1.00 | 0.82 |
| TabDiff | – | 0.59 | 1.00 | 0.48 | 1.00 | 0.99 | 0.54 |
| TabDLM | 0.98 | 0.74 | 0.98 | 0.91 | 1.00 | 1.00 | 0.56 |
| ICL | 0.98 | 0.70 | 1.00 | 1.00 | 0.89 | 0.90 | 0.65 |
| Tabby | 0.94 | 1.00 | 0.94 | 0.99 | 1.00 | 1.00 | 0.92 |

▲ How well a discriminator separated real rows from synthetic ones (C2ST AUC, mean of three seeds). 0.50 is best and 1.00 is perfect separation. "–" marks cells not tested because the model cannot handle text columns. Source: arXiv 2612.00511, Table 3

On tables made mostly of numbers and categories, the diffusion models led. TabDiff scored 0.59 on Stroke and 0.54 on Olist, and on the authors' Bayesian table it scored 0.48, meaning the discriminator could barely tell its rows apart. On tables with text columns, the order flipped. TabDiff left text columns empty and scored 1.00 on MoMA, and TabDLM, which does handle text, scored 0.98 on both Honeypot and MoMA. The model least often caught on text columns was Tabby (0.94), but Tabby scored 1.00 on CERN and LOB, where the relations between numbers are strict.

The authors conclude that "no current model does equally well on both text and numbers." They also write that ICL's relatively good scores come, at least in part, from leakage of the real rows placed in its prompt. The row-copying figures in Section 5 show that leakage.

## On the LOB Order Book, All Five Models Forecast Worse Than the Mean

The scores of predictive models trained only on synthetic data varied widely by dataset. The bottom row of the table below is the baseline trained on the real training split. The paper's main Table 4 clips regression R² at 0.00, and the unclipped values appear separately in appendix Table 23. The LOB column uses the appendix values.

| Model | Honeypot | Stroke | MoMA | Bayesian | CERN (R²) | LOB (R²) | Olist (R²) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CTAB-GAN+ | – | 0.49 | 0.16 | 0.88 | 0.67 | −0.04 | 0.08 |
| TabDiff | – | 0.49 | 0.56 | 0.89 | 0.75 | −0.05 | 0.07 |
| TabDLM | 0.23 | 0.49 | 0.28 | 0.78 | 0.10 | −0.05 | 0.06 |
| ICL | 0.12 | 0.50 | 0.01 | 0.00 | 0.40 | −0.05 | 0.11 |
| Tabby | 0.11 | 0.49 | 0.51 | 0.87 | 0.04 | −0.05 | 0.02 |
| Real-data baseline | 0.72 | 0.55 | 0.71 | 0.89 | 0.75 | 0.09 | 0.11 |

▲ Utility of models trained on synthetic data and scored on the real test split (higher is better). The four classification tasks use macro F1 and the three regression tasks use R². LOB shows the unclipped R² from appendix Table 23; the baseline LOB value is 9.23×10⁻². Source: arXiv 2612.00511, Tables 4 and 23

### 4.1. What Did Not Move: LOB and Stroke

LOB is high-frequency cryptocurrency order book data, and the prediction target is the future return (future_return). It is a noisy task: even training on real data gives an R² of only 0.09. Forecasts trained on synthetic data came in at −0.04 to −0.05 for all five models, worse than predicting the mean every time. Different architectures produced the same result. The authors explain that diffusion and GAN models smooth away the faint predictive signal, while language-model generators hallucinate numeric tokens. In the appendix's distribution-distance measurements, ICL and Tabby produced LOB price values off by magnitudes on the order of 10²² and 10¹¹.

On Stroke, all five models landed at a macro F1 of 0.49 to 0.50, against a baseline of 0.55. Because fewer than 5% of patients in the table had a stroke, the authors note that predicting the majority value alone gives an accuracy of about 0.95. They say macro F1 exposed a collapse that accuracy would have hidden.

### 4.2. What Moved: Text Handling and Numeric Tables

On numeric tables, the diffusion models' utility reached the baseline. TabDiff scored 0.89 on Bayesian and 0.75 on CERN, equal to the baseline on both. The language-model generators split on the same tables. Tabby came close to the baseline on Bayesian at 0.87 but scored 0.04 on CERN, and ICL scored 0.00 on Bayesian and 0.40 on CERN.

Tables with text columns told a different story. On MoMA, the prediction target is the curatorial department that holds a work. TabDiff, with its text columns left empty, scored 0.56 from the numeric columns alone, the closest to the 0.71 baseline. Its synthetic data was also caught perfectly (1.00) by the discriminator. Tabby (0.51) was the only model that synthesized text columns competitively. On Honeypot, all three text-capable models scored 0.11 to 0.23, far from the 0.72 baseline. From these results the authors write that "high downstream utility does not imply high fidelity."

## CERN Mass-Formula Violations and ICL's Copied Training Rows

Rule-violation rates depended on whether the model family suited the kind of rule. The authors stress that this happened even though hyperparameter tuning penalized rule violations.

The table below gives one column per dataset rule and lists the share of synthetic rows that broke it. A value of 0.00 means no row broke the rule, and 1.00 means every row did. Stroke and MoMA have no fixed rules, so they are not in this table.

| Model | Honeypot   JSON format | Bayesian   Additive relation | CERN   Mass formula | LOB   Sign and quote position | Olist   Time order |
| --- | --- | --- | --- | --- | --- |
| CTAB-GAN+ | – | 0.06 | 0.99 | 0.00 | 0.00 |
| TabDiff | – | 0.00 | 0.65 | 0.00 | 0.02 |
| TabDLM | 0.01 | 0.57 | 1.00 | 0.00 | 0.04 |
| ICL | 0.00 | 0.02 | 0.01 | 0.81 | 0.02 |
| Tabby | 0.00 | 0.00 | 0.99 | 0.99 | 0.00 |

▲ Share of synthetic rows that broke the dataset's rule (lower is better). Source: arXiv 2612.00511, Table 7

The language-model generators Tabby and ICL never broke Honeypot's JSON format, but they broke LOB's non-negativity and quote-position rules in 99% and 81% of rows respectively. The diffusion and GAN models did the opposite and kept every LOB rule. Almost no model kept CERN's mass formula: 100% of TabDLM's rows, 99% of CTAB-GAN+'s and Tabby's, and 65% of TabDiff's disagreed with it. The authors explain that the process of smoothing continuous values breaks exact conservation relations. TabDLM also broke Bayesian's additive relation in 57% of rows. The authors write that each column can look plausible on its own while the arithmetic relations between columns still break.

Some of the cells with good rule compliance overlap with memorization. ICL had the lowest CERN violation rate at 0.01, and the authors explain that ICL merely reshuffles the five real rows it received in the prompt rather than learning the rule. According to appendix Table 25, the share of ICL's generated rows that exactly match a training row is 85% on Olist, 65% on Stroke, 56% on Honeypot and 21% on CERN. For the real test split, the same share is 0% on Olist, Stroke and CERN. ICL's Olist utility of 0.11 equals the baseline, but 85% of its generated rows are verbatim training rows. Tabby also copied 63% of its rows on Olist, with a membership inference attack score of 57.8%. ICL's membership inference attack scores were 88.0% on MoMA and 68.1% on Honeypot (50% is chance level).

The diffusion and GAN models had attack scores near 50%, but the distance metric gave a different signal. On LOB, the DCR of CTAB-GAN+, TabDiff and TabDLM was 1.53 to 1.59, smaller than the real test split's 2.13, so their synthetic rows sit closer to training rows than genuinely unseen rows do. The share of exact matches was 0%. The authors recommend using attack scores and distance metrics together, because any single metric leaves blind spots.

## StruggleTab Has No Comparison That Adds the Same Amount of Real Data

The paper's utility experiment compares training only on synthetic data with training only on the real training split. It does not test mixing synthetic data into real data, or adding the same amount of real data instead of synthetic data. The comparison that people planning to use synthetic data for training-data augmentation would most want to see is absent from this paper.

The two sides also trained on different numbers of rows. According to appendix Table 27, most models generated about 2,000 synthetic rows, and ICL produced only 17 and 10 usable rows on the text-heavy Honeypot and MoMA tables. The baseline trained on the real training split, 75% of each table: roughly 12,000 rows for LOB and roughly 85,000 for Olist. The paper does not say the utility comparison matched the two sides in row count. Pebblous thinks part of the gap to the baseline may come from that difference in row count. In cells like LOB, where every model is negative, the conclusion would not change, but the spacing between cells that came close to the baseline and cells that fell far short is worth rechecking with a size-matched experiment.

The authors also state limitations. They did not cover time series or relational databases made of linked tables, and they limited the test to five models. They write that they kept the benchmark deliberately small, because a very large benchmark lets developers report only the subset of tasks that suits them. CTAB-GAN+, unlike the other models, ran on default settings without hyperparameter tuning.

## Why Pebblous Is Watching StruggleTab

The authors give practitioners two recommendations. Do not assume a generative model has learned mathematical or logical rules on its own; filter synthetic data with deterministic rule checks before using it. And do not judge synthetic data by a single metric. The recommendations come from StruggleTab's seven tables, but business tables carry the same kind of rules. Order dates come before delivery dates, line-item amounts add up to the total, and inventory cannot go negative.

Pebblous pays attention to the paper's finding that the three kinds of test moved independently. On CERN, TabDiff matched the baseline's predictive score while 65% of its rows broke the mass formula. On Olist, ICL matched the baseline's predictive score while 85% of its generated rows were copies of training rows. With only a utility score, both cells would have looked like a pass. Pebblous believes that the more a synthetic dataset is built for a specific purpose, the more its producer should first write down the rules of that table and report each synthetic set's violation rate and copy rate next to its utility. Anyone receiving synthetic data has three things to check now.

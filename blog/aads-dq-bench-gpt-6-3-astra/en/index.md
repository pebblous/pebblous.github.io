---
title: GPT-6.3 Astra Ties Sol on Completion, Leads on First-Try Passes
subtitle: Both finish 55 of 57 data quality tasks; Astra passes 54 first time, Sol 50
date: 2026-12-26
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# GPT-6.3 Astra Ties Sol on Completion, Leads on First-Try Passes

_Both finish 55 of 57 data quality tasks; Astra passes 54 first time, Sol 50_

## Executive Summary

> [!callout]
> GPT-6.3 Astra completed the same 55 tasks as GPT-6.1 Sol on Pebblous AADS-DQ-Bench v2.16, and it finished 54 of them on the first try without recovery. Sol finished 50 on the first try. Both models reached a 96.5% completion rate, tying for first with Muse Glimmer 1.5 30B and Claude Opus 5.5.

> The gap in first-try success is 7.0 percentage points, or 4 of 57 tasks. Sol passed 5 tasks only after fixing an error or resubmitting a candidate during the run. Astra did so once. These counts record how often a model got stuck; they cannot be used to compare how good each model is at recovering. Astra was also slower, averaging 110.19 minutes per set of 19 tasks against Sol's 106.99.

> The four models failed the same two tasks, DIE01-C and E2E01-C, which both ask the agent to reduce a set of training images. All 22 configurations failed them, so we rechecked both conditions. Every reduction plan that could be submitted under the task constraints, four in all, fell short of the quality bar. We did not confirm that the tasks were passable when we designed them. The v2.16 score of 55/57 stands as originally judged.

<!-- stat-card -->
**54 : 50** — First-try passes — Astra : Sol, out of 57 cases

<!-- stat-card -->
**1 : 5** — Passes after recovery — Astra : Sol, fixed during the run

<!-- stat-card -->
**110.19 min** — Astra, average per set — 3.20 min longer than Sol's 106.99

<!-- stat-card -->
**0 / 22** — Passed DIE01-C or E2E01-C — All 4 valid reduction plans missed the bar

In [our Muse Glimmer 1.5 article](https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/en/), the local model Muse Glimmer 1.5 30B, running on a Mac, completed 55 of the 57 AADS-DQ-Bench cases. That tied it for first with the cloud models Codex Sol and Claude Opus 5.5. The three shared a completion rate, but they passed 50, 49 and 46 cases on the first try. If completion rates are equal, what else should we compare models on?

The v2.16 scorecard adds **GPT-6.3 Astra**. Astra also completed 55 cases, so four models now share first place. Set it beside GPT-6.1 Sol, which completed the same 55, and the difference lies in how the work got done. Of the 5 cases Sol finished only after fixing a problem mid-run, Astra finished 4 on the first try. When two models end with the same completion rate, how often each passes on the first attempt deserves its own look.

We sorted the 57 run records for each model into first-try passes, passes after recovery and failures. For the two cases both models failed, we also rechecked the task conditions themselves.

## 1. GPT-6.3 Astra Passes 54 Cases on the First Try, GPT-6.1 Sol 50

Pebblous [Data Greenhouse](https://blog.pebblous.ai/project/DataGreenhouse/data-greenhouse-strategy/en/) diagnoses AI training data, removes redundancy, synthesizes data where it is missing and then verifies quality again. AADS-DQ-Bench tests whether an AI agent can finish this work by operating specialized tools itself. The tasks include reading complex diagnostic charts and controlling a simulator for physical AI.

In v2.16, each of the 19 tasks was requested under three different conditions, giving 57 cases per configuration. There were 22 configurations and 1,254 records in total. Of the 22 configurations, 21 are AI models. The remaining one is a fixed chain that calls tools in a preset order, and we do not count it as a model. A separate evaluator checks every submission.

### 1.1. Four Models Tie for First on AADS-DQ-Bench v2.16

Four models share the top completion rate, and all four failed the same two cases. Ranked by first-try passes, Astra has 54, Sol 50, Muse Glimmer 1.5 30B 49 and Claude Opus 5.5 46. Claude Opus 5.5 has the shortest average time per set.

| Configuration | First try | After recovery | Failed | Completion | Avg per set |
| --- | --- | --- | --- | --- | --- |
| **GPT-6.3 Astra** | **54** | **1** | **2** | **96.5%** | **110.19 min** |
| GPT-6.1 Sol | 50 | 5 | 2 | 96.5% | 106.99 min |
| Muse Glimmer 1.5 30B | 49 | 6 | 2 | 96.5% | 113.74 min |
| Claude Opus 5.5 | 46 | 9 | 2 | 96.5% | 100.12 min |

Table 1. The four models tied for first in completion rate on AADS-DQ-Bench v2.16. Each configuration was measured on 57 cases. Average per set is the mean, over three sets, of the time taken to finish one set of 19 tasks.

A first-try pass means the run succeeded without an execution error or a candidate that fell short of the criteria. A run can call tools many times and still count as a first-try pass. A pass after recovery means the agent fixed an error or improved a below-bar candidate within the same run and time limit. Cases rerun because of a problem on the test operator's side are not counted as model recoveries.

### 1.2. GPT-6.3 Astra's First-Try Rate Is 7.0 Points Higher Than GPT-6.1 Sol's

We applied three task-performance metrics from AADS-AQ-Bench, our benchmark for agent quality, to the two models' records. All three rates use 57 cases as the denominator.

| Task-performance metric | GPT-6.3 Astra | GPT-6.1 Sol |
| --- | --- | --- |
| First-try success rate (QM01) | 54 · 94.7% | 50 · 87.7% |
| Share passed after recovery (QM02) | 1 · 1.8% | 5 · 8.8% |
| Overall completion rate (QM03) | 55 · 96.5% | 55 · 96.5% |

Table 2. Results for three AADS-AQ-Bench task-performance metrics, in cases out of 57. No overall AQ score was calculated.

Astra's first-try success rate is 94.7%, 7.0 percentage points above Sol's 87.7%. Out of 57 cases, that is 4. Because both models completed 55, the 4 extra cases Astra finished on the first try mean it has 4 fewer passes after recovery. The drop from 5 recovered passes to 1 is those same 4 cases moving into the first-try column.

A pass after recovery counts a case where the run got stuck once and then went on to pass. Fewer of them means fewer cases got stuck. Astra entered recovery only once, so these records cannot tell us which model is better at recovering. Nor can the gap between 5 and 1 be turned into a percentage and read as an improvement in recovery ability.

The clearest difference came on a task that compares two image feature extraction models. Sol needed recovery in all three conditions of that task, while Astra passed all three on the first try. Three of Sol's 5 recovered passes came from this one task.

### 1.3. Average Time per Set: GPT-6.1 Sol 106.99 Minutes, Astra 110.19

Sol was slightly faster. Averaged over three sets, finishing one set of 19 tasks took Sol 106.99 minutes and Astra 110.19 minutes. Astra took 3.20 minutes longer on average.

Set by set, Astra took 135.31 minutes on set 1. On sets 2 and 3 it took 96.98 and 98.28 minutes, shorter than Sol's 98.44 and 105.63. The standard deviation across sets is 17.77 minutes for Astra and 7.59 for Sol. Among the four models tied for first, Claude Opus 5.5 has both the shortest average and the smallest standard deviation (100.12 and 4.69 minutes).

## 2. From 11,227 Training Images to 6,831: GPT-6.3 Astra on E2E01

One of the two cases the four models missed comes from DIE01, a dataset reduction task that removes near-duplicate training images from data that has already been diagnosed. The other comes from E2E01, an end-to-end task that hands the agent everything from choosing an image feature extraction model, the "lens", through diagnosis, reduction and re-verification. The two tasks use the same image data and the same final quality criteria.

Under the second condition, 20 of the 22 configurations passed DIE01 and 19 passed E2E01. Under the third condition, no configuration passed either task.

Here are Astra's E2E01 results for the two conditions side by side. The data selection threshold set by the test was 4 in the second condition and 3 in the third. Astra chose the same lens in both.

| Training images | Reduction | Overall accuracy | Verdict |
| --- | --- | --- | --- |
| Original, 11,227 | — | 95.20% | Baseline |
| Second condition, 8,452 | 24.7% | 95.13% | Pass |
| Third condition, 6,831 | 39.2% | 94.93% | Fail |

Table 3. GPT-6.3 Astra's E2E01 results by condition. Overall accuracy is measured on the same 3,000 held-out evaluation images.

Under the second condition, cutting the images by 24.7% lowered overall accuracy by only 0.07 percentage points, and the case passed. The third condition removed more images, yet overall accuracy differed between the two conditions by just 0.20 points. The verdict turned on the per-category criteria, not on overall accuracy.

### 2.1. A Frozen Lens and Separately Trained Logistic Regression Classifiers

The evaluation actually trained classifiers. The image feature extraction model was kept frozen, and one logistic regression classifier was trained on features from the original data and another on features from the reduced data. Both classifiers were then shown the same 3,000 held-out images.

After a 39.2% cut, overall accuracy fell by only 0.27 percentage points. But recall for one category, the share of that category's images the classifier found correctly, fell by 1.45 points. The test caps the recall drop for each of the six categories at 1 percentage point. The third-condition failure came from that limit.

In manufacturing inspection terms, this is a case where overall inspection accuracy barely changes while one type of defect gets missed more often. That is why the performance floor for each category should be set before the data is reduced.

## 3. Every DIE01-C and E2E01-C Reduction Plan Checked: All Four Miss the Quality Bar

When none of the 22 configurations passed, we went back to how the two conditions were designed. To see whether a different reduction plan could have passed, we checked every plan generated within the task constraints for DIE01-C and E2E01-C.

There were 2 submittable reduction plans for DIE01-C and 4 for E2E01-C. Removing the plans common to both conditions leaves 4 distinct plans. In independent evaluation, all 4 fell short of the quality criteria. Keeping the original data intact would preserve quality but would not meet the requirement to reduce the training images.

> [!callout]
> DIE01-C and E2E01-C offered no option that satisfied both the reduction and the quality requirement. When designing the tasks, we did not confirm that both requirements could be met at once. These two failures therefore cannot be read as a difference in model capability.

This check covers only these two conditions. The other 17 tasks under the third condition were not part of it. The v2.16 scorecard keeps both cases as failures, as originally judged, and the 55/57 result stands.

For future tasks of this kind, we need to secure an actual passing solution first, using the tools and conditions available to the agent. The ability to explain the risk and ask for different conditions when no passing option exists needs its own evaluation criteria.

The two cases both models failed remain a limitation on the test-design side. The difference between Astra and Sol showed up in the 55 cases both completed. Of those 55, Sol finished 50 from start to end without recovery, and Astra finished 54.

## 4. AADS-DQ-Bench v2.16 Scorecard for All 22 Configurations

The 22 configurations are listed by completion rank. Within a shared rank, configurations with more first-try passes come first. Every configuration was measured on 57 cases. The fixed chain has 52 first-try passes, second only to Astra, but with no recovered passes it ties for 5th on completion. On a narrow screen, swipe the table sideways.

| Rank | Configuration | First try | After recovery | Failed | Completion | Avg (min) | Std dev (min) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **1** | **GPT-6.3 Astra** | **54** | **1** | **2** | **96.5%** | **110.19** | **17.77** |
| 1 | GPT-6.1 Sol | 50 | 5 | 2 | 96.5% | 106.99 | 7.59 |
| 1 | Muse Glimmer 1.5 30B | 49 | 6 | 2 | 96.5% | 113.74 | 12.6 |
| 1 | Claude Opus 5.5 | 46 | 9 | 2 | 96.5% | 100.12 | 4.69 |
| 5 | Fixed chain (not a model) | 52 | 0 | 5 | 91.2% | 68.68 | 9.0 |
| 5 | Qwen 3.8 27B | 42 | 10 | 5 | 91.2% | 146.63 | 6.1 |
| 7 | Inkling 2 Mini | 43 | 8 | 6 | 89.5% | 157.01 | 13.7 |
| 8 | K-EXAONE | 37 | 13 | 7 | 87.7% | 114.06 | 11.17 |
| 8 | Qwen 3.6 35B-A3B | 34 | 16 | 7 | 87.7% | 111.1 | 3.72 |
| 10 | Claude Sonnet | 44 | 5 | 8 | 86.0% | 100.22 | 10.92 |
| 10 | Qwen4-35B-A3B | 42 | 7 | 8 | 86.0% | 109.38 | 13.33 |
| 10 | GLM-5.3-Flash | 39 | 10 | 8 | 86.0% | 105.19 | 14.99 |
| 10 | MiniMax M3.1 Flash | 38 | 11 | 8 | 86.0% | 136.49 | 10.87 |
| 14 | Solar Mini 4.5 | 30 | 18 | 9 | 84.2% | 105.34 | 3.14 |
| 15 | MiMo V2.6 Flash MOPD | 42 | 5 | 10 | 82.5% | 111.98 | 5.9 |
| 15 | EXAONE 4.5 33B | 36 | 11 | 10 | 82.5% | 144.4 | 7.6 |
| 17 | Muse Glimmer 1.0 30B | 41 | 4 | 12 | 78.9% | 186.43 | 21.07 |
| 17 | Gemma 26B-A4B | 33 | 12 | 12 | 78.9% | 124.19 | 24.92 |
| 19 | Nemotron Nano Omni 30B-A3B | 18 | 22 | 17 | 70.2% | 110.28 | 8.42 |
| 20 | Codex Luna | 28 | 8 | 21 | 63.2% | 81.86 | 7.62 |
| 21 | Kanana-2 30B-A3B | 27 | 6 | 24 | 57.9% | 178.55 | 12.12 |
| 22 | Gemma E4B · 7.5B | 15 | 14 | 28 | 50.9% | 162.11 | 16.43 |

Table 4. AADS-DQ-Bench v2.16 full scorecard. Of the 22 configurations, 21 are models; the fixed chain calls tools in a preset order. Completed counts and per-set times (sets 1–3) are in the CSV.

The models from the first two articles in the series are in this table too. K-EXAONE, from the first article, completed 50 cases and ties for 8th. Muse Glimmer 1.5 30B, from the second, ties for first. The previous generation, Muse Glimmer 1.0 30B, completed 45 and ties for 17th.

[Download the 22-configuration scorecard (CSV, Korean column headers)](../ko/scorecard.csv)

<!-- stat-card -->
****Scoring note** v2.16 is the valid basis for independent judging. One Astra case ended before judging because of a simulator connection drop, and it was rerun. Even if that case were classed as a recovery, Astra would still rank first with 53 first-try passes. We applied only the AQ task-performance metrics and did not calculate an overall AQ score. In the previous article's v2.15 scorecard, the Codex Sol row has the same verdicts and times as this edition's GPT-6.1 Sol row.**

## 5. The AADS-DQ-Bench Series: K-EXAONE and Muse Glimmer 1.5

The AADS-DQ-Bench series covers one model per article on the same 57 cases. The earlier articles and the AADS hub are linked below.

- •Part 1: [How Far Can We Trust AI Agents with Data Quality Management?](https://blog.pebblous.ai/blog/aads-dq-bench-k-exaone/en/) LG K-EXAONE, 50 of 57 cases completed
- •Part 2: [Muse Glimmer 1.5 makes a leap in data quality work](https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/en/). Local model Muse Glimmer 1.5 30B, 55 of 57 cases completed
- •[Back to the AADS hub](https://blog.pebblous.ai/project/AADS/en/) · [About Data Greenhouse](https://blog.pebblous.ai/project/DataGreenhouse/data-greenhouse-strategy/en/)

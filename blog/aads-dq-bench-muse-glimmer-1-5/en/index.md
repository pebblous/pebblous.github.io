---
title: Muse Glimmer 1.5 makes a leap in data quality work
subtitle: Clears 10 of 12 tasks 1.0 failed; completion up from 78.9% to 96.5%
date: 2026-12-24
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Muse Glimmer 1.5 makes a leap in data quality work

_Clears 10 of 12 tasks 1.0 failed; completion up from 78.9% to 96.5%_

## Executive Summary

> [!callout]
> Meta’s Muse Glimmer 1.5 30B passed 10 of the 12 data quality tasks that version 1.0 failed. Its AADS-DQ-Bench completion rate rose from 78.9% to 96.5%, tying Codex Sol and Claude Opus 5.5 for first. On a check that 1.0 failed under all three conditions, matching robot video to the action log, 1.5 passed every time on the first attempt. The model ran on a Mac, and average time per set fell from 186.4 to 113.7 minutes, though different quantization and hardware mean that gain cannot be credited to the model alone.

Pebblous Tech Blog · December 24, 2026 · AADS-DQ-Bench v2.15

In our [K-EXAONE evaluation](https://blog.pebblous.ai/blog/aads-dq-bench-k-exaone/en/), eight glacier photos changed the verdict. A classifier trained on a smaller dataset correctly identified 485 of 553 glacier images, down from 493. That was enough to fail the quality check.

We gave Meta’s **Muse Glimmer 1.5 30B** the same assignment. The count went from 493 to 485 again. On a different task, matching robot actions to video frames, the two agents diverged. K-EXAONE and the previous Muse model failed all three conditions. Muse 1.5 passed all three without needing recovery.

We compared the two generations of Muse across 57 matched cases to find out where the new model gained ground and where the same problems persisted.

## Three agents tie for first

AADS-DQ-Bench gives agents data and working tools. Its 19 tasks draw on workflows in Pebblous Data Greenhouse, from checking files and diagnosing quality issues to reducing datasets, generating synthetic data and verifying results. We vary the request three ways per task. An independent evaluator checks each submission.

The new chart covers 21 configurations, including cloud and local models and a fixed workflow, for **1,197 results**. Muse Glimmer 1.5 tied Codex Sol and Claude Opus 5.5 for the highest completion rate.

| Configuration | First pass | Recovered | Failed | Completed |
| --- | --- | --- | --- | --- |
| Codex Sol | 50 | 5 | 2 | 96.5% |
| **Muse Glimmer 1.5 30B** | **49** | **6** | **2** | **96.5%** |
| Claude Opus 5.5 | 46 | 9 | 2 | 96.5% |
| K-EXAONE | 37 | 13 | 7 | 87.7% |
| Muse Glimmer 1.0 30B | 41 | 4 | 12 | 78.9% |

A first pass can take multiple tool calls. It means the run succeeded without an execution error or a candidate falling short of the criteria. A recovery means the agent corrected a problem within the same run and deadline. Reruns to resolve organizer errors do not count as recoveries.

![Figure 1. First passes, recoveries and failures across 21 configurations. Three agents completed 55 of 57 cases.](../ko/images/performance.png)

[../ko/images/performance.png](../ko/images/performance.png)

*Figure 1. First passes, recoveries and failures across 21 configurations. Three agents completed 55 of 57 cases.*

## Ten of the previous twelve failures became passes

Earlier charts labeled the [original model](https://huggingface.co/meta-models/Muse-Glimmer-30B) “Muse Glimmer 28B.” We now call it **Muse Glimmer 1.0 30B** to match the generation names in [Meta’s model card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B). All original scores and times are unchanged.

Muse 1.5 retained all 45 passes. Of the 12 remaining cases, seven became first passes and three succeeded after recovery. Both generations failed the same two cases.

| Task previously failed | New passes |
| --- | --- |
| ISO01 · Checking a standard quality measure | 3 |
| PHY01 · Aligning robot actions with video | 3 |
| EVD02 · Verifying evidence | 1 |
| ISO03 · Repairing and rechecking data | 1 |
| DIE04 · Reducing data | 1 |
| DIE01 · Reducing data | 1 |

### When did the gripper close?

Imagine a frame showing a closed gripper while the action log for that instant still says it is opening. Training on that pairing could teach a robot the wrong association between what it sees and what it does.

The agent must align time units and provide evidence for missing or mismatched segments. Muse 1.5 passed all three conditions on its first attempt. On a separate task, agents generated simulated demonstrations to fill gaps in object positions. K-EXAONE and both generations of Muse passed all three conditions there. The difference emerged when checking the timing of existing demonstrations.

### Three candidates in one run

In another task, Muse 1.5 selected samples from 90,745 robot records. Here are its three successive candidates.

| Candidate | Samples retained | Reduction | Verdict |
| --- | --- | --- | --- |
| First | 48,504 | 46.5% | Failed |
| Second | 74,598 | 17.8% | Failed |
| Third | 68,634 | 24.4% | Passed |

Both extremes failed. The third candidate removed 22,111 records and met the quality criteria. This counts as one recovered pass. The result gives us no reason to assume the same reduction would work for a different dataset.

## Eight glacier images still mattered

The two failures were condition three of DIE01, a reduction task, and condition three of E2E01, a workflow spanning diagnosis through verification. In both cases the agent followed the request but failed the independent quality check.

In E2E01, the agent removed 4,396 of 11,227 training images, leaving 6,831. We compared classifiers on 3,000 separate evaluation images after this 39.2% reduction.

| Measure | Before | After | Change |
| --- | --- | --- | --- |
| Overall accuracy | 95.20% | 94.93% | −0.27 pp |
| Glacier recall | 89.15% | 87.70% | −1.45 pp |
| Correct glacier predictions | 493 | 485 | −8 |

Overall accuracy barely moved. But the share of real glacier images recognized correctly fell by 1.45 percentage points. This task allows a drop of one percentage point. With 553 glacier images, five fewer correct predictions would stay within that limit. Six would exceed it.

In production, a rare defect or a near collision could be the category that matters most. That makes it important to decide which categories to protect before reducing the dataset.

## Average time per set fell by 72.7 minutes

We summed the time for 19 tasks in each of three sets, then averaged the totals. Muse 1.0 took 186.4 minutes per set and Muse 1.5 took 113.7, a reduction of 39.0%. The three individual totals for Muse 1.5 were 130.2, 111.4 and 99.6 minutes.

![Figure 2. Mean and standard deviation of set totals in minutes. Muse 1.5 averaged 113.7 minutes and Muse 1.0 averaged 186.4.](../ko/images/time.png)

[../ko/images/time.png](../ko/images/time.png)

*Figure 2. Mean and standard deviation of set totals in minutes. Muse 1.5 averaged 113.7 minutes and Muse 1.0 averaged 186.4.*

Claude Opus 5.5 averaged 100.1 minutes and Codex Sol averaged 107.0. Both completed 55 cases. K-EXAONE averaged 114.1 minutes and completed 50.

We ran [Meta’s official Q4_K GGUF](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF) with its vision projector on a Mac using Metal and low reasoning effort. Internal servers handled some processing and simulation. Muse 1.0 used Q4_K_M. The two setups differed in quantization and runtime, so we cannot attribute the full speedup to the model alone.

Times include tool execution, waiting for candidates and recovery as recorded by each task runner. They exclude model installation and loading, organizer repairs and separate ISO03 grading. The earlier K-EXAONE results exclude waits for daily API limits to reset.

## What would we delegate first?

We would start by testing how well a local model can flag mismatches between video and robot logs and document the evidence. For dataset reduction, we would keep independent recall checks for critical categories before accepting a candidate.

Each case moves the completion rate by about 1.75 percentage points. The tie applies to these tasks and conditions. Before deploying an agent, ask **what the eight glacier images represent in your own data.**

[Download the combined chart (PDF)](../ko/AADS-DQ-Bench-v2.15-Combined.pdf) · [All 21 configurations (CSV)](../ko/scorecard.csv)

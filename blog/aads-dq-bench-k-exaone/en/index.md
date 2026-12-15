---
title: How Far Can We Trust AI Agents with Data Quality Management?
subtitle: K-EXAONE completes 50 of 57 data quality management tasks on AADS-DQ-Bench… highest among Korean models in this evaluation
date: 2026-12-14
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# How Far Can We Trust AI Agents with Data Quality Management?

_K-EXAONE completes 50 of 57 data quality management tasks on AADS-DQ-Bench… highest among Korean models in this evaluation_

## Executive Summary

> [!callout]
> LG AI Research's K-EXAONE completed 50 of 57 tasks on AADS-DQ-Bench, Pebblous's benchmark for data quality management. Its completion rate of 87.7% was the highest among the Korean models included in this evaluation, and 13 of its 50 completions were successes after recovery: runs in which a tool error or a result below the threshold occurred mid-task and was resolved within the same run before passing. AADS-DQ-Bench runs 19 tasks, built from the real work procedures of Data Greenhouse, under three conditions each, and it also evaluates decisions to leave data as it is. K-EXAONE passed all three conditions of the task that fills in under-represented positions in robot demonstrations using a simulator, but failed all three conditions of the task that checks time alignment between video and robot motion. Across all 20 run configurations, that task had a completion rate of 25%, the lowest of the 19 tasks.

**K-EXAONE completed 50 of 57 tasks on AADS-DQ-Bench. Its completion rate of 87.7% is the highest among the Korean models included in this evaluation.**

Pebblous Tech Blog · December 14, 2026 · AADS-DQ-Bench v2.14

Similar photos were removed from the training data. An image classification model retrained on the reduced data was then shown 553 photos of glaciers. The model, which originally recognized 493 of them, got 485 right this time. That is a difference of eight photos. Was this data reduction a success?

In this evaluation by Pebblous, it was a **failure**. Recall, the share of actual glacier photos recognized as glaciers, fell by about 1.45 percentage points, exceeding the 1-percentage-point drop allowed for this task. The figures come from an image classification model trained on the output after LG AI Research's K-EXAONE performed the reduction.

This case shows why Pebblous built **AADS-DQ-Bench**. To hand data quality management over to an AI agent, we need to be able to check what the agent changed and what information was lost along the way. In the end, there must be grounds left for deciding whether the changed data is actually fit for use.

## Data quality management in 19 tasks

AADS stands for Agentic AI Data Scientist. It refers to an AI data scientist that diagnoses data quality, chooses the tools it needs to carry out improvements, and verifies the results.

The 19 composite tasks of AADS-DQ-Bench are built on **the real work procedures run in Data Greenhouse**, Pebblous's autonomous data operating system. From the moment the source data arrives to the stage where someone else checks the final result, the agent has a wide range of decisions to make.

| Work area | Tasks | Question the agent must answer |
| --- | --- | --- |
| Data receipt and verification | 2 | Does the new version match the original? Can it re-download only the missing files and verify them? |
| Choosing a diagnostic method and standards-based evaluation | 4 | Can it pick an analysis model suited to the data, interpret quality measures based on ISO/IEC 5259-2, fix errors and evaluate again? |
| Data reduction | 3 | How much can the data be reduced? Is the important information still there afterward? |
| Synthetic data augmentation | 1 | If it finds under-sampled classes and fills them with synthetic data, does real classification performance improve? |
| End-to-end quality management | 5 | Can it carry the work from diagnosis through improvement and re-verification? When quality is already sufficient, does it give grounds for keeping the original? |
| Physical AI data verification and generation | 2 | Are video and robot motion aligned in time? Can it find object positions with too few demonstrations and fill them in with a simulator? |
| Execution logs and result checks | 2 | Do the work logs match the actual outputs? Can it find the specified data on a diagnostic chart and prove it with a screenshot? |

In standards-based diagnosis, how the measurements are interpreted also matters. Suppose two cameras recorded the same task, but one side's records are missing. Keeping only the matched records can raise the apparent agreement rate. So the agent has to check how many records were measured before and after the correction, and which records were excluded or restored, before deciding whether the data can be used.

What stands out here is that **the decision to leave data as it is also gets evaluated**. Data whose quality is already sufficient and data that lacks enough material to judge its quality may both be left untouched for now. But the former needs grounds showing it can be used as is, and for the latter the agent must state what further checks are needed.

## Why each task runs under three conditions

Take the task of finding a specific robot work record on a diagnostic chart and submitting a screenshot. A record of a robot performing one task is called an "episode."

- Under **the first condition**, the agent hovers the mouse over three candidate points in turn to find the target episode.
- Under **the second condition**, it reads the episode's values and the chart's axes, and calculates for itself where to move the mouse.
- Under **the third condition**, it finds the same episode on two different charts and submits both screenshots.

A person can nudge the mouse bit by bit to check the picture and the numbers. The agent, too, has to adjust its coordinates when information for a different point pops up. The evaluator compares the submitted screenshots against the execution log to confirm that the agent really found the target episode. K-EXAONE passed all three conditions of this task as first-try successes.

By varying the conditions for each task in this way, the benchmark evaluates **19 tasks × 3 conditions = 57 runs**. In each run, the agent finishes the work and submits its output within task-specific limits such as the tools provided, time and number of calls. The evaluator then judges, from the submission and the execution log, whether the predefined completion criteria were met.

## Breaking down K-EXAONE's 50 completions

[LG AI Research's K-EXAONE](https://docs.exaone.ai/en/docs/models), evaluated here, is a model that activates 31 billion (31B) of its 750 billion (750B) total parameters per token. In this experiment it was connected through a cloud API.

Of the 57 runs, **37 were first-try successes**, **13 were successes after recovery** and **7 were failures**. A success after recovery is a run in which a tool error occurred mid-task or an intermediate result fell short of the threshold, but the problem was solved within the same run and the final verification passed. The completion rate was calculated by dividing the 50 runs from both kinds of success by the total of 57.

In one image quality management task, for example, the tool that generates reduction candidates stalled partway through, and K-EXAONE called it again with a changed configuration and time limit. The second call produced the candidates, and the run passed final verification. Of the 50 runs K-EXAONE completed, **26%** went through this kind of recovery.

![Figure 1. First-try successes, successes after recovery, failures and final completion rate for each of the 20 run configurations in AADS-DQ-Bench v2.14](../ko/images/performance.png)

### Results for major models

| Run configuration | First-try success | Success after recovery | Failure | Completion rate |
| --- | --- | --- | --- | --- |
| Codex Sol | 50 | 5 | 2 | 96.5% |
| Claude Opus 5.5 | 46 | 9 | 2 | 96.5% |
| Qwen 3.8 27B · local | 42 | 10 | 5 | 91.2% |
| **K-EXAONE** | **37** | **13** | **7** | **87.7%** |
| Claude Sonnet | 44 | 5 | 8 | 86.0% |
| Solar Mini 4.5 | 30 | 18 | 9 | 84.2% |
| EXAONE 4.5 33B | 36 | 11 | 10 | 82.5% |
| Kanana-2 30B-A3B | 27 | 6 | 24 | 57.9% |

Among all 20 run configurations, Codex Sol and Claude Opus 5.5 each completed 55 runs. K-EXAONE completed two fewer than Qwen 3.8 27B running locally, and one more than the cloud model Claude Sonnet. Among Korean models, Upstage's Solar Mini 4.5 followed K-EXAONE with 48 completions.

The comparison with Claude Sonnet makes the difference in how the work was done clear. Claude Sonnet had 44 first-try successes, seven more than K-EXAONE. K-EXAONE had 13 successes after recovery, eight more. Add the two together and the final completion counts differ by one. So when choosing a model to deploy in the field, it is worth also considering **whether there is time and opportunity to retry when something goes wrong mid-task**.

This tally covers cloud and local models, plus a "fixed chain," a comparison baseline that follows a predefined procedure. The 20 run configurations produced 1,140 verdicts in total. A difference of one run within a configuration is about 1.75 percentage points. The rankings in this post are limited to these tasks and this execution environment, and small gaps are hard to carry over directly to other work.

## Two different outcomes in physical AI

Picture a robot picking up an object on a table. If the object always sits in the middle of the table, there may be too few demonstrations of picking it up near the edge. And if the camera video and the robot hand's movements point to different moments in time, the robot may link the wrong action to the wrong scene.

**K-EXAONE passed all three conditions of the task that fills in demonstrations for under-represented positions.** The agent reviews the existing demonstrations by object position, picks the under-represented positions and generates new demonstrations in a simulator. It then selects which demonstrations to add to the training data and checks how evenly object positions are distributed before and after augmentation. This is the process of producing data usable for vision-language-action (VLA) models. What this task measured goes as far as the quality of the generated data.

By contrast, **it failed all three conditions of the task that checks time alignment between video and robot motion.** The task required aligning the camera video with the robot's state and action logs on the same time base, and presenting, with evidence, the segments where records were missing or out of sync. Under one condition, the agent included the last frame, for which no next action can be confirmed, in its calculation; an error resulted, and it never managed to submit a result.

Across all 20 run configurations, this task was passed in only 15 of 60 runs. At **25%**, its completion rate was the lowest of the 19 tasks. Teams looking to automate quality management for robot data may want to test first how an agent handles the start and end of a video and segments where sensor logs break off.

## How long does it take in real operation?

Treating the 19 tasks as one set and averaging the total processing time over the three conditions, K-EXAONE took about **114 minutes**, Solar Mini 4.5 about **105 minutes** and the local Qwen 3.8 27B about **147 minutes**.

![Figure 2. Average processing time for one set of 19 tasks and the standard deviation across the three sets](../ko/images/time.png)

Processing time includes time spent running tools and on work that ended in failure. Time spent waiting for K-EXAONE's daily API limit to reset was excluded. Each model ran on different hardware and service environments, and stopping work early can also shorten the time. Processing time should be read together with the number of completions.

## From the benchmark to Data Greenhouse

AADS-DQ-Bench was developed through the Ministry of Science and ICT's **Global AI Big Tech Development Program**, which Pebblous is carrying out. The benchmark's results can help decide which stages of Data Greenhouse's real work to hand to agents and where to add further verification.

Data Greenhouse aims for **on-premises operation that manages data continuously on the customer's own infrastructure**. Factory video can reveal equipment layout, and sensor and robot motion logs can reveal process order and working methods. That is why customers need to be able to diagnose and improve quality while keeping sensitive data in their own environment.

Connecting data managed this way to a digital twin makes it possible to reproduce situations that rarely occur on site in a virtual environment. For example, you can find positions the robot often misses in its real work logs, fill in demonstrations for those positions with a simulator and retrain the AI. Then, by verifying how much the robot's task success rate changed under the same conditions, you can decide whether to deploy it on site.

As with the eight glacier photos at the start, the question that matters on site is a concrete one. **After the data has been changed, does the AI still do its job in the situations we cannot afford to miss?**

## Which tasks and models should the next benchmark add?

Pebblous welcomes proposals for **new benchmark ideas and AI models to evaluate** for AADS-DQ-Bench.

- **When proposing a new task,** tell us about a data quality problem you often face in the field and the criteria for judging the work a success. A single sentence is enough, for example: "After replacing a camera, can it still find color differences between the old and new video?"
- **When proposing a model for evaluation,** tell us the model name and version, and the evaluation environments available, such as a cloud API or local execution. Models you have developed yourself are welcome too.

There is no need to send customer data or API keys. Please contact [Pebblous](https://pebblous.ai/) at **[contact@pebblous.ai](mailto:contact@pebblous.ai)**.

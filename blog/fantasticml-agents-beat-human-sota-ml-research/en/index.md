---
title: FantasticML Test Finds AI Agents Beat the Best Human Methods in ML Research
subtitle: Agents top human methods on 45 of 48 ML tasks; Claude Fable 5.2 leads
date: 2026-12-05
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# FantasticML Test Finds AI Agents Beat the Best Human Methods in ML Research

_Agents top human methods on 45 of 48 ML tasks; Claude Fable 5.2 leads_

## Executive Summary

> [!callout]
> AI agents beat the best human-made method on 45 of 48 frontier machine-learning research tasks. The result comes from FantasticML, a benchmark that 75 researchers, led by first author Bohan Lyu and including Dawn Song and Ion Stoica, posted to arXiv on December 2. Each task was chosen and reviewed by at least two domain experts.

> Claude Fable 5.2 ranked first. It averaged 34.7 out of 100 and beat the best human method on 34 tasks; on the same tasks the best human methods averaged 28.9. To set that human baseline, the researchers re-implemented the strongest existing methods for every task from public code and ran them in the same environment as the agents. The expert review found some genuine discoveries, but concluded that most agent methods combined existing techniques broadly and rarely started from a diagnosis of why the old methods fall short.

> The measurement conditions also need checking. The leaderboard reports a single run per model. The models ran inside different execution tools (harnesses), and a safety classifier halted both Claude models on 17 tasks. Where every rerun failed, the score was filled in with the same developer's previous model and counted in the average. No outside group has independently reproduced the results yet.

## FantasticML Picks 48 Live Machine-Learning Research Problems With Expert Help

The paper is titled "Fantastic ML Discoveries and Where to Find Them: Expert-Verified Evaluation of Agents at the Frontier of ML Research." It has 75 authors and was registered on arXiv on December 2, 2026. The project site, [fantastic-ml.com](https://fantastic-ml.com/), publishes the leaderboard and code repository and says the benchmark will be run as an "open benchmark" that keeps tracking progress on its research questions.

The tasks come from machine-learning problems under active research. According to the official site, there are 12 in robotics and reinforcement learning, 11 in language models, 6 in ML systems and efficiency, 6 in AI for science, 5 in generative models and vision, 5 in interpretability, theory and robustness, and 3 in AI for engineering. The paper says at least two domain experts worked closely on building and reviewing each task.

Each task carries an average of 7.5 evaluation settings. According to the comparison table in the paper's Appendix A, the researchers reproduced an average of 11.4 competing methods per task, 6.0 of them published in 2025 or later. The agent has to produce and submit a new method that beats them. The researchers say they score generalization and transfer across several settings so that a trick tuned to one setting cannot solve a task.

## The 28.9-Point Human Baseline Rebuilds Existing Methods From Public Code

The score for the "best human method" (human SOTA) is not copied from the original papers. The researchers re-implemented the competing methods from public code, including the strongest and most recent ones, and checked that each matched its original implementation. They then ran every method through a single experimental procedure.

When a reproduced ranking disagreed with the original paper or with what experts expected, the researchers ran ablations to find the cause. They tuned each reference method's training as well as they could within the range of actions available to the agents. Settings with noisy results were repeated 3 to 10 times with paired random seeds. The human average of 28.9 on the leaderboard is the mean of these values, all re-measured in the same environment.

Because of this procedure, agents and humans are compared on the same hardware, the same data and the same scoring. Copying numbers from the original papers would mix differences in experimental setup and tuning effort into the score gap, and could set the baseline too low or too high. The researchers recorded the details of the reproduction in per-task appendices, listing the methods and settings.

## FantasticML's Log Score Draws on 5,967 Past SOTA Records

The score does not measure "how many percent better than a reference method." The paper uses two endpoints that the task and its metric define for themselves. The value with no skill at all (random level) is 0, and the reachable limit is 100. In between, the remaining distance to the limit is compressed on a log scale.

> [!callout]
> s(x) = ln((g(xs)+f) / (g(x)+f)) ÷ ln((g(xs)+f) / f)  
>
>                             g(x) is the distance that result x leaves to the limit, xs is the random-level result, and f is a floor set by run-to-run noise and evaluation sampling error.

> The researchers based this formula on the history of record-breaking. They collected 812 SOTA record series, 781 from Papers with Code and 31 from Epoch AI, covering 490 benchmarks and 5,967 records. The authors say they chose log scoring because, each time a record falls, the log of the remaining gap to the limit shrinks by a roughly constant ratio. Under this scheme, a small gain on a task that is already close to its limit counts as substantial progress.

> A "percent improvement over a reference method" score depends on which method is chosen as the reference. Pick a weak one and the same result looks like a large gain. FantasticML's formula contains no reference method, only the zero point and the limit set by the task and metric. Pebblous reads this design as putting the best human methods on the same scale as the agents, where they score 28.9, and closing off the route by which the choice of reference inflates the gap.

> The score for one setting is a weighted average of several items, multiplied by a penalty for constraint violations. A failed setting scores 0, a task score is the mean of its setting scores, and the benchmark score is the mean of the task scores. On this scale, the best human method is below 50 on 44 of the 48 tasks, and even the best agent is below 50 on 37. On most of the tasks where agents beat humans, more than half the distance to the limit remains.

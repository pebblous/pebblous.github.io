---
title: Berkeley
subtitle: Best of 12 agents, Claude Opus 5.5 beats paper authors on 58% of tasks
date: 2026-12-06
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Berkeley

_Best of 12 agents, Claude Opus 5.5 beats paper authors on 58% of tasks_

## Executive Summary

> [!callout]
> Researchers at UC Berkeley's BAIR have released FrontierCS 2, a benchmark that deletes the core contribution from the public code of 48 papers and asks AI agents to rewrite it better than the authors did. The tasks come from 13 areas of computer science, including machine learning systems, databases, cryptography and robotics. Each agent works inside the repository for five hours, and its final submission is graded on workloads it has never seen.

> In the paper's evaluation of 12 agents, Claude Opus 5.5 ranked first, passing 28 of the 48 tasks (58%). No agent passed 16 of the tasks. A pass requires beating the authors' code on every metric and every held-out workload, so a run that scores above the baseline still fails if it falls behind on a single workload. The team says it holds more than 100 private tasks separate from the public set.

> Some points need checking. The per-model pass counts in the BAIR blog post, and in the press coverage that repeats them, differ from the figures in the paper's Figure 2. The authors write that the confidence intervals on their capability index (FCI) are wide, so only agents far apart can be clearly separated. The paper does not list the 16 unsolved tasks, and the pass verdict does not account for side effects such as circuit size.

## FrontierCS 2 Deletes the Core Contribution From 48 Papers' Public Code

The paper is titled "FrontierCS 2: A Benchmark for Computer Science R&D." It was posted to arXiv on October 21, 2026, with 61 authors led by first author Qiuyang Mang of UC Berkeley. Faculty from UC Berkeley, Princeton and Stanford took part, including Ion Stoica, Joseph Gonzalez and Matei Zaharia. The BAIR blog post introducing it went up on December 2.

Each task starts from a real paper and the code repository its authors released. The team finds the code that implements the paper's contribution, deletes it, and leaves in place the rest of the code it depends on. The deleted code becomes a private human baseline. The benchmark does not use another researcher's reimplementation or a grading rubric; it uses the code the paper's authors actually published.

That choice is where FrontierCS 2 departs from earlier research benchmarks. According to the paper, PaperBench grades from-scratch reproductions of a paper against a rubric, and ResearchGym removes a paper's method from the repository but compares against published machine learning results. MLS-Bench, the closest in design, asks agents to improve one named component across 140 machine learning tasks. The authors write that none of these sets its bar by running the original authors' code. FrontierCS 2 does not stop at matching the numbers printed in a paper; it reruns the authors' code on the same workloads and checks whether the agent's code does better.

The SVG-EAR task is one example. It comes from an ECCV 2026 paper on sparse attention for video diffusion models, and the team deleted an error-aware attention class and three related routines from the repository. The agent has to fill the gap with an implementation that runs faster than the authors' code while keeping video quality.

Table 1 of the paper sets out how the benchmark differs from the original FrontierCS. The earlier version handed agents a problem statement, took back a single program and graded it once after the work was done. FrontierCS 2 hands over a working repository, takes back a patch, and returns a development score for every patch.

| Item | FrontierCS (original) | FrontierCS 2 |
| --- | --- | --- |
| Task | Problem statement | Repository with the paper's contribution deleted |
| Submission | One program | Patch |
| Bar | No known optimum | Authors' code, held-out workloads |
| Interim feedback | None | Development score per patch |
| Areas | Algorithms + 6 research areas | 13 areas of computer science |
| Metrics | Mean score | Pass rate, mean score, FCI |

Source: arXiv 2610.29932, Table 1

## FrontierCS 2 Passes Only Agents That Beat the Authors on Every Metric and Unseen Workload

An agent spends five hours submitting patches to the repository. Each time it submits one, the grader scores it on development workloads and sends the score back. The only other information that comes with it is a message counting how many development workloads cleared the per-metric bar. The authors' scores and the grader's raw output stay hidden throughout.

When time runs out, the agent picks one patch to submit. Only that patch is graded on a private set of workloads that adds unseen seeds, queries and input graphs. The paper states the pass condition as "A run passes only when the final patch beats the human reference on every metric and every held-out workload." Falling short of the authors' code on one metric or one workload is a fail.

On the KV Compaction task, that rule decided the outcome. According to the BAIR blog, Claude Opus 5.5 posted the top score on the task, and the score was above the human baseline. But it fell short of the reference's accuracy on 2 of 24 articles, so the run failed. The paper's abstract also says that many runs scoring above the baseline did not pass because they came up short on some metric or workload.

For that reason FrontierCS 2 reports results three ways: the pass rate, a mean score from 0 to 100, and a capability index, FCI, that combines per-metric pass or fail with the size of the score gap.

## FrontierCS 2 Grades in a Separate Sandbox and Keeps 100-Plus Tasks Private

The agent and the grader run in different sandboxes. The BAIR blog explains that the two are connected only by a driver, and that the agent's sandbox has no network access beyond it. The human baseline code, the private workload set and the grader all sit on the grader's side.

---
title: LoopEngine Retrains Robots on Their Own Failed Attempts
subtitle: A two-armed robot goes from 70% to 95% success on pass/fail data alone
date: 2026-12-07
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# LoopEngine Retrains Robots on Their Own Failed Attempts

_A two-armed robot goes from 70% to 95% success on pass/fail data alone_

## Executive Summary

> [!callout]
> A method called [LoopEngine](https://arxiv.org/abs/2612.06147), which retrains a deployed robot policy on the attempts that robot leaves behind, has been posted to arXiv by researchers from Tsinghua University, Nanyang Technological University and other institutions. The only signal it uses is whether each attempt succeeded or failed. Successful attempts are imitated as they are; failed attempts are compared against other attempts at the same task and made less likely. Neither human-corrected actions nor a separate model that scores how good an attempt was are required.

> The researchers ran two rounds of retraining on the bimanual AgileX PiPER and the single-arm Franka. According to the paper, the four-task average of the per-task π0.5 policies on PiPER rose from 70.0% to 95.0%, and from 33.8% to 80.0% in tests where objects were placed differently from training. On four Franka tasks the average went from 48.2% to 72.0%, higher than DAgger and Q-Planning given the same number of attempts.

> Some points need checking. Retraining used 20 attempts per task on PiPER and 60 on Franka, and PiPER evaluation ran 20 trials per task per condition, so a single outcome moves a success rate by 5 percentage points. Comparison with existing methods was done on Franka only. The Long-WAM shared policy scored 0% on the doll-nesting task both before and after retraining, and the Franka tube-insertion task stayed at 39.3% after retraining. The paper has no dedicated limitations section.

## Tsinghua and NTU Researchers Post LoopEngine to arXiv

The paper, "LoopEngine: Recursive Self-Improvement of Generalist Robot Policies from Deployment Rollouts," appeared on arXiv (2612.06147) on December 3, 2026. Bofang Jia is the first of 20 authors. Their affiliations are Tsinghua University, Nanyang Technological University, Fudan University, Beijing University of Posts and Telecommunications, the National University of Singapore and the company GigaAI. The team also opened a [GitHub repository](https://github.com/BofangJia/LoopEngine) and a [project page](https://bofangjia.github.io/LoopEngine/) with demonstration videos.

The paper deals with generalist robot policies that are already deployed. A policy here is the model that takes camera images and an instruction and outputs the robot arm's actions. While working, such a policy keeps producing records of its attempts (rollouts), some successful and some not. The authors argue that relearning only the successes just reinforces what the policy can already do, and that what it cannot yet do is recorded in its failures.

Existing methods that try to learn from failures usually train a separate model to estimate an attempt's value (a value model) or a quality score. The authors point out that such estimates are noisy and judge each attempt in isolation. LoopEngine drops the value model and builds a learning signal from failed attempts using only two values, success and failure.

## LoopEngine's Two Stages: Imitate Successes, Compare Failures Within a Group

LoopEngine runs in rounds. The policy is deployed, attempts each task several times, and every attempt is logged as a success or a failure. Those logs update the policy in two stages, and the updated policy is redeployed to collect the next round of attempts. Because the improved policy generates new records that improve it again, the paper calls the process recursive self-improvement.

### 2.1. Stage 1: Relearn Successful Attempts as Demonstrations

The first stage is self-imitation. The actions the robot actually executed in successful attempts are relearned as if they were human demonstrations. In the paper's words, the authors "use the executed actions of successful rollouts as direct supervision through self-imitation."

### 2.2. Stage 2: Compare Failed Attempts With the Rest of the Group

The second stage is relative feedback. Within a group of attempts at the same task, each attempt's outcome is compared with the others, and the policy is adjusted so that actions from failures that fall below the reference become less likely. The reference includes results from the previous round as well as the current one.

The previous round is mixed in because of groups where every outcome is the same. If every attempt in this round failed, there is no difference to compare within the group and no learning signal. The abstract states that because the comparison also includes the previous round, "it can still give feedback when all current results are identical."

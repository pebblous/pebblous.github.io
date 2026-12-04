---
title: HuGEM Humanoid Dataset: Trained Robot Ignores Which Hand to Use Half the Time
subtitle: After 33,365 demos, GR00T N1.7 did every task, half in the wrong hand order
date: 2026-12-05
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# HuGEM Humanoid Dataset: Trained Robot Ignores Which Hand to Use Half the Time

_After 33,365 demos, GR00T N1.7 did every task, half in the wrong hand order_

## Executive Summary

> [!callout]
> Five researchers from the University of Science and Technology (UST) and the Electronics and Telecommunications Research Institute (ETRI) in Korea have released HuGEM, a humanoid manipulation dataset described in an [arXiv paper](https://arxiv.org/abs/2612.05026). It holds 33,365 demonstrations, 76.5 hours in total, collected on a Unitree G1 humanoid. What sets it apart is that every demonstration carries two instructions: a goal instruction such as "put the apple in the basket," and an execution instruction that also says which hand picks the object up and whether it is passed to the other hand.

> The team used the data to fine-tune NVIDIA's GR00T N1.7 robot model in four ways. The policy trained only on execution instructions fell to a 27.5% task success rate when given goal instructions. The policy trained on both kinds (Mixed-2×) completed 100% of tasks in a test that specified hand order, but followed the requested hand order only 50% of the time. For left-hand-first instructions the rate was 16.7%. The authors attribute this to a skew in the training data, where 60.6% of demonstrations start with the right hand.

> The dataset cannot be downloaded yet. The paper says only that it will be released on a project page and on K-Humanoid Hub (k-humanoid.ai), and it names no dataset license. The experiments used one robot and one model, and the hand-order test covers 12 setups of a single task. A test condition counted as a success if any of up to three attempts succeeded.

## HuGEM from ETRI and UST: Two Instructions for Every Demo

The HuGEM paper went up on arXiv as v1 on December 3. Yeongjae Choi and Woo-han Yun share first authorship, joined by Jaeho Shin, Jaehong Kim and ByungOk Han (corresponding author). The paper lists UST and ETRI as affiliations. The name HuGEM comes from the paper's title, "Humanoid Manipulation Dataset with Paired Goal- and Execution-Level Instructions."

Instructions to a robot vary in how much detail they give. You can name only the result, as in "wipe the table," or you can say which hand picks up the cloth and where to start. The paper calls the first kind a goal-level instruction and the second an execution-level instruction. A goal instruction states what to achieve and deliberately leaves out the method. An execution instruction spells out the picking hand, any handover between hands, and the placing hand.

HuGEM attaches both to each demonstration. In the paper's Table II example for Task 1, the goal instruction is "pick up the apple and place it in the blue basket," and the execution instruction for the same demonstration is "pick up the apple on the upper right of the table using the right hand, hand the apple over to the left hand, and place the apple in the blue basket at the left using the left hand." The picking hand, the handover and the placing hand all sit in one sentence. With two instructions of different detail attached to the same motion, the team can compare within one dataset how the model's behavior changes when the instruction changes.

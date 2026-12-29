---
title: AgiBot
subtitle: Filtered hand-motion labels beat all labels on real robots, 50% to 22%
date: 2026-12-30
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# AgiBot

_Filtered hand-motion labels beat all labels on real robots, 50% to 22%_

## Executive Summary

> [!callout]
> Researchers at Chinese robot maker AgiBot (Zhiyuan Robotics, 智元机器人) have published EgoCraft, a robot model trained on more than 100,000 hours of first-person human video, and released its weights and code. Robot demonstration data is slow and expensive to gather because a person has to teleoperate the robot. Video shot by people wearing head or chest cameras while doing everyday work piles up far faster, but it carries no record of exactly how the hands moved, or only an inaccurate one. EgoCraft is about putting that video to work in robot training.

> According to the paper, the team sorted the video into five quality grades. Only clips whose hand positions transferred to robot motion with small error (56.0% of the total) were used to teach actions; the rest were used only for future-frame prediction. On four real-robot tasks, the model trained this way averaged 50% success, while a model that used every motion record regardless of grade averaged 22%. Because future-frame prediction needs no action labels, adding unlabeled video lifted success from 26% to 35%. In simulation, EgoCraft averaged 58.56% on RoboCasa365 and 87.08% on RoboCasa GR1 Tabletop.

> Some points need checking. The ablations use four tasks with 25 trials each, a small sample, and all real-robot tests ran on a single AgiBot humanoid, the G02. Adding human finger-joint information dropped success from 23.0% to 12.0%, and the authors write that the cause is still unclear. The released weights are named 4B, but Hugging Face lists them as 6B, and no explanation is given.

## 1. AgiBot Researchers Release the EgoCraft Paper, Weights and Code

The paper, "EgoCraft: A Recipe for Turning Human Experience into Robot Skills," first appeared on arXiv (2612.29351) on December 17, with a second version on December 19. It lists 23 authors. The team released the base weights, EgoCraft-4B-Base, on Hugging Face and the code on GitHub (AgibotTech/EgoCraft). The "recipe" in the title refers to the whole data-processing and training procedure for turning human experience into robot skills.

The paper targets two weaknesses of first-person (egocentric) video. First, it has no reliable action labels. How many centimeters a hand moved, and in which direction, has to be estimated from the footage, and estimates carry error. Second, a person's eye height and hands differ from a robot's camera placement and hand design. The authors describe an automated pipeline that turns raw video into three kinds of training data: how the view changes over time (visual dynamics), questions and answers about the scene (VQA), and hand motion trajectories.

EgoCraft is a VLA (vision-language-action) model, meaning it takes camera images and a spoken or written instruction and outputs robot actions. AgiBot previously released the AgiBot World robot dataset, and the Pebblous blog has covered that dataset's [tactile recordings](/blog/agibot-world-2026-tactile-contact-dataset/en/) and [failure annotations](/blog/agibot-world-failure-annotation/en/).

## 2. EgoCraft Inputs and Outputs: One-Second Chunks of 52-Dimensional Two-Arm Actions

EgoCraft takes camera images and a natural-language instruction. According to the paper, the backbone that reads both is Alibaba's vision-language model Qwen3.5-VL-4B. On top of it sits a Joint Diffusion Transformer of about 300 million parameters that generates actions and future-frame representations together. The target representations for future frames come from Meta's image encoder DINOv3-ViT-S, which stays frozen during training.

The output is an action in a 52-dimensional unified action space. Each arm gets a 3D wrist translation, a 3D rotation and a 20-dimensional end-effector command, and two arms make 52. The model predicts 30 steps, one second of motion, at once. The authors say that because human hands, robot hands and robot grippers are all written into this one space, hand motion estimated from human video and robot demonstrations can be mixed in the same format.

*▲ One backbone takes camera images and an instruction and produces action and a future-frame representation together. The future-frame target comes from a frozen DINOv3-ViT-S used only during training — original Pebblous diagram | Source: [arXiv 2612.29351](https://arxiv.org/abs/2612.29351)*

| Component | Role | Size |
| --- | --- | --- |
| Qwen3.5-VL-4B | Vision-language backbone that reads images and the instruction | About 4B parameters |
| Joint Diffusion Transformer | Generates action chunks and future-frame representations together | About 300M parameters |
| DINOv3-ViT-S | Produces target representations for future frames (frozen) | Not trained |
| Output | Two-arm wrist translation and rotation plus end-effector commands | 52 dimensions, 30 steps (1 second) |

▲ EgoCraft's components | Source: [arXiv 2612.29351](https://arxiv.org/abs/2612.29351), main text

The released weights are named EgoCraft-4B-Base, but the weight-file metadata on Hugging Face says 6B. The 4B backbone plus the roughly 300-million-parameter action generator does not reach 6B. Neither the model card nor the paper explains the gap.

## 3. EgoCraft Training Data: 100,000 Hours of Human Video in Five Quality Grades

According to the paper, the pretraining data has four parts: first-person human video, real-robot demonstrations, simulation data and scene question answering (VQA). The abstract says the human video alone exceeds 100,000 hours. There are 33,175,653 VQA pairs: about 25.88 million on scene understanding, about 4.87 million on locating objects, and about 2.42 million on hand position and motion.

The team split the human video into five grades, L1 through L5. The criterion is the error when hand motion estimated from the video is transferred to robot motion (retargeting). L1 and L2 are clips with a median retargeting error under 30 mm, and both their actions and their future frames serve as training signals. L3 through L5 are used only for future-frame prediction; their action labels are not used. Clips that fail processing are discarded.

*▲ First-person human video is split into five grades (L1–L5) by retargeting error; only low-error clips serve as action labels, and the rest feed future-frame prediction only — original Pebblous diagram | Source: [arXiv 2612.29351](https://arxiv.org/abs/2612.29351)*

| Grade | Share | Training signal used |
| --- | --- | --- |
| L1 | 22.53% | Actions + future frames (56.0% combined) |
| L2 | 33.47% |  |
| L3 | 28.21% | Future frames only (42.9% combined) |
| L4 | 11.62% |  |
| L5 | 3.09% |  |
| Processing failed | 1.08% | Discarded |

▲ Share and use of EgoCraft's first-person human video by quality grade | L1 and L2 have a median retargeting error under 30 mm | Source: [arXiv 2612.29351](https://arxiv.org/abs/2612.29351)

How human video and robot data were mixed also changed the results. According to the paper, a model pretrained on both at the same time reached 49% success, while one that learned human video first and robot data afterward reached 29%. In post-training on a pick-and-place task, robot data alone gave 44%, a 1:1 mix of human and robot data gave 84%, and raising the human share to five times the robot data gave 36%. More human video did not keep making things better.

The paper says fine-tuning for the simulator tests used 24,000 demonstrations for RoboCasa GR1 Tabletop and 32,043 for RoboCasa365.

## 4. EgoCraft Label Quality Test: Filtered Labels 50%, All Labels 22%

The team trained two models on the same video. One used only the motion records from L1 and L2 clips as action labels; the other used every trajectory as an action label regardless of grade. Across four real-robot tasks with the SP-90D gripper, 25 trials each, the filtered model averaged 50% success and the unfiltered model 22%. The widest gap was on putting bread into a toaster, 12% versus 64%.

The paper reads this as showing that more action labels do not by themselves produce better manipulation. Its explanation is that trajectories with large retargeting error give targets that disagree with what the robot should actually do, and mixing those targets in disrupts learning. The high-error clips are not thrown away but redirected to future-frame prediction.

The team also tested how much of the hand to supervise. On four tasks with the 20-degree-of-freedom WUJI Gen 1 robot hand, a model using only wrist positions as action labels averaged 23.0%, while one that added human finger joints (the MANO hand model) averaged 12.0%. The authors name fingers being hidden from the camera and the structural gap between human and robot hands as possible causes, but say the exact cause is still unclear.

| Experiment | Condition | Average success |
| --- | --- | --- |
| Action label quality (SP-90D, 4 tasks × 25 trials) | L1–L2 labels only | 50% |
| Every trajectory as a label | 22% |  |
| Hand representation (WUJI hand, 4 tasks) | Wrist only | 23.0% |
| Wrist + finger joints (MANO) | 12.0% |  |
| Pretraining order | Human and robot together | 49% |
| Human first, robot later | 29% |  |

▲ EgoCraft data-mix ablations | Source: [arXiv 2612.29351](https://arxiv.org/abs/2612.29351)

Pebblous reads the 50%-versus-22% result as a measured case of label accuracy mattering before label volume. The team's criterion was a single number, a 30 mm retargeting error, and by that rule about 44% of the candidate action labels were left out of action training. A team building training data can make the same kind of selection on its own data if it records the error of each label.

## 5. EgoCraft Future-Frame Prediction Lifts Success From 26% to 35% With Unlabeled Video

Future-frame prediction is a training objective that asks the model to guess, from the current view and the instruction, what the scene will look like a moment later. The answer is contained in the video itself, so video without motion records can be used. The team tested four combinations, 25 trials per task, in an environment whose visual distribution differed from training.

According to the paper, the model trained on actions alone reached 26%. Adding future-frame prediction only in post-training dropped it to 15%. Training actions and future frames together from pretraining on the same labeled data gave 25%, about the same as actions alone. Adding unlabeled video on top of that gave 35%, and the task progress score the paper also reports rose from 55.2% to 63.1%.

The authors credit the gain mainly to the unlabeled video, since adding future-frame prediction to the same data (25%) left success nearly unchanged. In the paper's account, future-frame prediction did less to raise performance on its own than to open a way for video that lacks action labels, and would otherwise be discarded, to enter training.

The previous model article in the Physical AI series, [VTA Robot Model Plans in Video, Succeeds on 81% of New Real-World Tasks](/blog/vta-visual-thought-action-robot-model/en/), covered a system that uses plan videos drawn by a video generation model to control a robot. EgoCraft does not draw future frames; it predicts only their representations, and it uses video to enlarge the training data, not to plan during execution.

## 6. EgoCraft Scores 58.56% on RoboCasa365 and Beats π0.5 on AgiBot's G02 Robot

### 6.1. Simulator Tests

RoboCasa is a simulator benchmark that tests robot tasks in virtual kitchens. According to the paper, EgoCraft averaged 58.56% on RoboCasa365, which has 50 tasks. On RoboCasa GR1 Tabletop, which tests tabletop tasks with a humanoid upper body, it reached 87.08%: 78.67% on tasks with articulated objects such as drawers and doors, and 89.89% on tasks that move objects into place. Both headline numbers in the abstract are these simulator scores.

### 6.2. Real-Robot Tests

Real-robot tests used AgiBot's G02 humanoid, fitted with either the SP-90D gripper or the 20-degree-of-freedom WUJI robot hand. The first test was zero-shot, with no extra training: 100 tasks, five trials each. The paper says that scaling pretraining data from 30,000 to 100,000 hours raised average success from 35.4% to 41.0%, and the number of tasks solved at least once from 57 to 66.

A few-shot test, with 50 to 100 demonstrations of extra training per task, compared EgoCraft against other public models. With 100 demonstrations, gripper manipulation success was 76.0% for EgoCraft, 42.0% for π0.5, 38% for OpenWAM and about 3% for LDA. On robot-hand manipulation, EgoCraft reached 71.3% and π0.5 31.3%. On long multi-stage tasks, EgoCraft cleared an average of 6.1 stages in a row against 1.5 for π0.5, and completed the whole task in 12 of 40 runs (30%) against 2 of 40 (5%).

| Real-robot test (AgiBot G02) | EgoCraft | π0.5 |
| --- | --- | --- |
| Gripper manipulation, 100 demos | 76.0% | 42.0% |
| Robot-hand (WUJI) manipulation | 71.3% | 31.3% |
| Long tasks, consecutive stages cleared | 6.1 | 1.5 |
| Long tasks, full completion | 30% (12/40) | 5% (2/40) |

▲ EgoCraft and π0.5 in few-shot real-robot tests | OpenWAM 38% and LDA about 3% on gripper manipulation | Source: [arXiv 2612.29351](https://arxiv.org/abs/2612.29351)

Every real-robot test ran on a single humanoid model made by AgiBot itself. The paper does not show whether the results hold on other companies' arms or hands. Pebblous could not confirm, from the paper's tables, the zero-shot success rates at the intermediate data scales of 50,000 and 75,000 hours.

## 7. How Far Can Human Video Stand In for Robot Data? EgoCraft's Open Question

EgoCraft's experiments point toward human video not replacing robot data outright. In post-training, a 1:1 mix of human and robot data scored highest at 84%, and raising the human share fivefold gave 36%, below the 44% from robot data alone. In pretraining, too, mixing the two together (49%) beat learning them in sequence (29%). These ratio experiments come from a subset of tasks such as pick-and-place, though, and the paper does not show whether 1:1 holds for other tasks or other robots.

The ablation samples are also small. With 25 trials per task, a single task's success rate moves in steps of 4 percentage points, and each figure is an average over four tasks. The 50%-versus-22% gap is large enough that its direction is clear, but close comparisons such as 26%, 25% and 35% could reorder with different tasks. The authors themselves write that they could not identify why adding finger-joint information hurt performance.

Pebblous sees two data-quality numbers in this paper. One is that 42.9% of the human video was not good enough to use as action labels. The other is that forcing that video in as action labels cut success to less than half. For teams collecting human video at scale, a per-label error record may prove a more useful asset than raw hours of footage. Redirecting high-error clips to a different training objective, instead of discarding them, is possible only when data is managed by grade.

The 100,000-hour scale is not unique to EgoCraft. The [HWM-0 Technical Report](https://arxiv.org/abs/2612.24933) (2612.24933, 30 authors), posted to arXiv two days earlier on December 15, also presents a unified world model trained on more than 100,000 hours of human, robot and simulated experience. The HWM-0 abstract does not break those hours down by source. Pebblous's view is that, set side by side, whether a paper discloses the quality grades behind its hours separates the two more than the hour counts do.

[VTA](/blog/vta-visual-thought-action-robot-model/en/), covered earlier in the model strand of the Physical AI series, adapted to its target robot with about 20 hours of real-robot demonstrations. EgoCraft comes from the opposite side, training on more than 100,000 hours of human video gathered outside the robot. Read together, the two articles compare two routes to needing less robot data.

<!-- stat-card -->
**Editor's Note** — The model components, data-mix ratios, ablations and simulator and real-robot figures were checked against the second version of arXiv paper 2612.29351 and the project page. The 6B figure was checked in the weight metadata on the Hugging Face model card. The figure of about 44% of candidate action labels left out of action training is Pebblous's own sum of the L3–L5 and processing-failure shares. We did not download or run the code or weights, or reproduce any of the tests.

This article is part of the [Physical AI series](/series/physical-ai/en/). The other articles in the series are collected on the series hub.

## References

### Academic

- 1.Huang, Y., Zhong, L., Zhao, Y., et al. (2026). "[EgoCraft: A Recipe for Turning Human Experience into Robot Skills](https://arxiv.org/abs/2612.29351)." arXiv:2612.29351, v2. Source for the model components, data mix, ablations and test figures.
- 2.Wang, X., Chen, X., Sun, Z., Ding, T., et al. (2026). "[HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling](https://arxiv.org/abs/2612.24933)." arXiv:2612.24933. Used for the training-scale comparison.

### Official Sources

- 3.agibot-world. (2026). "[EgoCraft-4B-Base](https://huggingface.co/agibot-world/EgoCraft-4B-Base)." Hugging Face model card. Used to check the released weights and the 6B label.
- 4.EgoCraft authors. (2026). "[EgoCraft](https://egocraft-research.github.io)." Project page.
- 5.AgibotTech. (2026). "[AgibotTech/EgoCraft](https://github.com/AgibotTech/EgoCraft)." GitHub code repository.

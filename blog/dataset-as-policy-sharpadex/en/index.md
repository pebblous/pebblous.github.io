---
title: Dataset as Policy Stitches Robot Hand Demo Snippets to 80% Success
subtitle: An AI agent reuses SharpaDex demo clips; a model trained on them fails
date: 2026-12-15
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Dataset as Policy Stitches Robot Hand Demo Snippets to 80% Success

_An AI agent reuses SharpaDex demo clips; a model trained on them fails_

## Executive Summary

> [!callout]
> A new paper reports an 80% success rate on real robot tasks by cutting robot-hand teleoperation data into small pieces and stitching them back together, with no retraining. In ["Dataset as Policy"](https://arxiv.org/abs/2612.14378), posted to arXiv on December 9, researchers from Sharpa Robotics and Nanyang Technological University (NTU) in Singapore split the 28,993 demonstrations in the company's public dataset [SharpaDex v1.0](https://huggingface.co/datasets/Sharpa-Robotics/SharpaDex-v1.0) wherever fingertip force rises or falls. That produced 56,904 grasp, 99,320 manipulation and 55,423 release "contact snippets." For each new task, a coding agent picks snippets and wires them into a robot program.

> Across five real-robot tests run 50 times in total, the method succeeded 40 times. π0.5, a robot foundation model fine-tuned on all 59 SharpaDex tasks, never succeeded. The same coding agent without snippets succeeded 9 times. The authors point out that the snippet-free agent failed every attempt at bottle-cap opening, where fingers twist an object, and at an eight-step saltwater task, and argue that finger contact motions have to come from demonstrations. The dataset itself, with two 22-degree-of-freedom hands, 10 fingertip tactile sensors and four cameras synchronized at 30 FPS, is public under CC BY-NC 4.0.

> Some points need checking. Each task was tried 10 times, 50 trials in all, and the paper is a preprint that has not been peer reviewed. It has no separate limitations section and gives no figure for how long the robot stands idle while the agent reasons. The narrow-necked glass bottle opened in only 4 of 10 tries. Settings for the fine-tuned π0.5, such as the number of training steps, are not reported either, so the paper alone cannot say whether the 0% reflects the model approach or the training setup. The coding agent was Claude Opus 5.5.

## The Dataset as Policy Paper Reports 80% Real-Robot Success With SharpaDex

The paper "Dataset as Policy: Generalizing Dexterity through Agentic Composition" went up as v1 in arXiv's robotics category (cs.RO) on December 9, 2026. Its eight authors are Jingliang Li, Daoyuan Zhu, Jindou Jia, Jiahua Dong, Tuo An, Yuxuan Hu, Yuman Gao and Jianfei Yang, from Sharpa Robotics and NTU. Dataset as Policy (DaP) names the approach: the dataset is not only training material but is drawn on directly, as if it were the robot's policy.

The abstract describes DaP as a method in which "a coding agent adapts and composes contact motions from human demonstrations into programs for new tasks." In the introduction's framing, the teleoperation dataset supplies contact motions and the agent assembles them into task programs. The source material, SharpaDex v1.0, is a dataset Sharpa Robotics released separately on Hugging Face.

The robot is Sharpa Robotics' Sharpa North: two 7-degree-of-freedom arms and a 7-degree-of-freedom torso carrying two 22-degree-of-freedom SharpaWave hands. Each fingertip has a vision-based tactile sensor that records six-axis force and torque at the contact point at 30Hz. People teleoperated this robot to collect demonstrations, and that record is SharpaDex.

![Two 22-DoF SharpaWave robot hands gripping a bottle to unscrew its cap](https://arxiv.org/html/2612.14378v1/figures/fig3/A_b1_pinch.jpg)
*▲ The two SharpaWave hands gripping a bottle cap (part of Figure 3A) | Source: [Li et al., arXiv:2612.14378](https://arxiv.org/abs/2612.14378)*

## SharpaDex v1.0 Spec Sheet: 300 Hours, 59 Tasks, 10 Fingertip Sensors

According to its dataset card, SharpaDex v1.0 holds about 300.0 hours, 32,396,172 frames and 28,993 episodes. It covers 59 manipulation tasks collected over 495 collection sessions ("seasons"). Every episode carries a language annotation giving the task, instruction, scene and whether it succeeded, and a temporal annotation that splits episodes into 224,087 subtask segments covers 89.3% of all frames. The specifications confirmed in the paper and the dataset card are below.

| Item | Details |
| --- | --- |
| Robot | Sharpa North · two 7-DoF arms + two 22-DoF SharpaWave hands + 7-DoF torso · joint state and action each 65-dimensional (the 7 torso dimensions are always 0 in the record) |
| Sensors | 4 RGB cameras (head left/right, wrist left/right, 480×480 each) · 2 tactile image streams (deformation map and raw) · six-axis force/torque at 10 fingertips (60 dimensions) · joint torque · tool center point (TCP) pose |
| Time sync | All tactile channels aligned with video, joint state and action at 30 FPS · left and right head cameras may have different capture timestamps (stated on the card) · TCP records log a per-season reference time in info.json |
| Sampling rate | 30 FPS (shared by video, tactile and joints) |
| Labels | Language annotation on every episode (task, instruction, scene, success) · 224,087 subtask segments (45 skill labels, 89.3% of all frames) |
| Tasks | 59 manipulation tasks · 495 collection seasons |
| Scale | About 300 hours · 28,993 episodes · 32,396,172 frames · 7.69TB of files |
| Format | Both LeRobot v3.0 and v2.1 · frames in Parquet, video as silent MP4 · separate camera calibration package (2.89GB) |
| License | CC BY-NC 4.0 (non-commercial use only) |
| Policies and models using it | Source of DaP's contact snippets · baseline π0.5 fine-tuned on all 59 tasks · π0.5 fine-tuned again on 50 DaP execution records (Section 6) |

▲ SharpaDex v1.0 specifications. | Source: [Hugging Face dataset card](https://huggingface.co/datasets/Sharpa-Robotics/SharpaDex-v1.0) · [arXiv:2612.14378](https://arxiv.org/abs/2612.14378)

The dataset card lists intended uses as research on imitation learning, visuomotor control, vision-language-action (VLA) models, visuo-tactile learning and hierarchical policy learning. Because the license is non-commercial, a company that wants to train products on it needs separate permission. The card's viewer shows 185,855 rows, and the card does not explain why that figure differs from the frame count.

## SharpaDex Demos Cut Into 211,647 Grasp, Manipulation and Release Snippets

The authors cut demonstrations by the force on the fingertips. A snippet starts when normal fingertip force rises above 1N (newton) and ends when it drops below. Applied to SharpaDex, this yielded 56,904 grasp snippets, 99,320 manipulation snippets and 55,423 release snippets, 211,647 in all. Each snippet stores the finger joint motion and the fingertip force record, along with the type of object held and the size of the part being gripped.

The reaching motion toward an object is left out. The paper's reason is that the approach path depends on where the object sits, so approaches are planned fresh at execution time. What remains in the snippets is only motion while the fingers touch the object.

The snippets are linked in a directed graph. Two snippets for the same hand connect when the hand state at the end of the first matches the hand state at the start of the second. The paper's criterion is that both hands are empty or holding the same type of object. Which fingers are in contact does not have to match.

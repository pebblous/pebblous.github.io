---
title: OpenLAM Robot Model Learns From 22,000 Hours of Unlabeled Video
subtitle: Longer training shrinks the size gap on a video benchmark, but on a real robot arm the largest 14B model still leads at 78.75%
date: 2027-01-03
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# OpenLAM Robot Model Learns From 22,000 Hours of Unlabeled Video

_Longer training shrinks the size gap on a video benchmark, but on a real robot arm the largest 14B model still leads at 78.75%_

## Executive Summary

> [!callout]
> Robotics company Primotion and 27 researchers from Chinese universities and institutes have published a paper on OpenLAM, a robot action model, and released its training and evaluation code. Robot demonstration data normally needs action labels that record how the arm moved, and those labels are expensive because a person has to teleoperate the robot to collect them. OpenLAM instead extracts the motion between two frames of unlabeled video as a vector, then feeds that vector into the training of other robot policies and video generation models. The team trained four sizes, from 1 billion (1B) to 14 billion (14B) parameters, on 21,968 hours of human first-person video, robot demonstrations and simulation footage.

> The paper's central experiment varies model size and training length together. Early in training (10,000 updates), bigger models scored better on every test. At 50,000 updates, one full pass over the data, the 1B–14B accuracy gap on LARYBench, an offline test that infers actions from video, fell from 6.07 to 0.84 percentage points, and first place split between 3B and 7B depending on the metric. When the same encoders were used to train a policy for the YAM real robot arm, the gap went the other way: 14B reached 78.75%, 11.25 points ahead of 1B (67.5%). The authors write that offline metrics may not fully capture the benefit of scale for robot control.

> Some points need checking. The real robot arm test ran four tasks at 20 trials each, 80 trials in total, so one success moves the average by 1.25 points. The 50,000-update mark is a single pass over the data, and the paper shows no trend beyond it. The repository README introduces all four sizes but does not say whether every set of weights can be downloaded, or whether the processed training data and a license have been released.

## 1. Primotion Team Releases the OpenLAM Paper With Training and Evaluation Code

The paper "OpenLAM: A Latent Action Foundation Model for World Modeling and Robot Control" first appeared on arXiv (2612.49308) on December 30, 2026. It has 27 authors. Robotics company Primotion led the work, joined by more than ten Chinese universities and institutes, including Zhejiang University, the Institute of Automation of the Chinese Academy of Sciences, Fudan University and Harbin Institute of Technology.

The code lives in the GitHub repository primotion-ai/OpenLAM. According to the README, the team released OpenLAM's pretraining code, evaluation code for the offline benchmark LARYBench, and training code for the Wan2.2 video generation model. They also posted the glue code that attaches OpenLAM to the action prediction model OpenWAM, the robot policy π0.5 and a robot hand policy.

LAM stands for Latent Action Model. A latent action is a motion representation the model builds by itself from the frames before and after a movement, in place of joint angles or motor commands written down by a person. Because any video of a human hand or a robot arm yields the same kind of motion representation, video without action labels can also become robot training data.

## 2. OpenLAM Turns Two Frames Into Seven 1,024-Dimensional Vectors

OpenLAM takes two frames from the same video, shot by the same camera. The frames sit about 0.4 seconds apart: four frames apart in 10 fps video, twelve apart in 30 fps video. The paper states that even for datasets with recorded robot commands, pretraining ignored those records and used images alone.

The architecture is an encoder–decoder pair. The encoder extracts a continuous latent action from the two frames, and the decoder redraws the second frame from only the first frame and that latent action. The better the second frame is reconstructed, the better the latent action is taken to capture the motion between the two scenes, and this reconstruction error alone trains both parts together. According to the README, each scene transition comes out as seven 1,024-dimensional vectors.

*▲ A latent action is extracted from two frames and trained on the error of reconstructing the second frame. Once trained, the encoder serves as a source of training signal for other models. Original Pebblous diagram | Sources: [arXiv 2612.49308](https://arxiv.org/abs/2612.49308), [GitHub README](https://github.com/primotion-ai/OpenLAM)*

OpenLAM is not itself a policy that moves a robot arm. After training, the encoder is frozen and used in two ways. One is to annotate entire videos with latent actions in advance and feed them as conditioning for training the Wan2.2 video generation model. The other is as an auxiliary training signal: when a robot policy (OpenWAM, π0.5 or the robot hand policy) is trained, it also predicts the latent action alongside the real action. The paper describes OpenLAM as a shared encoder that many models can draw on.

## 3. OpenLAM's 21,968 Hours of Training Data, Mostly Human First-Person Video

According to Table 1 of the paper, the pretraining data comes from 11 sources and totals 21,968.19 hours, or 72 million frame pairs. Human first-person video is the largest share at 60.85%, followed by real robot demonstrations at 21.13%, simulation at 15.46%, and interaction video of people operating virtual environments at 2.56%. The paper notes that when one recording was filmed by several cameras, its duration was counted only once.

The sources differ widely in size. The largest human video set, EgoScale, accounts for 30.62% of the total on its own; together with the ABC-YAM robot demonstrations (17.77%) and the InternData-A1 simulation set (15.40%), three sources make up 63.8%. At the other end, HOT3D (1.83 hours) and ManiSkill (0.75 hours) each come to less than 0.01%.

The shares in the table below follow the paper's Table 1 and are divided by frame-pair count, not by recording time. Each source yields a different number of frame pairs per hour, so the two bases give slightly different figures. Dividing by the table's hours column instead, Pebblous gets 64.1% for human first-person video, 19.4% for real robot demonstrations, 14.2% for simulation and 2.4% for interaction video. On either basis, human video outweighs robot demonstrations by roughly three to one.

| Domain | Source | Hours | Share |
| --- | --- | --- | --- |
| Human first-person video (60.85%) | EgoScale | 6,186.29 | 30.62% |
| EgoStandard | 4,065.91 | 15.71% |  |
| Human1M | 3,822.13 | 14.50% |  |
| HOT3D | 1.83 | 0.008% |  |
| Real robot demonstrations (21.13%) | ABC-YAM | 3,587.92 | 17.77% |
| DROID | 626.54 | 3.11% |  |
| TREX | 50.49 | 0.25% |  |
| Simulation (15.46%) | InternData-A1 | 3,097.03 | 15.40% |
| DexJoCo-X | 12.81 | 0.06% |  |
| ManiSkill | 0.75 | 0.004% |  |
| Interaction video (2.56%) | ABot World Explorer | 516.50 | 2.56% |
| Total (72 million frame pairs) | 21,968.19 | 100% |  |

▲ OpenLAM pretraining data by source (hours). Shares are by frame pairs | Source: [arXiv 2612.49308](https://arxiv.org/abs/2612.49308) Table 1

The README points to these 11 sources, but its pretraining instructions ask users to prepare the frame pairs and the data mixing ratios themselves. Pebblous found no statement in the README that the processed bundle of 72 million frame pairs has been released.

## 4. LARYBench Scaling Study: 1B–14B Gap Narrows to 0.84 Points After One Pass

The researchers trained four models, 1B, 3B, 7B and 14B, on the same data with the same latent dimension and evaluated them at two checkpoints: 10,000 updates (14.4 million frame pairs processed) and 50,000 updates (72 million, one pass over the data). Evaluation has two branches: LARYBench, an offline benchmark that infers actions from video, and a real robot arm test. LARYBench measures, across six tasks, how accurately real robot action values can be recovered from the latent action (mean squared error, MSE) and how well it classifies types of human action (Top-1 accuracy).

At 10,000 updates, larger models did better on all six tasks. Average MSE dropped from 0.3966 for 1B to 0.3223 for 14B, and average Top-1 accuracy rose from 58.44% to 64.50%. The ranking by size matched the ranking by score exactly.

At 50,000 updates, all four models improved, but 1B improved the most. According to the paper, the 1B–14B gap shrank from 0.0743 to 0.0188 in MSE and from 6.07 to 0.84 points in Top-1. The lowest MSE belonged to 3B (0.3131) and the highest Top-1 to 7B (66.66%); 14B was first on neither metric. Task by task, even 14B got worse than at 10,000 updates on RoboCOIN and AgiBot-Beta. The paper writes that at 50,000 updates, only CALVIN and human action classification kept improving in step with size.

On these results alone, one would conclude that a small model trained longer catches up with a large one. The researchers tested that reading again by attaching the same eight encoders (four sizes × two checkpoints) to a real robot.

## 5. YAM Robot Arm Test: 14B Pulls Ahead at 78.75% After One Pass

The real-robot test used the YAM robot arm. The researchers trained the robot policy π0.5 with each of the eight encoders as an auxiliary training signal, then ran four tasks (inserting a test tube, inserting a plug, folding a box and capping a pen) at 20 trials per task.

π0.5 is a vision-language-action (VLA) policy that takes camera images and a language instruction and outputs robot actions. In this test, OpenLAM does not sit inside the policy or move the arm. It only provides an auxiliary target: while the policy learns the real actions, it is also asked to predict the latent action of the same scene. The researchers kept the policy and tasks fixed and swapped only the encoder that produces this auxiliary target, eight times over.

At 10,000 updates, average success rates followed size: 1B 47.5%, 3B 50.0%, 7B 51.25%, 14B 53.75%. At 50,000 updates they were 1B 67.5%, 3B 62.5%, 7B 63.75% and 14B 78.75%. 1B overtook 3B and 7B, while 14B kept the top spot and widened its lead. The gap between 1B and 14B went from 6.25 to 11.25 points.

| Measure | Checkpoint | 1B | 3B | 7B | 14B |
| --- | --- | --- | --- | --- | --- |
| YAM real-robot average success rate | 10k updates | 47.5% | 50.0% | 51.25% | 53.75% |
| 50k updates | 67.5% | 62.5% | 63.75% | 78.75% |  |
| LARYBench 1B–14B gap | 10k updates | MSE 0.0743 · Top-1 6.07 pts |  |  |  |
| 50k updates | MSE 0.0188 · Top-1 0.84 pts |  |  |  |  |
| LARYBench leader by metric | 50k updates | Lowest MSE 3B (0.3131) · Highest Top-1 7B (66.66%) |  |  |  |

▲ OpenLAM results by model size and training length. YAM real-robot test is 4 tasks × 20 trials | Source: [arXiv 2612.49308](https://arxiv.org/abs/2612.49308) §5.2.2

*▲ Same 1B–14B comparison: the LARYBench Top-1 gap narrows while the YAM real-robot success gap widens. Original Pebblous diagram | Source: [arXiv 2612.49308](https://arxiv.org/abs/2612.49308) §5.2.2*

14B's advantage is concentrated in two tasks. At 50,000 updates, test tube insertion scored 60% for 1B and 80% for 14B, and pen capping 30% and 50%. The paper explicitly contrasts the narrowing gap on offline metrics with the widening gap in real-robot success, and writes that offline action prediction metrics may not fully capture the benefit of scale for robot control. The researchers chose the 14B, 50,000-update model as the frozen encoder for all later experiments.

The answer depends on which test is used. Judged only by the offline test that infers actions from video, training a small model for longer looks like the economical choice. Judged by whether the robot actually inserts the test tube, the largest model leads. The mid-sized 3B and 7B models scored below even 1B on the real robot.

## 6. Tests With OpenLAM Attached: Wuji Robot Hand Rises From 40% to 60%

With the 14B encoder frozen, the researchers attached it to three kinds of model. Feeding latent actions as conditioning into the Wan2.2 video generation model raised the PSNR image quality score on RT-1 robot video to 19.40 dB, above the previous best of 18.78 dB, and on nuScenes driving video to 21.00 dB, above the previous 16.13 dB. Camera rotation error fell from 2.205° to 1.580°, and translation error from 0.521 to 0.353.

In simulated robot tests the gains are small. The action prediction model OpenWAM with OpenLAM added averaged 99.4% on LIBERO (40 tasks), 0.1 points above the team's own baseline OpenWAM-α (99.3%). On LIBERO-Plus, which perturbs lighting, camera position and other conditions, it scored 71.0%, 1.8 points above its own baseline (69.2%), but below the top vision-language-action models in the paper's table, Qwen-RobotManip (89.0%) and ACoT-VLA (86.6%). On DexJoCo-X, a robot hand simulation, it averaged 71.67% across seven hand models, 0.72 points above OpenWAM alone (70.95%).

The second real-robot test used the Wuji robot hand. Across four tasks (flipping a tube back, inserting a plug, hanging a mug and packing milk tea), average success was 40% for OpenWAM alone and 60% with OpenLAM added.

| Test | Type | Baseline | + OpenLAM |
| --- | --- | --- | --- |
| RT-1 video generation (PSNR) | Video | 18.78 dB (previous best) | 19.40 dB |
| nuScenes video generation (PSNR) | Video | 16.13 dB (previous best) | 21.00 dB |
| LIBERO | Simulation | 99.3% | 99.4% |
| LIBERO-Plus | Simulation | 69.2% | 71.0% |
| DexJoCo-X (average of 7 hands) | Simulation | 70.95% | 71.67% |
| Wuji robot hand, 4 tasks | Real robot | 40% | 60% |

▲ Tests with the 14B encoder attached. Baselines are the previous best for video generation and the team's own OpenWAM-family models for robot tests | Source: [arXiv 2612.49308](https://arxiv.org/abs/2612.49308) §5.3, §5.4, §5.6

Most of the robot comparisons are against the researchers' own baselines. The 0.1 to 0.7 point differences on LIBERO and DexJoCo-X are small, and on LIBERO-Plus, the one test that compares against the field's top models, OpenLAM ranks behind. Pebblous could not confirm how many trials per task the real Wuji test used.

## 7. The Question OpenLAM Leaves Open: Model Size or Training Data?

The real robot arm sample is small. Four tasks at 20 trials each make 80 trials, so one success is 1.25 points. By Pebblous's count, at 50,000 updates the 5-point lead of 1B over 3B is a difference of four successes, and the 11.25-point lead of 14B over 1B is nine. The direction of 14B's advantage is fairly clear, but the order among 1B, 3B and 7B could change with different tasks or more trials.

"Longer training" also covers a narrow range. The 50,000-update mark is one pass over the data, and the comparison has only two points, 10,000 and 50,000 updates. The paper does not show whether the LARYBench gap would shrink further, or the real-robot gap widen further, with several passes over the data or with more data. The real-robot size comparison used a single robot, the YAM arm, and a single policy, π0.5.

Pebblous sees a data problem in the paper's scaling experiment. Had training been stopped, or model size chosen, on the strength of the video prediction metric alone, the 14B model that did best on the real robot would not have been picked. For teams piling up large amounts of unlabeled video, the test used to choose the resulting model changes the outcome as much as the hours of data do. How much the human video, over 60% of the data on either basis, contributed to 14B's real-robot lead also cannot be known, because the paper has no per-source ablation.

An earlier article in the model track of the Physical AI series, [ScaleVLA: Does a Bigger Robot Brain Need Fewer Demo Videos?](/blog/scalevla-backbone-scaling/en/), asked whether a bigger model can get by with fewer demonstrations. OpenLAM tests the other side of the same scale: whether training longer on the data erodes the benefit of a bigger model. The answer depended on the test. The previous article, [AgiBot's EgoCraft Robot Model Learns From 100,000 Hours of Human Video](/blog/egocraft-agibot-human-video-robot-model/en/), also brought human first-person video into robot training. EgoCraft graded the video by quality to check how accurate its action labels were, while OpenLAM uses no labels at all.

<!-- stat-card -->
**Editor's Note** — The model architecture, data composition, scaling experiment and downstream test figures were checked against the text and tables of the first version of arXiv paper 2612.49308. The output vector count (seven 1,024-dimensional vectors) and the scope of the release were checked against the GitHub README. Pebblous calculated the differences in success counts among 1B, 3B and 14B from the 80 trials, and the hour-based data shares from the hours column of Table 1. We did not download or run the code or weights, and did not reproduce any test.

Other articles in the [Physical AI series](/series/physical-ai/en/) are collected on the series hub.

## References

### Academic

- 1.OpenLAM team (Primotion et al.). (2026). "[OpenLAM: A Latent Action Foundation Model for World Modeling and Robot Control](https://arxiv.org/abs/2612.49308)." arXiv:2612.49308, v1. Source of the model architecture, data composition, scaling experiment and downstream test figures.

### Official Resources

- 2.primotion-ai. (2026). "[primotion-ai/OpenLAM](https://github.com/primotion-ai/OpenLAM)." GitHub code repository. Used to check the scope of the release and the output format.
- 3.OpenLAM team. (2026). "[OpenLAM](https://primotion-ai.github.io/OpenLAM/)." Project page.

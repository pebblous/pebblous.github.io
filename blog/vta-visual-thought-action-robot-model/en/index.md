---
title: VTA Robot Model Plans in Video, Succeeds on 81% of New Real-World Tasks
subtitle: Tuned on 20 hours of robot demos, it works 36x faster than GPT-6 Astra
date: 2026-12-27
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# VTA Robot Model Plans in Video, Succeeds on 81% of New Real-World Tasks

_Tuned on 20 hours of robot demos, it works 36x faster than GPT-6 Astra_

## Executive Summary

> [!callout]
> ByteDance Seed and researchers from three Chinese universities have published VTA (Visual Thought Action), a robot model that uses a video generation model as its planner. For each step of a task, the video model draws a short clip of how the motion should go. An inverse dynamics model compresses that clip into a compact action memory, and a vision-language-action (VLA) model reads the memory to move the robot arm several times a second.

> According to the paper, VTA adapted to its target robot with about 20 hours of real-robot demonstrations and then averaged 81% success on five real-world tasks it had never seen in training, with no per-task fine-tuning. The general-purpose model GPT-6 Astra, controlling the robot directly step by step, reached 84% but needed about 15 minutes per task. VTA took about 25 seconds, roughly 36 times faster.

> Some points need care. GPT-6 Astra's 84% comes from 5 trials per task, while VTA ran 20. The learned robot policy π0.5 finished tasks in about 15 seconds, faster than VTA, but succeeded only 14% of the time. The authors report that VTA never completed the Pour task, even after reinforcement learning, and list as a limit that video carries no information about contact force or friction.

## 1. ByteDance Seed Researchers Post the VTA Paper on arXiv

The paper, "Visual Thought Action Model: Grounding Video Foundation Models for Generalizable Robot Manipulation," first appeared on arXiv on December 11. A second version with a revised author list and affiliations followed on December 17. It has 15 authors. In the second version the affiliations are ByteDance Seed, Peking University, The Chinese University of Hong Kong and Tsinghua University; the footer of the project page lists only ByteDance Seed.

The problem the paper addresses is the shortage of robot data. Demonstrations collected by people teleoperating a robot are expensive and scarce. Video generation models trained on internet video, by contrast, can already render convincing scenes of someone picking up a cup or covering a box. The authors did not build a new video model for robots. They added light extra training so the existing model would sketch "what to do and how" as a video in advance. The paper calls this plan video a visual thought.

Earlier work has also tried to drive robots with video generation models. The obstacle was speed. If drawing a video takes several seconds, it cannot be plugged straight into robot control, which has to correct its motion dozens of times per second. The authors explain that VTA works around this by drawing a video only when the task moves to a new step, compressing that video into a small memory, and handing the memory to a fast control model.

## 2. VTA's Inputs and Outputs, From Plan Video to Robot Action Chunks

VTA takes in the robot's camera feed and a natural-language instruction such as "put the cup in the basket." According to the paper, an agentic planner first splits the instruction into small meaningful steps (subtasks) and sets a time budget for each. The video generation model then produces, for each step, a short plan video that shows one event from start to finish. The videos are generated at 360p with 5 denoising steps and take about 6 seconds each.

Turning the plan video into action is the job of an inverse dynamics model (IDM). An inverse dynamics model looks at how a scene changes and infers which motion happened in between. VTA's IDM reads the layer-by-layer internal activations of the video model and produces two things. One is a decoded action sequence, which the paper uses only to set the length of each execution segment. The other is a layer-wise compressed plan memory, and that memory is what the VLA model, the part that actually moves the robot, reads. Compression takes about 200 milliseconds.

The final output is an action chunk from the VLA model. The VLA model reads the current camera view, the robot's state, the instruction, the execution history and the plan memory together, predicts several short upcoming motions at once, executes the first part, then looks at the scene again and predicts anew. This feedback loop, including camera processing, runs 15 times per second. The real robot is AgileX's NERO arm with three cameras, and action commands go out 30 times per second.

▲ VTA pipeline — camera feed and instruction flow through the video model (plan video) → IDM (plan memory) → VLA model (action chunk) to move the robot, then the next frame is read back into the loop 15 times per second. Pebblous original diagram (arXiv:2612.19032 Fig. 3 reinterpreted)

| Component | What it does | Size and speed |
| --- | --- | --- |
| Planner | Splits the instruction into small steps and assigns a time budget to each | Runs only when the step changes |
| Video generation model (MiniMax H3) | Generates a plan video for each step | About 33B parameters frozen + 525M LoRA; about 6 s per video |
| Inverse dynamics model | Compresses the plan video into layer-wise plan memory | 682M parameters; about 200 ms |
| VLA model | Predicts action chunks from the plan memory and the current view | About 2B parameters; feedback loop at 15 Hz |

▲ The four components of VTA | Source: [arXiv 2612.19032](https://arxiv.org/abs/2612.19032), main text and appendix tables

The paper points to memory size as the basis for the speed gain. Passing the video model's activations straight to the VLA would take 7,331 tokens, a 10.51 GB cache and 105.0 milliseconds per forward pass. The memory compressed by the IDM takes 575 tokens, 0.118 GB and 27.0 milliseconds: about 1/89 of the cache and 1/3.89 of the compute time. That is almost the same as producing actions with no plan video at all (25.8 milliseconds). Note, however, that 27.0 milliseconds measures the VLA computation alone; the full loop including camera processing runs at 15 per second.

## 3. VTA Training Data: About 20 Hours and 13,000 Trajectories of Real-Robot Demos

VTA's video model is H3, a general-purpose video generation model from MiniMax. The authors froze the video backbone, the video autoencoder (VAE) and the text encoder, and trained only LoRA, a small set of extra weights (rank 256), on the attention projections. The general knowledge the video model already had stays in place, and the model is nudged only slightly toward robot footage.

The data used to fit the real robot, according to the paper, comes to about 20 hours, or about 13,000 trajectories, recorded from three camera views. The authors added augmented data: videos of random motion segments played in reverse, and videos with jittered colors. Training has two stages. Stage 1 adapts the video model to robot video through LoRA. Stage 2 trains the IDM and the VLA model jointly. In stage 2, the VLA's action loss flows back through the plan memory into the IDM and stops at the frozen video model.

The ablation study shows what this joint training buys. On the RoboDojo-Open simulation benchmark, cutting the gradient so the VLA's loss cannot reach the IDM lowered average success from 7.00% to 4.88%. Both figures are from before reinforcement learning.

The paper also reports an experiment that uses plan videos as a training data generator. For each of 200 first frames from test scenes, a vision-language model proposed 5 instructions, yielding 1,000 candidate videos; a second vision-language model filtered them, leaving 760 video-action trajectories. A separate policy trained on these synthetic trajectories (one that runs without plan videos or the IDM) rose from 8.0% to 76.0% average success across five tasks, with 25 trials per task.

Task by task, the gains were uneven. In the paper's Table VIII, discarding a box and placing a cup next to a coaster both went from 4% to 100%, laying a bottle down went from 0% to 76%, and putting seasoning into a basket went from 32% to 72%. Inserting toast rose only from 0% to 32%. The section does not say whether this experiment ran in simulation or on the real robot. Pebblous reads the result as a sign that generated video can stand in for demonstrations to a large degree on easy pick-and-place tasks, but fills the gap less well on tasks that require fitting an object into a narrow slot.

## 4. 31.50% Success on RoboDojo-Open, 83.80% in RoboTwin 2.0's Randomized Scenes

RoboDojo-Open tests 8 open-instruction tasks, 100 trials each. According to the paper, VTA's average task success is 31.50% after reinforcement learning and 7.00% before it. The baseline averages are InternW0-Δ 10.17%, MolmoAct2 4.42%, Xiaomi-Robotics-1 3.58%, π0.5 1.67% and π0 0.25%. The 88.13% reported alongside is a different metric. It is a "video instruction following" score that checks whether the plan video matches the instruction; whether the robot actually finished the task is what the 31.50% measures. Three of the eight tasks, Conveyor, Store Tools and Pour, stayed at 0% for every method, VTA included.

The paper lists the eight tasks as block sorting, solving an equation, stacking blocks by language instruction, general picking, sorting objects by language instruction, picking an image-specified item off a conveyor, putting tools into a toolbox, and pouring by language instruction. As Pebblous sees it, the three tasks stuck at 0% involve timing a moving object, fitting several items into assigned places, or handling liquid. The tasks that understanding the instruction alone cannot solve all cluster at 0%.

On RoboTwin 2.0, a dual-arm benchmark, 50 tasks were tested at 100 trials each. Models trained only on uncluttered scenes (Clean) and were evaluated both on those scenes and on scenes with randomized objects, backgrounds and lighting (Randomized). VTA scored 86.36% on clean scenes and 83.80% on randomized ones, a gap of 2.56 percentage points. On randomized-scene success, VTA ranks highest among the compared models. On clean scenes alone, PatchWAM (91.56%) and ME-Dex-1.0 (89.58%) score higher than VTA.

| Model | Clean | Randomized | Drop |
| --- | --- | --- | --- |
| VTA | 86.36% | 83.80% | 2.56pp |
| Qwen-RobotManip-Context | 84.70% | 69.40% | 15.30pp |
| ME-Dex-1.0 | 89.58% | 68.12% | 21.46pp |
| InternW0 | 83.20% | 68.00% | 15.20pp |
| GigaBrain-0.7 | 66.80% | 67.92% | −1.12pp |
| PatchWAM | 91.56% | 66.72% | 24.84pp |
| π0.5 | 70.66% | 46.00% | 24.66pp |

▲ RoboTwin 2.0 average success over 50 tasks, trained on clean scenes only | Sorted by randomized-scene success | Source: [arXiv 2612.19032](https://arxiv.org/abs/2612.19032), Table II

## 5. Five Unseen Real-Robot Tasks: VTA at 81%, GPT-6 Astra at 84%

The real-world tests used the AgileX NERO arm. The five tasks are putting a cube in a cup (Cube2Cup), covering a cube (Cover Cube), putting a cup in a basket (Cup2Basket), general pick-and-place (General PnP) and picking past an obstacle (Obstacle). The paper states that none of them appeared during adaptation training, and no per-task fine-tuning was done. Learned policies ran 20 trials per task. The authors write that GPT-6 Astra direct control ran only 5 trials per task because each run took so long.

VTA averaged 81%, well ahead of π0.5 (14%) and Fast-WAM (4%). GPT-6 Astra direct control scored 84%, 3 points above VTA, and hit 100% on three of the five tasks. It took about 15 minutes per task on average, however. VTA took about 25 seconds; 900 seconds divided by 25 seconds is the paper's "about 36 times." The fastest method was π0.5, at about 15 seconds.

| Method | Cube2Cup | Cover Cube | Cup2Basket | General PnP | Obstacle | Average | Avg. time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-6 Astra direct control (5 trials/task) | 100% | 100% | 60% | 100% | 60% | 84% | ~15 min |
| VTA (20 trials/task) | 90% | 60% | 65% | 95% | 95% | 81% | ~25 s |
| π0.5 (20 trials/task) | 35% | 0% | 20% | 15% | 0% | 14% | ~15 s |
| Fast-WAM (20 trials/task) | 5% | 0% | 10% | 5% | 0% | 4% | ~25 s |

▲ Success rates and average task time on five unseen tasks with a real robot (AgileX NERO) | Source: [arXiv 2612.19032](https://arxiv.org/abs/2612.19032), Table III

The abstract calls 81% and 84% "comparable." With 5 trials per task, a single task's success rate can only move in 20-point steps: 0%, 20%, 40% and so on. Astra's 60% means three successes out of five, and one more success would have made it 80%. Pebblous therefore does not read the 3-point gap as one method beating the other, only as the two methods sitting in a similar success range. A success criterion is spelled out only for the obstacle task ("the robot must pick the instructed object by going over or around the obstacle"); the paper does not describe criteria for the other four tasks.

The nature of the baseline also deserves a look. The paper does not detail what form of commands GPT-6 Astra direct control issued; it says only that each run took long, so Astra got 5 trials per task. The authors write that failed Astra runs often showed repeated attempts at the same motion, joint-limit violations and, in the end, timeouts. Astra is a general-purpose multimodal model, not a policy trained on robot demonstrations. Pebblous therefore does not treat this comparison as a contest between models of the same kind. It is closer to setting, as a reference line, the success rate a general model reaches when given plenty of time, and checking whether VTA gets near it in 25 seconds. The learned policies that ran the same 20 trials per task as VTA are π0.5 (14%) and Fast-WAM (4%).

## 6. Limits the VTA Authors Report, Including 0% on Pour After Reinforcement Learning

In their discussion section, the authors write that video cannot fully capture contact force, friction or occluded physical state. They leave dexterous manipulation that needs precise tactile feedback as an "open problem." The clearest case is RoboDojo-Open's Pour task. The video model drew the pouring scene as instructed 100% of the time, yet VTA never completed the task, even after reinforcement learning. The authors conclude from this result that "visual knowledge cannot substitute for the motor proficiency required for physical execution."

The authors acknowledge other limits as well. Step length is currently set by the length of the action sequence the IDM decodes, and adjusting execution length while watching progress is left for future work. They also write that the video models they compared differ in architecture, size and pretraining data, so a controlled comparison of pretraining was not possible. The paper closes with the question its work leaves open: "which capabilities can be learned from visual observation alone, and which require direct physical interaction?"

For anyone collecting robot data, the number VTA offers is 20 hours. Pebblous sees it as one measured data point on the question of how much data has to be gathered on the target robot. That said, the 20 hours is adaptation data layered on top of a large general-purpose video model, and the five real-world tasks all belong to the pick-and-place family: picking, inserting, covering. The paper itself shows that for tasks like pouring, where force and contact matter, the same amount falls short. For a team planning data collection, it fits these results to split tasks into motions that video can show and motions that need force control, and to budget separate tactile and force data for the latter.

Earlier articles in the model track of this Physical AI series include [Runway Releases Praxis-1, an Open-Source Robot Model That Predicts Video and Motion Together](/blog/runway-praxis-1-world-action-model/en/), which predicts video and motion in a single model, and [Echo-RoboWorld World Model Shows Generated Video Helps Robots Only Up to 20%](/blog/echo-roboworld-world-model-robot-data/en/), which covered the limits of mixing generated video into training data. The previous article in the series is [NeuROAM Robot Mapping Dataset Stumps Every Method on Multi-Floor Runs](/blog/neuroam-multi-robot-slam-dataset/en/).

<!-- stat-card -->
**Editor's Note** — The model components, training data volume, simulation and real-robot figures, and limits were checked directly against the abstract, main text and tables of the second version of arXiv paper 2612.19032. The 36x figure (900 seconds divided by 25 seconds) follows the paper's own calculation; the note on the 20-point resolution of 5-trial success rates is an explanation added by Pebblous. We did not download or run code or weights, or reproduce any of the tests.

This article is part of the [Physical AI series](/series/physical-ai/en/). The other articles in the series are collected on the series hub.

## References

- 1.Mu, J., Bai, C., Li, L., et al. (2026). "[Visual Thought Action Model: Grounding Video Foundation Models for Generalizable Robot Manipulation](https://arxiv.org/abs/2612.19032)." arXiv:2612.19032 [cs.RO], v2. Source for components, training data, test figures and limits.
- 2.VTA research team. (2026). "[Visual Thought Action Model](https://visual-thought-action-model.github.io)." Project page. Used to check the affiliation listing.

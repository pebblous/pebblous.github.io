---
title: SplatWorlds Builds 1,116 Robot Training Scenes With 3D Gaussian Splatting
subtitle: Added to real demos, its scenes lift robot success from 72.2% to 91.1%
date: 2026-12-26
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# SplatWorlds Builds 1,116 Robot Training Scenes With 3D Gaussian Splatting

_Added to real demos, its scenes lift robot success from 72.2% to 91.1%_

## Executive Summary

> [!callout]
> SplatWorlds, a scene engine that rapidly multiplies the virtual environments used to teach robot arms how to handle objects, has been published as a paper. Researchers at East China Normal University (华东师范大学) started from 500 scenes made with 3D Gaussian splatting (3DGS, a technique that represents a 3D scene as a large number of semi-transparent ellipsoids so that new views can be rendered quickly) and built 1,116 robot manipulation environments from them, a collection they call SplatWorlds-1K. The paper is on arXiv and carries an AAAI 2027 acceptance note.

> The authors' design separates the static background from the motion of the robot handling an object. A successful motion from the simulator is stored once, and only the background is swapped and re-rendered, so producing one new training sample takes 3.2 seconds on a single H20 GPU, according to the paper. The robot policy π0.5 trained on real demonstrations alone reached a 72.2% success rate on a real robot. Trained with SplatWorlds data mixed in, it reached 91.1%.

> The 2,076.8× speed advantage over Cosmos 3 compares only the background-swapping step. Counting scene generation as well, the end-to-end gap is 6.3×. The 91.1% real-robot result comes from adding synthetic data on top of 50 real demonstrations per task, and the paper has no comparison that adds the same amount of real demonstrations instead. A robot trained on synthetic data alone scored 0% on a real robot for handing over a bottle and stacking cubes. The project page has placeholders for code and dataset buttons, but when Pebblous checked, there was no way to download either.

## 1. SplatWorlds Splits Backgrounds From Robot Motion to Build 1,116 Environments

The paper is titled "SplatWorlds: Scaling Visual Environment Diversity with 3D Gaussian Splatting World Model for Generalizable Robot Manipulation." Its authors are Wenzhi He of East China Normal University and corresponding author Yang Li. In the abstract, they write that vision-language-action (VLA) models and visuomotor policies generalize poorly to environments they did not see during training, and they attribute this to a lack of environment diversity in the training data. Real-world data is expensive to collect, and existing synthetic data methods cannot deliver diversity, visual realism, scalability, and efficiency at the same time. That is the problem as the authors frame it.

The design the authors call "our key insight" is to decouple the static visual environment from the dynamic robot-object interaction. When a robot picks up and moves an object, the table and the room stay still. Only the robot arm and the object move. SplatWorlds builds and stores these two parts separately and combines them again when needed.

### 1.1. Three Stages: Environment Construction, Online Collection, Offline Recomposition

The first stage is environment construction. The scene generation model HY-World 2.0 produces a 3DGS scene, the system finds table surfaces in it, and Qwen3-VL picks a workspace for the robot, which is then aligned to a shared robot coordinate frame. According to the paper's cost table, HY-World 2.0 takes 6,175.2 seconds on one H20 GPU to generate a single scene.

The second stage is online collection. Trajectories planned with the motion planning tool cuRobo are executed in NVIDIA's robot simulator Isaac Sim, and 3DGS renders the views from several cameras. Only trajectories that complete the task are saved, as reusable "interaction seeds."

The third stage is offline recomposition. A new background scene is rendered from the stored camera poses, and the stored robot and object renderings are layered on top. Because the physics simulation is not rerun, the robot's states and actions stay exactly as in the original trajectory. Visual artifacts from compositing are selectively repaired with the correction model Difix. This is how the paper turns 500 3DGS scenes into 1,116 manipulation environments.

*▲ SplatWorlds' key insight — static background scenes and the robot's successful motion (the interaction seed) are stored separately; the offline recomposition step repaints only the background to produce 1,116 manipulation environments. Original Pebblous diagram (reinterpreting the SplatWorlds paper's key insight).*

### 1.2. Release Status: Confirmed Only as Far as the Paper

The paper's abstract, introduction, and conclusion contain no statement that code or datasets will be released. The GitHub repository behind the project page (vpx-ecnu/SplatWorlds-web) holds only the web page source, with no separate code repository, dataset download link, or license file. The page shows "Code" and "Datasets" buttons, but their links were empty. What can be confirmed for now is that the paper describes SplatWorlds-1K and the evaluation suite SplatWorlds-Benchmark.

## 2. SplatWorlds Recomposes a Sample in 3.2 Seconds, and the 2,076.8× Figure Covers Only That Step

The paper's cost table lists, for each method, the time needed to obtain one training sample. Collecting real demonstrations with a human teleoperating the robot takes 33.4 seconds per sample. Generating video with NVIDIA's video world model Cosmos 3 takes 6,645.6 seconds per sample on one H20 GPU. SplatWorlds' offline recomposition, on the same single H20 with 8 processes, takes 3.2 seconds per sample. The paper's 2,076.8× is the ratio of those two values.

| Method | Setup | Cost |
| --- | --- | --- |
| Real demonstrations (human teleoperation) | Physical robot | 33.4 s per sample |
| HY-World 2.0 scene generation | 1× H20 | 6,175.2 s per scene |
| Cosmos 3 video generation | 1× H20 | 6,645.6 s per sample |
| SplatWorlds online collection | 1× RTX 3090, 3 processes | 44.8 s per sample |
| SplatWorlds offline recomposition | 1× RTX 3090, 8 processes | 6.0 s per sample |
| **SplatWorlds offline recomposition** | **1× H20, 8 processes** | **3.2 s per sample** |
| SplatWorlds + Difix correction | 1× RTX 3090 | 345.6 s per sample |
| SplatWorlds + Difix correction | 1× H20 | 204.6 s per sample |

Source: [SplatWorlds paper](https://arxiv.org/abs/2612.40948), Table 1

The 3.2 seconds applies to the step that paints a new background once the interaction seeds already exist. Online collection, which gathers those seeds, takes 44.8 seconds per sample, slower than human teleoperation (33.4 seconds). Repairing artifacts with Difix brings the H20 cost to 204.6 seconds per sample, which narrows the gap with Cosmos 3 to 32.5×. The paper notes that online collection alone ran on an RTX 3090 because the H20 lacks the RT cores used for ray tracing.

The paper also computes an end-to-end cost covering scene generation, online collection, and offline recomposition together. For 500 scenes, 1,500 online seeds, and 3,000 offline samples, SplatWorlds costs 1,054.8 seconds per sample and Cosmos 3 costs 6,690.4 seconds, a 6.3× gap. The cost table has no entry for RoboSplat, an earlier method from the same 3DGS family, so the two methods' costs cannot be compared.

## 3. On SplatWorlds-Benchmark, π0.5 Keeps Climbing With More Environments While ACT Peaks at 100

The authors also built SplatWorlds-Benchmark, which tests policies in environments they never saw during training. The evaluation scenes come from four sources: scenes made with HY-World 2.0 but held out from training (SplatWorlds-unseen, 10 of 50 used), 10 Marble scenes from World Labs, InteriorGS, an indoor scene collection from SpatialVerse and Manycore (10 of 50 used), and 5 Real2Sim scenes reconstructed in 3DGS from real spaces. Each Real2Sim scene was tested 20 times and the others 10 times each.

The authors measured the task-average success rate of two policies as the number of training environments grew from 1 to 1,000. π0.5 is a VLA model from Physical Intelligence, and ACT (Action Chunking with Transformers) is a smaller visuomotor policy. The baseline is the same number of environments built with RoboSplat.

| Training environments | ACT (SplatWorlds) | ACT (RoboSplat) | π0.5 (SplatWorlds) | π0.5 (RoboSplat) |
| --- | --- | --- | --- | --- |
| 1 | 0.7% | 0.7% | 38.3% | 43.3% |
| 10 | 44.3% | 11.7% | 77.0% | 54.0% |
| 100 | **69.3%** | 16.7% | 78.0% | 68.3% |
| 500 | 56.0% | 24.0% | 81.0% | 74.7% |
| 1,000 | 56.3% | 22.3% | **82.7%** | 73.0% |

Source: [SplatWorlds paper](https://arxiv.org/abs/2612.40948), Tables 2 and 3, task-average success rate on SplatWorlds-Benchmark

π0.5 rose steadily from 38.3% to 82.7% as environments were added. Gains got smaller after 10 environments, but there was no drop at any point. With a single environment, RoboSplat scored higher at 43.3%. From 10 environments on, SplatWorlds led.

ACT peaked at 69.3% with 100 environments and fell to around 56% at 500 and 1,000. The authors suggest this "may reflect" the fact that adding environments while holding the total number of trajectories fixed leaves less data per environment. Under the same data budget, the effect of adding environments depended on the policy architecture.

### 3.1. Difix Correction, Measured on One Task (StackCube)

Appendix C.4 measures the effect of artifact correction separately, on a single task, cube stacking (StackCube), with 50 trajectories per task. Average success across the four evaluation sources was 55.3% without Difix and 59.3% with it. By source, Marble (53→61%) and Real2Sim (55→63%) rose sharply, while InteriorGS slipped slightly from 59% to 58%.

Section 4.5 of the paper compares SplatWorlds with Cosmos 3 on usefulness as training data rather than speed. Because Cosmos 3 is expensive to run, both methods produced only 50 trajectories per task, from 50 environments and 50 interaction seeds per task. π0.5 was trained on each dataset and tested on the four evaluation sources. Average success across the four sources was 49.1% for Cosmos 3 and 55.8% for SplatWorlds with Difix correction. The authors report that SplatWorlds led on the first three sources and tied on Real2Sim at 56.3%. Their summary is that even with Difix added, generation is still 32.5× faster than Cosmos 3.

## 4. π0.5 Real-Robot Success Goes From 72.2% to 91.1% When SplatWorlds Data Is Added to 50 Real Demos

The real-robot tests used three tasks: handing over a bottle (HandOverBottle), picking and placing a lemon (PickPlaceLemon), and stacking cubes (StackCube). The baseline trained π0.5 only on 50 real demonstrations per task, collected by a human through teleoperation. Evaluation took place in three real environments the robot had never seen, with 10 trials per task, 30 in total.

Trained on real demonstrations alone, π0.5 succeeded 73.3% of the time at handing over the bottle, 80.0% at moving the lemon, and 63.3% at stacking cubes, for an average of 72.2%. When the same 50 real demonstrations were combined with synthetic SplatWorlds trajectories during training, the average rose to 91.1%.

According to the paper's Table 6, 900 synthetic trajectories per task were mixed in, 18 times the 50 real demonstrations. During training, real and synthetic data were sampled at a 1:9 ratio. Per task, success was 80.0% for handing over the bottle, 100.0% for moving the lemon, and 93.3% for stacking cubes, higher than real demonstrations alone on all three. Mixing in the same 900 trajectories made with RoboSplat averaged 77.8%, and on the bottle handover it scored 63.3%, actually lower than the 73.3% from real demonstrations alone.

### 4.1. No Comparison That Adds the Same Amount of Real Data

In this experiment, the 50 real demonstrations are fixed and only the synthetic data grows. The paper does not report the success rate from collecting as many additional real demonstrations as there were synthetic ones, nor from adding only as much synthetic data as the 50 real demonstrations. This experiment alone cannot tell whether the rise from 72.2% to 91.1% came from environment diversity or simply from more training data.

The control the paper does have changes the source of the synthetic data. Holding the amounts fixed at 50 real demonstrations and 900 synthetic trajectories and switching only the generator to RoboSplat produced an average of 77.8%. That gap is evidence that, for the same amount of synthetic data, the SplatWorlds data helped more. It does not answer whether 900 synthetic trajectories can stand in for 900 real demonstrations.

### 4.2. Zero-Shot Real-Robot Test on Synthetic Data Alone: 0% on Two Tasks

The authors also trained π0.5 on 1,000 synthetic trajectories per task with no real data and deployed it directly in the real world. On moving the lemon it reached 56.7%, above RoboSplat's 36.7%. On handing over the bottle and stacking cubes, both methods scored 0%. The scores in parentheses rate step-by-step task progress from 0 to 3, and the paper counts 2 or more as a success. On that score, SplatWorlds came out slightly ahead on all three tasks.

| Task | RoboSplat success (score) | SplatWorlds success (score) |
| --- | --- | --- |
| Hand over bottle | 0.0% (0.60) | 0.0% (0.80) |
| Pick and place lemon | 36.7% (1.50) | 56.7% (1.93) |
| Stack cubes | 0.0% (0.90) | 0.0% (0.97) |
| **Average** | **12.2% (1.00)** | **18.9% (1.23)** |

Source: [SplatWorlds paper](https://arxiv.org/abs/2612.40948), zero-shot sim-to-real experiment, zero real demonstrations

The authors attribute the 0% on two tasks to the gap between simulation and the real world ("likely"), citing pose estimation errors and unstable contact as examples. However varied the background scenes become, the contact physics inside the simulator stays the same, and motions like handing over a bottle or placing a cube precisely did not succeed on a real robot from synthetic data alone.

## 5. Why Pebblous Is Watching This Research

What SplatWorlds multiplies synthetically is the background the robot sees. The robot's motion and contact physics are reused unchanged from trajectories that succeeded once in the simulator. Pebblous reads this structure as an experimental design that separates the axis filled by synthetic data from the axis left to real data. Mixed with real demonstrations, success rates rose. With real data removed, the two tasks that depend on delicate contact stayed at 0%.

Another study in the same series found the opposite. In the [CARLA and SUMO driving data study](/blog/carla-sumo-synthetic-driving-data/en/), mixing simulator-generated sensor data into real data lowered driving-state classification F1 from 0.79 to 0.66–0.74. [Xiaomi-Robotics-U1](/blog/xiaomi-robotics-u1-embodied-editing/en/) mixed in scenes with altered backgrounds, lighting, and distractor objects and raised real-robot success on unseen layouts from 11.1% to 82.2%. Pebblous notes that both robot studies in which mixing in synthetic data improved performance changed the visual elements of the scene.

Pebblous sees three questions that teams procuring or validating synthetic data for robot learning can take from the SplatWorlds paper.

- •**Which axis was synthesized**. Did the data multiply visual elements such as background, lighting, and object placement, or did it also synthesize motion and contact? SplatWorlds' zero-shot results are evidence that the two axes have different effects
- •**A comparison against the same amount of real data**. Was the gain from adding synthetic data compared with the gain from adding the same amount of real data? The SplatWorlds paper has no such comparison
- •**Policy architecture and data budget**. Does performance rise with more environments for the policy you intend to use? In the same experiment, π0.5 improved and ACT declined after 100 environments

<!-- stat-card -->
**Editor's Note** — The cost table, the environment-count experiment, the real-robot and zero-shot results, and the Difix appendix experiment were checked against the arXiv paper's main text and appendix. Whether code and datasets are released was checked by opening the paper, the project page, and its GitHub repository directly, and no download path was found. The number of synthetic trajectories mixed into real-robot training (900 per task) and the per-task success rates were checked in the paper's Table 6. The 1:9 the paper reports is the sampling ratio during training. The ratio of trajectory counts is 1:18.

This article is part of the [Synthetic Data series](/series/synthetic-data/en/), whose other articles are collected on the series hub. Earlier articles in the same strand include [CARLA and SUMO Synthetic Driving Data Gets Caught 100% of the Time](/blog/carla-sumo-synthetic-driving-data/en/), a case where mixing simulator data into real data lowered performance, and [Xiaomi-Robotics-U1 Edits Robot Camera Views, Lifting Unseen-Layout Success to 82%](/blog/xiaomi-robotics-u1-embodied-editing/en/), a case where scene editing raised real-robot success. News of a startup building robot training grounds from human video is in [Persim Labs Raises $12M to Turn Human Video Into Robot Training Grounds](/blog/persim-labs-human2sim-robot-training/en/).

## References

- 1.He, W., & Li, Y. (2026). "[SplatWorlds: Scaling Visual Environment Diversity with 3D Gaussian Splatting World Model for Generalizable Robot Manipulation](https://arxiv.org/abs/2612.40948)." arXiv:2612.40948. Marked as accepted to AAAI 2027.
- 2.vpx-ecnu, East China Normal University. "[SplatWorlds project page](https://vpx-ecnu.github.io/SplatWorlds-web)." GitHub Pages.

---
title: EgoREACH Releases 433 Hours of Stereo Work Video for Robot Learning
subtitle: Stereo headsets worn in 37 job types; 15.7mm hand error in a lab test
date: 2026-12-19
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# EgoREACH Releases 433 Hours of Stereo Work Video for Robot Learning

_Stereo headsets worn in 37 job types; 15.7mm hand error in a lab test_

## Executive Summary

> [!callout]
> Researchers from the robot vision lab at the University of Texas at Dallas, NVIDIA, Cornell and other institutions have released EgoREACH, a dataset of first-person video recorded by people at work, together with an [arXiv paper](https://arxiv.org/abs/2612.17667). Workers in 37 workplace types, including factory assembly, auto repair, hair and beauty, and housekeeping, wore stereo camera headsets and recorded 433 hours. The 49,967 video episodes come with camera trajectories, 3D poses for both hands, depth, inertial sensor logs and action descriptions.

> The paper leads with label accuracy. StereoREACH, the pipeline that generated the labels automatically, was checked against a lab reference recording in which several external cameras reconstructed the hands independently. Its average hand-joint position error was 15.7mm. The best of the six single-camera methods it was compared with, EgoHand, scored 21.6mm. The authors write that single-camera estimates often look right in the headset view while placing the hand at the wrong depth. A robot policy pretrained on about 57 hours of this data reached a 38.3% average success rate in simulation when unfamiliar clutter was added to the scene, ahead of the two policies it was compared with (29.6% and 30.5%).

> Some points still need checking. Hand accuracy was measured only on 11 tabletop recordings (53 minutes), and the label error in the 433-hour main body was never measured directly. All robot experiments ran in simulation. As of December 18, 2026, neither the paper nor the project page states a license for the full dataset. What has been released is the code under Apache 2.0 and one demo episode under a noncommercial license (CC BY-NC 4.0).

## EgoREACH Records 433 Hours Across 1,243 Sessions in 37 Workplace Types

The EgoREACH paper was posted to arXiv's computer vision section as v1 on December 10, 2026. Its full title is "EgoREACH: A Real-World Egocentric Dataset of Actions, Camera Trajectories, and 3D Hand Poses at Work." The nine authors include Jikai Wang and Yu Xiang of UT Dallas along with researchers from UC Riverside, NVIDIA, Cornell and the startup DeepReach AI. It is a preprint and has not been peer reviewed.

According to the paper's appendix, recording ran from June to September 2026 on 129 headsets. Workers put on the head-mounted device and did their usual jobs. There were 1,243 recording sessions, of which 609.1 hours had complete stereo video. The researchers kept 433 hours of that, or 71.1%, and released it as 49,967 episodes. The paper says the footage spans 37 workplace types in 8 domains, and gives manufacturing, logistics, crafts, repair, beauty, food service, housekeeping and auto repair as examples.

The released portion covers 9,809 tasks of 3,703 task types. The action descriptions use 344 verbs and 1,662 object names. Each episode is cut around a single hand-object action. Of the 757,943 automatically segmented clips, 84.8% were kept as they were, 10.5% were trimmed at the start or end, and 4.7% were dropped.

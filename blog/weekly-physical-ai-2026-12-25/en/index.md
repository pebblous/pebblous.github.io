---
title: [Weekly Data Insight] Figure AI Opens The Loop, a 400-Robot Real-World Training Facility (2026 Week 52)
subtitle: 400 dishwashing robots report in every 5 minutes, plus 6 more stories
date: 2026-12-25
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] Figure AI Opens The Loop, a 400-Robot Real-World Training Facility (2026 Week 52)

_400 dishwashing robots report in every 5 minutes, plus 6 more stories_

## Executive Summary

> [!callout]
> US humanoid company Figure AI on December 22 unveiled The Loop, a facility where 400 robots in a single building learn through reinforcement learning. The robots wash dishes and load dishwashers at home-style sinks around the clock, and every five minutes they upload their successful and failed attempts to one place. The company said it uses that experience to fine-tune its largest model and sends the updated policy back to the robots over the air. In China, Unitree published 25,760 teleoperated demonstrations of its G1 humanoid on Hugging Face, and Beijing's X-Humanoid introduced TianYi 3.0, a wheeled industrial humanoid, along with a five-year, 3-billion-yuan ecosystem support plan.

> On the research side, UT Dallas and partner researchers released EgoREACH, 433 hours of first-person stereo video from workers in 37 workplace types. The Institute of Automation of the Chinese Academy of Sciences and the Wuhan AI Research institute released the weights of the robot model ZDTaichu5.1-4B, and researchers at the University of Hong Kong and JD presented Echo-RoboWorld, a world model that turns robot-arm motions into video of the next scene. A paper also measured what it costs for a single low-cost SO-101 robot arm to practice without a person.

> Figure AI disclosed no success rates or improvement figures for The Loop. X-Humanoid's failure-interval and payload figures appear only in a paid press release from the company. EgoREACH has not stated a license for the full dataset, and ZDTaichu5.1-4B's public weights score 17.62% on RoboDojo, about half the 34.17% of the unreleased specialized version the developers lead with. The key results of the Echo-RoboWorld and SO-101 papers either have no real-robot test or are first measurements from five sessions.

## Figure AI Opens The Loop, Where 400 Robots Learn by Reinforcement in the Real World

Figure AI introduced The Loop on its [official blog](https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale) on December 22. According to the company, 400 Figure robots wash dishes and load dishwashers day and night at home-style sink and dishwasher stations. All 400 are in one building.

![Figure AI humanoid robots lined up at home-style sinks washing dishes inside The Loop facility](https://images.ctfassets.net/qx5k8y1u9drj/6wIP07DhNASJtHhhJP7IIY/f34112716eecc690b3e6c79ed63880a7/Open_Graph_Image_-_1200x630.png)
*▲ Robots line up at sink stations inside Figure AI's The Loop facility | Source: [Figure AI official blog](https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale)*

The learning cycle is five minutes. Every five minutes the whole fleet uploads its successful and failed attempts to a shared store; the company fine-tunes its largest model on that experience and sends the updated policy back to the robots over the air. The company said it can split the robots into groups and test a different learning algorithm or reward design on each. The blog says the setup can run experiments with enough statistical power to separate real improvement from noise.

The announcement contains no results. It gives no task success rate, no gain across learning cycles, no name or size for the fine-tuned model, and no robot model. The facility's location was not disclosed either. Because the setup feeds success and failure records from real robots straight back into training, the results could be assessed once the company says how it judges success and failure.

## Unitree Releases UnifoLM-WBT-Dataset V3.0 With 25,760 Teleoperated G1 Demonstrations

Chinese robot maker Unitree (宇树科技) released UnifoLM-WBT-Dataset V3.0, whole-body manipulation data for its G1 humanoid, on the Hugging Face blog on December 17. It records people teleoperating the G1 through household chores and object handling in eight settings, including a bedroom, a kitchen, a warehouse and a store. Unitree lists more than 300 hours, 25,760 episodes and 213 tasks. Each frame holds video from four cameras, one on the head and one on each wrist, plus the robot's joint states and the operator's body pose.

Pebblous opened all 213 repositories bundled into V3.0 on December 21. Every one is licensed Apache-2.0, which permits commercial use, and the episodes add up to the announced 25,760. Dividing frame counts by the recording rate gives about 307 hours. An earlier version of the data was used to train VioLA, a humanoid policy built by ETH Zurich and others, and a real G1 running VioLA reached an 88.6% success rate on manipulation tasks.

All 213 repositories were recorded at 30 frames per second. A comment under the announcement pointed out that the whole-body controller SONIC runs at 50 Hz, and the VioLA researchers also converted the data to 50 Hz. By end effector, the data splits into 198.5 hours with the BrainCo hand, 100.1 hours with the Inspire hand and 8.4 hours with the Dex1 gripper. The data card has no success or failure labels and gives no criteria for how episodes were filtered.

For details, see [Unitree Releases 300 Hours of G1 Humanoid Teleoperation in UnifoLM-WBT-Dataset](https://blog.pebblous.ai/blog/unifolm-wbt-dataset-v3-unitree-g1/en/).

## X-Humanoid Unveils Wheeled Humanoid TianYi 3.0 and a 3-Billion-Yuan Ecosystem Plan

Beijing humanoid company X-Humanoid (北京人形机器人创新中心) unveiled TianYi 3.0, a general-purpose humanoid that moves on wheels, at its global ecosystem partner conference in Beijing on December 19. According to a [press release](https://finance.yahoo.com/technology/ai/articles/2026-x-humanoid-global-ecosystem-081200517.html) the company issued through Newsfile, TianYi 3.0 is ready for mass production. Its mean time between failures (MTBF) is about 1,000 hours, each arm carries up to 11 kg, and its working radius is 2 m. It ships with the company's KAIWU toolkit and an automatic calibration feature.

At the same event the company announced the Symbiosis Plan, an ecosystem support program that will spend 3 billion yuan over the next five years. It covers four areas: industrial development, academic research, developer support and standard-setting. The company said its data facility covers about 6,000 square meters with more than 30 staged settings, including homes, supermarkets, factories and pharmaceutical sites, and holds more than 180 robots in 40 form factors plus more than 100 devices that collect data without a robot. The company wrote that RoboMIND, a dataset it open-sourced in December 2025, has been downloaded more than 64 million times.

The press release is a paid distribution, and every figure comes from the company. It does not give the conditions under which MTBF was measured or how a failure is defined. The company also did not disclose TianYi 3.0's price or shipping date.

## UT Dallas-Led Team Releases EgoREACH, 433 Hours of First-Person Video From 37 Workplace Types

Researchers from the robot vision lab at UT Dallas, NVIDIA, Cornell and other institutions released EgoREACH, a dataset of first-person video from workers on the job, together with an [arXiv paper](https://arxiv.org/abs/2612.17667). Workers in 37 workplace types, including factory assembly, auto repair, hairdressing and housework, recorded 433 hours with head-mounted stereo cameras. Its 49,967 episodes come with camera trajectories, 3D poses of both hands, depth, inertial sensor readings and action descriptions.

StereoREACH, the pipeline that generated the labels automatically, had a mean hand-joint position error of 15.7 mm on a lab reference capture in which several external cameras reconstructed the hands separately. EgoHand, the best of six monocular estimators compared, had 21.6 mm. A robot policy pretrained on about 57 hours of the data reached a 38.3% average success rate in simulation when unseen distractors were placed in the scene, above the two policies it was compared with (29.6% and 30.5%).

Hand accuracy was validated only on 11 recordings of tabletop tasks (53 minutes); the label error of the 433-hour main set was not measured directly. All robot experiments were in simulation. As of December 18, no license for the full dataset was stated anywhere; what has been released is Apache 2.0 code and one sample episode under non-commercial terms (CC BY-NC 4.0).

For details, see [EgoREACH Releases 433 Hours of Stereo Work Video for Robot Learning](https://blog.pebblous.ai/blog/egoreach-egocentric-workplace-stereo-dataset/en/).

## Chinese Academy of Sciences Releases ZDTaichu5.1-4B, Averaging 71.06 on 14 Visual and Spatial Tests

The Zidong Taichu (紫东太初) team at the Institute of Automation of the Chinese Academy of Sciences (中国科学院自动化研究所) and the Wuhan AI Research institute (武汉人工智能研究院) released ZDTaichu5.1-4B, a multimodal model for robots. Yicai (第一财经) reported that the team announced and open-sourced the model on December 21. The model takes text, images and video and produces task plans and Python code that moves a robot. The weights are on Hugging Face and ModelScope, and the training and evaluation code is on GitHub.

According to the model card, it averages 71.06 across 14 visual and spatial understanding tests, above its predecessor ZDTaichu5.0-9B (69.36) and Google's Gemini-4-Hydrogen (70.02). On the simulated robot test LIBERO-PRO it scored 85.00% with a vision-language-action (VLA) tool attached. The 34.17% RoboDojo success rate the developers lead with belongs to a specialized version tuned separately for that test.

The downloadable public version scores 17.62% on RoboDojo, and the specialized weights have not been released. The comparison table on GitHub includes DeepSeek-V4.1-Flash (72.34) and Kimi-K3 (76.02), which beat this model on the 14-test average, but the table on the Hugging Face card leaves both out. All released training data comes from simulators, and the real-robot evaluation scripts are still listed as "coming soon."

For details, see [ZDTaichu5.1-4B Robot Model Goes Open, With Public Weights at Half the Headline Success Rate](https://blog.pebblous.ai/blog/zdtaichu5-1-4b-robot-foundation-model/en/).

## HKU and JD's Echo-RoboWorld Raises Policy Elo by 52 When Generated Video Fills 20% of Training Frames

Researchers at the University of Hong Kong, a lab under Chinese e-commerce company JD and other institutions released Echo-RoboWorld, a world model that takes robot-arm motions and generates video of the next scene. The paper went up on [arXiv (2612.18985)](https://arxiv.org/abs/2612.18985) on December 11, and the code is on GitHub. The authors propose using the model's video as training data for other robot policies.

When 20% of the head-camera frames from the RoboTwin simulator were replaced with generated video and a policy was fine-tuned on the mix, its Elo score in the clean, unperturbed condition rose 52 above a policy trained on simulator frames alone. From 40% on, the score in that condition fell below the baseline, reaching −128 at 80%. In the condition with randomized lighting and backgrounds, the score kept rising up to 60%, where it reached +223. On ERWBench, a 50-clip diagnostic test the authors built, the model scored 75.32, above DreamDojo (58.79) and the four other models compared.

The mixing-ratio experiments were run only inside the simulator, and the paper reports no success rate for a policy trained on generated video and run on a real robot. The authors describe ERWBench as a small local diagnostic, not an independent test of generalization.

For details, see [Echo-RoboWorld World Model Shows Generated Video Helps Robots Only Up to 20%](https://blog.pebblous.ai/blog/echo-roboworld-world-model-robot-data/en/).

## SO-101 Robot Arm Reset-Free Practice Study Finds No Confirmed Benefit From a Two-Retry Cap

Independent researcher Vedant Telrandhe and Sushil Sharma of the University of Limerick measured what it costs for the low-cost open-source robot arm SO-101 to practice on its own, in the paper ["Practice Is Not Free" (arXiv 2611.19979)](https://arxiv.org/abs/2611.19979). On a single 3D-printed SO-101, a policy that puts a cube in and a policy that takes it out undid each other's results, and the authors logged the time each attempt took, how far the joints moved and whether a person stepped in. The real robot ran for 51 minutes.

The condition that calls a person after two consecutive failures spent 35.7% of run time on failed attempts; the condition that picks a task from the cube's position alone, with no cap, spent 26.6%. The authors said the difference is not statistically significant (Mann–Whitney p=0.40). Most of the human time went to cubes pushed out of the robot hand's reach. In a separate test, a policy trained on 43 demonstrations gathered in a narrow zone succeeded all 10 times in that zone, while an earlier policy trained on 51 demonstrations spread over a wider area succeeded 8 times out of 20.

Only five sessions were analyzed, and the authors describe the results as first measurements, not hypothesis tests. The 10-for-10 result came from independent trials started from positions a person set; inside the autonomous practice loop, the same policy succeeded 28 times out of 47.

For details, see [SO-101 Robot Arm Practices on Its Own, but Retry Caps Show No Clear Savings](https://blog.pebblous.ai/blog/so-101-reset-free-robot-practice/en/).

More articles from the physical AI series are collected on the [Physical AI series](https://blog.pebblous.ai/series/physical-ai/en/) hub.

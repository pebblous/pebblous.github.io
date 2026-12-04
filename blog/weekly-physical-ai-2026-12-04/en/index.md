---
title: [Weekly Data Insight] Apple
subtitle: Apple trained HALO in 1,000 virtual homes alone, plus six more stories
date: 2026-12-04
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] Apple

_Apple trained HALO in 1,000 virtual homes alone, plus six more stories_

## Executive Summary

> [!callout]
> HALO, an autonomous humanoid system that Apple researchers trained only on data synthesized in 1,000 virtual homes, succeeded in 91% of 360 trials covering six skills in six real homes it had never seen. China's EngineAI released Awaken-HI, a humanoid model pretrained on about 50,000 hours of first-person video recorded by people wearing headsets, and Japan's AIRoA released AIRoA-0, a two-arm robot model trained only on 16,151 hours of demonstrations that people recorded with a handheld gripper. Runway put out Praxis-1, a 27B model that predicts video and robot motion together, under Apache 2.0, and Hub Labs released the first 10,124 hours of HubEgo-100K, a dataset of first-person work video.

> Hugging Face said in its twice-yearly report that robotics datasets now outnumber every task category except text generation, and India's IT ministry asked home-services platforms how they collect first-person video of their workers. The success rates for Awaken-HI and AIRoA-0 were measured by the developers in their own setups, and neither company's full training data can be downloaded yet.

## Apple's HALO Humanoid Succeeds 91% of the Time in Six Real Homes on Virtual-Home Data Alone

Eight Apple researchers posted a [paper](https://arxiv.org/abs/2611.06908) to arXiv on November 4 describing HALO, an autonomous humanoid system trained only on data made in simulation. In 1,000 procedurally generated virtual homes, the team synthesized 162,698 samples, or 296.3 hours, each pairing robot-eye-level video, an instruction and a whole-body motion. No footage of real homes went into training. The robot is a Unitree G1, and the language model that picks skills and the motion generator run on a Mac mini M4 Pro strapped to its back.

According to Table II of the paper, HALO was tested in six real homes that had not been mapped in advance, on six skills: walking to an object, sitting on a chair, sidestepping through a half-open door, crouching under a table, crawling and pushing a box. Each skill got 60 trials, 360 in all, and the average success rate was 91%. The average across 100 virtual homes held out from training was also 91%. Tasks that chained two or three skills were tested 10 times each, 30 trials in one real room, and averaged 70%. The authors traced failures to cases where the next target was out of the camera's view when the previous skill finished.

Cutting the training set from 1,000 virtual homes to one dropped the success rate for sitting on a chair from 84% to 43%. That experiment was run in simulation for a single skill. Adding a new skill requires people to write the instructions and reference poses by hand, and no skill that grasps or manipulates objects is on the test list. For teams that want to teach robots with synthetic data, the number of distinct virtual environments turned out to be a performance variable alongside the volume of data.

For details, see [Apple's HALO Humanoid Learns Only in Virtual Homes and Passes 91% of Real-Home Trials](https://blog.pebblous.ai/blog/apple-halo-humanoid-sim-only/en/).

## EngineAI Pretrains Humanoid Model Awaken-HI on 50,000 Hours of Human First-Person Video

Chinese humanoid maker EngineAI released the humanoid model Awaken-HI and its training data, Awaken-Human, in an [arXiv paper](https://arxiv.org/abs/2611.26420) on November 19. Collectors wore one PICO VR headset and five body trackers while doing more than 100 kinds of work in homes, workplaces, retail stores and storage areas. The headset's stereo cameras recorded video while its body tracking recorded skeletal motion. The paper puts the scale at about 50,000 hours and 17.02 million episodes.

According to Table 2 of the paper, Awaken-HI averaged 93.75% (75 of 80 trials) on eight tasks with EngineAI's own T800 humanoid. GR00T N1.7, post-trained on about 150 hours of teleoperation data from the same robot, scored 58.75%, and π0.5 scored 57.5%. The authors reported that scaling human data from 5,000 to 50,000 hours raised the average success rate on three household tasks from 56.7% to 90.0%.

Every number comes from EngineAI running 10 trials per task on its own robot in its own environment, and no outside group has reproduced them. On [Hugging Face](https://huggingface.co/datasets/EngineAI-Embodied/Awaken-Human), 200 hours of the data can be downloaded right away and another 800 hours require approval. Both releases are for non-commercial research only, and for the model weights and code there is only a plan for a staged release.

For details, see [EngineAI's Awaken-HI Humanoid Model Learns From 50,000 Hours of Human Video](https://blog.pebblous.ai/blog/awaken-hi-human-experience-humanoid/en/).

## Japan's AIRoA Trains AIRoA-0 on 16,151 Hours of Handheld Gripper Demos, No Robot Required

Twenty researchers at Japan's AIRoA (AI Robot Association) released AIRoA-0 (A-0 for short), a two-arm manipulation model trained without a single hour of demonstrations collected on a robot, in an [arXiv paper](https://arxiv.org/abs/2611.03815) on November 2. The training data is 16,151 hours of two-handed demonstrations that people recorded while holding the YUBI handheld gripper, split into 10.65 million subtask segments. No teleoperation, reinforcement learning or on-robot correction was used. According to the paper's acknowledgments, the work is the result of a project commissioned by Japan's New Energy and Industrial Technology Development Organization (NEDO).

Evaluation was done on a two-arm Franka robot in places where none of the training data had been recorded. A-0 averaged a 78% success rate across 10 tasks at 15 trials per task. Among four other VLA models post-trained on the same 16,151 hours, the best, π0.5, reached 27%. The authors wrote that the comparison models used the best setting for each task, while A-0 used one training recipe for every task.

The paper's abstract says the dataset will be released, but as of December 1 the [project site](https://a-0.airoa.io) lists the dataset as "Coming soon," and no license has been set. What can be downloaded now is the pretrained weights and the post-training code. According to the GitHub documentation, post-training on a new task takes four hours on one node with eight H200 GPUs.

For details, see [AIRoA-0 Robot Model Learns Two-Arm Tasks From Handheld Gripper Demos Alone](https://blog.pebblous.ai/blog/airoa-0-handheld-gripper-data/en/).

## Runway Releases Praxis-1, a 27B Open-Source Model That Predicts Video and Robot Motion Together

Video generation company Runway released the robot control model [Praxis-1](https://runway.com/news/company-news/praxis-1-is-now-available) under the Apache 2.0 license on November 11. The release covers the weights, inference code and fine-tuning code. Praxis-1 is a 27B-parameter mixture-of-experts (MoE) diffusion transformer that takes an instruction, camera frames and the robot's current pose and outputs a short clip of upcoming video together with 1.6 seconds of motion. It loads directly in LeRobot, Hugging Face's robot learning toolkit, and the standard version needs 80GB of GPU memory.

According to Runway's [research page](https://runway.com/research/praxis-1-video-pretraining-to-robot-control), Praxis-1 succeeded in 555 of 1,200 trials, or 46.2%, on NVIDIA's simulation benchmark RoboLab-120, the highest among open-weight models. It ranks fifth on the full leaderboard. In tests on a physical Franka arm, it succeeded 88 times in 100 trials across 10 tasks. Feeding the model the actual future video instead of the future video it imagined cut motion error from 5.71cm to 1.14cm.

Runway said in its announcement that web video is as good a pretraining source as teleoperated robot video, but the research page has no experiment comparing the two directly. The mid-training data was 58% human first-person video, 20% general video and 18% robot video, and the total volume of training data was not disclosed. With the released fine-tuning code, companies can test the claim themselves on their own robots and their own video.

For details, see [Runway Releases Praxis-1, an Open-Source Robot Model That Predicts Video and Motion Together](https://blog.pebblous.ai/blog/runway-praxis-1-world-action-model/en/).

## Hub Labs Releases HubEgo-100K, 10,124 Hours of First-Person Video Shot at Work

San Francisco-based Hub Labs released the first version (v1.0) of [HubEgo-100K](https://huggingface.co/datasets/HubLabs/HubEgo-100K), a first-person video dataset for robot learning, on Hugging Face and posted an [arXiv paper](https://arxiv.org/abs/2611.21938) on November 16. It holds 10,124 hours and 72,754 episodes of unscripted 1080p video that 12,227 contributors shot with phones mounted on their heads while doing their own jobs, and 82.6% of it comes from workplaces rather than homes. The license is CC BY 4.0, which allows commercial use.

The paper picked six data properties that earlier studies have linked to robot policy performance and measured each one on its own dataset. At least one hand is visible in 94.7% of frames, and no single contributor accounts for more than 0.22% of the total hours. The paper contains no experiment training a robot policy on the data, and the authors wrote that they will add baseline experiments in the next version.

According to the Hugging Face data card, a second release on November 23 brought the total to 20,113 hours, and the target, as the name says, is 100,000 hours. The video contains no action values such as robot joint positions or gripper commands.

For details, see [HubEgo-100K Releases 10,000 Hours of On-the-Job Video for Robot Learning](https://blog.pebblous.ai/blog/hubego-100k-egocentric-work-video/en/).

## Hugging Face Open-Source Report Ranks Robotics Datasets Second Only to Text Generation

Hugging Face published its twice-yearly report, ["State of Open Source on Hugging Face: Fall 2026,"](https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026) on November 30. According to the report, robotics datasets on Hugging Face now outnumber every task category except text generation. Among about 50 model tasks, robotics rose from 40th place in 2022 to second in 2026. Robotics and evaluation datasets combined grew 15-fold in one year.

Most robotics tags are tags for LeRobot, Hugging Face's robot learning toolkit, and both tags peaked in November. By downloads over the last 30 days, AgiBot's AgiBotWorld2026 and Peking University's Open-HumanWAM-50K each passed 900,000. The report noted that Chinese robotics organizations such as AgiBot, Galaxea, Sharpa, Ant Group's Robbyant and Unitree are releasing datasets and policy models together. Covering the report on December 1, [TechCrunch](https://techcrunch.com/2026/12/01/theres-a-lot-of-open-source-robotics-data-all-of-a-sudden/) described thousands of individuals uploading recordings of their own robots and called the trend good news for robotics projects that have counted on reaching a critical mass of data as their path to autonomy.

The report counts datasets and downloads. Teams that want to train on public robot data still need to check the robot model and recording method of each dataset, even when they are uploaded in the same LeRobot format.

## India's IT Ministry Asks Home-Services Platforms How They Collect Workers' First-Person Video

Indian tech outlet [Analytics India Magazine (AIM)](https://analyticsindiamag.com/deep-tech/indias-physical-ai-data-boom-has-a-dirty-secret) reported on December 3 on how training data for physical AI is being collected in India. Citing a report by The Economic Times, AIM said India's Ministry of Electronics and Information Technology (MeitY) asked home-services platforms in November how they collect first-person video and sensor data from workers. The questions covered consent, privacy inside homes, retention, and transfer of Indian data to overseas AI developers. MeitY had earlier examined a small physical AI data pilot by Pronto, an instant home-help startup, over privacy concerns, and Pronto told AIM that it did not retain customer data or pass it to outside AI labs such as Human Archive.

Collection firms mount cameras on workers' heads to film their work. Himanshu Kumar, co-founder and CEO of capture-device maker Akai Space, said some rigs use six cameras for a wider field of view. Yashwanth B S, co-founder of Modal Robotics, said the company gives about 40% of project revenue to workers and about 20% to the people who allow filming on their premises, and told AIM, "Middlemen are the biggest problem."

Astha Kapoor, co-founder of the Aapti Institute, questioned whether workers can refuse filming when an employer asks, and said it is unclear whether the footage also goes to factories for productivity analysis or surveillance. Ayush Rungta, a partner at Deloitte India, said training footage should not automatically feed performance reviews and that workers should be able to decline or withdraw without penalty. The rules under India's Digital Personal Data Protection (DPDP) Act, passed in 2023, were notified in November 2025, but most obligations apply from May 2027.

More articles from the physical AI series are collected on the [Physical AI series](https://blog.pebblous.ai/series/physical-ai/en/) hub.

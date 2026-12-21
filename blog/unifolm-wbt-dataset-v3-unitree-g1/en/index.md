---
title: Unitree Releases 300 Hours of G1 Humanoid Teleoperation in UnifoLM-WBT-Dataset
subtitle: 25,760 human-piloted home and warehouse demos, free for commercial use
date: 2026-12-22
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Unitree Releases 300 Hours of G1 Humanoid Teleoperation in UnifoLM-WBT-Dataset

_25,760 human-piloted home and warehouse demos, free for commercial use_

## Executive Summary

> [!callout]
> Chinese robot maker Unitree has released UnifoLM-WBT-Dataset V3.0, a whole-body manipulation dataset for its G1 humanoid, on Hugging Face. It records people remotely piloting a G1 through chores and object handling in eight settings, including bedrooms, kitchens, warehouses and shops. Unitree puts the total at more than 300 hours, 25,760 episodes and 213 tasks. Every frame bundles video from four cameras on the head and both wrists, the robot's joint state, and the operator's body pose.

> On December 21, Pebblous opened the config files and dataset cards of all 213 repositories in the V3.0 collection. All 213 carry an Apache-2.0 license, which allows commercial use, and the episode total matches Unitree's figure of 25,760. Dividing frame counts by the recording rate gives about 307 hours. An earlier version of the data already went into VioLA, a humanoid policy from ETH Zürich and partner labs, and a real G1 running VioLA reached an 88.6% success rate on manipulation tasks.

> Some points need checking. All 213 repositories are recorded at 30 frames per second, and a commenter under the release post noted that the whole-body controller SONIC runs at 50Hz. The VioLA team also converted this data to 50Hz before using it. Coverage across the three end-effectors is uneven: 198.5 hours for the BrainCo hand, 100.1 hours for the Inspire hand and 8.4 hours for the Dex1 gripper. The two hands store finger values in opposite directions and in a different order. No dataset card marks success or failure or states how episodes were filtered.

## Unitree's UnifoLM-WBT-Dataset V3.0 Holds 25,760 Teleoperated G1 Demonstrations

Unitree announced [UnifoLM-WBT-Dataset V3.0](https://huggingface.co/blog/unitreerobotics/unifolm-wbt-smpl-dataset-v30) on its Hugging Face blog on December 17. WBT stands for Whole-Body Teleoperation: a person moves, and the G1 copies the movement while the data is logged. The eight settings are bedroom, kitchen, living room, logistics, office, restaurant, bathroom and shop, and Unitree says the robot handled more than 200 kinds of objects.

Each task has its own repository. The repository names spell out the end-effector and the task, as in `G1_WBT_SMPL_Brainco_Take_Out_The_Rubbish`. The data uses version 3.0 of LeRobot, Hugging Face's robot learning toolkit, so a user can stream only the tasks they need instead of downloading everything. Pebblous found that the 213 repositories were created between December 9 and 11.

V3.0 is the third version of the dataset. Unitree said on X that it began releasing the first version on March 5, 2026, and has kept adding to it. Each version has its own collection on Hugging Face. By Pebblous's count, the V1.0 collection holds 55 repositories with 12,641 episodes and V2.0 holds 34 repositories with 11,217. The structure that stores operator pose in SMPL format first appeared in V2.0, and 16 of the V2.0 repositories reappear unchanged in the V3.0 collection. Unitree has not described what changed between versions.

Chinese tech outlet Pandaily covered the release on December 19. It reported Unitree's explanation that humanoid tasks tangle walking, balance, arm coordination and object handling together, so they need data with aligned whole-body trajectories. Unitree's release post does not say which models, if any, were trained on the data.

## UnifoLM-WBT Spec Sheet: Four Cameras and 36 Body-State Values

Each repository's config file (`meta/info.json`) and dataset card list the recorded fields and their sizes. Of the 36 robot-state values, the first 7 give the torso's position and orientation and the other 29 are joint angles. The action side holds rotations for 24 joints of the operator's body, wrist targets and finger commands. The table combines the release post, the dataset cards and Pebblous's count across all 213 repositories.

| Item | Details |
| --- | --- |
| Sensors | 4 RGB cameras (head stereo left and right, left wrist, right wrist) · 480×640 each, AV1-compressed · robot joint state · 3 end-effectors (BrainCo hand, Inspire hand, Dex1 gripper) |
| Time sync | Each frame ties four videos plus state and action to a single `timestamp` · hardware sync across cameras and sensor latency are not documented |
| Sampling rate | 30fps in all 213 repositories · video, state and action share the same rate |
| Labels | State: torso position and orientation 7 + joints 29 = 36 values, finger state 12 values (2 for Dex1) · Action: operator SMPL pose, 24 joints × 3 rotation values, wrist targets 6 values, finger commands 12 values (2 for Dex1) · one task description sentence · no success or failure flag |
| Tasks | 213 repositories (213 tasks per Unitree) · 8 settings · 200+ object types · 206 distinct task names once the end-effector is removed |
| Scale | 25,760 episodes · 33,161,304 frames · about 307 hours (frames ÷ 30) · 42.9 seconds per episode on average |
| License | Apache-2.0 in all 213 repositories (checked 2026-12-21) · the release post itself does not mention a license |
| Models trained on it | No model trained on V3.0 has been published · earlier versions were training data for VioLA (a humanoid policy built on GR00T N1.7) and WholeBodyWAM (a whole-body motion prediction model) |

▲ UnifoLM-WBT-Dataset V3.0 specifications. | Sources: [Unitree's Hugging Face blog](https://huggingface.co/blog/unitreerobotics/unifolm-wbt-smpl-dataset-v30) · meta/info.json and dataset cards of the 213 repositories in the [V3.0 collection](https://huggingface.co/collections/unitreerobotics/unifolm-wbt-dataset-v30-6b1a144e15b8dddf45816f8b) (Pebblous count, 2026-12-21)

SMPL is a standard human body model that represents the body as a skeleton of 24 joints. Storing the operator's pose in this format lets the data line up with models trained on human motion datasets that use the same coordinates. The dataset card describes these values as "the human motion the robot should follow." Neither the dataset card nor the release post says what equipment captured the operator's pose.

All 213 dataset cards follow one template. They name each recorded field and its range, then close with a line thanking LeRobot. They do not state the collection period, the number of operators, whether failed attempts were removed, or what counts as completing a task.

## 198.5 Hours for the BrainCo Hand, 8.4 Hours for the Dex1 Gripper

The release post presents the three end-effectors side by side but gives no hours for each. Pebblous split the repositories by the robot type (`robot_type`) value in each config file and counted.

| End-effector | Repos | Episodes | Hours | Avg. episode length |
| --- | --- | --- | --- | --- |
| BrainCo five-finger hand | 126 | 15,340 | 198.5 (64.6%) | 46.6s |
| Inspire five-finger hand | 75 | 9,030 | 100.1 (32.6%) | 39.9s |
| Dex1 two-finger gripper | 12 | 1,390 | 8.4 (2.7%) | 21.8s |
| Total | 213 | 25,760 | 307.0 | 42.9s |

▲ Hours are each repository's total frame count divided by 30. | Source: meta/info.json of the 213 repositories in the V3.0 collection (Pebblous count, 2026-12-21)

All 12 Dex1 gripper repositories are pick-and-place tasks with objects such as bread, chicken drumsticks, towels and bowls. Their average episode, at 21.8 seconds, is about half as long as those recorded with the five-finger hands. Anyone training a gripper-equipped G1 on long household tasks has 8.4 hours to work with.

Task sizes also vary widely. Episodes per repository range from 50 to 600, with a median of 80. Of the 213 repositories, 27 have only 50 episodes and 136 have 100 or fewer. The largest, the BrainCo take-out-the-rubbish repository, holds 600 on its own, and the top 10 repositories hold 4,500 episodes, 17.5% of the total. Mixing all 213 repositories as they are would let a handful of tasks take a large share of the training signal.

There are 213 repositories but only 206 task names once the end-effector is dropped, because 7 tasks were recorded with two different end-effectors. Those 7 pairs are the only records of the same task done with different end-effectors. For anyone comparing how one motion changes across devices, they are the place to start.

The two five-finger hands write the same-named values differently. According to the dataset cards, an Inspire finger value of 0 means closed and 1 means open, while for the BrainCo hand 0 means open and 1 means closed. The order differs too: Inspire starts from the index finger and BrainCo from the thumb. Both hands use the same field name (`observation.state.hand_state`) and the same 12-value size. Feeding both into one model means aligning direction and order first. The Dex1 gripper runs from 5.5 (open) to 0 (closed).

## UnifoLM-WBT Records at 30fps While the SONIC Controller Runs at 50Hz

Unitree's release post does not give a recording rate. The config files of all 213 repositories say `fps: 30`. Video, robot state and operator pose were all logged 30 times a second.

One reader raised this in the comments under the release post. User linden713 wrote: "It's a pity the dataset is only 30fps, considering SONIC runs at 50fps." SONIC is a humanoid whole-body motion tracking model published by NVIDIA researchers and collaborators, used as a low-level controller that turns human motion into robot joint commands. As of December 21, Unitree had not replied.

At least one study has dealt with this gap directly. The VioLA paper uses SONIC v1.1 as its body controller and states that "Control runs at 50 Hz." The authors converted all five of their training data sources, UnifoLM-WBT included, to 50Hz. WholeBodyWAM, from the Beijing Innovation Center of Humanoid Robotics and others, executes its policy's actions at 30Hz instead. Whether 30fps recording is a problem depends on the rate of the controller that consumes it.

Stretching 30fps data to 50Hz means interpolating frames that were never recorded. For smoothly changing values such as joint angles, the interpolation error is small. Where values jump, such as the moment fingers close or a hand touches an object, the interpolated motion can drift from what actually happened. Pebblous's view is that teams using a 50Hz controller should check the interpolated contact segments separately.

## VioLA and WholeBodyWAM Trained on Earlier UnifoLM-WBT Versions

No training results on V3.0 have been published yet. Two papers are known to have used earlier versions as training data, and both appeared before the V2.0 and V3.0 repositories were created.

[VioLA](https://arxiv.org/abs/2610.12435) is a humanoid policy posted to arXiv on October 8 by researchers from ETH Zürich, the Max Planck Institute for Intelligent Systems, the University of Tübingen and others. It builds on NVIDIA's robot foundation model GR00T N1.7 and was trained on human demonstration video mixed with four sets of robot demonstrations. Table 1 in the paper's appendix lists 2,854 episodes from UnifoLM-WBT, or 24.75 hours after conversion to 50Hz. That is 8.9% of the 31,988 training episodes in total. On a real G1 fitted with Inspire hands and without per-task fine-tuning, the authors report a 100% success rate on locomotion and posture tasks and 88.6% on manipulation tasks, over 13 tasks with 5 trials each.

[WholeBodyWAM](https://arxiv.org/abs/2609.18197) is a whole-body motion prediction model from researchers at Nankai University, the Beijing Innovation Center of Humanoid Robotics and others. The team converted human motion video and 11 robot datasets into a single 63-dimensional motion format to build UniMotion-4K, a motion pretraining set. Of its 1,196,017 sequences, 8,989 come from UnifoLM-WBT, a 0.75% share.

Neither paper reports results from training on UnifoLM-WBT alone, so its contribution to performance was never measured separately. Unitree has not said whether it trained its own models on the data.

When both papers came out in October, the repositories on Hugging Face were from V1.0, which contains no operator SMPL pose. Pebblous's reading is that no paper has yet tested how useful V3.0's headline feature, the operator pose record, is for training.

## Four Checks Before Downloading UnifoLM-WBT

[EgoREACH](/blog/egoreach-egocentric-workplace-stereo-dataset/en/), covered earlier in this Physical AI series, had no license for its full dataset. UnifoLM-WBT states Apache-2.0 in every repository, which gives a clear basis for judging commercial use. The three sets of real G1 demonstrations the VioLA team gathered for training came to a little over 49 hours after 50Hz conversion. UnifoLM-WBT V3.0 alone is more than six times that. The dataset cards, however, only describe what the data contains, not which recordings were kept or dropped.

In the [Data Greenhouse](/blog/ai-tool-vs-data-greenhouse/en/), Pebblous splits training data by collection condition and measures the distribution before using it. Applied to the 213 repositories, that approach surfaced four items.

- **License**: licenses are set per repository, so recheck each one on the day you download it. As of December 21, all 213 are Apache-2.0.
- **Recording rate**: compare the 30fps recording with your controller's rate (SONIC runs at 50Hz), and if you convert, inspect the interpolated segments where fingers touch and grip.
- **Distribution by end-effector**: BrainCo 64.6%, Inspire 32.6%, Dex1 2.7%, with 50 to 600 episodes per repository. The two hands' finger values run in opposite directions and orders.
- **Success and failure ratio**: the dataset cards do not mark it. There is no way to tell whether failed attempts are mixed in or only successes were kept, so users need to check a sample of the video themselves.

The first three items can be checked from the config files and dataset cards alone. The success and failure ratio cannot be determined from public information. If Unitree stated it in one line on the dataset cards, users would need far less sample review.

<!-- stat-card -->
**Editor's Note** — Repository counts, episodes, frames, recording rate, license and hours by end-effector were tallied on December 21, 2026, by reading the meta/info.json files and dataset cards of all 213 repositories in the V3.0 collection through the Hugging Face API. Hours are frame counts divided by 30. We did not download or open episode video or state values, so we could not confirm whether failed attempts are actually mixed in or how large the interpolation error is. Hours per setting could not be counted because the dataset cards carry no setting information.

## References

### Official Documents

- 1.Unitree Robotics. (2026). "[UnifoLM-WBT-Dataset V3.0](https://huggingface.co/blog/unitreerobotics/unifolm-wbt-smpl-dataset-v30)." Hugging Face Blog, 2026-12-17.
- 2.Unitree Robotics. "[UnifoLM-WBT-Dataset V3.0](https://huggingface.co/collections/unitreerobotics/unifolm-wbt-dataset-v30-6b1a144e15b8dddf45816f8b)." Hugging Face collection (213 repositories).
- 3.Unitree Robotics. "[G1_WBT_SMPL_Brainco_Take_Out_The_Rubbish](https://huggingface.co/datasets/unitreerobotics/G1_WBT_SMPL_Brainco_Take_Out_The_Rubbish)." Example dataset card.

### Academic Papers

- 4.Albaba, M. et al. (2026). "[VioLA: Learning Generalist Humanoid Control Policies from Human Data](https://arxiv.org/abs/2610.12435)." arXiv:2610.12435.
- 5.Zhang, B. et al. (2026). "[WholeBodyWAM: Learning Whole-Body World Action Models with Scalable Motion Priors](https://arxiv.org/abs/2609.18197)." arXiv:2609.18197.
- 6.Luo, Z. et al. (2026). "[SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control](https://arxiv.org/abs/2511.07820)." Science Robotics 11(117).

### Press

- 7.Pandaily. (2026). "[Unitree Open-Sources 300-Hour UnifoLM-WBT-Dataset V3.0 for Humanoid Manipulation](https://pandaily.com/unitree-open-sources-unifolm-wbt-dataset-v3-humanoid-manipulation)." 2026-12-19.

This article is a dataset entry (PA-1) in the [Physical AI series](/series/physical-ai/en/). The other articles in the series are collected on the series hub. Earlier dataset entries include [EgoREACH Releases 433 Hours of Stereo Work Video for Robot Learning](/blog/egoreach-egocentric-workplace-stereo-dataset/en/) and [HuGEM Humanoid Dataset: Trained Robot Ignores Which Hand to Use Half the Time](/blog/hugem-humanoid-instruction-dataset/en/).

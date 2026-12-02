---
title: EngineAI
subtitle: Pretrained on human video, it averaged 93.75% across eight T800 tasks
date: 2026-12-03
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# EngineAI

_Pretrained on human video, it averaged 93.75% across eight T800 tasks_

## Executive Summary

> [!callout]
> Chinese humanoid maker EngineAI has released Awaken-HI, a humanoid robot model pretrained on about 50,000 hours of first-person video and whole-body motion recorded by people. The company published it as an [arXiv paper](https://arxiv.org/abs/2611.26420) on November 19. The training data, Awaken-Human, comes from people wearing one VR headset and five body trackers while doing more than 100 kinds of work in homes, workplaces, stores and warehouses. The model learns to predict both the human motion and that motion mapped onto robot joints.

> According to Table 2 of the paper, Awaken-HI averaged 93.75% across eight tasks on EngineAI's own humanoid, the T800. GR00T N1.7 scored 58.75% and π0.5 scored 57.5% after post-training on the same roughly 150 hours of teleoperation data from that robot. The authors also report that raising the human data from 5,000 to 50,000 hours lifted the average success rate on three household tasks from 56.7% to 90.0%.

> Some points still need checking. Every number comes from EngineAI's own robot in EngineAI's own test setting, with 10 trials per task, and no outside group has reproduced them yet. On a single task, the gap between 90% and 100% is one trial. Only 200 hours of the data can be downloaded from Hugging Face right away; another 800 hours require approval. For the model weights and code there is only a plan for staged release. The paper also states that when human motion is mapped onto robot joints, an average hand orientation error of 15.6 degrees remains.

### Key Figures

Source: [Awaken-HI: Scaling Humanoid Intelligence with Whole-Body Human Experience](https://arxiv.org/abs/2611.26420) (arXiv:2611.26420, 2026-11-19) · [Awaken-Human on Hugging Face](https://huggingface.co/datasets/EngineAI-Embodied/Awaken-Human)

The first card gives the size of the human data used for pretraining, the second the real-robot result, the third the effect of adding human-motion prediction, and the fourth how much of the data anyone can download today.

<!-- stat-card -->
**~50,000 h** — First-person human data — Stereo video + whole-body motion, 17.02 million episodes

<!-- stat-card -->
**93.75%** — Average over 8 T800 tasks — 75 of 80 trials. Baselines: 57.5% and 58.75%

<!-- stat-card -->
**13.3→43.3%** — Adding human-motion output — Real-robot average in the reduced 5,000-hour run

<!-- stat-card -->
**200 h** — Downloadable now — 0.4% of the total. 800 h after approval, non-commercial research only

## Awaken-Human: 50,000 Hours From a Headset and Five Trackers

EngineAI posted the Awaken-HI paper to arXiv on November 19. The author field lists EngineAI alone, with no individual names, and the license is CC BY-NC-SA 4.0. The paper introduces both the dataset, Awaken-Human, and the model, Awaken-HI. EngineAI builds the T800 humanoid, and every real-robot evaluation in the paper was run on a T800.

Robot manipulation models usually learn from demonstrations collected by people teleoperating a robot. Each robot needs its own operator, which makes the hours hard to scale. EngineAI chose to record people doing the work themselves, with no robot involved. A collector wears one PICO VR headset and five trackers on the body while working. The headset's stereo cameras capture video at eye level, and PICO's body tracking records the skeletal motion at the same time.

The paper puts the full collection at about 50,000 hours, 17.02 million episodes, 5.41 billion pose frames and 11.18 million valid language instructions. It spans four kinds of scene (homes, workplaces, retail stores and storage areas) and more than 100 skills. The table below gathers the processing steps we found in the paper and on the Hugging Face data card. Items the paper does not cover are marked "not stated".

| Item | Details |
| --- | --- |
| Capture rig | One PICO headset + five body-worn trackers. Records stereo RGB video and skeletal sequences together |
| Time sync | Video and skeleton are described only as "synchronized". Recording rate (Hz) and sync error: not stated |
| Depth estimation | Fisheye stereo frames are rectified with calibration values, then Fast-FoundationStereo computes disparity, which is converted to metric depth |
| Hand reconstruction | An in-house model estimates 21 keypoints per hand. Segments where the hands are rarely in view are dropped as below quality |
| Mapping to robot motion | GMR-based retargeting to the T800. The paper says it cut mean hand position error from 16.423 cm to 2.422 cm and orientation error from 39.590° to 15.596° |
| Filtered segments | Segments where the body's root position breaks off, segments beyond the robot's joint limits, and segments with large wrist alignment error. Share filtered out: not stated |
| De-duplication | Demonstrations are clustered on V-JEPA 2 features to thin out overlaps and balance scene shares. The same features pick a fixed 100-hour validation set |
| Number of collectors | Not stated |
| Public release | 200 hours on Hugging Face (163.88 GB compressed, 12,698 recordings). A further 800 hours after an access request and manual approval. Both releases fall under EngineAI's academic research license (non-commercial, no redistribution) |

▲ Awaken-Human composition and processing | Sources: [arXiv:2611.26420](https://arxiv.org/html/2611.26420) · [Hugging Face data card](https://huggingface.co/datasets/EngineAI-Embodied/Awaken-Human)

The Hugging Face data card notes separately that the statistics for the 50,000 hours do not describe the downloadable 200-hour subset. By file metadata, the public portion holds 198.482 hours of video.

## Awaken-HI Predicts Human Motion and Robot Motion Together

Awaken-HI is a VLA model, meaning it takes camera images and a language instruction and outputs robot actions. In the paper's design, Qwen3-VL reads the head-camera images and the instruction, and an action module (a shared action expert) takes that output and generates motion. Three output branches sit on top of this shared module: T800 robot actions (40 dimensions), human whole-body motion (161 dimensions) and wrist pose (18 dimensions). Auxiliary outputs predict current and future depth maps and the name of the subtask currently under way.

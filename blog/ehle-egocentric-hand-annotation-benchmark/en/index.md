---
title: EHLE Exam Finds Auto-Labeling Tools Still Miss Hands in First-Person Video
subtitle: On 3,600 clips, nine labeling tools often confuse whose hand and which hand
date: 2026-12-07
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# EHLE Exam Finds Auto-Labeling Tools Still Miss Hands in First-Person Video

_On 3,600 clips, nine labeling tools often confuse whose hand and which hand_

## Executive Summary

> [!callout]
> EHLE (Ego Hands' Last Exam), a test set for comparing tools that automatically label hands in first-person video under the same conditions, is now public. According to a technical report that a research team at Ropedia, a Singapore company that collects first-person data, posted to arXiv on December 3, EHLE holds 3,600 five-second stereo clips sorted into 13 hard conditions, such as hands crossing, gloved hands and another person's hand entering the frame. The team ran eight hand-detector configurations and nine auto-annotation pipelines, which produce finished labels end to end, on these clips.

> The paper concludes that finding the hand is still the bottleneck. The seven outside pipelines, excluding Ropedia's own products, missed 11.8% to 35.8% of the wearer's hands in the reference labels. Even after a hand was found, tools made separate errors on whether it belonged to the camera wearer or someone nearby, and on whether it was the left or the right hand. The public tool EgoHand had a left/right error of 15.5% when scored over whole hand-crossing clips, but 31.0% when only the 0.4-second stretch in which the hands actually cross was scored. In a blind review of 600 clips of published labels from Lightwheel, GenRobot and Xperience-10M, Ropedia's stereo pipeline scored higher than the released labels on all three sources.

> Some points need checking. The company that built the exam also built the top-ranked product. The reference labels started from the output of Ropedia's stereo pipeline and were then corrected by people, and the paper itself notes that this shared starting point could affect the comparison. The blind-review graders belong to Ropedia's in-house quality review team, and of the three sources, Xperience-10M's released labels were made by an earlier version of Ropedia's own pipeline. The dataset is licensed CC BY-NC 4.0, so it cannot be used for commercial training.

## Ropedia Releases the EHLE Hand-Label Exam

The Ropedia research team posted "Ego Hands' Last Exam" (arXiv 2612.05796) to arXiv on December 3, 2026. It is a technical report that has not gone through conference review, and only one version, v1, exists. Alongside the paper, the team released the test clips and reference labels on Hugging Face as `ropedia-ai/EHLE` and the evaluation code on GitHub as `Ropedia/EHLE`. Ropedia collects and labels first-person video for robot learning, and it runs a head-mounted capture rig called HOMIE and its own dataset, Xperience-10M.

First-person video of people handling objects serves as material for robots learning hand movements. As this video has grown into thousands of hours, auto-annotation, in which a model rather than a person marks the position, joints and side of each hand, has become common. The paper's introduction says there has been no good standard for comparing the quality of these labels. Its argument is that an average score over a whole video buries failures at hard moments, and that evaluations which hand the model a ground-truth hand box and score only the joints skip the errors made in finding the hand.

The paper splits the job of automatic hand labeling into five tasks: detection, which finds a hand when one is present and reports none when it is absent; ownership, which separates the wearer's hands from other people's; handedness, which assigns the anatomical left or right; temporal continuity, which keeps the same hand under the same identity across frames; and pose, which estimates the positions of the hand joints. EHLE scores the first four together on the same footage.

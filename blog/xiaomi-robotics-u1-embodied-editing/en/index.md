---
title: Xiaomi-Robotics-U1 Edits Robot Camera Views, Lifting Unseen-Layout Success to 82%
subtitle: Edited scenes lift Xiaomi
date: 2026-12-07
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Xiaomi-Robotics-U1 Edits Robot Camera Views, Lifting Unseen-Layout Success to 82%

_Edited scenes lift Xiaomi_

## Executive Summary

> [!callout]
> Xiaomi Robotics has released Xiaomi-Robotics-U1, a 34-billion-parameter model that redraws a robot's camera views. The paper first appeared on arXiv on December 1, 2026, and was replaced by a second version the next day. U1 takes the views from several cameras mounted on a robot and redraws them together, swapping, adding, removing or moving objects or changing the background and lighting, while keeping the views consistent with one another.

> The researchers edited existing demonstration footage with U1, mixed it half-and-half with the originals, and trained the company's own robot policy, XR-1. On five real-world tasks with one to eight hours of demonstrations each, success on layouts the policy had never seen rose from 11.1% (5 of 45 trials) to 82.2% (37 of 45). On the 12-task RoboDojo simulation benchmark, the comparable success rate went from 4.4% to 16.3%. Layouts the policy had already seen moved less in both settings, and in simulation they were effectively unchanged at 24.6% and 24.4%.

> The data used to build the editor was screened with rule checks, vision-language model checks and physics checks, but the edited views were not filtered again before going into policy training. The edits used for policy training were limited to kinds that do not change what the robot does: backgrounds, tablecloths, lighting and distractor objects. The paper does not compare against a policy trained on the same amount of extra real demonstrations instead of edited views.

## Xiaomi Robotics Releases U1, a Multi-View Robot Image Editor

In arXiv paper 2612.01730, a team of 27 Xiaomi Robotics researchers describes U1 as a multi-view editing model for robots. It is a 34-billion-parameter autoregressive model. Its inputs are the color (RGB) images from three cameras, one on the robot's head and one on each wrist, plus a written editing instruction. Its output is the set of views edited as instructed, with the same object kept in the same place and shape across every view.

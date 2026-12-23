---
title: SO-101 Robot Arm Practices on Its Own, but Retry Caps Show No Clear Savings
subtitle: A retry cap did not cut failure time; demos in one zone won 10 of 10
date: 2026-12-24
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# SO-101 Robot Arm Practices on Its Own, but Retry Caps Show No Clear Savings

_A retry cap did not cut failure time; demos in one zone won 10 of 10_

## Executive Summary

> [!callout]
> A new experiment puts a price on what it costs for the low-cost open-source SO-101 robot arm to practice without a person resetting it. In the paper ["Practice Is Not Free" (arXiv 2611.19979)](https://arxiv.org/abs/2611.19979), independent researcher Vedant Telrandhe and Sushil Sharma of the University of Limerick built a reset-free practice testbed: one 3D-printed SO-101 and two ACT policies that undo each other's work. They logged the time, joint travel and human involvement of every attempt, and ran the real robot for 51 minutes.

> Under a retry cap that calls a human after two consecutive failures, 35.7% of execution time went to failed attempts. Under an uncapped rule that picks the task from the cube's position alone, the figure was 26.6%. The authors report that the difference is not statistically significant (Mann–Whitney p=0.40). A retry right after a failure succeeded at the same rate as any other attempt, and most of the human time came not from the retry rule but from cubes pushed out of the arm's reach. In a separate test, a policy trained on 43 demonstrations gathered inside a small zone succeeded in all 10 trials in that zone. An earlier policy trained on 51 demonstrations spread over a wider area managed 8 of 20.

> Some limits apply. Only five sessions were analyzed (three in condition A, two in condition B), and the authors call the results first measurements rather than hypothesis tests. The cost-aware scheduler the paper proposes never ran on hardware; its effect was estimated by replaying recorded logs. The 10-of-10 result comes from standalone trials with start positions placed by hand, and the same policy succeeded 28 times in 47 inside the autonomous practice loop.

## One SO-101 and Two ACT Policies Reset Each Other for 51 Minutes

Teaching a robot arm a task means repeating the same attempt many times, and after each attempt the object has to go back to its starting place before the next one can begin. When a person handles that reset, every minute of robot practice also costs human time. Reset-free practice hands the reset to the robot as well. Taking the person out does not remove the cost. What remains is time spent on failed attempts, joint motion that wears down the servos, and the number of times a person still gets called in. The testbed Telrandhe and Sharma built records each of the three separately for every attempt.

The paper was posted to arXiv's robotics category (cs.RO) on November 15, 2026. The authors released the code, session logs, trained policies and videos in a [GitHub repository](https://github.com/Vedant2604/so101-cost-aware-scheduler). The title, "Practice Is Not Free," argues that the time, mechanical wear and human help a robot uses while practicing on its own should be counted together.

### 1.1. A 3D-Printed Arm, Two Webcams and a Gamepad

SO-101 is a six-axis robot arm supported by LeRobot, Hugging Face's robotics library. Its parts are 3D-printed and it runs on six Feetech serial servos. According to the paper, the testbed mounts two 720p webcams, one on the wrist and one at the side, and demonstrations were collected by teleoperating with a PS5 gamepad. Policies ran on an RTX 2060 with 6 GB of memory, and training used a rented RTX 5090.

### 1.2. Place and Retrieve: Each Policy's End State Is the Other's Start

The task is moving a single cube. The place policy puts a cube from a taped zone on the table into a tray, and the retrieve policy takes the cube from the tray back to the table zone. Because the state one policy leaves behind is the other's starting state, practice continues without a person putting the cube back each time. Both policies are ACT (ResNet-18 backbone, 52 million parameters, predicting 100 action steps at a time). Place was trained on 43 demonstrations collected inside the zone. Retrieve was first trained on 51 demonstrations, then retrained on 76 after adding 25 demonstrations that start from failure states.

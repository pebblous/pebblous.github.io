---
title: Humanoid World Virtual Test Scores Run 23 Points Above the Real Robot
subtitle: On a real Unitree G1, rankings held but success fell 23.1 points
date: 2026-12-10
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Humanoid World Virtual Test Scores Run 23 Points Above the Real Robot

_On a real Unitree G1, rankings held but success fell 23.1 points_

## Executive Summary

> [!callout]
> [Humanoid World](https://arxiv.org/abs/2612.11498), a humanoid robot benchmark built from 50 real homes, hotels, restaurants and offices rebuilt as virtual spaces, has been posted to arXiv. A team of 19 researchers led by the MARS Lab at Nanyang Technological University created the scenes with LiDAR scanning and 3D Gaussian splatting, and filled them with 100 tasks and 100 demonstrations per task. The researchers then moved policies trained in this virtual test ground onto a real Unitree G1 humanoid and measured how well the virtual scores predicted the real results.

> According to the paper, three policies (GR00T N1.7, Ψ0 and ACT) were each tested 50 times per task on three basic tasks with the real robot. The Pearson correlation between simulated and real success rates was 0.910, and no policy that ranked lower in simulation came out ahead on the real robot. Real success was 23.1 percentage points lower than simulated success on average. Cabinet closing dropped by 6 points and basket carrying by 28 to 32 points, so the size of the drop depended on the task. On a multi-step pedal bin task, all three policies failed both when trained in simulation alone and when trained on 10 real demonstrations alone. Adding those 10 demonstrations to the simulation-trained GR00T N1.7 brought it to 40%.

> Some points need checking. The 0.910 correlation and the 23.1-point average gap come from nine pairs: three tasks times three policies. The paper's text gives real-robot numbers for only four of those pairs; the rest appear only in a figure. No experiment isolates how much the photorealism of the virtual scenes contributed to real-robot success. The scenes, assets, demonstrations and evaluation code are described as to be released, and the code entry on the project page still reads "Coming soon."

## NTU Researchers Release Humanoid World, Built From 50 Real Spaces

The paper, "Humanoid World: A Comprehensive Benchmark for Humanoid Loco-Manipulation from Simulation to the Real World," appeared on arXiv (2612.11498, cs.RO) on December 7, 2026. It has 19 authors, affiliated with the MARS Lab at Nanyang Technological University (NTU) in Singapore, the University of Trento in Italy, the robot hand company Sharpa and Singapore's Embodied AI Centre, among others. The corresponding authors are Jiahua Dong and Jianfei Yang. The team posted result videos on a [project page](https://humanoidworld.github.io/).

The benchmark targets tasks that combine a humanoid's locomotion and manipulation. Opening a fridge door, pushing a cart or walking with a basket all require the robot to move its whole body while handling objects. The researchers started from the observation that there is no common yardstick for testing such tasks in the spaces where people actually live.

### 1.1. Fifty Scenes Rebuilt With LiDAR and 3D Gaussian Splatting

The scenes come from scans of 50 real indoor spaces. According to the paper's appendix, 26 are commercial, 10 are office, 12 are residential and 2 are industrial. The residential spaces include apartments and dormitories, and the industrial ones include a workshop and an equipment room. The researchers scanned them with a Hesai Kosmo One spatial camera, which captures LiDAR and calibrated camera footage together.

Appearance was reconstructed with 3D Gaussian splatting (3DGS), a technique that scatters a huge number of small, semi-transparent blobs (Gaussians) through space to render a photo-like scene. Collision geometry for fixed structures such as walls and floors was built separately from the LiDAR point cloud, and the two results were aligned in the same coordinate frame. The paper reports reconstruction quality across the 50 scenes of 25.74 dB PSNR, 0.92 SSIM and 0.18 LPIPS. In a survey of 96 participants, people compared views from this benchmark and from other humanoid simulators against real photos and rated their realism on a 1-to-5 scale.

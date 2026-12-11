---
title: RoboCap-10k Releases 10,000 Hours of Hand Work Filmed on the Job
subtitle: Camera caps worn on shift in 11 countries track hand joints within 1cm
date: 2026-12-12
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# RoboCap-10k Releases 10,000 Hours of Hand Work Filmed on the Job

_Camera caps worn on shift in 11 countries track hand joints within 1cm_

## Executive Summary

> [!callout]
> Researchers at Grounded Superintelligence and BitRobot have released RoboCap-10k on [Hugging Face](https://huggingface.co/datasets/groundedsi/RoboCap-10k), a robot-learning dataset of first-person video shot while people in 11 countries did their actual jobs. Employees of partner companies wore a 250g cap fitted with six cameras and went about their usual work. The result is 10,000 hours of hand tasks such as sewing, harvesting, food preparation and assembly, each paired with head position, the joint positions of both hands and text captions.

> The [paper](https://arxiv.org/abs/2611.26916) puts label accuracy up front, in numbers. Stereo calibration error is below one pixel on every device, and hand-joint position error is 4.5mm on a motion-capture test set and 9.2mm on an internal company test. That is tighter than the "centimeter precision" the project page advertises. These errors, however, were measured on separate test footage, and every 3D label in the 10,000 hours is a model estimate.

> Some points still need checking. The text captions were written by Gemini 3.8 Flash, and people reviewed 1,000 hours of them, or 10%. The paper contains no experiment that trains a robot policy on the data, and the dataset's `action` field is a placeholder rather than a recorded control signal. Sage WAM, a model that third-party Nirvana AI trained mostly on this data, reports a median wrist-position error larger than a baseline that simply predicts no movement. The face-blurring detector has a recall of 77.3%.

## RoboCap-10k Logs 10,000 Hours at Workplaces in India, Nigeria, Colombia and Eight Other Countries

The RoboCap-10k paper went up on arXiv's robotics section as v1 on November 20, 2026. It lists 15 authors, with Kheri Hughes as first author, all affiliated with Grounded Superintelligence and BitRobot. The paper does not say how the work was split between the two organizations. It is a preprint and has not been peer reviewed.

The capture device was announced separately a month earlier. The same group's [RoboCap platform paper](https://arxiv.org/abs/2610.07217) (arXiv 2610.07217, v1 on October 5) covers the cap and Grounded API, the software that turns its footage into 3D. In that paper the authors claim state-of-the-art results on public benchmarks for localization, depth estimation and hand tracking. RoboCap-10k is the second paper, releasing the data collected with that device.

The footage comes from India, Nigeria, Colombia, the United States, the United Kingdom, Mexico, Chile, Malaysia, the Philippines, Indonesia and Spain. According to the paper, the wearers were not newly recruited actors or crowdworkers but existing employees of partner companies. They wore the device during regular paid shifts of 6 to 12 hours, with no script or staging. In each country a local lead signed up partner companies, rotated devices and trained wearers. Recordings were offloaded from the devices and uploaded to the cloud every one to three days.

The dataset totals 10,008 hours across 1,378,462 episodes. Each episode runs between 10 and 600 seconds, with a median of 17.8 seconds. By hours, the four largest task categories are sewing and stitching (14.9%), crop harvesting and farming (10.7%), food cutting and processing (9.6%), and crafts and assembly (9.4%). Together they make up 45% of the total.

![Nine workplace examples released with the RoboCap-10k paper — agriculture harvest to logistics packing, each panel pairing the wearer's first-person video with a 3D point-cloud reconstruction and a device-wearing icon](https://arxiv.org/html/2611.26916v1/figs/teaser_3x3.jpg)
*▲ Nine workplace examples from the RoboCap-10k paper: agriculture harvest, a laboratory, food cooking, automotive repair, retail produce, logistics packing and more, each panel showing the wearer's first-person video, a 3D point-cloud reconstruction and a device icon. | Source: Figure 1, [arXiv:2611.26916](https://arxiv.org/abs/2611.26916)*

## RoboCap-10k Spec Table: A 250g Cap With Six Cameras and Two IMUs

The RoboCap device carries six global-shutter cameras, which expose the whole frame at once. A forward-facing stereo pair and a second stereo pair that follows the wearer's gaze toward the hands both use fisheye lenses (180°×112° field of view), with baselines of 86.8mm and 106.2mm. Two side-facing wide-angle cameras cover 161°×98°, angled 85° out from straight ahead and 30° down. Two inertial measurement units (IMUs) track motion. Storage is 214.5GB, and a tethered 10,000mAh battery runs the device for about six hours. The specs confirmed in the paper and the dataset card are as follows.

| Item | Details |
| --- | --- |
| Sensors | Six global-shutter cameras (1920×1080 · 2 forward stereo fisheye · 2 gaze stereo fisheye · 2 side wide-angle) + two 6-axis IMUs (model not disclosed) · 250g total |
| Time sync | All six cameras fire on a hardware trigger · camera-to-IMU offset at most 3ms · 24MHz temperature-compensated crystal oscillator (TCXO, ±1.81ppm) clock |
| Sampling rate | Video 30Hz (H.265 at 4Mbps per camera) · IMU 200Hz |
| Labels | Head trajectory (SLAM, metric scale) · MANO parameters and 21 keypoints for both hands · two-level text captions (one-line summary per episode + scene, subtask and physical action per time segment) · all 3D labels and captions are model-estimated or model-generated |
| Tasks | 18 task categories → 200 task types → 2,000 tasks (easy 769 · medium 761 · hard 470) |
| Scale | 10,008 hours · 1,378,462 episodes · 11 countries · 412 shards in LeRobot v3.0 format (about 25 hours and 310GB each) · about 127TB total · separate Rerun (.rrd) files for inspection |
| License | CC BY 4.0 (commercial use allowed, paper citation required) · download is gated behind a request form (2 to 3 business days for review) |
| Models trained on it | None in the paper (it validates only the measurement pipeline) · third-party Nirvana AI's world-action model Sage WAM (6B parameters) draws about 70% of its training samples from it |

▲ RoboCap-10k specs. | Sources: [arXiv:2611.26916](https://arxiv.org/html/2611.26916) §3–4 · [Hugging Face dataset card](https://huggingface.co/datasets/groundedsi/RoboCap-10k) · [Sage WAM model card](https://huggingface.co/Nirvana-AI/sage-wam)

Tasks are organized in three levels. The 18 task categories split into 200 task types, and those split again into 2,000 tasks. Difficulty is assigned per task, and the three difficulty counts add up to 2,000.

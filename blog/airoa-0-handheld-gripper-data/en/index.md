---
title: AIRoA-0 Robot Model Learns Two-Arm Tasks From Handheld Gripper Demos Alone
subtitle: Trained on 16,151 hours of gripper demos, it averaged 78% on 10 tasks
date: 2026-12-01
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# AIRoA-0 Robot Model Learns Two-Arm Tasks From Handheld Gripper Demos Alone

_Trained on 16,151 hours of gripper demos, it averaged 78% on 10 tasks_

## Executive Summary

> [!callout]
> Twenty researchers at Japan's AIRoA (AI Robot Association) trained a bimanual manipulation model, A-0, without collecting a single hour of robot demonstrations, according to their [arXiv paper](https://arxiv.org/abs/2611.03815). The training data is 16,151 hours of two-handed demonstrations recorded by people holding a gripper called YUBI. No teleoperation, no reinforcement learning and no on-robot fine-tuning were used.

> The paper's evaluation table puts A-0 at an average success rate of 78% across 10 tasks. The strongest of four other VLA models fine-tuned on the same demonstrations, π0.5, reached 27%. Tests ran on a Franka bimanual robot at a site separate from where the training data was recorded. The robot was left out of data collection only; it was still used for evaluation and deployment.

> Some points still need checking. The abstract says the dataset is released, but as of December 1 the project site lists it as "Coming soon" with no license. What can be downloaded today is the pretrained weights and the fine-tuning code. The authors also state that the four baselines each used their best per-task settings, while A-0 used one training recipe for every task. The paper does not describe how the sensors were time-synchronized or give the total number of collected tasks.

### Key Figures

Sources: [AIRoA-0: Long-Horizon, Precise, Cross-Embodiment Manipulation from Handheld Data](https://arxiv.org/abs/2611.03815) (arXiv:2611.03815, 2026-11-02) · [project site](https://a-0.airoa.io) · [GitHub](https://github.com/airoa-org/AIRoA-0)

The first card is the size of the training data, the second and third are evaluation results, and the fourth is the compute needed to fine-tune the model for a new task.

<!-- stat-card -->
**16,151h** — Handheld gripper demos — Zero hours collected on robots. 10.65 million subtasks

<!-- stat-card -->
**78%** — A-0 average success — 10 tasks, 15 trials each, tested away from the collection site

<!-- stat-card -->
**27%** — Best baseline — π0.5, fine-tuned on the same 16,151 hours with per-task best settings

<!-- stat-card -->
**4 hours** — Fine-tuning a new task — One node with eight H200 GPUs, per the GitHub docs

## AIRoA Releases A-0 Without Robot Data

AIRoA posted the AIRoA-0 paper to arXiv on November 2. It lists 20 authors, including research lead Yueh-Hua Wu and co-project lead Kei Ota, all affiliated with AIRoA. The acknowledgments say the work comes out of project JPNP25015, commissioned by Japan's New Energy and Industrial Technology Development Organization (NEDO). The paper's title calls the model AIRoA-0; the body text and project site shorten it to A-0.

The usual way to train a robot manipulation model is to have a person teleoperate a robot arm and record the demonstrations. The joint values the robot actually moved through, together with the camera footage, become the training data. That requires one operator per robot, and data can only be gathered wherever the robot sits. The AIRoA team dropped this step entirely. The abstract states that there was "no robot data collected at any stage."

In its place they used a handheld gripper. A person holds the gripper and picks up and moves objects, and a camera and position tracker on the gripper record the motion. The team's gripper is YUBI; its hardware design and collection software are open source, described in a separate paper and on the [YUBI site](https://yubi.airoa.io). The same gripper can be mounted directly on the end of a robot arm, so the footage a person records and the footage the robot later sees come from the same viewpoint.

Robots do still appear. After training, A-0 was evaluated on a Franka bimanual robot, and the project site shows videos of it running on the TX-G2 semi-humanoid, OpenArm and UR robots. The authors claim A-0 is embodiment-agnostic, meaning it is not tied to one robot body. What the robot was removed from is the step of collecting training data.

![A Franka bimanual robot running the A-0 model folds a towel during evaluation](https://a-0.airoa.io/img/robots/franka.jpg)
*▲ A-0, trained only on handheld gripper data, folds a towel on the evaluation robot (Franka bimanual arm) | Source: [AIRoA-0 project site](https://a-0.airoa.io)*

## AIRoA-0 Dataset Spec Sheet

According to Table 2 of the paper, the training data is 16,151 hours of two-handed demonstrations, split into 10.65 million subtask segments averaging 5.5 seconds. That comes to 1.74 billion timesteps. The only cameras are two wrist cameras, one on each gripper; there is no head or workspace camera. The table below collects the specs we could confirm from the paper, project site, GitHub and YUBI site. Items the paper does not cover are marked "Not stated."

![Fisheye view from a YUBI gripper's wrist camera, showing only the gripper jaws and the object in hand, with no head or workspace camera footage](https://a-0.airoa.io/img/views/view_01.jpg)
*▲ The raw viewpoint of the training data — the fisheye feed from a gripper's wrist camera. This is what "no head or scene camera" in the table above looks like in practice | Source: [AIRoA-0 project site](https://a-0.airoa.io)*

| Item | Details |
| --- | --- |
| Collection device | Two YUBI handheld grippers (one per hand). The thumb drives one jaw, the index and middle fingers drive the other, and the motor does not resist finger motion. Per the YUBI site, the gripper weighs about 200 g and the Meta Quest 3S controller used for tracking weighs 119 g |
| Sensors | One wrist camera per gripper (two in total) · gripper pose and opening width (proprioception) · 6-DoF position tracking from a VR controller. No head or scene camera |
| Sampling rate | Raw recording at 30 Hz. The model outputs actions at 20 Hz intervals |
| Time synchronization | Not stated. The paper does not explain how the two cameras and the tracking data were aligned |
| Labels | Two levels of language labels: task instructions and subtask instructions. No mask or bounding-box annotations marking important regions. Task-stage prediction is added during fine-tuning |
| Number of tasks | The paper says only that the collected tasks number "well over a hundred." 10 tasks were evaluated |
| Scale | 16,151 hours · 10.65 million subtask segments (5.5 s average) · 1.74 billion timesteps |
| License | Dataset coming soon, license not stated · fine-tuning code under Apache License 2.0 · model weights under the Gemma Terms of Use |
| Models trained on it | A-0 pretraining and fine-tuning. Fine-tuning of baselines π0.5, Xiaomi-Robotics-1 (XR-1), GR00T N1.7 and MolmoAct2 |

▲ AIRoA-0 training data specs. | Sources: [arXiv:2611.03815](https://arxiv.org/abs/2611.03815) · [a-0.airoa.io](https://a-0.airoa.io) · [GitHub](https://github.com/airoa-org/AIRoA-0) · [yubi.airoa.io](https://yubi.airoa.io)

The YUBI paper reports a data volume of its own: 8,434 hours, 1.2 million episodes and 119 tasks. Those figures belong to a separate dataset collected to validate the gripper hardware and are not the 16,151 hours used to train A-0. The A-0 paper cites the YUBI paper and says only that the 16,151 hours were recorded with YUBI. Adding the two numbers together, or swapping one for the other, is an error.

The YUBI site compares the gripper with UMI, an earlier handheld gripper weighing 780 to 900 g. It says YUBI weighs between a half and a third as much, roughly triples the success rate on a precise hex-nut task, and works 1.37 to 4.19 times faster. That comparison comes from YUBI's own materials, not from an experiment in the A-0 paper.

## How A-0 Builds on π0.5

A-0 starts from π0.5, a VLA model released by Physical Intelligence. A VLA (vision-language-action) model takes camera images and a language instruction and outputs robot actions. Because π0.5 uses a language model from Google's Gemma family, the A-0 weights also carry the Gemma Terms of Use.

The paper highlights two features of pretraining. First, language instructions come in two levels, a task instruction and a subtask instruction, so "fold the towel" and "grab the right corner" go in together. Second, the model is trained with visual budget regularization, which limits how much of the image it can attend to. The goal is for the model to pick out the important region on its own, without people marking it.

Fine-tuning adds a head that predicts which stage of the task the robot is in, plus a memory of recent gripper motion. At run time the stage prediction is smoothed with an exponential moving average, and chunks of actions are decoded and streamed at uneven intervals. The fine-tuning settings published on GitHub are batch size 64, 20,000 updates, AdamW, and a constant learning rate of 5e-6 after 500 warm-up steps. The documentation says a new task can be fine-tuned in under four hours on a single node with eight H200 GPUs.

## Ten Tasks: A-0 at 78%, π0.5 at 27%

Table 1 of the paper lists the success rates of A-0 and four baselines on 10 tasks. Each task got 15 trials, and incomplete trials received partial credit for the progress made. The robot was a Franka bimanual arm, and the test site was not the place where the demonstrations were recorded. The tasks range from folding a towel to swapping the mop pad and brush on a robot vacuum, unzipping a pencil case and handling an earbud case. The averages are A-0 78%, π0.5 27%, XR-1 23%, GR00T N1.7 16% and MolmoAct2 14%.

*▲ Chart drawn by Pebblous from the average row of Table 1 | Source: [arXiv:2611.03815](https://arxiv.org/abs/2611.03815)*

Task by task, A-0 scored 73% or higher on 9 of the 10. Color sorting was highest at 97%, followed by fuel-bracket assembly at 93% and the orange pyramid at 90%. The lowest was the earbud case at 30%. The table's collection-time column shows between 3.3 and 25.8 hours of demonstrations per task, 82.3 hours across all ten. The earbud case had the most data of any task, 25.8 hours, and still had the lowest success rate. On the cup pyramid, π0.5 reached 71%, narrowing the gap with A-0 (80%) to 9 percentage points.

| Task | Data (h) | A-0 | π0.5 | XR-1 | GR00T N1.7 | MolmoAct2 |
| --- | --- | --- | --- | --- | --- | --- |
| Towel folding | 3.3 | 73 | 22 | 21 | 0 | 8 |
| Alphabet blocks | 3.4 | 84 | 13 | 0 | 24 | 0 |
| Orange pyramid | 3.4 | 90 | 2 | 52 | 13 | 28 |
| Parts sorting | 4.0 | 83 | 30 | 13 | 7 | 12 |
| Color sorting | 4.1 | 97 | 45 | 39 | 20 | 19 |
| Robot vacuum part swap | 5.3 | 73 | 1 | 14 | 1 | 3 |
| Fuel-bracket assembly | 6.3 | 93 | 34 | 33 | 47 | 11 |
| Pencil case unzipping | 8.8 | 73 | 36 | 31 | 15 | 23 |
| Cup pyramid | 17.9 | 80 | 71 | 11 | 23 | 36 |
| Earbud case | 25.8 | 30 | 13 | 18 | 10 | 3 |
| Average |  | 78 | 27 | 23 | 16 | 14 |

▲ Success rate by task (%). 15 trials per task, partial credit included. Data hours are the demonstrations collected for that task. | Source: [arXiv:2611.03815](https://arxiv.org/abs/2611.03815) Table 1

The authors spell out the comparison conditions themselves. All four baselines were fine-tuned on the same 16,151 hours of demonstrations, and each was scored with its best setting for each task. A-0 used a single recipe across all 10 tasks. On setting selection, the conditions favored the baselines. On the other hand, the baselines were designed around robot teleoperation data, and gripper data with only two wrist cameras may not match the inputs each model expects. The table shows how training methods differ in handling gripper data; the paper does not compare against the same models trained on teleoperation data.

## Weights on Hugging Face, Dataset Still to Come

The abstract says the dataset, pretrained weights and fine-tuning recipe are released. The project site's resource list shows the three in different states. The technical report (an 18-page PDF), the pretrained weights and three fine-tuning examples on Hugging Face, the fine-tuning code on GitHub, and the YUBI design and collection software are available now. The 16,151-hour dataset is marked "Coming soon," with no release date or license.

- **Available**: pretrained weights and three fine-tuning examples at [Hugging Face airoa-org/AIRoA-0](https://huggingface.co/airoa-org/AIRoA-0) (Gemma Terms of Use) · fine-tuning code at [GitHub airoa-org/AIRoA-0](https://github.com/airoa-org/AIRoA-0) (Apache 2.0, with separate notices for parts taken from OpenPI and Big Vision) · YUBI hardware and collection software
- **Coming soon**: the 16,151-hour handheld gripper dataset. License not yet set

What can be done with the current release is limited. You can collect your own gripper demonstrations and fine-tune on top of the A-0 weights. Reproducing A-0's pretraining, or training another model from scratch on the same 16,151 hours, has to wait for the dataset. The Gemma Terms of Use, unlike Apache 2.0, include separate use restrictions, so commercial users need to check the terms that apply to the weights.

## Teleoperation, Head-Mounted Video and YUBI: Quality Records by Collection Method

Over the past two weeks the Physical AI series has covered two other ways of collecting robot training data. The November 21 article, [Robot Demonstration Data Keeps the Detours Operators Make](/blog/robot-demo-data-detour-calibration/en/), covered a paper on real robot teleoperation data, which found that about 90% of the detour distance operators took inside demonstrations logged as successful carries straight over into the learned policy. The November 28 article, [HubEgo-100K Releases 10,000 Hours of On-the-Job Video for Robot Learning](/blog/hubego-100k-egocentric-work-video/en/), covered a dataset of workplace video shot on head-mounted phones; it has no robot actions and no policy-learning experiments yet.

AIRoA-0 sits between the two. Like HubEgo-100K, it was recorded by people. Like teleoperation data, it records the gripper's pose and opening width, which can be used directly as robot actions. Of the three, the teleoperation paper and AIRoA-0 are the ones that report success rates for a trained policy on a real robot.

| Item | Robot teleoperation (Nov 21 article) | HubEgo-100K | AIRoA-0 |
| --- | --- | --- | --- |
| Collection device | Bimanual robot + operator | Head-mounted phone | YUBI handheld gripper |
| Robot actions | Yes (robot joint values) | No | Yes (gripper pose and opening) |
| Policy-learning results | Yes | No (planned for next version) | Yes (78% average on 10 tasks) |
| Published quality records | Transfer rate of operator detours | Measurements for six attributes, clock-drift records | Scale, sampling rate, label structure. Time-sync method not stated |

▲ Pebblous summary of the papers and public materials for the three cases

For companies that want to record on-site work with handheld grippers instead of robots, AIRoA-0 is evidence that robots can learn from data gathered that way. The items the paper leaves out, though, are exactly the ones a collection plan needs to settle in advance. In our view, three things should be recorded alongside the hour count.

- How the two cameras and the tracking data are time-synchronized, and the error. HubEgo-100K measured and stored this; the AIRoA-0 paper does not report it
- The relationship between collection time and success rate per task. In A-0, the earbud case had the most data and the lowest score, 30%. Hours alone do not explain how hard a task is to learn
- The list of collected tasks and the number of demonstrators. The paper says only that there are more than 100 tasks and does not say how many people recorded demonstrations

The collection and inspection design Pebblous works on in its [Data Greenhouse](/blog/ai-tool-vs-data-greenhouse/en/) starts from the same items. When the device that collects data changes, the inspection items change too. For teleoperation data the first thing to check is operator detours; for head-mounted video, the share of frames where hands are visible; for handheld gripper data, sensor synchronization and the distribution across tasks.

Most figures in this article come from the authors. The paper is a v1 that has not been peer reviewed, and because the dataset is not yet out, we could not check the spec numbers against the actual files. For that reason the table below separates what we confirmed in public materials, what the authors claim, and what Pebblous interprets.

| Type | Details |
| --- | --- |
| Confirmed | The 20 authors and the NEDO project number; 16,151 hours, 10.65 million subtasks, 30 Hz recording and the two-wrist-camera setup; the per-task success table; the baselines' training conditions; the status of released materials (weights and code out, dataset coming soon); the code and weight licenses. Checked against the arXiv paper, project site, GitHub and Hugging Face |
| Author claims | That A-0 is not tied to a particular robot body, that visual budget regularization lets it find important regions on its own, and that a new task can be fine-tuned in under four hours are the authors' statements. The YUBI vs. UMI weight and performance comparison comes from YUBI's materials. The paper is an unreviewed v1 |
| Pebblous interpretation | That the baselines' design inputs may not match gripper data, the comparison table of three collection methods, and the three items to record during on-site collection are Pebblous's interpretation |

<!-- stat-card -->
**Editor's Note** — Figures were checked against the body of the arXiv paper v1 (Tables 1 and 2 and the acknowledgments), the project site and the GitHub documentation. Our sourcing notes gave the team as 22 people, but the paper, GitHub and project site all list 20 authors, so we report 20. Because the dataset has not been released, we could not open the files to verify the specs. We found no public information on the sensor time-sync method, the total number of collected tasks or the number of demonstrators.

This article belongs to the dataset strand (PA-1) of the Physical AI series. Other articles in the series are collected on the [Physical AI series hub](/series/physical-ai/en/). The previous article in the same strand is [HubEgo-100K Releases 10,000 Hours of On-the-Job Video for Robot Learning](/blog/hubego-100k-egocentric-work-video/en/), and the previous article in the series is [Apple's HALO Humanoid Learns Only in Virtual Homes and Passes 91% of Real-Home Trials](/blog/apple-halo-humanoid-sim-only/en/).

## References

- 1.Yueh-Hua Wu, Kei Ota, Hanlong Li, Hayata Yuasa, Jason Wang, Kengo Ikeuchi, Kensuke Chiyoma, Makoto Sugiura, Masafumi Takahashi, Masatoshi Tateno, Naoaki Kanazawa, Nicola Scianca, Petr Khrapchenkov, Satoshi Otsubo, Takehiko Ohkawa, Takuya Okubo, Tatsuya Matsushima, Yuki Noguchi, Yuma Shin, Zixuan Zhong. "[AIRoA-0: Long-Horizon, Precise, Cross-Embodiment Manipulation from Handheld Data](https://arxiv.org/abs/2611.03815)." [arXiv:2611.03815](https://arxiv.org/html/2611.03815), v1, 2 November 2026. The primary source for the author count, dataset specification, per-task success-rate table and release scope cited throughout this article.
- 2.AIRoA (AI Robot Association). "[A-0 project page](https://a-0.airoa.io)." The source for the technical report, evaluation footage and the release status of the public assets.
- 3.AIRoA (AI Robot Association). "[YUBI hardware and data-collection software](https://yubi.airoa.io)." The source for the YUBI handheld gripper's design and its comparison against UMI.

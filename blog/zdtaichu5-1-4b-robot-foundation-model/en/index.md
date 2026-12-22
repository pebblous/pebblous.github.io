---
title: ZDTaichu5.1-4B Robot Model Goes Open, With Public Weights at Half the Headline Success Rate
subtitle: The 4B model edges past its 9B predecessor on vision tests, but the released checkpoint succeeds on 17.62% of RoboDojo tasks
date: 2026-12-23
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# ZDTaichu5.1-4B Robot Model Goes Open, With Public Weights at Half the Headline Success Rate

_The 4B model edges past its 9B predecessor on vision tests, but the released checkpoint succeeds on 17.62% of RoboDojo tasks_

## Executive Summary

> [!callout]
> The Zidong Taichu (紫东太初) team at the Institute of Automation of the Chinese Academy of Sciences (中国科学院自动化研究所) and the Wuhan Artificial Intelligence Research Institute (武汉人工智能研究院) has released ZDTaichu5.1-4B, a multimodal model for robots. It takes text, images and video and returns a task plan plus Python code that moves the robot. The weights are on Hugging Face and ModelScope, the training and evaluation code is on GitHub, and the trajectory data collected in simulators was released with them.

> According to the model card, the model averages 71.06 across 14 vision and spatial-understanding tests, above its predecessor ZDTaichu5.0-9B (69.36) and Google's Gemini-4-Hydrogen (70.02). On the LIBERO-PRO simulator test it reaches 85.00% when paired with a vision-language-action (VLA) tool. The 34.17% RoboDojo success rate the developers present as a headline result belongs to a specialist version tuned separately for that test.

> Some points need checking. The downloadable public version succeeds on 17.62% of RoboDojo tasks, about half the specialist's rate, and the specialist weights have not been released. The GitHub comparison table of eight models includes DeepSeek-V4.1-Flash (72.34) and Kimi-K3 (76.02), both above this model on the 14-test average, but the Hugging Face card's table leaves those two out. All of the released training data comes from simulators, and the real-robot evaluation scripts are still marked "coming soon."

## Zidong Taichu Releases ZDTaichu5.1-4B Weights and Training Code

Chinese business outlet Yicai (第一财经) reported that Zidong Taichu announced ZDTaichu5.1-4B on the morning of December 21 and open-sourced it. Zidong Taichu is the name of a family of large models that the Institute of Automation and the Wuhan AI Research Institute have been releasing since 2021. English-language tech outlet Pandaily, citing a press release issued the same day, reported that the model combines perception, reasoning, planning and robot control in a single model.

The release is broad. According to the GitHub repository, it includes the model weights, training code for supervised fine-tuning (SFT) and online reinforcement learning (RL), evaluation harnesses for four simulators, the SFT trajectory dataset RUA-SFT and the RL dataset RUA-RL. The code is under Apache-2.0. Both datasets are under CC-BY-NC-4.0, which limits them to non-commercial research and education. The model card says the weights follow the terms of the components they build on, Qwen3.5 (Apache-2.0) and NVIDIA's C-RADIOv4-H (NVIDIA Open Model License).

The "4B" in the name means 4 billion parameters. The parameter count Hugging Face reads from the weight files is 5,652,353,536 in BF16, about 5.65 billion. The model card describes the language part as a Qwen3.5-4B decoder, with the C-RADIOv4-H vision encoder and a connector added on top. Pebblous reads the gap as the result of naming the model after its language decoder, but the developers do not explain it.

## ZDTaichu5.1-4B Inputs and Outputs: Robot Actions Written as Python Code

According to the model card, ZDTaichu5.1-4B accepts text, single or multi-view images, and video, with a context of up to 256K tokens. It outputs natural-language reasoning, structured task plans and executable Python code for robot control. It does not emit numeric actions such as joint angles directly; it writes its actions as code.

A runtime called PyRUA turns that code into motion. The developers offer two modes. In one, the code calls skills such as grasping from another VLA model (With VLA). In the other, the code directly commands the movement, rotation and gripping of the robot arm's end effector (Direct EEF Control). The project page says that during RL the model was trained to switch from LingBot-VLA grasping to direct control and retry when the gripper closes but the object does not come with it.

| Item | What the model card and GitHub state |
| --- | --- |
| Input | Text, single or multi-view images, video (encoded two frames at a time), up to 256K tokens |
| Output | Natural-language reasoning, structured plans, executable Python robot-control code |
| How code becomes action | PyRUA runtime: call VLA skills (With VLA) or command the end effector directly (Direct EEF Control) |
| Architecture | Qwen3.5-4B language decoder + C-RADIOv4-H vision encoder + pixel-shuffle MLP connector |

▲ ZDTaichu5.1-4B inputs and outputs | Source: [Hugging Face model card](https://huggingface.co/TaichuAI/ZDTaichu5.1-4B), [GitHub README](https://github.com/Taichu-AI/ZDTaichu5.1-4B)

## ZDTaichu5.1-4B Training Data: RUA-SFT Holds 24,607 Simulator Trajectories

According to the GitHub README, the released SFT dataset RUA-SFT contains 24,607 simulator trajectories, with 612,671 supervised dialogue turns and 593,858 camera frames. The trajectories come from four simulators, LIBERO, RoboCasa, RoboTwin and RoboDojo, and each turn carries a label marking whether it is used for training. The README calls these trajectories "selected." It does not say whether the full set used in training was the same size.

The 11,891 items in the RL dataset RUA-RL are not trajectories. The project page describes them as "environment start manifests" for LIBERO and RoboTwin training and validation: the starting states from which the model runs the simulator itself during online RL.

The developers also describe how they extract training data from failed attempts. On hard tasks where even strong models succeed less than 10% of the time, they build "recovery demonstrations," resuming from the point of failure and keeping only runs the simulator confirms as complete, and "subgoal demonstrations," cutting the completed portion out of a trajectory that never finished and relabeling it with a new goal. One example relabels the stretch in which a shoe is lifted more than 5 cm as a subgoal of its own.

Neither the model card, the README nor the project page mentions any training trajectories collected on real robots. The data mixed in to preserve general visual question answering and spatial ability is described only by type; its size and sources are not disclosed.

LIBERO, RoboCasa, RoboTwin and RoboDojo, the sources of the trajectories, are the same simulator families as the manipulation tests in Section 5 (LIBERO-PRO, RoboCasa365, RoboTwin 2.0 and RoboDojo). The RL start manifests also come from LIBERO and RoboTwin. The developers do not say how much the training tasks overlap with the test tasks. Pebblous therefore reads the Section 5 manipulation scores as measured in environments from the same families as the training data. These numbers alone cannot show whether the model would score the same in unfamiliar environments or on real robots.

## ZDTaichu5.1-4B Averages 71.06 on 14 Vision and Spatial Tests, Third in GitHub's Eight-Model Table

The 14 tests split into seven on general visual understanding and math problem-solving and seven on spatial cognition and robot-scene understanding. According to the model card, ZDTaichu5.1-4B beats its same-size base model Qwen3.5-4B on 13 of the 14, and its 58.21 average on the seven spatial and robotics tests is the highest among the models compared. On the seven general vision and reasoning tests, Gemini-4-Hydrogen (85.81) is ahead of its 83.90.

The table on the Hugging Face model card lists six models; the same table in the GitHub README lists eight. The two that appear only on GitHub, DeepSeek-V4.1-Flash and Kimi-K3, both score higher than ZDTaichu5.1-4B on the 14-test average. Neither appears in the list of models the model card says it "outperforms." The README says only that its bold highlighting marks the comparison with Qwen3.5-4B, a model of the same 4B class.

| Model | Vision & reasoning (7) | Spatial & robotics (7) | 14-test average | In HF card table |
| --- | --- | --- | --- | --- |
| Kimi-K3 | 86.93 | 65.10 | 76.02 | No |
| DeepSeek-V4.1-Flash | 85.21 | 59.46 | 72.34 | No |
| ZDTaichu5.1-4B | 83.90 | 58.21 | 71.06 | Yes |
| Gemini-4-Hydrogen | 85.81 | 54.23 | 70.02 | Yes |
| ZDTaichu5.0-9B | 81.08 | 57.64 | 69.36 | Yes |
| GPT-6-Luna | 82.86 | 55.68 | 69.27 | Yes |
| Gemma-4-31B | 80.71 | 51.54 | 66.13 | Yes |
| Qwen3.5-4B | 81.69 | 42.58 | 62.13 | Yes |

▲ Summary scores on 14 vision and spatial tests (higher is better), sorted by 14-test average | Source: [GitHub README](https://github.com/Taichu-AI/ZDTaichu5.1-4B) Section 3, [Hugging Face model card](https://huggingface.co/TaichuAI/ZDTaichu5.1-4B)

The gap over the predecessor ZDTaichu5.0-9B is 1.70 points on the 14-test average. Test by test the picture is mixed: the older model scores higher on four spatial-reasoning tests, VSI-Bench, MMSI-Bench, MindCube-tiny and ViewSpatial. The press release cited by Pandaily says the new model "strengthens robot action capability while cutting parameters by more than half," and Yicai described the two models' scores on the 14 tests as "evenly matched" (旗鼓相当).

## RoboDojo Success Rates: 17.62% for the Public ZDTaichu5.1-4B, 34.17% for the Specialist

The manipulation results come from four simulators. LIBERO-PRO tests single-arm robustness, RoboTwin 2.0 two-arm coordination, RoboCasa365 long household tasks, and RoboDojo memory and open-ended instruction following. According to the model card, with a VLA tool the public version scored 85.00% on LIBERO-PRO, 64.00% on RoboTwin 2.0 and 46.80% on RoboCasa365. GPT-6 Astra, under the same conditions, scored 88.00%, 66.80% and 56.40%, higher on all three.

Under direct end-effector control, the public version scored 83.10% on LIBERO-PRO, ahead of GPT-6 Astra (82.00%). On RoboTwin 2.0 it scored 41.60%, below TinyAstral-4B of the same 4B class (62.80%), and on RoboCasa365 14.80%. The developers stress that under this condition it beats the 27B model Fast RUA-27B* on all four tests.

RoboDojo is the last column of the table below. The other three tests report a single success rate; RoboDojo reports both a completion score and a success rate. Under this condition the public version scored 25.28 points and 17.62%, close to Fast RUA-27B* (22.03 points, 17.33%) and far below GPT-6 Astra (58.20 points, 51.62%). The public version's 17.62% also appears in the model card footnote covered in the next subsection.

| Direct control | LIBERO-PRO | RoboTwin 2.0 | RoboCasa365 | RoboDojo score / SR |
| --- | --- | --- | --- | --- |
| GPT-6 Astra | 82.00% | 66.40% | 36.40% | 58.20 / 51.62% |
| ZDTaichu5.1-4B (public) | 83.10% | 41.60% | 14.80% | 25.28 / 17.62% |
| Fast RUA-27B* | 83.00% | 41.20% | 11.47% | 22.03 / 17.33% |
| TinyAstral-4B | 78.30% | 62.80% | — | 2.60 / 1.67% |

▲ Simulator success rates under direct end-effector control (Direct EEF Control); SR = success rate | Source: [GitHub README](https://github.com/Taichu-AI/ZDTaichu5.1-4B) Section 1.2

### 5.1. Two Success Rates Listed Separately in a Model Card Footnote

The RoboDojo figures sit not in the model card's main table but in a footnote below it. The footnote says the "released ZDTaichu5.1-4B checkpoint" achieved a completion score of 25.28 and a 17.62% success rate under direct control. It goes on to say that results for the "4B RoboDojo specialist," 38.77 points and a 34.17% success rate, are reported on the project page for reference, and that "the specialist weights are not open-sourced." The RoboDojo SFT trajectories and evaluation harness were released.

Dividing the two success rates, the public version reaches 51.6% of the specialist's rate. Of the four headline result tiles on the project page's front screen, the RoboDojo tile shows the specialist's figures, "Score 38.77 · SR 34.17%." Pandaily's report cited 34.17% and also passed on the model card's note that the specialist weights are not public.

Within the GitHub README, the RoboDojo baseline also differs from table to table. In the direct-control table, GPT-6 Astra's RoboDojo result is 58.20 points with a 51.62% success rate. In the specialist table, "GPT-6 Astra (direct control)" is listed at 28.97 points and 22.48%, and the headline claim that the specialist beats GPT-6 Astra by 9.80 points is calculated from this second value. The README does not explain how the evaluation conditions of the two tables differ. Using the direct-control table's values, GPT-6 Astra's success rate is about 2.9 times the public version's and about 1.5 times the specialist's.

## ZDTaichu5.1-4B on Real Robots: Three Demo Videos and No Published Success Rates

The project page shows three demo videos of a real two-armed robot: inserting centrifuge tubes with parallel grippers, transferring liquid with a dropper and closing the caps; holding a pipette in a five-fingered robot hand while the other hand opens and closes a bottle; and assembling the seven pieces of a tangram into a cat. The press release cited by Pandaily says the model connects to AUBO, AgileX and RealMan robots and runs on NVIDIA hardware as well as Chinese compute from Huawei Ascend, Sugon and Biren.

![The dual-arm robot connected to ZDTaichu5.1-4B holds a pipette with its five-fingered hand next to a centrifuge tube rack](https://taichu-ai.github.io/ZDTaichu5.1-4B/assets/robot.jpg)
*▲ The dual-arm robot connected to ZDTaichu5.1-4B, demonstrating pipette handling near centrifuge tubes | Source: [Project page](https://taichu-ai.github.io/ZDTaichu5.1-4B)*

The demos carry no trial counts or success rates. The real-robot deployment and evaluation folder in the GitHub repository is marked "coming soon," and the model card's table of released assets lists the real-robot scripts as "coming soon" too. The scores published so far come from four simulators and visual question-answering tests.

Pebblous sees this model card as a reference case for reading the scorecard of an open model. Because the card's footnote states which weights produced the headline figure, it is possible to confirm that the downloadable weights succeed on 17.62% of RoboDojo tasks. A team considering this model could record three things separately: whether a score belongs to the public version, which models were included in or left out of a comparison table, and whether training and evaluation happened only inside simulators. If there are plans to retrain on the data for a commercial product, the non-commercial license on the datasets (CC-BY-NC-4.0) is another item to check first.

The previous article in the model strand of the Physical AI series, [Echo-RoboWorld World Model Shows Generated Video Helps Robots Only Up to 20%](/blog/echo-roboworld-world-model-robot-data/en/), also reported its policy scores only inside simulators. [Amazon's FAR-1 Robot Model Already Powers About 500 Robots](/blog/far-1-amazon-robotics-omni-model/en/) covers another robot model in the same strand. How simulator rankings and real-robot rankings diverge is the subject of [PhAIL Real-Robot Benchmark Reorders the Simulator Leaderboard](/blog/phail-real-robot-benchmark/en/).

<!-- stat-card -->
**Editor's Note** — The model architecture, benchmark figures, dataset sizes and licenses were checked directly against the Hugging Face model card, the GitHub README and the project page. The parameter count of 5,652,353,536 was read from the weight metadata in the Hugging Face API. The ratio between the public and specialist success rates (51.6%), the score gap over the predecessor (1.70 points) and the multiples relative to GPT-6 Astra were calculated by Pebblous from the published figures. We did not download and run the weights or reproduce the scores with the released evaluation harness.

This article is part of the [Physical AI series](/series/physical-ai/en/). The other articles in the series are collected on the series hub.

## References

### Primary: developer releases

- 1.TaichuAI. (2026-12). "[ZDTaichu5.1-4B](https://huggingface.co/TaichuAI/ZDTaichu5.1-4B)." Hugging Face model card. Source for the architecture, benchmark tables, RoboDojo footnote and list of released assets.
- 2.Taichu-AI. (2026-12). "[ZDTaichu5.1-4B](https://github.com/Taichu-AI/ZDTaichu5.1-4B)." GitHub. Source for the eight-model comparison table, the RoboDojo specialist table, and dataset sizes and licenses.
- 3.ZDTaichu Team. (2026). "[ZDTaichu5.1-4B: A Multimodal Foundation Model for Physical World Understanding and Long-Horizon Embodied Action](https://taichu-ai.github.io/ZDTaichu5.1-4B)." Project page. Real-robot demo videos and description of the training method.

### Press

- 4.Pandaily. (2026-12-21). "[TaichuAI Open-Sources ZDTaichu5.1-4B Multimodal Embodied Foundation Model for Robot Tasks](https://pandaily.com/taichuai-zdtaichu5-1-4b-multimodal-embodied-foundation-model-open-source)." Source for the list of supported robots and compute hardware.
- 5.Yicai (第一财经). (2026-12-21). "[紫东太初发布并开源 ZDTaichu5.1-4B](https://www.yicai.com/news/103499149.html)." Used to confirm the release date and the developing institutes.

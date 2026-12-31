---
title: [Weekly Data Insight] China
subtitle: China now licenses legged robot exports, plus 6 more robot stories
date: 2027-01-01
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] China

_China now licenses legged robot exports, plus 6 more robot stories_

## Executive Summary

> [!callout]
> Since December 29, China has required government licenses to export legged robots that exceed set performance thresholds, along with their key components. Announcement No. 63, issued on November 30 by the Ministry of Commerce (商务部) and the General Administration of Customs (海关总署), added ten items to the export control list: finished quadruped and wheel-legged robots, integrated joints, software including robot operating systems and data collection and model training systems, and related technology. On the same day in South Korea, the Ministry of Trade and Industry and the Ministry of Employment and Labor released a Humanoid Robot Safety Guide. It says workplaces that complete a risk assessment and the required safety measures can have people and humanoids work together without fences.

> On the research side, ByteDance Seed (字节跳动 Seed) released two papers. A robot policy trained with reinforcement learning inside a world model raised its success rate on 228 real-world tasks it had never trained on from 41.58% to 70.70%. VTA, a robot model that uses a video generation model as its planner, succeeded on 81% of five real-world tasks it had never seen. On WEDex, WorldEngine AI's two-handed robot test, even the top of seven AI models, GPT-6.3 Astra, succeeded only 45.2% of the time. AgiBot (智元机器人) released EgoCraft, trained on more than 100,000 hours of first-person human video, and Northeastern University released NeuROAM, a mapping dataset recorded by five robots across 14 floors of two buildings.

> China's rule is a licensing requirement, not an export ban, and the statutory review period is 45 working days after an application is accepted. Korea's guide is administrative guidance with no legal force. The world model RL paper does not disclose the robot model or the number of human graders. WEDex ran only 10 trials per task-model pair, so the 95% confidence intervals of the models overlap widely. The 84% that VTA was compared against for GPT-6 Astra comes from five attempts per task.

## 1. China's Ministry of Commerce and Customs Put Legged Robot Export Controls Into Force on December 29

Announcement No. 63 of 2026 from China's Ministry of Commerce and General Administration of Customs took effect on December 29, together with a revision of the dual-use items export control list. The announcement was published on November 30. According to a [summary page](https://jianshenlaw.com/en/reference/legged-robots-export-controls/) in which the Shenzhen law firm Geason sets out the original text, the controls cover four groups: finished quadruped and wheel-legged robots (2B905.a), integrated joints (2B905.b), software (2D905) and technology (2E905).

A finished robot is controlled if it meets any one of seven characteristics. For quadruped robots the thresholds are a total weight of 80 kg or more including the battery (65 kg or more without it), stable operation at 55°C or above or at −30°C or below, wireless or satellite communication, a top speed of 20 km/h or more, a range of 15 km or more, a jump distance of 60 cm or more, and the ability to climb steps 30 cm high or more. Wheel-legged robots have higher thresholds: 25 km/h, a 25 km range, a 100 cm jump and 80 cm steps. Integrated joints are controlled when they exceed both a peak torque of 200 N·m and a peak torque density of 100 N·m/kg and are designed for controlled robots. The exemption for one-legged and two-legged robots that do not become controlled items once assembled appears only under the finished-robot item.

The software item lists four kinds of software designed for legged robots of any type: robot operating systems, virtual simulation systems, cloud-edge-device collaboration platforms, and data collection and model training systems. Chinese exporters must apply for a license, and the statutory review period is 45 working days after an application is accepted. The compliance information site [Compliance Hub](https://compliancehub.wiki/chinas-new-humanoid-robot-export-controls-mirror-us-restrictions-compliance/) wrote that China accounted for 97% of global humanoid shipments in the first three quarters of 2026 and, citing Reuters, reported that Unitree (宇树科技) shares fell 8% right after the announcement.

The controls go beyond hardware. Because data collection and model training systems built for legged robots fall under the software item, companies that bring in training tools or data pipelines along with Chinese robots need to check, item by item, whether they are covered.

## 2. Korea's Trade and Labor Ministries Issue a Humanoid Robot Safety Guide That Allows Fence-Free Work Under Conditions

South Korea's Ministry of Trade and Industry and Ministry of Employment and Labor said in a [press release](https://www.motie.go.kr/attach/down/e258a4a9a6760923ac9cd310f7a71e4c/26a7c941c4cdadda36b92b2317e3e63e) on December 29 that they were distributing a Humanoid Robot Safety Guide. The two ministries said there were no detailed safety standards reflecting how humanoids work and no international standard to refer to yet, so workplaces had trouble judging which risks to check. The guide covers both two-legged and wheeled humanoids.

The guide has three parts. The first sets out responses by hazard type: posture control to prevent falls; proximity detection, speed and force limits and protective stops to prevent collisions with workers or trapping; and standards for battery charging equipment and emergency stops. The second divides responsibilities between manufacturers and installers, who handle safety at the design stage, and employers, who handle risk assessment, safety training and work procedures. The third provides usage examples and a self-inspection checklist. Once a workplace completes the guide's risk assessment and safety measures, plus the safety measures the Occupational Safety and Health Act requires for the task, people and humanoids can work together without safety fences. Areas with high residual risk still need physical separation or access control.

A Q&A attached to the press release deals separately with data factories, which collect robot training data, and research labs. Taking into account industry complaints that safety fences severely restrict data collection and testing, simplified standards apply, and these sites can operate without fences if they carry out the risk assessment and safety measures in the guide. The guide is administrative guidance (a voluntary guideline) with no legal force. The ministries said they would hold an industry briefing in January 2027 and would consider setting safety standards under occupational safety and health law once the timing of an international standard becomes clear.

## 3. ByteDance Seed's World Model RL Lifts Success on 228 Unseen Real Tasks to 70.70%

In a paper posted to [arXiv (2612.35592)](https://arxiv.org/abs/2612.35592) on December 21, 12 researchers from ByteDance Seed trained a robot policy with reinforcement learning inside a world model. A world model is an AI that takes the frames so far and the robot's next action and predicts the next frame. When the policy picks an action, the world model draws the resulting frame, and a separate vision-language model judges whether the task succeeded and hands out the reward. No real robot moved during the reinforcement learning stage, and no new real-world trajectories were collected.

According to the paper, on 228 real-world tasks never used in training, each attempted five times and graded by people, the average success rate rose from 41.58% before reinforcement learning to 70.70% after 1,024 practice tasks. As the practice tasks grew from 16 to 1,024, the success rate rose at every step, and the policy beat its pre-RL version in 16 of 17 skill categories.

Adding practice tasks also added practice, and the authors wrote that they could not separate gains from task diversity and gains from the amount of practice. In insertion and unfolding tasks, the world model's predictions of wrist collisions and partly unfolded objects differed from what happened on the real robot. The robot model and the number of graders were not disclosed.

For details, see [World Model RL Lifts a Robot's Success on Unseen Real Tasks to 70%](https://blog.pebblous.ai/blog/world-model-rl-228-real-robot-tasks/en/).

## 4. WorldEngine AI Releases WEDex Two-Handed Robot Test, Led by GPT-6.3 Astra at 45.2%

Robotics company WorldEngine AI released WEDex, a real-world benchmark, on [arXiv (2612.40532)](https://arxiv.org/abs/2612.40532) on December 24. It handed one model of two-armed robot with five-fingered hands to seven general-purpose AI models and ran 33 tasks, from putting balls in a container to the Tower of Hanoi and tying knots, 10 times each. The models received three camera images and a status report and moved the robot through tool calls, and human judges scored the results against step-by-step rubrics.

According to the paper, across 330 trials per model GPT-6.3 Astra ranked first at 45.2% (149 successes) and Gemini 4 Carbon last at 4.8%. The overall success rate across all 2,310 main trials was 21.2%. GPT-6.3 Astra succeeded all ten times on five tasks, and nine tasks were never completed by any of the seven models. Among the trials in which a model declared the task complete, the share the judges ruled a failure was highest for Claude Opus 5.5 at 42.4% (14 of 33), while Gemini 4 Neon's was 2.7%. Gemini 4 Carbon declared completion four times and was right all four times.

The authors wrote that with only 10 trials per task-model pair, a difference on a single task cannot be treated as a conclusion, and the models' 95% confidence intervals overlap widely. The parts of the paper checked do not give the number of judges or their agreement. The failure count works out to 842, but the paper states 838 and does not explain the gap of four.

For details, see [WEDex Two-Handed Robot Test Holds the Best AI Model to 45%](https://blog.pebblous.ai/blog/wedex-two-hand-robot-benchmark/en/).

## 5. ByteDance Seed's VTA Robot Model Succeeds on 81% of Five Unseen Real Tasks

Researchers from ByteDance Seed, Peking University, the Chinese University of Hong Kong and Tsinghua University released VTA (Visual Thought Action), a robot model that uses a video generation model as the robot's planner, on [arXiv (2612.19032)](https://arxiv.org/abs/2612.19032). The first version went up on December 11 and the second on December 17. MiniMax's video model H3 draws a short plan video for each step of a task, an inverse dynamics model turns that video into a compressed action memory, and a vision-language-action (VLA) model reads the memory and moves the robot arm.

According to the paper, after adapting to the target robot with about 20 hours of real robot demonstrations, or about 13,000 trajectories, VTA succeeded on an average of 81% of five real-world tasks it had not seen in training, without per-task fine-tuning (20 trials per task). When the general-purpose model GPT-6 Astra steered the robot directly, one step at a time, it reached 84% but took about 15 minutes per task. VTA took about 25 seconds, roughly 36 times faster.

GPT-6 Astra's 84% comes from five attempts per task. The learned robot policy π0.5 finished tasks in about 15 seconds but succeeded only 14% of the time. The authors said VTA never succeeded on the pouring task in the RoboDojo-Open simulation benchmark, even after reinforcement learning, and named the lack of contact force and friction information in video as a limitation.

For details, see [VTA Robot Model Plans in Video, Succeeds on 81% of New Real-World Tasks](https://blog.pebblous.ai/blog/vta-visual-thought-action-robot-model/en/).

## 6. AgiBot Releases EgoCraft, a Robot Model Trained on 100,000 Hours of First-Person Human Video

A team of 23 researchers from Chinese robotics company AgiBot posted the EgoCraft robot model paper to [arXiv (2612.29351)](https://arxiv.org/abs/2612.29351) and released the EgoCraft-4B-Base weights and code. The first version is dated December 17 and the second December 19. Pretraining used more than 100,000 hours of first-person video filmed by people wearing cameras on their heads or chests. Such video is plentiful, but records of how the hands actually moved are missing or inaccurate.

The researchers sorted the video into five quality grades, L1 to L5. They used only L1 and L2 video (56.0%), where converting hand positions into robot actions produced small errors, for action learning, and used the rest only for next-frame prediction. According to the paper, on four real-robot tasks the model trained on this selected data averaged a 50% success rate, against 22% for the model trained on all action records. Adding video without action records as a next-frame prediction target raised success from 26% to 35%. On the RoboCasa365 simulator benchmark it averaged 58.56%.

The ablations covered four tasks with 25 attempts each, and the real-world tests ran on a single robot model, AgiBot's G02 humanoid. Adding human finger joint data to training dropped success from 23.0% to 12.0%, and the authors wrote that the cause is still unclear. The released weights are named 4B, but Hugging Face lists them as 6B, with no explanation of the difference.

For details, see [AgiBot's EgoCraft Robot Model Learns From 100,000 Hours of Human Video](https://blog.pebblous.ai/blog/egocraft-agibot-human-video-robot-model/en/).

## 7. Northeastern University Releases NeuROAM, Mapping Data From Five Robots Across 14 Building Floors

On December 24, 27 researchers from Northeastern University in the US released NeuROAM, a multi-robot mapping dataset, on [arXiv (2612.40204)](https://arxiv.org/abs/2612.40204) and Hugging Face. Five robots, including quadrupeds, wheeled robots and wheeled quadrupeds, carried the same sensor box through 14 floors of two buildings on the Boston campus and outdoors. The dataset holds 67 sequences, 3.95 hours and 12.7 km of data, with 246 human-verified revisit ground truths and measured wireless links between the robots. It is licensed under CC BY 4.0.

When the researchers ran four single-robot SLAM methods that use an IMU on the three full recordings in which robots moved between floors by elevator, none tracked all three to the end. Two collaborative SLAM methods, even when given the ground-truth trajectories, treated floors with nearly identical floor plans as the same place. According to the paper, of the 1,692 LiDAR revisit links Swarm-SLAM found within a single robot, 932 connected different floors, and 914 of those passed straight through the optimization step meant to filter out wrong links.

No case of NeuROAM being used to train a robot behavior policy or model has been found, and the paper itself presents the data as a SLAM test bed. The recordings come from one campus in a single session, so they do not capture long-term change such as seasons or construction. The authors wrote that the wireless link replay reflects only whether a connection existed, not latency or packet loss.

For details, see [NeuROAM Robot Mapping Dataset Stumps Every Method on Multi-Floor Runs](https://blog.pebblous.ai/blog/neuroam-multi-robot-slam-dataset/en/).

More articles from the physical AI series are collected on the [Physical AI series](https://blog.pebblous.ai/series/physical-ai/en/) hub.

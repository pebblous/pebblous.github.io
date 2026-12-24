---
title: What Is a VLA? How Robots See, Understand, and Move
subtitle: Inputs and outputs of physical AI models, and the data robots learn from
date: 2025-12-27
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# What Is a VLA? How Robots See, Understand, and Move

_Inputs and outputs of physical AI models, and the data robots learn from_

# What Is a VLA? How Robots See, Understand, and MoveInputs and outputs of physical AI models, and the data robots learn from

A **VLA (Vision-Language-Action) model** takes camera video (Vision) and an instruction in words such as “put the cup on the tray” (Language), and outputs numbers that say how the robot arm should move next (Action). It does not answer once and stop: it moves a little, looks again and decides the next motion, over and over at short intervals.

First published December 27, 2025, and revised in July and December 2026. The first edition is kept in the [archive](../archive/2025-12/en/).

1. 1 · SEEVideo and body stateWrist and head camera video, plus the robot's own state (joint angles, how wide the gripper is open)
2. 2 · UNDERSTAND"Put the cup on the tray"Links "cup" and "tray" in the instruction to objects in the video. This part is usually a vision-language model (VLM).
3. 3 · MOVEOutputs an action chunkJoint targets and gripper open/close for the next one to two seconds, as rows of numbers. `[0.12, −0.40, …, grip 0.8]` × several steps
4. 4 · LOOK AGAINCheck the resultNew video shows whether the cup slipped or touched the tray, and the next chunk is chosen.

From 4 it goes back to 1 and repeats until the cup is on the tray.

***Figure 1. One loop of a VLA.** It takes video and an instruction, outputs a short chunk of motion, then looks at the result and decides the next motion. Chunk length differs by model. AIRoA-0, for example, outputs 32 steps on a 20 Hz grid, or 1.6 seconds of motion, at a time ([AIRoA-0 technical report, Sec. 4.1](https://arxiv.org/abs/2611.03815)).*

## What goes into a VLA, and what comes out

A VLA takes three things. The first is **video**: cameras on the robot's head or wrist show the current scene. The second is an **instruction**, a single sentence such as "Put the cup on the tray." The third is the **robot's own state**: how far each joint is bent and how wide the gripper is open. For a person, that is seeing, hearing what to do, and knowing where your arm is without looking.

What comes out is not text but **motion values**: target angles for each joint, or changes in the gripper tip's position and rotation, and how much to open or close the gripper. The robot's controller takes these numbers and drives the motors.

Inside, many VLAs use a vision-language model (VLM) as the trunk and attach a separate part that produces motion. AIRoA-0, released in November 2026, is one example. It starts from the public π0.5 checkpoint and consists of a SigLIP image encoder, a Gemma 2B language model and a 300-million-parameter action expert ([technical report, Sec. 4.1](https://arxiv.org/abs/2611.03815)). The ability to understand words and pictures is borrowed from the VLM. How to move a hand is learned fresh from motion data (robot logs or human demonstrations).

**Why move briefly and look again?** If the cup is heavier than expected or slips in the gripper, the first plan is wrong at once. A wrong sentence can be asked again; a dropped cup cannot be undone. So many VLAs move only a second or two at a time and correct their plan from fresh video.

## LLM, VLM and VLA differ in inputs and outputs

Lining the three up as stages of evolution invites a misreading. A VLA is not a smarter LLM. **They take different things in and put different things out.** Give all three "Put the cup on the tray": the LLM writes out how to do it, the VLM looks at a photo and says in words where the cup and tray are, and the VLA actually moves the arm.

|  | LLM | VLM | VLA |
| --- | --- | --- | --- |
| Takes in | Text | Text + images or video | Instruction + camera video + robot state |
| Puts out | Text | Text (descriptions, answers) | Motion values (joints, gripper) |
| Given the cup instruction | Writes how to move it | Says where the cup and tray are in the photo | The arm moves the cup |
| When it is wrong | Ask again | Ask again | The cup falls. It cannot be undone |
| Learns from | Web pages and books | Images paired with descriptions | Robot teleoperation logs, human demonstrations, simulation |

Inputs and outputs of LLM, VLM and VLA

The VLA column describes manipulation VLAs that move a robot arm from video and an instruction. Models that produce whole-body motion such as walking and sitting output a motion plan for all joints instead (see HALO in Section 3).

### 2.1. Well-known VLA models

| Model | Built by | In one line |
| --- | --- | --- |
| π0 · π0.5 | Physical Intelligence | An action expert on top of a VLM, trained on data from many robots together ([official site](https://www.physicalintelligence.company/)) |
| GR00T N series | NVIDIA | Open models for humanoids, trained on a mix of real, synthetic and video data ([official site](https://developer.nvidia.com/isaac/gr00t)) |
| Gemini Robotics | Google DeepMind | Extends the Gemini multimodal models to robot motion ([official post](https://deepmind.google/models/gemini-robotics/)) |
| Helix | Figure AI | A VLA that runs onboard a humanoid ([official site](https://www.figure.ai/)) |
| OpenVLA | Stanford and others | An open VLA trained on Open X-Embodiment data |
| AIRoA-0 | AIRoA | A bimanual VLA that starts from π0.5 and is further trained on human handheld-gripper demonstrations, with no new teleoperation data (Section 3, [official page](https://a-0.airoa.io/)) |

For a side-by-side look at how three of these are built, see the [GR00T vs Gemini vs π architecture comparison](/report/vla-architecture-comparison/en/).

## What VLAs learn from

It is often said that "building a VLA takes large amounts of real-robot data." Earlier editions of this article said so too. Real-robot data is still an important ingredient, but it is not the only route. Data for learning robot motion now comes from three broad sources.

| Source | How it is collected | Example |
| --- | --- | --- |
| Robot teleoperation | A person steers a robot through the task while its video and joint values are recorded | Open X-Embodiment: over one million trajectories from 22 robot types ([arXiv:2310.08864](https://arxiv.org/abs/2310.08864)) |
| Human demonstrations | A person holds a gripper device and does the task. No robot needed | AIRoA-0: 16,151 hours with the YUBI handheld gripper |
| Simulation and synthesis | Virtual spaces are built and motion is generated inside them | HALO: about 300 hours across 1,000 virtual homes |

### 3.1. November 2026: two studies that learned without new real-robot data

Two studies from early November 2026 were trained without collecting large amounts of new real-robot data, then tested in real spaces. [HALO](https://arxiv.org/abs/2611.06908), from researchers at Apple, learned whole-body humanoid motion from data made in virtual environments. AIRoA's [AIRoA-0](https://a-0.airoa.io/) started from the existing π0.5 model and learned bimanual manipulation from demonstrations people performed with a handheld gripper. The two differ in robot, task and how success is judged. The table below is not a ranking. It sets out **what each learned from and where it was measured**.

![Two Franka robot arms gripping the ends of a towel on a table to fold it](https://a-0.airoa.io/img/robots/franka.jpg)
*The bimanual Franka robot AIRoA-0 used for its numeric evaluation. Towel folding is one of the evaluation tasks. | Source: [AIRoA-0 official page](https://a-0.airoa.io/)*

|  | HALO (Apple) | AIRoA-0 (AIRoA) |
| --- | --- | --- |
| What it is | A humanoid autonomy system. The paper does not call itself a VLA. A language model splits the request into subtasks, a generator turns video and an instruction into a five-second whole-body motion plan, and a tracker drives the joints | A bimanual manipulation VLA, starting from π0.5 |
| Robot | Unitree G1 humanoid | Bimanual Franka (measured). Three other robots, including a humanoid, shown in demos only |
| Training data | 162,698 episodes, about 300 hours, generated in 1,000 procedurally built virtual homes (walk to, sit, go through a door, crouch, crawl, push). A few key poses came from a person's phone video, motion capture and one joint log from a real G1 (Appendix A) | 16,151 hours of bimanual demonstrations recorded by people holding a YUBI gripper in each hand. No teleoperation, no reinforcement learning, no on-robot corrections (abstract). Its starting point, π0.5, was pretrained on robot data by Physical Intelligence |
| Evaluation | Six real homes not seen in training. Six tasks, 10 trials per task per home, 360 trials in all (Table II) | A bimanual Franka at a site where none of the training data was recorded. Ten tasks, 15 trials each (Table 1) |
| Reported result   (each study's own criterion) | 91% average on single tasks, success meaning finished without falling or getting stuck. 70% average on chained tasks | 78% average, with partial credit for partly completed tasks. π0.5 post-trained on the same task demonstrations scored 27% |
| Limits the authors state | A person still writes the prompt and key poses for each new task. No direct sense of contact | Numbers come from one site and one robot. The dataset is marked "coming soon" on the official page (checked December 8) |

Training data and evaluation settings of HALO and AIRoA-0

Sources: HALO, [arXiv:2611.06908](https://arxiv.org/abs/2611.06908) (submitted November 4, 2026). AIRoA-0, [arXiv:2611.03815](https://arxiv.org/abs/2611.03815) (submitted November 2, 2026) and the [official page](https://a-0.airoa.io/).

> [!callout]
> **Do not set 91% beside 78% and pick a winner.** Humanoid versus two arms, walking and sitting versus folding towels, "finished without falling" versus "partial credit": all of it differs. What the two show together is one thing. It is now possible to reach real-world tests without collecting new real-robot data at scale. The effort has moved elsewhere instead. HALO needs a person to write the prompt and key poses for every task; AIRoA-0 gathered more than 16,000 hours of human demonstrations.

## Recent VLA news, November–December 2026

The basics above stay as they are; only this section is refreshed with new stories. The figures below were each measured by the study or company on its own terms, so they cannot be compared with one another. Each item links to the full story in the [Physical AI series](/series/physical-ai/en/). HALO and AIRoA-0 are covered in Section 3.

Dec 7[LoopEngine](/blog/loopengine-robot-failed-rollouts-retraining/en/)  
Retrains deployed robot policies on pass/fail outcomes alone. Two rounds lifted the bimanual PiPER robot's average success from 70% to 95%.

Dec 7[Xiaomi-Robotics-U1](/blog/xiaomi-robotics-u1-embodied-editing/en/)  
Edits robot camera views, changing backgrounds, lighting and distractors, and mixes them into policy training. Success on unseen real-world layouts rose from 11.1% to 82.2%.

Dec 7[Anthropic's Claude robot study](/blog/anthropic-claude-hhh-robots/en/)  
Models that answered safely in text did not in a simulated robot, where Opus 5.5 let a pan catch fire in 78 of 100 runs. The team warns such failures can leak into robot training data.

Dec 6[Gemini Robotics 2.5](/blog/gemini-robotics-2-5-mercedes-kitting-pilot/en/)  
Scored 96% in a Mercedes-Benz parts-sorting pilot. Its training data size and real-to-synthetic data mix are undisclosed.

Dec 3[Awaken-HI](/blog/awaken-hi-human-experience-humanoid/en/)  
EngineAI trained a humanoid model on 50,000 hours of first-person human video. Its comparisons with other models are the developer's own tests.

Nov 29[Praxis-1](/blog/runway-praxis-1-world-action-model/en/)  
Runway released a 27B model that predicts video and robot motion together, under Apache 2.0. The claim that web video trains as well as robot video has not yet been tested head to head.

Nov 27[Z-sight](/blog/z-sight-latent-world-model/en/)  
Predicts the next scene in the visual tokens the model uses to see the present, not as video. One action chunk took 109.5 milliseconds.

Nov 25[ScaleVLA](/blog/scalevla-backbone-scaling/en/)  
Runs a robot policy on a frozen 552-billion-parameter backbone and reaches 87.8% with ten demos per task. A 2-billion backbone needed fifty for 85.6%. Inference took four GPUs.

## Korea's December robot data strategy: announced, planned, piloted

On December 3, 2026, Korea's Ministry of Trade and Industry opened a shared robot data factory at LG's data factory in Seocho, Seoul, and announced a robot data strategy ([ministry press release, in Korean](https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/172489/view)). The release mixes what happened that day with what is planned, so we read it in three parts.

|  | What the release says |
| --- | --- |
| Announced   done on Dec 3 | The data factory opened. A robot data strategy covering standardization, collection, management, use, diffusion and upgrading was announced. The ministry and LG Electronics signed an agreement (building and spreading data factories, data and technology standards, large and small firms working together, training specialists). Data produced will be given free to members of the M.AX Alliance robotics group |
| Planned   to be done | 60,000 hours of general-purpose robot motion data across 9 industries and 30 standard processes by 2030 (the subheading says "over four years"). Standards for robot training datasets and for quality evaluation by March 2027 (dataset standard pre-announced as a KS in November 2026; quality evaluation standard planned as a group standard in February 2027). Industry-specific data factories for 10 sectors and data for 300 core processes from 2027. Data collection built into a cross-ministry program deploying about 1,700 public robots. Integration into a national manufacturing data library |
| Piloted   field trials | One sentence about piloting "at regional companies' sites," and a plan to bring robot AI model companies into humanoid R&D and pilots. No pilot locations, companies, periods or budget are given |

The core of the strategy is collecting a lot of robot motion data from real production processes. The words VLA, simulation and synthetic data do not appear in the release. That is worth setting beside the two studies in Section 3. Which conditions the 60,000 hours cover, and which they leave empty, will depend on what the quality evaluation standard due by March 2027 asks to be measured.

## The same cup task: find the missing conditions, fill them, measure again

Wherever the data comes from, the same question is left: **what is missing from it?** If there are 1,000 cup demonstrations but all show an opaque mug under bright light, the robot meets a new problem when it faces a clear glass against the light. Pebblous handles these gaps as one flow.

1. 1 · DIAGNOSE · DataClinicFind the empty conditionsSpread the cup demonstrations out in a high-dimensional space and find where they crowd and where they are empty. Say there are many opaque mugs under bright light and no clear glass against the light.
2. 2 · AUGMENT · PebbloSimMake demonstrations for themGenerate demonstrations in simulation for the empty conditions: clear glass, backlight, a cluttered tray.
3. 3 · RE-VERIFY · Data GreenhouseMeasure againDiagnose the augmented data again, and measure whether a policy trained on it got better in those conditions.

If it did not improve, or a new gap appears, go back to 1. Data Greenhouse ties the three steps into one loop.

***Figure 2. Filling the gaps in a cup task.** Diagnosis (DataClinic) finds conditions with no demonstrations, augmentation (PebbloSim) makes demonstrations for them, and re-verification (Data Greenhouse) measures the data and the policy again. Condition names such as clear glass and backlight are illustrative.*

[DataClinic](https://dataclinic.ai)'s diagnosis is covered by a US patent (US 12,481,720), and its synthetic data generation for filling gaps, first published as US application US 2024/0086493 A1, was registered as US 12,839,154 on December 22, 2026 (see the [ISO 5259 data quality certification roadmap](/project/ISO5259/iso5259-standardization-roadmap/en/)). How the whole loop is run is set out in the [Data Greenhouse strategy article](/project/DataGreenhouse/data-greenhouse-strategy/en/). We do not hunt for data. We cultivate it.

See for yourself

- [View a sample DataClinic diagnosis report (public report 225, synthetic military vehicle data)](https://dataclinic.ai/report/225)
- [Read about AI training data quality testing (Pebblous AI Test & Evaluation Center, KOLAS-accredited testing laboratory)](/blog/pebblous-ai-test-center-kolas/en/)
- [Open the consultation request form (Pebblous contact page)](https://www.pebblous.ai/en/request)

## Further reading

- [Physical AI series: daily robot and VLA news](/series/physical-ai/en/)
- [Three Teams, Three Robot Brains: GR00T vs Gemini vs π](/report/vla-architecture-comparison/en/)
- [Six Famous Robot Datasets, One Shared Format?](/report/robot-physical-ai-datasets-landscape/en/)
- [Why Is Robot Learning Data Still Scarce When Video Is Everywhere?](/report/robot-data-interfaces-beyond-vla/en/)
- [Physical AI hub: market and strategy reports](/project/PhysicalAI/en/)

**Correction (2026-12-24)** · An earlier version cited US 11,967,308, which is not a Pebblous patent (it is a Samsung Electronics patent). Pebblous's precision-targeted synthetic data technology was published as US application US 2024/0086493 A1 and registered as US 12,839,154 on December 22, 2026.

## FAQ

Q. What is a VLA?A VLA (Vision-Language-Action) model takes camera video, an instruction in words and the robot's own state, and outputs motion values that move the robot's joints and gripper. It finishes a task by repeatedly moving a little and looking again.

Q. How is a VLA different from a VLM?The inputs are similar: both take images and text. The outputs differ. A VLM answers in text; a VLA outputs motion values for a robot. Many VLAs use a VLM as their trunk and add a part that produces motion.

Q. Does training a VLA require large amounts of real-robot data?Not necessarily. Besides robot teleoperation logs, human demonstrations and simulation are used. In November 2026, AIRoA-0 started from π0.5 and trained on 16,151 hours of human handheld-gripper demonstrations, and HALO on about 300 hours generated in 1,000 virtual homes; both were tested in real spaces. The two differ in robot, task and success criterion, so their success rates cannot be compared directly, and each needs a different kind of human effort, such as demonstrations or hand-written key poses.

Q. Why does a VLA move briefly and look again instead of planning to the end?If the cup is heavier than expected or slips, the first plan is wrong at once. A wrong sentence can be asked again; a dropped cup cannot be undone. So it moves a second or two at a time and corrects the plan from fresh video. Chunk length varies by model; AIRoA-0 outputs 1.6 seconds at a time.

Q. What are some well-known VLA models?Physical Intelligence's π0 and π0.5, NVIDIA's GR00T N series, Google DeepMind's Gemini Robotics, Figure AI's Helix, the open model OpenVLA, and AIRoA-0, released in November 2026.

Q. What does Korea's robot data strategy contain?On December 3, 2026, Korea's Ministry of Trade and Industry opened a shared robot data factory and announced a robot data strategy. It plans 60,000 hours of robot motion data across 9 industries and 30 standard processes by 2030, and standards for training datasets and quality evaluation by March 2027. The press release gives no pilot locations, companies, periods or budget.

Q. What does Pebblous do for VLA training data?DataClinic finds the conditions missing from the data, PebbloSim makes demonstrations for those conditions, and Data Greenhouse ties diagnosis, augmentation and re-verification into one loop.

## References

### Research

- 1.Hu, S. et al. (2026). "Perceptive Humanoid Motion from Simulation" (HALO). arXiv:2611.06908. [Link](https://arxiv.org/abs/2611.06908)
- 2.Wu, Y.-H., Ota, K. et al. (2026). AIRoA-0 technical report. arXiv:2611.03815. [Link](https://arxiv.org/abs/2611.03815) · [Official page](https://a-0.airoa.io/)
- 3.Open X-Embodiment Collaboration (2023). "Open X-Embodiment: Robotic Learning Datasets and RT-X Models." arXiv:2310.08864. [Link](https://arxiv.org/abs/2310.08864)
- 4.Physical Intelligence. π0 / π0.5. [Link](https://www.physicalintelligence.company/)
- 5.NVIDIA. Isaac GR00T. [Link](https://developer.nvidia.com/isaac/gr00t)
- 6.Google DeepMind. Gemini Robotics. [Link](https://deepmind.google/models/gemini-robotics/)
- 7.Figure AI. Helix. [Link](https://www.figure.ai/)

### Policy

- 8.Ministry of Trade and Industry, Korea (2026-12-03). Press release on the shared robot data factory and the robot data strategy (in Korean). [Link](https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/172489/view)

### Pebblous

- 9.Pebblous Blog. "ISO 5259 AI Data Quality Certification Roadmap." [Link](/project/ISO5259/iso5259-standardization-roadmap/en/)
- 10.Pebblous Blog. "Data Greenhouse: Autonomous Data Operating System." [Link](/project/DataGreenhouse/data-greenhouse-strategy/en/)

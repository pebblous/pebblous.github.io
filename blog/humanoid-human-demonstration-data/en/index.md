---
title: What Can Humanoids Learn from Videos of People at Work?
subtitle: Human work video complements robot data; the factory-floor opportunity lies in finding per-process gaps and verifying on real hardware
date: 2026-11-29
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# What Can Humanoids Learn from Videos of People at Work?

_Human work video complements robot data; the factory-floor opportunity lies in finding per-process gaps and verifying on real hardware_

## Executive Summary

> [!callout]
> NVIDIA disclosed that it pretrained GR00T 2 on 402,730 hours of first-person human work video, and Figure said that when outside suppliers could not meet its requirements, it built its own collection network and had paid contributors $15 million as of its August 25 announcement. Human video captures the order of a task and the variety of environments broadly, but it does not directly observe contact forces or robot commands, so it is used alongside handheld-gripper demonstrations and real-robot teleoperation data. In the GR00T 2 experiments, the real robot's average task progress rose from 50% to 70% under the condition that used all of the human video, and this metric is distinct from completion success rate. On the factory floor, demonstrations can be inspected in five layers (rights and permitted use, source quality, task coverage, human-to-robot mapping, and training utility), and the place to start is a paid pilot that can be inspected in one process on one robot.

**Demand for human demonstration data, how to transfer it to robots, and the conditions for inspecting it on the factory floor**  
As of November 21, 2026 · An in-depth review of public sources

A part has caught at an angle in the jig. Instead of pushing harder, a skilled worker pulls the part out and turns it around. If you film this with a head-mounted camera, what can a robot learn from it? The video shows where the worker looks and when they try again. But the force at the fingertips, the moment the part touches the jig, and the conditions under which a robot should stop are not recorded on their own. That gap matters when human demonstrations are used to train humanoids.

## Summary

- **The demand is real.** NVIDIA disclosed that it used more than 400,000 hours of human work video to pretrain GR00T 2. Figure built its own collection network after trying to source data externally, and disclosed how much it has paid contributors. There are also cases of outsourced collection and annotation. Still, the amount of data a model was trained on, spending on in-house collection, and the amount spent buying data are three different numbers.
- **Human video complements robot data.** Human video broadly captures the order of tasks, the variety of environments, hand movements, and changes in objects. Handheld grippers provide signals closer to robot actions, and teleoperation provides the state and actions of the actual robot. Transfer results for hand manipulation alone do not validate whole-body humanoid tasks that include walking and balance.
- **The business opportunity on the factory floor lies in finding what is missing where, and filling the gap.** The starting point is process-specific data for which the rights of workers and sites have been confirmed, which covers approved exceptions and recoveries as well as normal work, and whose effect can be verified on a robot. Rather than selling raw video by the hour, it is worth first proposing a paid pilot that can be inspected in one process on one robot.

## Evidence of demand: who trains on it, and who pays for it

| Public evidence | What it confirms | What it does not confirm |
| --- | --- | --- |
| [NVIDIA GR00T 2](https://research.nvidia.com/labs/gear/gr00t-2/) | Pretraining used **402,730 hours** of first-person human work video, **10,184 hours** of handheld UMI gripper demonstrations, and **23,500 hours** of robot teleoperation. | What was paid to outside parties for each dataset, and the size of any contracts. Nor is it evidence that human video replaced the other two data sources. |
| [Figure Index](https://www.figure.ai/news/introducing-index) | Figure said it built its own collection network because outside suppliers could not meet its requirements for throughput, diversity, and quality. It reported that, as of the August 25 announcement, it had paid contributors **$15 million**. | Whether all video uploaded at the time of the announcement went into training, the volume of business with outside vendors, and future spending on data alone. The separately announced figure of more than $1 billion is a plan covering data and compute combined. |
| [iMerit collection case](https://imerit.ai/domains/robotics/video-data-collection/) · [Appen processing and evaluation case](https://www.appen.com/case-studies/physical-ai-robotics-annotation-eval) | iMerit published a case of 200 hours of in-home first-person data for an unnamed humanoid startup. Appen said it supplied about 50,000 units of video annotation and robot evaluation combined to an unnamed robotics research team. | Customer names, deal values, whether customers bought again, and independently measured performance gains. These are case studies published by the suppliers. |
| [AWS and RLWRLD field case](https://aws.amazon.com/blogs/physical-ai/putting-dexterous-robots-to-work-how-rlwrld-builds-physical-ai-with-aws/) · [RLWRLD research](https://www.rlwrld.ai/en/insight/research) | RLWRLD obtains demonstrations in real environments staffed by skilled workers and develops technology that handles both human-recorded video and robot data. The Lotte Hotel case is a Korean example of this partnership approach. | Standalone sales contracts for field video, general robot transfer results, or deployment at production scale. |

Demand splits into three tiers. Foundation model teams collect a wide range of scenes in which people and objects move. Robot makers and integrators need data matched to the tasks and actions a particular robot will perform. Manufacturers need material that reflects the equipment, processes, and exceptions of their own sites, and whose results they can verify. All three tiers call it "human demonstration data," but the specifications and acceptance criteria in their actual purchase orders differ.

With large public datasets available, it is hard to hold a price for ordinary video alone. On the other hand, Figure's decision to collect its own data is also a counterexample to the claim that any video will do. To see where the money goes, you need to distinguish **direct payments, service deliveries, repeat contracts, and customer acceptance** rather than counting public downloads. We do not estimate this market's revenue or growth rate from public cases alone.

## Why four kinds of demonstration should not be treated as the same data

| Data type | What you get | What is missing |
| --- | --- | --- |
| **First-person RGB video** | The flow of work as a person sees it, variety in objects, tools, and scenes, and language descriptions. Usable for video pretraining or next-frame prediction. | Contact forces and robot commands are not directly observed. Occluded hands and objects have to be estimated. |
| **Pose-annotated human demonstrations** | Synchronized 3D poses of the head, hands, and fingers, or IMU data, record movement in a more structured way. | Human and robot hands differ in size, joints, and range of motion. Estimated poses must be distinguished from measured ones. |
| **Handheld grippers and wearable interfaces** | A person actually holds the gripper while working, yielding end-effector trajectories and grip changes. Depending on the task, this is easier to transfer to robot actions. | The interface can change how the task is normally performed. It does not record a humanoid's lower body and balance, or equipment vibration and torque. |
| **Real-robot teleoperation** | Along with observations, it can record commands, actual joint and end-effector states, latency and limits, and task outcomes. | It carries operator, equipment, and safety costs, and collection tends to concentrate on one robot or environment. A person did the operating, but the motion the data records belongs to the robot. |

Simulation is another source. Without filming people, it can vary scenes, objects, material properties, and conditions to create the cases that are in short supply. It is especially good for trying things first when real-world capture is expensive or dangerous. But if the friction, deformable-body, or contact models are wrong, results obtained in the simulator cannot be assumed to reproduce on real hardware. Measured and synthetic sources should be kept apart, and real-robot evaluations should be kept on record. [Original UMI paper](https://arxiv.org/abs/2402.10329) · [Original DROID paper](https://arxiv.org/abs/2403.12945)

## What to look at when comparing public data and research results

| Case | Scale and content | Interpretation |
| --- | --- | --- |
| [Apple EgoDex](https://arxiv.org/abs/2505.11709) | **829 hours**. First-person Apple Vision Pro video with 3D hand and finger tracking. | Allows fine-grained human hand movements to be compared. Contact forces and robot control inputs were not measured. |
| [EgoVerse v2](https://arxiv.org/abs/2604.07607v2) | **1,362 hours, about 80,000 episodes**, 1,965 tasks, 240 scenes, 2,087 demonstrators. | Transfer was tested across multiple labs and robots. Performance tended to improve as volume grew, but alignment with the target task mattered. |
| [NVIDIA EgoScale](https://arxiv.org/abs/2602.16710) | **20,854 hours** of action-labeled first-person video used for pretraining. | Reported the relationship between pretraining scale and validation loss. The project's one-robot-demonstration-per-task experiment is a specific condition that also used aligned human demonstrations. |
| [HubEgo-100K v1.0](https://arxiv.org/abs/2611.21938v1) | **10,124 hours**, 72,754 episodes. Head-mounted camera with synchronized IMU and automatic annotation. | "100K" is not the amount released in this version. The paper's workplace taxonomy does not guarantee inspection of individual manufacturing processes, and robot performance benchmarks were left to follow-up work in this version. |
| [Human-1M-100K and GR00T 2](https://research.nvidia.com/labs/gear/gr00t-2/) | The **100,000 hours released publicly** must be distinguished from the **402,730 hours** used for pretraining. | Not all of the video the model saw can be downloaded. Whether it is public and whether it can be used commercially also have to be checked separately. |
| [DROID](https://arxiv.org/abs/2403.12945) · [AMASS](https://amass.is.tue.mpg.de/) | DROID's roughly **350 hours and 76,000 trajectories** are robot manipulation. AMASS's **40+ hours** are human motion capture unified from multiple sources. | One is real robot behavior, the other human body movement. They cannot simply be added to first-person work video or compared by hours alone. |

### Saying video helps is not the same as saying robot data is unnecessary

The GR00T 2 researchers varied the proportion of human video used in pretraining and evaluated 72 tasks on Dexter. Between the condition with no human video and the condition using all of it, the real robot's average **task progress** rose from 50% to 70%. This is task progress, not completion success rate, and the comparison was made within a system that included other kinds of training data. Some new tasks in the same study were learned without robot teleoperation demonstrations for that task, but there was separate non-task data that taught the model how the target robot itself moves. [GR00T 2 experiments](https://research.nvidia.com/labs/gear/gr00t-2/)

[EgoMimic](https://egomimic.github.io/) aligned the observation and action representations of humans and robots and trained on both data sources together. [HumanPlus](https://arxiv.org/abs/2406.10454) learned low-level control in simulation from human motion, then obtained task-specific data through teleoperation of a real humanoid. [OmniH2O](https://arxiv.org/abs/2406.08858) likewise retargets human motion to fit the robot's constraints and handles whole-body control separately. The evidence for a task of picking up a part by hand should be kept separate from the evidence for doing the same job while walking up to it and supporting the body.

## An inspection spec for human demonstrations in manufacturing

Before pressing the record button, agree on what a "good demonstration" means. For example, for **a task at one workbench of picking up a part, orienting it, and inserting it into a jig**, cover not only normal execution but also flipped orientation, partial occlusion, permitted retries, and calling for a worker. Do not deliberately trigger dangerous failures on real production equipment; substitute an isolated mock workbench or simulation, and record that you did so.

| Inspection layer | Example measurements and judgments | Evidence to keep |
| --- | --- | --- |
| **Rights and permitted use** | Confirm the permitted scope of training, reuse, and sharing for filming locations and people, third-party screens, and drawings and process information. Do not bring in episodes whose status is unclear. | References to contract and approval records, a list of restrictions, and masking and deletion records. Do not include personally identifiable information in external deliverables. |
| **Source quality** | Check for missing required modalities, blur and hand occlusion, valid tracking intervals, dropped frames, and timing offsets after clock calibration. Agree on task-specific tolerances before collection. | Links between raw and processed data, sensor information and calibration versions, original timestamps, inspection settings, and reasons for rejection. |
| **Task coverage** | Look at combinations of task step × part and jig state × environment × normal, exception, and recovery. Distinguish whether only similar repetitions have grown, or whether rare conditions are missing. | Reference cases, a table of episodes by condition, duplicate and exclusion lists, and samples judged by people along with how disagreements were resolved. |
| **Human-to-robot mapping** | Distinguish coordinate frames, units, and time references; wrist pose and gripper state; commands and actual motion; and contact events. Sort data into used directly, used after conversion, and not mappable. | Conversion formulas and versions, examples that hit robot constraints, and before-and-after comparison tables. Mark each field as measured, estimated, or synthetic. |
| **Training utility** | Compare success, retries, interventions, aborts, and cycle time under held-out test conditions. Data format checks and training utility are separate judgments. | Split rules, model and training budget, real-robot test results and failure cases, and validation logs for each round. |

[LeRobotDataset v3](https://huggingface.co/docs/lerobot/lerobot-dataset-v3) already provides a structure for video, state and action, timestamps, and episode and task information. There is no reason to start by building a new container. Instead, add **which clock the timestamps came from, how hand poses correspond to robot commands, and whether quality and rights are preserved before and after conversion** to the data delivery spec. This does not mean the existing format cannot hold this information; it means that a valid file does not necessarily contain that information or prove it has been verified.

[ISO/IEC 5259-2](https://www.iso.org/standard/81860.html) is a basis for measuring and reporting data quality characteristics. The robot mapping, timing tolerances, and transfer-effect checks proposed here are task-specific validation requirements. We do not present them as pass thresholds set by the standard or as the scope of accredited testing.

## If you start a pilot in one process

**What to sell.** To manufacturing sites, propose a process data package that can judge task steps and exceptions; to robot teams, a set of demonstrations, mappings, and evaluations that can be tried for transfer on a real robot. First confirm who will spend the budget, the robot and gripper configuration, access to site data, and the criteria for accepting results. If there is no data yet, divide responsibility for filming and inspection before promising to collect on someone's behalf.

1. **Narrow the task and the data.** Pick one process with clear start and success states, such as orienting a part and inserting it into a jig, and one robot and gripper. Define normal conditions and retry and abort conditions with the workers and the robot team.
2. **Build comparison baselines.** A is a common model with the same small amount of robot data; B adds rights-cleared general human demonstrations to A; C adds task-aligned human demonstrations to A. Match the amount of added data and training exposure for B and C, as well as the initial model and training budget. To also measure savings in robot data, compare separately against a larger set of robot demonstrations.
3. **Verify on real hardware.** Do not mix the same demonstration and its derived clips across different splits. Group held-out workers, part batches, and site conditions in advance and keep them separate, and treat transfer to a new robot as a separate test. Repeat from identical initial conditions and report interventions, retries, and aborts alongside success rate. If the study is small, state the exact number of trials and the uncertainty.
4. **Record the cost of re-collection too.** Look at the cost per valid episode that passed rights, synchronization, and inspection, not raw collection hours. Keep failure types and on-site exclusion reasons so you can decide whether to film more, fix the processing, or fill missing conditions with simulation.

Pebblous's entry point is not to compete with general-purpose video collection networks but **to find which demonstrations this task is short of and verify the results of filling the gap**. The idea of diagnosing duplicates, gaps, and per-condition distributions with Data Greenhouse, and creating missing conditions in a virtual environment with PebbloSim for comparison, can be tested. This is not confirmed product performance or a contract, but a proposal to be verified in a small-scale pilot. The unit of a first contract is better set as **one process, one agreed inspection sheet, and one comparison result** than as "so many hours of video."

Having a robot do work that a person has shown it is not only about making the motion look alike. Even under conditions it has never seen, it must be possible to tell whether the task was finished and whether the robot stopped when it should have. The value of human demonstration data cannot be explained by how much was filmed alone. What matters more is **which scenes were captured, and where those scenes changed the robot's behavior**.

_Scope of sources: we compared public papers and project documents with companies' own announcements. Figures may vary by version and counting basis. The example process is a hypothetical for illustration, not a customer pilot result._

---
title: Apple
subtitle: Trained in 1,000 virtual homes, then tested 360 times in six real ones
date: 2026-11-30
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Apple

_Trained in 1,000 virtual homes, then tested 360 times in six real ones_

## Executive Summary

> [!callout]
> Apple researchers have published HALO, an autonomous humanoid system trained only on data generated in simulation, in an [arXiv paper](https://arxiv.org/abs/2611.06908). The team generated 1,000 virtual homes by computer and synthesized about 300 hours of data in them, each sample pairing robot's-eye video, an instruction and a whole-body motion. Not a single frame of a real home went into training. The robot is a Unitree G1, and the language model and motion generator that act as its brain run on a Mac mini mounted on the robot.

> In six real homes it had never seen, the robot was tested 360 times on six skills: walking to a named object, sitting on a chair, sidestepping through a half-open door, crouching under a table, crawling, and pushing a box. It succeeded 91% of the time. The average across 100 virtual test homes was also 91%. Tasks that chained two or three skills dropped to 70% in a real room. The authors traced the failures to moments when the next target was outside the camera's view as the previous skill ended.

> Some results rest on thin ground. The chained tasks were run in a single real home, 10 trials per task, 30 in all. The experiment showing that success falls from 84% to 43% when the virtual homes are cut from 1,000 to one was run in simulation, on the sitting skill alone. Adding a skill still requires a person to write the instruction and build reference poses by hand, and no skill that grasps or handles objects was tested.

### Key Figures

Source: [Hu et al., arXiv:2611.06908](https://arxiv.org/abs/2611.06908) (2026-11-04)

<!-- stat-card -->
**91%** — Single-skill success, real homes — Six unseen homes, 360 trials. Virtual-home mean also 91%

<!-- stat-card -->
**70%** — Chained-task success — One real home, three tasks, 30 trials. Lowest 50%

<!-- stat-card -->
**43→84%** — 1 virtual home → 1,000 — Sit success rate, in simulation

<!-- stat-card -->
**296 h** — Synthetic training data — Generated in 48 hours on 250 H100s

## Apple Researchers Publish the HALO Humanoid Paper

Eight Apple researchers posted the paper "Perceptive Humanoid Motion from Simulation" to arXiv on November 4, 2026. The authors are Siyuan Hu, Abulikemu Abuduweili, Yue Meng, Shipeng Liu, Quentin Leboutet, Chen Chen, Matthias Müller and Vladlen Koltun, all at Apple. The abstract says code and videos are on the [project page](https://apple-aiml-research.github.io/ml-halo/).

HALO stands for Humanoid Autonomy, Learned in simulation, running Onboard. As the name says, learning happens in simulation and execution happens on a computer carried by the robot. The abstract summarizes HALO as learning skills such as sitting, going to a named object and crawling, composing them into long-horizon tasks, and transferring without further training to six real environments that were never mapped, where it succeeded in 91% of 360 trials.

The robot body is the G1 humanoid from China's Unitree. The team mounted an OAK-1W color camera with a 120-degree field of view on the head, and below it an Intel RealSense D435i depth camera tilted 55 degrees downward. The language model and the motion generator run on a Mac mini M4 Pro (64 GB of memory) strapped to the back, while the tracker that controls the joints runs on the robot's built-in Jetson Orin NX.

The system has three layers. At the top, the orchestrator is an off-the-shelf vision-language model that looks at the camera feed every two seconds and picks which skill to use. The default is Qwen3.6-35B-A3B quantized to 4 bits, and a larger cloud model can be called instead. In the middle, the motion generator replans five seconds of whole-body motion three times a second. At the bottom, the tracker turns that plan into target positions for 29 joints, 50 times a second.

| Layer | What it does | Rate | Hardware |
| --- | --- | --- | --- |
| Orchestrator | Looks at the scene and picks the next skill (Qwen3.6-35B-A3B, 4-bit) | Every 2 s | Mac mini M4 Pro |
| Motion generator | Plans 5 s of whole-body motion from video and instruction | 3 Hz | Mac mini M4 Pro |
| Tracker | Turns the plan into target positions for 29 joints | 50 Hz | Jetson Orin NX (on the robot) |

▲ HALO's three layers. | Source: [Hu et al., arXiv:2611.06908](https://arxiv.org/html/2611.06908)

## HALO's Training Data: 296 Hours Synthesized in 1,000 Virtual Homes

According to the paper, HALO's training data came from 1,000 procedurally generated virtual homes. Procedural generation means a computer builds room layouts and furniture automatically by following rules. Each sample pairs robot's-eye video, a one-line instruction and the whole-body motion trajectory over that time. The appendix puts the total at 162,698 episodes and 296.3 hours.

![HALO's synthetic data pipeline: procedurally generating virtual homes, then synthesizing motion, instructions and egocentric video to train the motion generator and tracker](https://arxiv.org/html/2611.06908v1/data_pipeline.png)
*▲ HALO's synthetic data pipeline, from motion generation and scenario staging to egocentric rendering and training (Fig. 3). | Source: [Hu et al., arXiv:2611.06908](https://arxiv.org/abs/2611.06908)*

Each skill has one fixed instruction. The exception is walking to an object (Go-To), which has a separate instruction for each target object. The researchers write that generating the data took 48 hours on 250 H100 GPUs. Training the motion generator used 64 B200 GPUs, and training the tracker used four H100s. We could not confirm how long those two training runs took.

The researchers chose this route because of what teleoperation data costs, where a person drives the robot and the demonstration is recorded. The paper notes that with teleoperation or wearable rigs, "an hour of data costs at least an hour of human time." HALO's data grows by running more GPUs.

## HALO's 360 Trials in Six Real Homes: 85 to 100% per Skill

The physical tests took place in six real homes that were not seen in training and were never scanned or mapped in advance. Each of the six skills was tried 10 times per home, 60 trials per skill and 360 in all. The simulation tests ran the same way in 100 virtual homes held out from training, for 6,000 trials. The paper does not say what rooms the real homes contained.

![The HALO robot performing skills such as crouching under a table, sitting on a chair, and walking to a box in four unseen real homes, with motion trails showing the trajectory](https://arxiv.org/html/2611.06908v1/figures/teaser.jpg)
*▲ HALO performing skills in four real homes unseen during training; motion trails show the trajectory (Fig. 1). | Source: [Hu et al., arXiv:2611.06908](https://arxiv.org/abs/2611.06908)*

The single-skill results from the paper's Table II are below. The virtual column is the success rate in 100 held-out virtual homes and the real column is the rate in six unseen real homes, so reading each row across shows how much a skill changed on the way from simulation to the real world.

| Skill | Description | Virtual homes | Real homes |
| --- | --- | --- | --- |
| Go-To | Walk to a named object | 98% | 92% |
| Sit | Sit on a chair | 84% | 85% |
| Door | Sidestep through a half-open door | 91% | 93% |
| Crouch | Crouch under a table | 95% | 100% |
| Crawl | Crawl through a low gap | 84% | 90% |
| Push | Push a box | 93% | 88% |
| Mean | 6,000 virtual · 360 real trials | 91% | 91% |

▲ Single-skill success rates. Real: 6 homes × 10 trials per skill. Virtual: 100 held-out homes × 10 trials. | Source: [Hu et al., Table II](https://arxiv.org/html/2611.06908)

In the real homes, sitting on a chair scored lowest (85%), and crouching under a table succeeded in all 60 trials. Four skills (Sit, Door, Crouch, Crawl) did better in the real homes than in the virtual ones, while walking to an object and pushing a box came in 5 to 6 points lower. The authors did not analyze single-skill failures skill by skill.

The matching 91% means for virtual and real homes are the paper's central evidence: performance measured in simulation held up in real homes. With 60 physical trials per skill, each skill's rate should be read as a count out of 60. Sitting on a chair at 85% is 51 successes in 60.

## Chained Skills Drop HALO to 70%, With Failures Clustered on Targets Out of View

The researchers also tested three tasks that chain skills together: going through a door and then to an object, coming out from under a table and sitting on a chair, and coming out from under a table, going to a box and pushing it. The physical tests were run in one real home, 10 trials per task for 30 in total, and the simulation tests in 50 virtual homes. The 70% average reported in secondary coverage matches the value in the paper's Table II.

The last column of the table below multiplies the real single-skill success rates from the same table. It is the rate one would expect if the skills did not affect each other, and Pebblous calculated it.

| Task | Virtual homes | Real room | Product of single skills (real) |
| --- | --- | --- | --- |
| Door → Go-To | 71% | 100% (10/10) | 86% |
| Crouch → Sit | 73% | 60% (6/10) | 85% |
| Crouch → Go-To → Push | 64% | 50% (5/10) | 81% |
| Mean | 69% | 70% | — |

▲ Chained-task success rates. Real: one home × 10 trials per task. Virtual: 50 homes. Last column calculated by Pebblous. | Source: [Hu et al., Table II](https://arxiv.org/html/2611.06908)

In the real room, the two tasks that start with a crouch came in 25 to 31 points below the product of their single skills. Going through a door to an object succeeded in all 10 trials, above its product. The authors, too, note for the simulation results that chained success falls below the product of single-skill success. Their example is the door-then-object task at 71%, against a product of 89%.

### 4.1. Where Failures Clustered: The Pose at the End of the Crouch

The paper groups the physical failures under one cause: when the next skill starts, its target is not visible to the camera. In the crouch-go-push task, 3 of the 5 failures ended the crouch with the head facing away from the box, and the robot never got the box into view. In the crouch-sit task, 2 failures had the robot try to sit on a sofa to the right instead of the chair. The authors attribute both to the final pose at the end of the crouch segment.

Their proposed fix is to add basic recovery motions such as looking around and turning in place to the skill set. None of the current six skills lets the robot turn its head to search again after losing a target.

> [!callout]
> With 30 physical trials, each task's rate is a count out of 10. The gap between 60% and 50% is a single trial. The direction, chained tasks at 70% below single skills at 91%, agrees with the 50 virtual homes (69%), but there are too few trials to compare the tasks with one another.

## Cutting HALO's 1,000 Virtual Homes to One Drops Sitting Success to 43%

The researchers measured performance while shrinking the number of virtual homes used in training. The skill was sitting on a chair, tested 10 times in each of 100 held-out virtual homes. No physical trials were part of this experiment. The results from the paper's Table III follow.

<!-- stat-card -->
**Sit success rate by number of virtual training homes (simulation)** — 1,000 homes84% — 100 homes81% — 10 homes64% — 1 home43% — Bar length = success rate in 100 held-out virtual homes. Original Pebblous chart | Source: [Hu et al., Table III](https://arxiv.org/html/2611.06908)

Going from 1,000 homes to 100 cost only 3 points. Going from 100 to 10 cost 17 points, and from 10 to one another 21. A robot trained in a single home succeeded at sitting less than half the time in virtual homes it had not seen.

Put this result next to the paper's point about teleoperation cost and HALO's argument takes shape. Recording demonstrations across 1,000 homes by hand would take as much human time as there is data. HALO produced that variety with GPU compute. The estimate that collecting the paper's 296 hours by teleoperation would have taken at least 296 hours of operator time is Pebblous's own, based on the paper's statement. Since the step from 100 to 1,000 homes gained only 3 points, this experiment cannot say whether performance keeps rising beyond 1,000 homes.

## Four Limits the HALO Paper Names

The authors list four limitations at the end of the paper.

- People still make new skills. Adding a skill means a person writes the instruction and builds the motion's reference poses (keyframes) by hand. The skill set grows only as fast as people can define tasks.
- It relies on vision alone. The robot cannot feel contact directly, so it loses objects that leave its view and is weak on contact-rich tasks. The authors name touch sensing as future work.
- The channel between motion generator and tracker is narrow. The tracker follows the plan without knowing what it is for. The authors suggest also passing along the intended next state of the world.
- The orchestration is simple. The authors call the orchestration layer "relatively simple" and expect longer tasks to need more autonomous, agent-like systems.

All six tested skills are about moving and changing posture. No manipulation skill that grasps and handles objects with the hands is on the list; the closest is Push, where the body shoves a box. The out-of-view targets blamed for chained-task failures are the same problem as the second limitation, reliance on vision.

## What Teams Training Robots on Synthetic Data Can Check Against HALO

HALO's experiments found that the value of simulation data depends on how varied the homes are. One home versus 1,000 made a 41-point difference. The chained-task failures came less from a shortage of data than from the absence of any skill to use after losing a target. Taken together, the job for whoever builds synthetic data is as much about designing which scenes and which failure situations go into the data as about adding volume. That connection is Pebblous's interpretation.

A team that wants to train its own robot on simulation data can check four things.

- Are you measuring the number and variety of virtual environments? In HALO, sitting success differed by 17 points between 10 and 100 homes.
- Are simulation and physical scores compared on the same basis? HALO reported the means for 100 held-out virtual homes and six unseen real homes side by side.
- Do you test chained tasks separately? Single skills at 91% fell to 70% when chained, and failures clustered on the pose left by the previous skill.
- Can you recreate failure situations as data? A scene with the target out of view, or with similar furniture (a chair and a sofa) side by side, is a condition simulation can produce on purpose.

The sources of this article's content fall into three groups.

| Type | Content |
| --- | --- |
| What we checked | Authors and submission date; robot, sensors and compute; the three layers and their rates; 1,000 virtual homes, 296.3 hours and 162,698 episodes; data-generation compute (250 H100s, 48 hours); single-skill and chained-task success rates and trial counts in Table II; the virtual-home experiment in Table III; the chained-task failure cases; the four limitations. Checked directly in the arXiv paper, with key figures cross-checked against FourWeekMBA and eWeek coverage. |
| Authors' claims | That an hour of teleoperation data costs at least an hour of human time; the conclusion that simulation performance carries over to real homes; the proposal that adding recovery motions would stabilize chained tasks. The physical chained-task tests are 30 trials in one home, and the virtual-home experiment covers one skill, sitting, in simulation. |
| Our interpretation | The comparison of real chained-task rates with the product of single skills, the conversion of 296 hours of data into operator time, and the split of the synthetic-data job into volume and design are Pebblous's calculations and interpretation. |

An earlier article in the Physical AI series, [Runway Releases Praxis-1, an Open-Source Robot Model That Predicts Video and Motion Together](/blog/runway-praxis-1-world-action-model/en/), covered a robot model pretrained on web video and first-person human video. HALO learned from simulation data alone, with no real video. [HubEgo-100K Releases 10,000 Hours of On-the-Job Video for Robot Learning](/blog/hubego-100k-egocentric-work-video/en/) is a dataset filmed at real worksites. From the same experiment-case strand, [X-Nav Humanoid Walks From an Office Lobby to a Store Across the Street](/blog/x-nav-humanoid-navigation/en/) also tested a humanoid that moves without a map on real hardware.

<!-- stat-card -->
**Editor's Note** — Figures were checked in the HTML text of arXiv paper 2611.06908 v1 (2026-11-04) and cross-checked against FourWeekMBA and eWeek coverage. We did not open the project page videos or the GitHub code. The paper does not describe the rooms in the six real homes or why single skills failed, and we could not confirm the training time of the motion generator and tracker.

This article is part of the [Physical AI series](/series/physical-ai/en/). The other articles in the series are collected on the series hub.

## References

### Academic: The Apple Paper

- 1.Hu, S., Abuduweili, A., Meng, Y., Liu, S., Leboutet, Q., Chen, C., Müller, M., & Koltun, V. (2026). "[Perceptive Humanoid Motion from Simulation](https://arxiv.org/abs/2611.06908)." arXiv:2611.06908. Source for the architecture, training data, Tables II and III, failure cases and limitations.
- 2.Apple AIML Research. "[HALO project page](https://apple-aiml-research.github.io/ml-halo/)." Code and videos. Not opened for this article.

### Industry and Press

- 3.FourWeekMBA. (2026). "[Apple robot paper: humanoid passes 91% of tasks in new rooms](https://fourweekmba.com/ai-apple-robot-paper-humanoid-passes-91-of-tasks-in-new-rooms/)."
- 4.eWeek. (2026). "[Apple HALO: Mac mini-powered humanoid robot](https://www.eweek.com/news/apple-halo-mac-mini-humanoid-robot/)."

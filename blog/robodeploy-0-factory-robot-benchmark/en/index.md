---
title: RoboDeploy-0 Factory Robot Benchmark Tops Out at 48%
subtitle: Midcentury tests 20 AI models on five factory jobs picked by carmakers
date: 2026-12-17
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# RoboDeploy-0 Factory Robot Benchmark Tops Out at 48%

_Midcentury tests 20 AI models on five factory jobs picked by carmakers_

## Executive Summary

> [!callout]
> Robot data company Midcentury published results from [RoboDeploy-0](https://www.midcentury.xyz/blog/robodeploy-0) on December 14, 2026, a benchmark that tested 20 robot AI models on five factory tasks. Deployment partners, including automakers, picked the tasks: moving jars on a conveyor, sorting bolts by length, picking a cup off a turntable, plugging an Ethernet cable into a server, and unpacking circuit boards from a carton. Midcentury rebuilt the workcells from first-person video recorded by workers, then ran every task on real robot arms and in simulation.

> According to Midcentury, the top real-robot score went to the general-purpose model Astra 6.2, at 48% averaged over the five tasks, followed by Gemini 4 Neon at 36% and the world action model (WAM) Dream-1 at 28%. The six vision-language-action models (VLAs) never completed a task, on real hardware or in simulation. The eight general-purpose LLM agents averaged 18.75% on real robots; the twelve robot-specific models (VLAs and WAMs) averaged 2.37%. The LLM agents averaged 22% in simulation, 3.25 points off their real-robot score, but by task, bolt sorting came out 40 points higher in simulation and the turntable 20 points lower.

> Some figures still need checking. The 3,000 trials Midcentury cites (1,000 real, 2,000 simulated) are planned trials; the page does not give the number actually completed or the per-task time limits. The failure analysis covers only reviewed failures, and that count is not disclosed either. The newsletter [Humans ex Machina](https://humansxmachina.substack.com/p/humans-ex-machina-12-15-2026) wrote that Midcentury calibrated its simulator with real-robot data, but Midcentury's page does not describe any calibration method.

## Midcentury's RoboDeploy-0 Tests 20 Models on Five Automotive Factory Tasks

The RoboDeploy-0 report went up on Midcentury's blog on December 14, 2026, credited to Ali Al-Bustami, Archie Sengupta, and Qizhi Chen. Midcentury describes the partners who chose the tasks only as deployment partners "including global automakers and SE3 Labs" and does not name the automakers.

### 1.1. Workcells Rebuilt from Workers' First-Person Video

Midcentury writes, "We rebuilt the stations using workers’ first-person recordings." The simulation runs in Midcentury Matrix, an in-house environment built on NVIDIA Isaac Sim 6.2. On the real side, two six-axis I2RT YAM arms stand 0.6 m apart, each fitted with a parallel gripper that opens to 80 mm. Three RealSense RGB-D cameras film the bench, one overhead and one on each wrist.

The five tasks are jobs actually done at factory workbenches. The conveyor task requires handling two upright jars on a moving belt, and the bolt task sorts bolts by length. The turntable task lifts a cup off a rotating plate, and the Ethernet task plugs a cable into a server port. The unpacking task takes circuit boards out of a carton. On the conveyor and the turntable the object is moving while the robot grabs it, so timing decides the outcome.

### 1.2. Three Model Families, Three Conditions: Real, Sync Sim, Async Sim

The 20 models fall into three families. The eight general-purpose LLM agents are Astra 6.2, Gemini 4 Neon, Gemini 4 Hydrogen, Fable 5.2, Sol 6.2, Opus 5.5, Kimi K3.1 Pro, and Qwen 4 Max. The six world action models, which predict the next frames of video together with the action, are Dream-1, Awomo 0.5, DreamZero, LongWAM, Praxis-1, and VPP2. The six VLAs are ABC-VLA, ERA0-5B, MolmoAct2, SIPAI, WALL-OSS 1.0 Lite, and π0.5. Midcentury's page lists model names only, without developers. The newsletter Humans ex Machina, covering the same release, gives the top model as GPT-6.2 Astra.

Midcentury puts the planned total at 3,000 trials: 1,000 on real robots and 2,000 in simulation, split 1,000 each between synchronous and asynchronous modes. By Pebblous's arithmetic, 20 models × 5 tasks × 10 trials per condition matches the 1,000 figure, and every published success rate (averages aside) is a multiple of 10%. Midcentury itself does not state how many trials each cell got.

Scoring is pass/fail. Midcentury writes, "A pass requires confirmed completion within the time limit," and "Timeouts count as failures." Grasp location, grip retention, and collisions were logged as well. Per-task time limits are not published.

## RoboDeploy-0 Real-Robot Results: Astra 6.2 Leads at 48%

Seven of the 20 models completed a task at least once on real robots. The table below gives Midcentury's real-robot success rates by task. "Overall" is the mean across the five tasks, and the bottom row is the mean of the eight LLM agents.

| Model | Family | Overall | Conveyor | Bolts | Turntable | Ethernet | Unpacking |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Astra 6.2 | LLM | **48** | 30 | **100** | 0 | 30 | 80 |
| Gemini 4 Neon | LLM | 36 | 30 | 30 | 60 | 0 | 60 |
| Dream-1 | WAM | 28 | 20 | 0 | 70 | 0 | 50 |
| Fable 5.2 | LLM | 24 | 0 | 0 | **100** | 0 | 20 |
| Gemini 4 Hydrogen | LLM | 24 | 0 | 0 | 60 | 0 | 60 |
| Sol 6.2 | LLM | 12 | 0 | 0 | 0 | 0 | 60 |
| Opus 5.5 | LLM | 6 | 30 | 0 | 0 | 0 | 0 |
| Other 13 | 6 VLA · 5 WAM · 2 LLM | 0 | 0 | 0 | 0 | 0 | 0 |
| **Mean of 8 LLM agents** |  | **18.75** | 11.25 | 16.25 | 27.5 | 3.75 | 35 |

▲ RoboDeploy-0 real-robot success rates (%). The other 13 are ABC-VLA, ERA0-5B, MolmoAct2, SIPAI, WALL-OSS 1.0 Lite, π0.5, Awomo 0.5, DreamZero, LongWAM, Praxis-1, VPP2, Kimi K3.1 Pro, and Qwen 4 Max | Source: [Midcentury, RoboDeploy-0](https://www.midcentury.xyz/blog/robodeploy-0)

In Midcentury's table, the eight LLM agents average 18.75% on real robots and the twelve VLAs and WAMs average 2.37%. Dream-1 is the only robot-specific model that finished a task on real hardware. The newsletter Humans ex Machina summed up the result as "general-purpose LLM agents outperformed specialized robot models" and described Dream-1 as "the only specialized robot model to complete any task." Recomputing from the per-model table, Pebblous gets 2.33% (Dream-1's 28% divided by 12 models), 0.04 points below the 2.37% Midcentury reports. The page does not explain how that average was calculated.

Dream-1's passes come with a caveat. Midcentury notes, "The available footage of Dream-1’s credited conveyor passes ends with a jar on its side." In [PhAIL](/blog/phail-real-robot-benchmark/en/), the real-robot benchmark this series covered earlier, GPT-6.2 Astra also topped the autonomous systems (81.1%), but those were everyday tabletop tasks and the VLAs there scored 36.6–51.7%. On RoboDeploy-0's factory tasks, every VLA scored 0%.

## On the Turntable, Fable 5.2 Hits 100% While Astra 6.2 Scores Zero

The overall leader did not lead every task. Astra 6.2 scored 100% on bolt sorting and 80% on unpacking but never succeeded on the turntable. The turntable winner was Fable 5.2 at 100%, followed by Dream-1 at 70%. On the other four tasks Fable 5.2 scored 0% everywhere except unpacking, where it managed 20%.

The best score per task shows where the failures piled up. On Ethernet insertion, Astra 6.2's 30% was the only success, and the LLM-agent mean was 3.75%. The conveyor also peaked at 30% (Astra 6.2, Gemini 4 Neon, and Opus 5.5). Unpacking was the most forgiving: six LLM agents succeeded at least once, for a mean of 35%. Precision insertion of a cable into a port and grabbing moving jars were the hardest jobs.

Time taken also varied widely. Midcentury published median times and says it "timed successes and failures from the first recorded sample to the last, including both model decisions and robot motion." On the conveyor, Dream-1 took 75 seconds, Astra 6.2 took 4.3 minutes, and Gemini 4 Neon took 7.3 minutes. On the turntable, Fable 5.2 needed a median of 35.1 minutes to score 100%, while Dream-1 reached 70% in 5.0 minutes. Astra 6.2 took 26.7 minutes on Ethernet, and Fable 5.2 took 37.7 minutes on unpacking. On the two timing-dependent tasks (conveyor and turntable), Fable 5.2 averaged 50% on real robots, and Gemini 4 Neon and Dream-1 each averaged 45%.

## RoboDeploy-0's Sim Gap Averages 3.25 Points, but Bolt Sorting Runs +40

Midcentury ran the same tasks in simulation in two modes, synchronous and asynchronous. Its page does not explain how the two modes differ. The table below lines up the LLM agents' per-task means under all three conditions. The gap is the simulation score minus the real score; a positive value means the task was easier in simulation.

| Task | Real | Async sim | Gap (async) | Sync sim | Gap (sync) |
| --- | --- | --- | --- | --- | --- |
| Conveyor | 11.25 | 11.25 | 0.00 | 26.25 | +15.00 |
| Bolts | 16.25 | 56.25 | **+40.00** | 56.25 | **+40.00** |
| Turntable | 27.5 | 7.5 | **−20.00** | 11.25 | −16.25 |
| Ethernet | 3.75 | 11.25 | +7.50 | 11.25 | +7.50 |
| Unpacking | 35 | 23.75 | −11.25 | 23.75 | −11.25 |
| **Mean** | **18.75** | **22** | **+3.25** | **25.75** | **+7.00** |

▲ RoboDeploy-0 per-task mean success rates (%) of the eight LLM agents and the simulation-minus-real gap (points). Planned: 400 trials per condition (8 models × 5 tasks × 10 trials) | Source: [Midcentury, RoboDeploy-0](https://www.midcentury.xyz/blog/robodeploy-0)

Midcentury writes, "LLM Agents averaged 22% in asynchronous simulation and 18.75% on hardware," a mean gap of 3.25 points. Task by task, the errors point in opposite directions. Bolt sorting scored 40 points higher in simulation, while the turntable and unpacking scored 20 and 11.25 points lower. Those errors cancel out, which is why the mean is small. In synchronous simulation the mean gap was 7 points, more than double the asynchronous figure, and most of the difference came from the conveyor: 11.25% in asynchronous simulation, identical to the real robot, but 26.25% in synchronous simulation.

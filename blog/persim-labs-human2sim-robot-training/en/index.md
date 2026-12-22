---
title: Persim Labs Raises $12M to Turn Human Video Into Robot Training Grounds
subtitle: In a Human2Sim demo, a real robot
date: 2026-12-23
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Persim Labs Raises $12M to Turn Human Video Into Robot Training Grounds

_In a Human2Sim demo, a real robot_

## Executive Summary

> [!callout]
> Persim Labs, a US startup teaching robot hands fine manipulation, has raised a $12 million seed round and unveiled its first technology, Human2Sim. In a December 16, 2026 announcement, the company said the money came from Spark Capital, with participation from Abstract, Sunflower and Ardent. Human2Sim takes ordinary video of people, shot without gloves or tracking hardware, reconstructs the people, objects and scene in 3D, and turns the result into a physics simulation where robots train.

> Inside that simulation, a robot first imitates the human motion and then runs reinforcement learning across thousands of randomized environments. In the company's piano demo, a real robot playing Für Elise made 93, 21, 5, 1 and finally 0 wrong notes over five tests. The company says every adjustment between tests was made in simulation, and that real-robot data is never used to train the policy.

> The demo figures are self-reported. There is no per-task success-rate table or external benchmark yet. The announcement does not say what was changed in the simulator between the five tests, nor where the training video came from or under what rights it was used. The company says its first models and datasets are coming soon and is taking a waitlist.

## Persim Labs Raises $12M Seed From Spark Capital and Others

Persim Labs posted its first announcement on its company blog on December 16. The funding sentence reads: "We've raised $12M in seed funding from Spark Capital, with participation from Abstract, Sunflower, and Ardent." The company did not disclose a valuation.

The next day, The AI Insider described the deal as a round "led by" Spark Capital. The company's own announcement does not use the word "led," and the tech outlet shattered.io separately noted that the company had not said who led the round.

The company describes itself as a small team of researchers and engineers from Meta, Google, Stanford, Carnegie Mellon and Tsinghua. Neither the announcement nor the company's about page names its founders. The AI Insider described Persim as a California-based physical AI startup, and the company's job listings are for reconstruction, simulation and reinforcement learning roles at an office in Redwood City.

What Persim Labs is selling is dexterous manipulation for robot hands. The company calls what it builds "the dexterity layer for robots" and says it will be interoperable with any large language model. In the announcement, it named three kinds of partners it is looking for. To labs building large language models, it offers to pair their task-planning models with its manipulation model and test them on real robots. To makers of robot arms and hands, it offers to run Persim models on their hardware. To companies holding video of people at work, it offers to turn that footage into environments where robots learn the same jobs.

## Human2Sim Converts Human Video Into Robot Physics Simulations in Three Stages

The announcement describes Human2Sim in three stages. The first is reconstruction and tracking. "Our input is plain video of people performing tasks, with no gloves or tracking hardware," the company wrote. From that video it reconstructs people, objects and the scene in 3D, and it says it keeps tracking motion even when hands touch or are hidden behind objects. The company claims this reconstruction is state of the art at the pixel level, but it published no comparison figures to back that up.

The second stage is retargeting: human and object motion is translated into robot motion that respects the physical limits of the robot's body. The company claims the same method works across robots with different numbers of fingers or joint layouts. The third stage is simulation. "We rebuild the scene in a physically accurate simulation, pixel-aligned with the camera," the announcement says. Video rendered from the robot's point of view in that simulation becomes training data.

The example footage in the announcement is first-person video shot at home with a head-mounted camera. It shows people arranging ornaments, putting dishes in a drying rack, packing boxes, clearing a table and sorting produce. The company credits this example footage to GR1.8k, a public dataset from GenRobot released under a CC BY-SA 4.0 license.

### 2.1. Imitation, Reinforcement Learning, Then Real-Robot Tests

Robot training also runs in three steps. According to the announcement, the robot's policy first imitates the retargeted human motion. It then trains with reinforcement learning across thousands of parallel simulated environments in which object and scene conditions are randomized. The company says this is where the robot learns to recover from mistakes and to move more precisely than the human demonstration.

The company calls the last step recursive sim-to-real, meaning the transfer of what was learned in simulation to a physical robot. The trained policy is run on a real robot, and the results are used to recalibrate the simulator. "Real-robot data are never used to train the policy," the announcement states. In the company's account, results from physical tests do not teach the robot directly; they only correct the simulator.

## Persim's Robot Plays Für Elise, Wrong Notes Fall From 93 to 0

The announcement's headline demo is the piano. A real robot played Für Elise from start to finish in five tests, each run lasting 75.7 seconds. Wrong notes, counting both missed and extra notes, fell from 93 in the first test to 21, 5 and 1, reaching 0 in the fifth. The chart is titled "Wrong notes per full run of Für Elise on the real robot, by test and training stage," and stage labels inside it read "retargeting," "RL + edits" and "trajectory edits." The caption adds: "All edits between tests were made in simulation."

![Persim Labs robot hands playing Für Elise on a keyboard, with a picture-in-picture inset showing the robot's-eye camera view](https://persimlabs.ai/media/announcement/piano-elise.jpg)
*▲ The Für Elise demo. Inset shows the robot's-eye camera view | Source: [Persim Labs](https://persimlabs.ai/blog/announcement/)*

The company released other videos as well. A waste-sorting demo runs 19.8 seconds as the robot sorts six objects, and a person adds two more objects partway through. The announcement says a high-level model recognizes each object and picks its bin while a low-level model handles grasping and releasing. Videos of changing a light bulb, moving liquid with a pipette, and playing Canon in C and the Turkish March were also posted.

### 3.1. The Announcement Omits What Changed Between the Five Tests

The stage labels on the chart indicate what kind of work happened between tests. The announcement text does not map each test to a step of the training sequence in Section 2.1 (imitation, reinforcement learning, recursive sim-to-real). It also does not say which simulator parameters were changed between tests, how much the trajectories were edited, or how many more hours the policy trained in simulation. What is public is the downward trend in errors, the stage labels, and one sentence saying the adjustments were made in simulation.

shattered.io pointed out that Persim has not released a benchmark suite or success-rate tables, nor said how many attempts each demo took. The same article offered another robot model company, Physical Intelligence, as a point of comparison. Citing Reuters, it reported that Physical Intelligence tested its model on more than 300 instructions and over 10,000 trials. Persim's public materials do not yet include test results on that scale.

## What Persim Labs Disclosed, and What It Did Not

Sorted by source, the funding facts and the technical description in the Persim Labs announcement are confirmed by the company and by press coverage, while the performance figures rest on the company's own disclosure. No source covers where the training data came from or what failures occurred.

| Item | Details | Level of confirmation |
| --- | --- | --- |
| Seed funding | $12M; Spark Capital, Abstract, Sunflower, Ardent | Company announcement, multiple outlets |
| Round lead | Press reports Spark Capital as lead | Company announcement does not say "led" |
| Human2Sim's three stages | Reconstruction and tracking, retargeting, simulation | Company description, no external validation |
| Piano demo | Wrong notes 93 → 21 → 5 → 1 → 0; 75.7 s per run | Self-reported by the company |
| Use of real-robot data | Not used for policy training; only for simulator calibration | Company description |
| Success rates, benchmarks | Per-task success rates, number of attempts | Not disclosed |
| Source of training video | Only the example footage is credited, to GR1.8k (CC BY-SA 4.0) | Source and consent for the full training data not disclosed |
| Valuation, founders | Absent from company materials | Not disclosed |

shattered.io raised the question of training-data rights separately. "Persim has not said what footage it uses," the outlet wrote, adding that training on public video invites disputes over consent and licensing. The same article named Persim's biggest competitive risk as the possibility that large model companies with billions in funding build their own video-to-simulation tools. That is the outlet's forecast.

## Why Pebblous Is Watching This Announcement

MOSTLY AI, covered in this series last week, sold tabular synthetic data, stopped operating in March 2026, and saw its brand pass to Syntho in June. Physicl, covered earlier this month, raised a $10 million seed for a business that builds scenes for robot training. Pebblous reads the Persim Labs seed round as one instance of synthetic-data investment moving from privacy-oriented tabular data toward simulation data that robots learn from with their bodies.

What Pebblous is watching in Human2Sim is how real-world test results are used. If real data is kept out of policy training and used only to calibrate the simulator, robot performance ultimately depends on how closely the simulator matches reality. Which metric measures that match, and who checks it, becomes the quality question for this design. The piano demo's zero shows an outcome; it is not a measurement of that match.

In this series' [article on Physicl](/blog/physicl-seed-synthetic-robot-data/en/), Pebblous asked who measures whether generated data actually worked. Persim tries to answer that question by design, building real-robot tests into its training sequence as a simulator calibration step. The announcement says "Each attempt recalibrates the simulator," but it gives no figure for how close the simulator came to reality after calibration. Pebblous will look for that figure when Persim releases its first models and datasets.

Because Persim Labs is courting companies that hold footage of work in the field, businesses with factory or logistics video now face a practical question. Pebblous recommends checking three things before handing such footage over as a robot training resource.

- •**Rights and consent.** Does the contract spell out the filmed workers' consent, ownership of the footage, and the permitted scope of training use?
- •**Measured reconstruction quality.** Can you get numbers on how closely the reconstructed 3D scene and hand motion match reality, and on how heavily occluded or shaky scenes are filtered out?
- •**A record of real-world performance.** Are the real-world success rate of simulation-trained motions, and the failed attempts, kept on record?

<!-- stat-card -->
**Editor's Note** — The funding sentence, the description of Human2Sim and its training steps, the piano demo figures and the credit for the example footage were checked directly against the Persim Labs announcement. The round-lead wording was checked against The AI Insider, and the missing benchmarks, the data-rights concern and the Physical Intelligence comparison against shattered.io. The scale of Physical Intelligence's tests comes from a Reuters report cited by shattered.io; the Reuters article itself could not be opened. Names mentioned on X (formerly Twitter) as co-founders were left out because the original posts could not be opened.

This article is part of the [Synthetic Data series](/series/synthetic-data/en/), whose other articles are collected on the series hub. An earlier article in the same strand, [Synthetic Data Maker MOSTLY AI Closes, and Syntho Buys the Brand](/blog/mostly-ai-shutdown-syntho-acquisition/en/), covered a tabular synthetic-data company's shutdown and the sale of its brand. Funding news from another startup building scenes for robot training is in [Physicl Raises $10M Seed to Build the Scenes Robots Get Wrong](/blog/physicl-seed-synthetic-robot-data/en/).

## References

### Company materials

- 1.Persim Labs. (2026, December 16). "[Introducing Persim Labs](https://persimlabs.ai/blog/announcement/)." Persim Labs.

### Reporting and analysis

- 2.Bock, G. (2026, December 17). "[Persim Labs Raises $12M in Seed Funding to Train Robots Using Human Videos and Simulation](https://theaiinsider.tech/2026/12/17/persim-labs-raises-12m-in-seed-funding-to-train-robots-using-human-videos-and-simulation/)." The AI Insider.
- 3.Roth, D. (2026, December 17). "[Persim Labs Raises $12M to Train Robots on Human Video](https://shattered.io/persim-labs-12m-seed-human2sim-robots-human-video-dec-17/)." shattered.io.

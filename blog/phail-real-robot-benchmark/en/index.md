---
title: PhAIL Real-Robot Benchmark Reorders the Simulator Leaderboard
subtitle: Over 3,788 real trials, GPT-6.2 Astra finished 81.1% and humans 95.6%
date: 2026-12-14
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# PhAIL Real-Robot Benchmark Reorders the Simulator Leaderboard

_Over 3,788 real trials, GPT-6.2 Astra finished 81.1% and humans 95.6%_

## Executive Summary

> [!callout]
> Researchers at Positronic Robotics have posted the first large-scale results from [PhAIL](https://arxiv.org/abs/2612.16633), a benchmark that tests robot policies on physical hardware, to arXiv. They took 289 tasks from the public robot dataset DROID and ran 3,788 trials on a Franka FR3 arm, putting eight robot policies, four general-purpose language models and human teleoperation on one scale: did the system finish the task within four minutes? Each system got between 100 and 522 trials, on tasks of different difficulty and on setups that varied from day to day, so the team corrected the scores with a statistical model that estimates skill, task difficulty and setup variation separately.

> According to the paper, humans completed 95.6% of tasks. OpenAI's GPT-6.2 Astra, driving the arm through an API with no robot training, completed 81.1%. The four video and world action models scored 60.6–68.3%, and the four standard VLAs (vision-language-action models) 36.6–51.7%. On tasks that chain two or three steps, every autonomous system fell to 36.6% or below. For the nine policies that were also tested in simulation, the public simulator rankings agreed with the real-robot ranking at a Kendall τ of 0.42, and raising the simulator runs to ten per task lifted that only to 0.50. The authors name one cause: simulator clocks keep running while a slow model is still thinking.

> Some limits apply. All real-robot trials ran on one model of arm in one lab. Only 22 multi-step tasks were tested, and GPT-6.2 Astra attempted them just 8 times, so its 95% confidence interval there spans 4.3% to 54.8%. 43% of the grades rest on the on-site operator's call without a remote re-review. GPT-6.2 Astra and the two other newest language models were never run in simulation, so they are absent from the ranking comparison.

## Positronic Robotics Publishes 3,788 Trials from the PhAIL Real-Robot Benchmark

The paper, "PhAIL: Real-Robot Policy Benchmarking from First Principles," appeared on arXiv (2612.16633, cs.RO) on December 10, 2026. Its four authors, Sergey Arkhangelskiy, Dmitry Matov, Vladimir Yakunin and Alexander Sobol, are at Positronic Robotics. The leaderboard, trial videos and 3D trajectory replays are public at [phail.ai](https://phail.ai), where researchers can also submit their own policies. An earlier paper under the same name (arXiv 2605.29710) tested a single skill, picking up and placing objects. This one widens the scope to tabletop manipulation in general.

### 1.1. 289 DROID Instructions, Sampled Rather Than Hand-Picked

The tasks are the instructions that people attached to episodes in the public DROID dataset, copied word for word. The paper says that of DROID's roughly 125,000 episodes, about 13,000 had instructions the lab could reproduce with the props it owns. From those, a program drew 314 tasks in proportion to DROID's verb mix: pick and place, push, open and close, wipe, rotate, stack, fold and press. Because nobody hand-picked them, the draw included 25 tasks the arm could not do, such as spreading a large tablecloth, and these were dropped during testing. That leaves 289 tasks: 264 single-step and 25 with two or three steps. As of December 2026, 266 of them have trial records and 23 have not yet been run.

Testing ran from September to December 2026 on a DROID-spec Franka FR3 workstation with two external cameras, one wrist camera and a Robotiq gripper. The log holds 3,788 graded trials, 98.9 hours of robot time and 1,029 prop setups. Of those setups, 986 were batches in which two to seven systems ran back to back on the same scene.

### 1.2. Blind Trials with a Four-Minute Limit

The on-site operator sets up props from the task instruction alone and resets them between trials. Software picks which policy runs and in what order, at random, and does not tell the operator. Each trial is capped at 240 seconds. Language models were allowed to run to 480 seconds so that late finishes could be measured separately, but leaderboard scores use the 240-second cutoff.

Grading has two layers. The on-site operator records pass or fail without knowing which policy ran, and the recorded video goes, with the policy name removed, to a remote grader. Remote graders follow task-specific criteria, for example a partial wipe or a loose fold. The paper reports that at the time of this count, 57% of videos had been graded remotely and the other 43% used the on-site grade. On roughly 5,000 videos that received both, the two grades agreed 95.4% of the time, and a separate automatic video grader matched human grades on 92.5% of the November videos.

### 1.3. Thirteen Systems in Four Groups

The systems fall into four groups. Video and world action models generate motion from video prediction or a world model: FLUX-mimic-x, Runway Praxis-1, NVIDIA Cosmos3 Nano and Black Forest Labs FLUX 3 Action. The VLAs are Physical Intelligence π0.5, NVIDIA GR00T N1.7, Ai2 MolmoAct2 and Galaxea G0.5. The general-purpose language models are OpenAI GPT-6.2 Astra and GPT-6 Astra, Anthropic Claude Fable 5.2 and Google Gemini 4 Neon, tested through their ordinary APIs with no extra training on robot data. The baseline is a trained person teleoperating the same arm.

The four language models got the same instructions and the same tools, each at its vendor's medium reasoning setting. On every call a model receives three camera images (plus the previous three frames), the wrist's current position and orientation, the gripper state and the workspace bounds. It returns a short observation note, one to five target wrist poses and gripper open or close commands, and a standard controller moves the arm to those poses. The language models never drive the joints directly.

## PhAIL Leaderboard: GPT-6.2 Astra Leads Autonomous Systems at 81.1%

The leaderboard in the paper's Table 3 is reproduced below. "Trials" is the number of times each system was actually tested, and "raw pass rate" is passes divided by trials with no correction. "Calibrated completion" is the completion rate averaged over all 266 tested tasks after the statistical model in Section 3 removes task difficulty and setup variation. The single-step and multi-step columns come from fitting the same model separately to each kind of task, and the figures in parentheses in the multi-step column are raw passes and trials.

| System | Group | Trials | Raw pass | Calibrated [95% CI] | 1-step | 2–3 step (pass/trials) |
| --- | --- | --- | --- | --- | --- | --- |
| Human teleoperation | Baseline | 263 | 95.8 | **95.6** [93.3, 97.8] | 96.8 | 76.9 (19/23) |
| GPT-6.2 Astra | LLM | 100 | 81.0 | **81.1** [74.1, 88.0] | 85.3 | 29.5 (2/8) |
| FLUX-mimic-x | Video | 200 | 67.5 | 68.3 [62.5, 74.0] | 71.0 | 36.6 (7/18) |
| Cosmos3 Nano | World | 504 | 62.9 | 64.5 [60.8, 68.3] | 68.3 | 22.3 (9/41) |
| Praxis-1 | Video | 263 | 63.1 | 63.0 [57.7, 68.2] | 66.1 | 27.3 (6/22) |
| Claude Fable 5.2 | LLM | 100 | 61.0 | 60.9 [52.3, 69.4] | 65.7 | 10.6 (0/8) |
| FLUX 3 Action | World | 522 | 59.6 | 60.6 [56.9, 64.4] | 63.7 | 26.6 (12/41) |
| GPT-6 Astra | LLM | 264 | 51.9 | 52.3 [47.0, 57.7] | 53.9 | 32.9 (8/23) |
| π0.5 | VLA | 252 | 51.6 | 51.7 [46.2, 57.2] | 54.2 | 24.2 (6/23) |
| GR00T N1.7 | VLA | 258 | 50.0 | 50.0 [44.5, 55.4] | 53.0 | 17.8 (4/23) |
| Gemini 4 Neon | LLM | 100 | 43.0 | 42.9 [34.2, 51.6] | 45.3 | 19.4 (1/8) |
| MolmoAct2 | VLA | 482 | 41.1 | 41.5 [37.5, 45.5] | 44.6 | 8.5 (3/37) |
| Galaxea G0.5 | VLA | 480 | 36.0 | 36.6 [32.6, 40.5] | 39.4 | 7.9 (3/42) |

▲ PhAIL real-robot DROID leaderboard (%), 240-second limit per trial, over the 266 tested tasks. Trial counts include 123 trials from the 25 dropped tasks | Source: [arXiv 2612.16633](https://arxiv.org/abs/2612.16633), Table 3

The paper reports that among the 78 pairs that can be formed from the 13 systems, 58 differ by more than their 95% confidence intervals, and so do 46 of the 66 pairs of autonomous systems. The average interval is 10.6 points wide. GPT-6.2 Astra leads every other autonomous system by 13 to 45 points and trails humans by 14.5.

By group, all four video and world action models (60.6–68.3%) sit above all four VLAs (36.6–51.7%). Speed also differed. The median time of a successful trial was 13.0 seconds for FLUX-mimic-x, shorter than the human 26.7 seconds, against 61.5 seconds for GPT-6.2 Astra, 116.0 for Claude Fable 5.2 and 161.9 for Gemini 4 Neon. Extending the limit from four minutes to eight lifts Claude Fable 5.2 to 72.7% and Gemini 4 Neon to 65.7%, past GPT-6 Astra at 63.6%. The paper says GPT-6.2 Astra had no additional successes after 240 seconds, so its first place holds either way.

The authors attribute GPT-6.2 Astra's lead to single-step accuracy and shorter calls. On the same 100 setups, compared with GPT-6 Astra, latency per call fell 44%, from 9.7 to 5.4 seconds, and the distance moved per call grew from 0.19 m to 0.23 m. Regrasps per trial dropped from 3.03 to 2.05, and completion on thin-object tasks rose from 35% to 77%.

## PhAIL's Additive Log-Odds Model Separates Skill from Luck and Task Difficulty

In real-robot testing, each system gets different tasks on different days. The paper gives an example. A model handed an easy pick-and-place task under clean morning light looks stronger than one handed a cloth fold in glaring afternoon sun with a worn gripper pad. A plain average of passes over trials mixes skill with that kind of luck. Trial counts are uneven as well: the three newest language models, which take minutes per trial, got 100 trials each, while some fast policies got more than 500.

### 3.1. Splitting Pass Probability into Skill, Task Difficulty and Setup Offset

The team borrowed the Rasch model from educational testing. It writes the log-odds that a trial passes as a sum: policy skill minus task difficulty minus the offset of that particular setup minus a global intercept. It is the same idea as estimating a student's ability and a question's difficulty separately. Each of the three terms has a zero-mean Gaussian prior, and how widely each term may spread is learned from the trial log by empirical Bayes. The paper says the fit takes about ten seconds on one CPU core.

Fitted to the real-robot log, the spread of setup offsets amounts to about ±18 points near a 50% pass rate. That is the estimate of how much the same task can swing depending on how it was set up on a given day. Of the variation in how hard a trial is, task difficulty accounts for 79% and setup offset for 21%. The paper reports that a model with both terms predicted held-out trials better than a model with either one alone.

This model is why PhAIL runs several policies back to back on one scene. Policies that share a setup share that day's offset, so the model can pull the offset out. The authors also compared their approach with head-to-head ranking that counts only wins and losses (Bradley-Terry). In the robot log, about 75% of paired runs were ties, with both policies succeeding or both failing, and a win-loss method throws those away. In the paper's simulations, head-to-head ranking needed twice as many trials per policy (153 against 75) to reach the same ranking accuracy.

### 3.2. Validated First on 9,960 Simulated Trials with Known Answers

On a real robot, a policy's true completion rate is unknown. So the team first ran nine policies 9,960 times on 120 tasks in the RoboLab simulator to build "ground-truth" completion rates, then drew real-robot-sized samples from that bank to compare methods. With each policy tested once on 75 random tasks, the error (RMSE) was 3.71 points for the plain average and 3.35 points for this model, and the model's 95% confidence intervals contained the true value 98.2% of the time. A fixed-task design that repeats 7 tasks ten times each, the same 75 trials, gave an error of 11.68 points and interval coverage of 59%.

The paper also proposes a scheduler that chooses what to test next. It works out which batch of policies on which task yields the most information per minute, and pairs a new model with fast reference policies (anchors) whose scores have already settled. In simulation, when four new models join, the scheduler reaches in 120 minutes the accuracy that random assignment reaches in 240. In a replay of the real-robot log, 800 scheduled trials gave a lower error than 1,200 trials in random order (6.58 against 6.83 points). Most real-robot setups in the paper, however, ran in model release order before the scheduler was used live.

## Where PhAIL Failures Cluster: Multi-Step Tasks and Drawers, Doors and Lids

The paper's Table 4 splits single-step tasks into five skill families and fits the same model to each. The video/world column averages the four models in that group, the LLM (3) column averages the three language models other than GPT-6.2 Astra, and the VLA column averages the four VLAs. Parentheses give the number of tasks tested and trials run.

| Skill family (tasks; trials) | Human | GPT-6.2 Astra | Video/world (4) | LLM (3) | VLA (4) |
| --- | --- | --- | --- | --- | --- |
| Pick and place (71; 1,008) | 97.5 | 93.9 | 76.1 | 63.4 | 56.4 |
| Move, push, rotate (37; 515) | 96.7 | 90.5 | 71.0 | 74.7 | 51.9 |
| Thin-object grasping (77; 1,063) | 96.8 | 70.4 | 69.9 | 44.5 | 49.8 |
| Cloth folding and wiping (26; 413) | 88.7 | 78.8 | 52.4 | 45.1 | 40.5 |
| Articulated: drawers, doors, lids, switches (31; 445) | 87.3 | 79.5 | 50.5 | 47.2 | **27.6** |

▲ Calibrated completion (%) by skill family on single-step tasks, 240-second limit | Source: [arXiv 2612.16633](https://arxiv.org/abs/2612.16633), Table 4

In Table 4, humans stay at 87% or higher in all five families. GPT-6.2 Astra comes within 7 points of humans on pick and place (93.9%) and on move, push and rotate (90.5%). Scores drop together in the bottom two rows. On cloth and on articulated objects, the group averages for video/world models, the other three language models and VLAs are all at or below 52.4%, and only GPT-6.2 Astra holds at 78.8% and 79.5%. The order between groups is not fixed either. On move, push and rotate, the other three language models average 74.7%, above the video/world models at 71.0%, while on thin objects the VLAs (49.8%) beat those three language models (44.5%).

### 4.1. Multi-Step Tasks: Every Autonomous System at 36.6% or Below

The steepest drop comes on tasks that chain several steps. Over the 22 multi-step tasks tested and 317 trials, humans held at 76.9% (19 of 23), while autonomous systems fell to 7.9–36.6%. GPT-6.2 Astra went from 85.3% on single-step tasks to 29.5% on multi-step ones, and FLUX-mimic-x (36.6%) scored highest on multi-step tasks. Galaxea G0.5 (3 of 42) and MolmoAct2 (3 of 37) sit at the bottom. The paper explains that language models send several moves at once, so placement errors pile up, whereas fast reactive policies have room to recover from a mistake.

The samples in this column are small. GPT-6.2 Astra, Claude Fable 5.2 and Gemini 4 Neon tried multi-step tasks only 8 times each. Claude Fable 5.2 failed all 8, yet the table shows 10.6% because, with so few trials, the model pulls the estimate toward the prior instead of letting it drop to 0%. GPT-6.2 Astra's 29.5% has a confidence interval of 4.3% to 54.8%. The authors write in their limitations section that more multi-step tasks are needed to separate the top of the leaderboard clearly.

### 4.2. VLAs at 27.6% on Drawers, Doors and Lids

Among single-step tasks, the cell where failures cluster most is VLAs on articulated objects. Over 31 tasks and 445 trials with drawers, doors, lids and switches, the four VLAs averaged 27.6%, a little more than half the video/world models' 50.5%. Across all five skill families the video/world models lead the VLAs by 12 to 23 points, and on multi-step tasks the two group averages are 28.2% and 14.6%. The paper notes that video/world models place their grasp on thin objects more consistently at millimetre scale and push along a hinge with smoother trajectories. The authors add that because they compared off-the-shelf checkpoints, the effect of video pretraining cannot be separated from differences in architecture or training data.

### 4.3. Thin Objects and Thinking Time

On grasping thin objects such as pens, cutlery and keys, GPT-6.2 Astra (70.4%) and the video/world average (69.9%) are level, and FLUX-mimic-x alone reaches 83%. The other three language models average 44.5%, below even the VLAs. According to the paper, Claude Fable 5.2 spent 12.9 seconds per call and Gemini 4 Neon 21.0 seconds, with 90–98% of output tokens going to reasoning while the arm stood still. In the two models' reasoning summaries on the same first frame, 43–62% went to mental 3D coordinate arithmetic and to re-checking it, such as working out again and again how the image axes of a tilted wrist camera line up with the robot's coordinates. Median time to first gripper close was 29.7 seconds for GPT-6.2 Astra, 58.2 for Claude Fable 5.2, 66.2 for GPT-6 Astra and 112.2 for Gemini 4 Neon.

## RoboLab and MolmoSpaces Rankings Match PhAIL's Real-Robot Order at Kendall τ 0.42

Kendall τ measures how closely two rankings put items in the same order. It takes every pair of policies and counts the pairs that keep their order in both rankings and the pairs that flip. A value of 1 means identical order, and 0 means no relationship between the two. The paper computed it for the nine policies tested both on the real robot and in simulation. The public RoboLab leaderboard (120 tasks, 3 runs per task) and the public MolmoSpaces leaderboard (320 tasks, 1 run per task) both came out at τ 0.42 against the real ranking.

The authors checked whether this was noise from too few simulator runs. On a RoboLab run of 10 trials per task, 9,960 trials in all, with standard errors below 0.9 points, τ was still 0.50. The table below sets each policy's completion rate from that run beside its real-robot rate. Counting the 36 pairs among the nine policies from these two columns, Pebblous finds 27 that keep their order and 9 that flip, which gives the paper's τ of 0.50 exactly.

| Policy | RoboLab simulator (10 runs/task) | Sim rank | PhAIL real robot | Real rank |
| --- | --- | --- | --- | --- |
| Praxis-1 | 40.7% | 1 | 63.0% | 3 |
| FLUX 3 Action | 39.7% | 2 | 60.6% | 4 |
| FLUX-mimic-x | 37.7% | 3 | 68.3% | 1 |
| Cosmos3 Nano | 25.8% | 4 | 64.5% | 2 |
| π0.5 | 24.8% | 5 | 51.7% | 6 |
| GR00T N1.7 | 23.0% | 6 | 50.0% | 7 |
| Galaxea G0.5 | 15.4% | 7 | 36.6% | 9 |
| MolmoAct2 | 13.0% | 8 | 41.5% | 8 |
| GPT-6 Astra | **0.6%** | 9 | 52.3% | 5 |

▲ Simulator and real-robot completion rates for the same nine policies. Simulator uses the real-time clock (30 seconds); real robot uses calibrated completion at 240 seconds | Source: [arXiv 2612.16633](https://arxiv.org/abs/2612.16633), Section 3.1 and Table 3; ranks assigned by Pebblous

The biggest mover in this table is GPT-6 Astra, which climbs from 9th in simulation to 5th on the real robot. The same four policies, Praxis-1, FLUX 3 Action, FLUX-mimic-x and Cosmos3 Nano, hold the top four places in both rankings, but their order within that group is shuffled, and at the bottom Galaxea G0.5 and MolmoAct2 swap places. The absolute values in the two columns cannot be compared directly because the clock rules and time limits differ, and all nine simulator rates are lower than the real ones. In Pebblous's reading, the simulator got the line between the top four and the rest right and the order inside the top four wrong. Even that line was thin in simulation: 4th-place Cosmos3 Nano (25.8%) and 5th-place π0.5 (24.8%) were 1.0 point apart.

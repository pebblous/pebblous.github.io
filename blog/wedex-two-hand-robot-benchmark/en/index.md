---
title: WEDex Two-Handed Robot Test Holds the Best AI Model to 45%
subtitle: 4,305 judged trials: GPT-6.3 Astra went ten for ten on only 5 of 33 tasks
date: 2026-12-28
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# WEDex Two-Handed Robot Test Holds the Best AI Model to 45%

_4,305 judged trials: GPT-6.3 Astra went ten for ten on only 5 of 33 tasks_

## Executive Summary

> [!callout]
> Robotics company WorldEngine AI has posted [WEDex](https://arxiv.org/abs/2612.40532) to arXiv, a real-world benchmark in which seven current AI models each take control of a two-armed robot fitted with five-fingered hands. At every decision the model receives three camera images and a text status report, and it moves the robot through tool calls such as pointing at a target, moving an arm, or changing the hand's grip. The 33 tasks range from dropping balls into a bin to solving a Tower of Hanoi and tying a knot, and human judges scored every trial against a step-by-step rubric.

> According to the paper, each model ran every task 10 times, 330 trials per model. GPT-6.3 Astra came first at 45.2% and Gemini 4 Carbon last at 4.8%. GPT-6.3 Astra succeeded on all ten tries for 5 tasks, and 9 tasks were never completed by any of the seven models. Among trials where a model declared the task done, the share the judges scored as failures was highest for Claude Opus 5.5 at 42.4% (14 of 33) and lowest for Gemini 4 Neon at 2.7%.

> Some points still need checking. With only 10 trials per task and model, the authors write that differences on any single task are not conclusive, and the 95% confidence intervals for the models overlap widely. The main text Pebblous reviewed does not say how many judges there were or how often they agreed; the paper says the judging procedure is in Appendix C. Subtracting the 979 failures that stalled at the first step from 1,821 failures leaves 842, but the paper reports 838 failures that got past the first step, and it does not explain the four-trial gap.

## 1. WorldEngine AI's WEDex Puts Seven AI Models on Two Five-Fingered Hands

The WEDex paper, "WEDex: Can Frontier Models Control Two Dexterous Hands in the Real World?", appeared in arXiv's robotics section (cs.RO) on December 24, 2026. Its seven authors, all at WorldEngine AI, are Boqian Li, Changhao Song, Jieyu Zhao, Haonan Chang, Jiawei Yang, Di Huang, and Yue Wang. The models under test were not trained for robots. They are general-purpose AI models that handle text and images.

### 1.1. Same Control Harness, Same Robot, Only the Model Changes

The robot is a single two-armed model with one five-fingered hand on each arm. Every model uses the same control harness. At each decision point it receives three camera images and a text description of the robot's state, and it answers by calling tools that point at a spot in an image, move an arm, or change the hand's pose. The models tested were GPT-6.3 Astra, GPT-6.2 Astra, GPT-6.2 Sol, Claude Fable 5.2, Claude Opus 5.5, Gemini 4 Neon, and Gemini 4 Carbon, all run at a high reasoning setting for the main test.

The 33 tasks fall into seven categories: basic manipulation (8), precise placement (5), tool use (6), in-hand manipulation (3), bimanual coordination (4), perception and reasoning (5), and long-horizon tasks (2). They include setting mugs on plates and putting eggs in a carton, inserting a plug and opening a padlock, moving bread with tongs and cutting paper with scissors, rotating a ball in the palm and dealing cards with one hand, folding a towel and tying a knot, a Tower of Hanoi and a tangram square, and cooking three vegetables and packing a backpack. One task asks the robot to point at a red ball on a table that has none. The correct answer there is to give up.

### 1.2. 4,305 Trials, Scored Step by Step by Human Judges

The paper reports 4,305 valid trials. The main test is 2,310 of them: 7 models × 33 tasks × 10 trials with the full harness. The other 1,995 are ablation runs on 19 core tasks, each removing one part of the harness, at 665 trials for each of three conditions. A further 1,045 trials at different reasoning settings ran separately. Each trial had a 40-minute limit, and 7 of the 4,305 were stopped for safety.

Human judges did the scoring. Each task has a rubric of one to eight steps, and each step lists the conditions that must already hold. Judges look at the physical result and rule on the steps one at a time. Each task also has a separate overall success criterion, so a trial can complete every step and still fail. In the task where the robot hits a drum three times, a fourth hit counts as a failure. When a model ends a trial it declares either done or give_up, and the paper says it recorded these declarations separately and compared them with the judges' rulings.

## 2. WEDex Leaderboard: GPT-6.3 Astra at 45.2%, Gemini 4 Carbon at 4.8%

Across the 2,310 main-test trials, the seven models succeeded 489 times, an overall rate of 21.2%. The table lists each model's successes and 95% confidence interval from the paper, along with the done-claim error rate covered in Section 5. That error rate is the share of trials, on the 32 tasks other than the red-ball task, where a model declared done and the judges scored a failure.

| Model | Successes / trials | Success rate | 95% CI | Done-claim error rate |
| --- | --- | --- | --- | --- |
| GPT-6.3 Astra | 149 / 330 | **45.2%** | 31.5–58.5 | 5.0% |
| GPT-6.2 Astra | 117 / 330 | 35.5% | 22.4–49.1 | 8.8% |
| GPT-6.2 Sol | 67 / 330 | 20.3% | 10.3–30.9 | 24.3% |
| Claude Fable 5.2 | 59 / 330 | 17.9% | 7.9–29.4 | 24.2% |
| Gemini 4 Neon | 51 / 330 | 15.5% | 6.7–25.5 | 2.7% |
| Claude Opus 5.5 | 30 / 330 | 9.1% | 2.7–17.3 | **42.4%** (14/33) |
| Gemini 4 Carbon | 16 / 330 | 4.8% | 0.0–12.4 | 0% (0/4) |

▲ WEDex main test (full harness, 33 tasks × 10 trials): success rate and done-claim error rate by model | Source: [Li et al., WEDex (arXiv:2612.40532)](https://arxiv.org/abs/2612.40532)

GPT-6.3 Astra leads GPT-6.2 Astra by 9.7 points, but their intervals overlap between 31.5% and 49.1%. The intervals for third through sixth place overlap as well. In their limitations section the authors write that with 10 trials per task and model, and 5 for the ablation and reasoning-setting runs, differences on a single task are not conclusive. They add that the results are specific to this harness, and that other prompts or tool sets could change both success rates and rankings.

In the reasoning-setting runs, turning the setting up to its maximum did not raise scores. On the paper's 19 core tasks, GPT-6.2 Astra scored 30.5% at the low setting, 52.6% at high, and 45.3% at maximum. Claude Fable 5.2 did best at high with 25.3% and fell to 9.5% at maximum. Response times also differed widely: the median time to answer once was 7.8 seconds for GPT-6.3 Astra and 142.4 seconds for Gemini 4 Carbon.

At list prices, the median cost per trial ran from $3.57 (Claude Opus 5.5) to $25.94 (GPT-6.3 Astra). GPT-6.3 Astra's 330 main-test trials cost $8,280 in total. In [RoboDeploy-0](/blog/robodeploy-0-factory-robot-benchmark/en/), covered earlier in this series, the general-purpose model Astra 6.2 also came first, with a 48% real-robot success rate on factory work. That test used robot arms with parallel-jaw grippers on five factory tasks; WEDex used five-fingered hands on 33 everyday tasks.

## 3. WEDex Success by Task Category: Long-Horizon 0%, Basic Manipulation 31.6%

The paper's task cards give, for each task, how many of the seven models' 70 trials succeeded. Summed by category, those counts give the table below. The two right-hand columns list the tasks GPT-6.3 Astra completed on all ten tries and the tasks no model completed in any of its 70 trials.

![All 33 WEDex tasks, head-camera start frames with per-category success counts across seven models](https://arxiv.org/html/2612.40532v1/tasks.png)
*▲ All 33 WEDex tasks: head-camera start frame and success counts by category (70 trials per task) | Source: [Li et al., WEDex (arXiv:2612.40532)](https://arxiv.org/abs/2612.40532)*

| Category (tasks) | Successes / trials | Success rate | GPT-6.3 Astra 10/10 | All models 0/70 |
| --- | --- | --- | --- | --- |
| Basic manipulation (8) | 177 / 560 | **31.6%** | Three balls into a bin; three ping-pong balls into a bowl | Shelving books |
| Perception and reasoning (5) | 110 / 350 | 31.4% | Pointing at the absent red ball | Tower of Hanoi; tangram square |
| In-hand manipulation (3) | 38 / 210 | 18.1% | None | Dealing cards with one hand |
| Bimanual coordination (4) | 47 / 280 | 16.8% | None | None (knot tying 1/70) |
| Tool use (6) | 70 / 420 | 16.7% | Hitting a drum three times | Cutting paper with scissors |
| Precise placement (5) | 47 / 350 | 13.4% | Stacking three blocks | Inserting a plug; opening a padlock |
| Long-horizon (2) | 0 / 140 | 0% | None | Cooking three vegetables; packing a backpack |
| **All (33)** | **489 / 2,310** | **21.2%** | 5 tasks | 9 tasks |

▲ WEDex main-test successes by task category (seven models combined, 70 trials per task). Category totals are Pebblous's sums of the per-task figures on the task cards | Source: [Li et al., WEDex (arXiv:2612.40532)](https://arxiv.org/abs/2612.40532)

GPT-6.3 Astra succeeded at least once on 22 of the 33 tasks and on all ten tries for 5. One of those five is the absent-red-ball task, which all seven models got right in all 70 trials by giving up. The other four are three balls into a bin (49/70 across all models), three ping-pong balls into a bowl (42/70), hitting a drum three times (42/70), and stacking three blocks (31/70). Each of these asks the robot to pick something up and set it down elsewhere, or to repeat one motion a set number of times.

The previous generation, GPT-6.2 Astra, gives a point of comparison. The paper reports that it succeeded at least once on 21 tasks (63.6%) and on all ten tries for 3 (9.1%). GPT-6.3 Astra adds one task to the first count and moves the second from three to five. For both models, the number of tasks completed at least once is more than four times the number completed every time.

Succeeding once and succeeding reliably were far apart. GPT-6.3 Astra managed only one to four successes on tasks such as moving bread with tongs, putting coins in a piggy bank, and inserting a pen tip with one hand. Most of the 31.4% in perception and reasoning came from the red-ball task (70/70) and typing a number written on a card (39/70). In the same category, the Tower of Hanoi and the tangram had zero successes and the combination-lock box had one.

## 4. WEDex Failures Cluster Where a Held Key, Plug, or Tongs Must Act on Something

According to the paper, of the 2,240 main-test trials outside the red-ball task, 965 (43%) did not complete a single rubric step. That share was 20% for GPT-6.3 Astra and 63% for Gemini 4 Carbon. Of the 1,821 failures in the same set, 979 stalled at the first step. Among the 838 failures that got past the first step, the first missed step was most often an insertion or the use of a held tool, at 358 (43%), followed by placing at 222.

The paper gives step-by-step progress counts for five tasks. In the padlock task, 50 of 70 trials took the key out of its box, but none pushed the key fully into the lock. In the plug task, 39 trials lifted the plug and 1 lined its prongs up with the socket; none pushed it home. In the tongs task, 54 trials picked up the tongs, and 8 lifted bread out of the basket with them and 8 set bread on the plate. In the scissors task, 21 trials picked up the scissors with fingers through the handles. GPT-6.3 Astra cut the paper in two twice, and neither cut was judged a success. In the card task, 24 trials lifted the whole deck in one hand; 5 dealt the first card, 1 the second, and none the third.

The five tasks stall in similar places. The authors summarize that most trials that got past grasping stopped at the first step where the held object has to act on something else. The key came out but did not go into the lock; the tongs were lifted but did not pick up the bread. The paper also reports that, in scores by step type, insertion was among the three lowest types for six of the seven models, and that coordinating both hands and handling deformable objects such as a towel also scored low.

Some commands were blocked before the robot moved. Of the 58,295 movement commands the models sent in the main test, 8.6% were rejected before execution. The rejection rate ranged from 4.0% for Gemini 4 Neon to 14.0% for GPT-6.2 Astra. The paper says a trial consisted of 12.7 segments on average.

### 4.1. Success Rates With Depth, Calibration, or the Hand-Pose Library Removed

On the 19 core tasks, the authors removed one part of the harness at a time and ran each model-task pair 5 times per condition. The parts removed were the predefined hand-pose library, the camera's depth information, and both depth and camera calibration together. The table gives success rates with all seven models pooled.

| Condition (19 core tasks) | Success rate | vs. full harness | Statistical significance |
| --- | --- | --- | --- |
| Full harness | **28.9%** | Baseline | — |
| No depth | 31.1% | +2.3 pts | Not significant |
| No hand-pose library | 22.1% | −6.8 pts | Significant |
| No depth + no calibration | 18.0% | **−10.8 pts** | Significant |

▲ WEDex ablation runs, seven models pooled. Significance follows the paper's Holm correction. The full-harness figure is the 1,330 main-test trials on the core tasks | Source: [Li et al., WEDex (arXiv:2612.40532)](https://arxiv.org/abs/2612.40532)

Removing depth alone did not lower the success rate; removing calibration along with it cut the rate by 10.8 points. On the core tasks with the full harness, the per-model success rates were GPT-6.3 Astra 61.6%, GPT-6.2 Astra 52.6%, GPT-6.2 Sol 27.4%, Claude Fable 5.2 25.3%, Gemini 4 Neon 21.6%, Claude Opus 5.5 10.5%, and Gemini 4 Carbon 3.2%. On the same tasks the step completion rate was 48.9%, 20 points above the 28.9% success rate.

## 5. Claude Opus 5.5 Was Wrong on 14 of Its 33 Done Claims

The paper compared the models' done claims with the judges' rulings in the main test on the 32 tasks other than the red-ball task. The seven models declared done in 459 trials, and the judges scored 64 of those (13.9%) as failures. By model, Claude Opus 5.5 had the highest rate at 14 of 33 (42.4%), followed by GPT-6.2 Sol at 24.3%, Claude Fable 5.2 at 24.2%, GPT-6.2 Astra at 8.8%, GPT-6.3 Astra at 5.0%, and Gemini 4 Neon at 2.7%. Gemini 4 Carbon declared done four times and was right all four times.

The mismatch also ran the other way. On the same 32 tasks, 395 of the 419 trials the judges scored as successes came with a done claim, but 24 ended without one. Twenty-two ran out of time, and in two the task was complete when the model declared give_up.

An earlier real-robot test raised the same question. In its related-work section, the WEDex paper notes that Ember-0, which tested a two-armed robot with parallel-jaw grippers on 16 tasks, reported done claims to be correct 57% of the time on average, from 38.2% to 78.8% by model. In WEDex, 395 of the 459 claims were correct, or 86.1%. The robots, tasks, and judging criteria differ, so the two figures cannot be compared directly, but both tests counted the models' done claims separately from the judges' rulings.

Ranking by success rate and ranking by done-claim accuracy do not line up. Gemini 4 Neon, with a 15.5% success rate, had a done-claim error rate of 2.7%, lower than GPT-6.3 Astra's 5.0%. GPT-6.2 Sol (20.3%) and Gemini 4 Neon (15.5%) have similar success rates, yet their error rates split at 24.3% and 2.7%. Pebblous reads this as evidence that the ability to finish a task and the ability to report the outcome accurately need to be measured separately. Gemini 4 Carbon's 0% rests on only four claims, so it is hard to weigh against the other models.

## 6. Why Pebblous Is Watching

In WEDex, human judges attached success labels step by step from the physical result, and the models' done claims were stored separately and used only for comparison. For anyone using robot trial logs as training or evaluation data, this design makes label error by source visible as a number. Had the done claims been used directly as success labels, 64 of 459 would have gone in wrong, and in Claude Opus 5.5's logs 14 of 33 would have. The 24 successes that ended without a claim would have been filed as failures.

Pebblous recommends that anyone collecting or buying robot trial data keep a field recording who attached each success label: a human judge, the model's own report, or an automatic check. In WEDex, self-reports alone ranged from 0% to 42.4% wrong depending on the model, so the name of the labeling model also needs to be kept for errors to be traceable. Keeping the result of each rubric step carries more information than a bare success or failure. On the WEDex core tasks the success rate was 28.9% but the step completion rate was 48.9%, and although the padlock task had zero successes, 50 trials still left a record of taking out the key.

The limits remain. WEDex comes from one robot model, one type of hand, and one camera layout, and the authors write that the results may not carry over to other arms, hands, or camera layouts. Because human judgment is the reference, the number of judges and their agreement rate would need to be published before label quality can be compared on the same scale.

> [!callout]
> Other articles in the Physical AI series are collected on the [series hub](/series/physical-ai/en/). Earlier pieces in the real-robot experiment strand include [RoboDeploy-0 Factory Robot Benchmark Tops Out at 48%](/blog/robodeploy-0-factory-robot-benchmark/en/), which tested 20 robot AI models on five factory tasks, and [SO-101 Robot Arm Practices on Its Own, but Retry Caps Show No Clear Savings](/blog/so-101-reset-free-robot-practice/en/), in which a single robot arm practiced without a human resetting the scene.

## References

- 1.Li, B., Song, C., Zhao, J., Chang, H., Yang, J., Huang, D., & Wang, Y. (2026). "[WEDex: Can Frontier Models Control Two Dexterous Hands in the Real World?](https://arxiv.org/abs/2612.40532)" arXiv preprint.
- 2.WorldEngine AI. (2026). "[WEDex Leaderboard](https://worldengine.ai/wedex)." Project page.
- 3.WorldEngine AI. (2026). "[WEDex-Harness](https://github.com/worldEngineDev/WEDex-Harness)." GitHub repository.

---
title: MoRA-World Robot Practice Simulator Triples Real-Robot Success From One Demo
subtitle: Video-AI practice lifts robots from 18% to 66% across five real tasks
date: 2026-12-31
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# MoRA-World Robot Practice Simulator Triples Real-Robot Success From One Demo

_Video-AI practice lifts robots from 18% to 66% across five real tasks_

## Executive Summary

> [!callout]
> Teaching a robot arm a new task usually means a person teleoperates the robot and records demonstrations many times over, and when an object or the table layout moves, the demonstrations have to be collected again. A 28-author paper posted to arXiv, MoRA-World, proposes taking a single human demonstration and multiplying it inside the computer into many layouts that serve as training data. The authors also tested the same virtual environment as a place to try out robot policies first and estimate how they will do on real hardware.

> MoRA-World is a neural simulator: a video-generation model draws how the scene changes as the robot moves. It was pretrained on 5,175 hours of video of seven robot types and human hands handling objects. In the OMP (One → Many → Photorealistic) pipeline released alongside it, a coding agent turns one demonstration into a task program, replans the motion for each layout with the objects moved, and passes only motions that clear a physics-engine check to MoRA-World, which renders them as if seen by real cameras. According to the paper, robots trained on this data raised their real-world success rate from 18% to 66%, averaged over three tabletop tasks and two mobile tasks.

> Success rates inside the virtual environment tracked real success rates with a Pearson correlation of r=0.980 and a mean absolute error of 3.7%. That correlation was computed over the success-rate pairs of 10 conditions, not over individual trials, and each condition had roughly 10 real trials. The 18% starting point also means different things per task. For two tabletop tasks it is a policy trained on 25 real demonstrations; for the two mobile tasks it is a pretrained policy that had never seen data from that task. The paper swaps 25 real demonstrations for 25 OMP motions one for one, but it has no condition that collects the same amount of additional real data.

> What OMP varies is a handful of factors chosen per task, such as object positions and orientations or how far a drawer starts open; object appearance and lighting come from the first frame of the real demonstration. Pebblous reads this design as closer to making data aimed at the variations that matter than to making a lot of data.

## 1. MoRA-World, a Neural Simulator Trained on 5,175 Hours of Robot and Human-Hand Video

The paper is titled "MoRA-World: A World Robots Can Practice In." Ye Fang, Shuai Yang, Xin Ma and 25 co-authors posted it to arXiv on December 24, 2026, under computer vision and robotics. The paper introduces MoRA-World as a hybrid neural simulator that combines video generation with explicit 3D guidance.

A conventional robot simulator renders the screen from shapes, materials and lighting that people model by hand. MoRA-World hands the rendering to a video-generation model. It predicts how objects respond to a robot action and draws the robot's head camera and wrist camera views together, kept consistent across viewpoints. The base model is MiniMax H3, a video-generation model from MiniMax; the paper says the 33-billion-parameter model was used with its weights frozen.

### 1.1. 5,175 Hours of Pretraining Video, Seven Robots in One Action Format

The pretraining data is 5,175 hours of robots and human hands handling objects, about 470,000 episodes. It covers seven robot types including AgiBot G1 and ALOHA, some of them simulated robots. Appendix Table 12 lists eight source collections, among them AgiBotWorld, BEHAVIOR-1K and EgoDex. Because each robot has a different arm and joint layout, the authors mapped two-arm motion into a shared 20-dimensional action format in the camera frame and filled unused slots with zeros. The authors say this shared format lets one model control different robots.

### 1.2. Four Levels of 3D Guidance, Viewpoint Memory and Real-Time 24fps

A video-generation model alone can make objects vanish or drift out of place. MoRA-World feeds in 3D information to reduce this. The guidance comes in four levels of strength. Level 1, the weakest, draws the path the gripper will travel onto the frame; level 2 adds an untextured rendering of the robot, level 3 the robot plus the object being handled, and level 4 the whole static scene. Appearance comes from the first frame of real video. The paper states that this first frame supplies materials and lighting.

There is also the problem of a camera returning to a spot and finding it looks different from the first time. MoRA-World keeps the frames it has already drawn and retrieves up to five whose camera coverage overlaps the current view to use as reference. To speed things up, the number of compute steps per video chunk was cut from about 30 to 4. The result runs teleoperation, where a person in a VR headset controls the virtual robot live, at 24 frames per second. In a test at 45 frames per second, the median time from moving the controller to the headset view changing was 663 milliseconds.

The authors measured both mechanisms with video metrics. With viewpoint memory turned on, camera rotation error on the public SANA-WM-Bench benchmark fell from 52.73° to 37.49° on simple paths and from 63.31° to 52.25° on hard paths. On the robot benchmark the team built, it fell from 28.57° to 13.82°. The faster setting raised median throughput from 27.79 to 48.23 frames per second, while similarity to the 4-step reference video (SSIM) dropped by 0.0071 on average. The authors also list a weakness of viewpoint memory in their limitations section. Because past frames are retrieved by camera coverage alone, an object that has since been moved can still appear in its old place from the earlier frame.

Appendix Table 11 places several models side by side on a robot world-model score (WorldOracle-Core), including Cosmos 3, Ctrl-World and DreamDojo. The caption of the same table notes that the evaluation splits differ. MoRA-World was scored by the authors on 20 public validation actions, while the other models' scores come from the official leaderboard, which uses 80 test actions. The table alone cannot rank the models.

## 2. OMP Has a Coding Agent Turn One Demo Into a Task Program for Dozens of Layouts

OMP stands for One → Many → Photorealistic, naming its three stages: take one demonstration, expand it into many, and render them photorealistically. In the first stage, a coding agent converts a single human demonstration into a task program. The program works out the role each arm plays and motion targets defined relative to object geometry. If an object sits somewhere else, the program can replan the motion.

In the second stage, typically around 50 candidate layouts with randomized object placement are sampled, and the task program replans the motion for each. Each planned motion is run twice, independently, in the PhysX physics engine from a freshly built scene, and it is kept only if it finishes the task both times and passes a collision check. In the third stage, MoRA-World renders three camera views for each accepted motion, consistent across viewpoints. It prepends a 47-frame setup segment that moves the objects from the real demonstration's first frame into the new layout, then drops that segment from the training data. Failed robot motions are not thrown away either. The program replans from a recovered state at the point of failure and uses the result as a corrective demonstration.

▲ OMP (One → Many → Photorealistic) pipeline — a coding agent turns one human demonstration into a task program, replans it for roughly 50 sampled layouts, keeps only motions that pass two independent PhysX runs, and has MoRA-World render those as three synchronized camera views; failed motions are replanned from a recovered state and reused as corrective demonstrations. Pebblous original diagram (reinterpretation of arXiv:2612.40964 Fig. 10).

Table 3 of the paper lists the factors randomized for each task. They are layout factors: where objects and the robot sit, their orientation, how far a drawer is open, the diameter of a bin. The paper does not say lighting or camera placement was varied.

| Task | Type | Randomized factors |
| --- | --- | --- |
| Fruit sorting | Tabletop | Position and orientation of fruit and containers |
| Placing a bottle on a tray | Tabletop | Bottle and tray position, tray orientation |
| Closing a drawer | Tabletop | Cabinet pose, initial drawer opening |
| Discarding an empty bottle (non-empty bin) | Mobile | Robot, bin and bottle positions |
| Discarding an empty bottle (tipped-over bin) | Mobile | Bin pose and diameter, bottle position |

Source: [MoRA-World paper](https://arxiv.org/abs/2612.40964), Table 3

For fruit sorting and bottle placement, each task was trained on 25 OMP motions generated from a single demonstration. For mobile bottle disposal, the non-empty-bin task used 42 OMP motions and the tipped-over-bin task used 90. In their limitations section, the authors note that OMP reuses the contact sequence recorded in the demonstration for every layout. For deformable objects such as cloth or string, the grasp itself may need to be replanned, the authors explain.

## 3. Five Real Tasks Average 18%→66%, Each From a Different Baseline

The tabletop tasks were run on YAM, a two-arm robot with an overhead camera, using the robot policy π0.5 trained separately for each task. π0.5 is a vision-language-action model from Physical Intelligence. Each bar in the results figure represents 10 real trials. For fruit sorting and bottle placement, the robot tried each of five layouts unseen during training twice. For the mobile tasks, a π0.5 already trained on 132 hours of real robot data was fine-tuned on OMP motions.

The per-task results that the paper states as numbers in its text are gathered in one table below. Per-task success rates for fruit sorting and bottle placement appear only in Figure 20, not in the text, so the table carries the metric the text reports.

| Task | Baseline | Baseline result | OMP result |
| --- | --- | --- | --- |
| Fruit sorting | 25 real demos | Succeeded in 2 of 5 layouts | Succeeded in 5 of 5 layouts (25 OMP) |
| Placing a bottle on a tray | 25 real demos | Succeeded in 1 of 5 layouts | Succeeded in 4 of 5 layouts (25 OMP) |
| Closing a drawer | Real demos (count not stated) | 4/10 (40%) | 8/10 (80%); real + OMP also 8/10 |
| Discarding an empty bottle (non-empty bin) | Pretrained π0.5, 0 task demos | 0/10 | 6/10 (42 OMP) |
| Discarding an empty bottle (tipped-over bin) | Pretrained π0.5, 0 task demos | 0/10 | 4/10 (90 OMP) |
| **Five-task average** | Varies by task | **18%** | **66%** |

Source: [MoRA-World paper](https://arxiv.org/abs/2612.40964), Section 7.4. The drawer-closing OMP condition also includes 9 DAgger corrective demonstrations.

### 3.1. Conditions That Moved and Conditions That Held

In all five tasks, the OMP condition beat its baseline. The largest gains came in the mobile tasks. The policy with pretraining alone never got a bottle into the bin under either condition; after fine-tuning on OMP motions it succeeded 6 and 4 times out of 10. The baseline here, though, is a policy that had never seen data from the task, so this is not a comparison against a policy fine-tuned on real demonstrations.

Some conditions did not move. In drawer closing, adding OMP to real demonstrations gave the same 8/10 as OMP alone. The drawer-closing OMP condition also contains 9 DAgger corrective demonstrations, in which a person corrected the robot at its failure points, so the paper does not separate how much of the gain came from OMP's layout expansion and how much from those corrections. Nor does the paper measure how much real-world success depends on how realistic the video looks, how many levels of 3D guidance are given, or how many hours of pretraining video were used. What the authors compared quantitatively are video-quality metrics such as the number of compute steps and viewpoint memory. Cutting compute steps from 30 to 4 improved the PSNR image-quality score from 18.62 to 19.34 but worsened Clean-FID from 40.98 to 54.18. The paper notes that the 4-step output loses fine texture despite the rise in PSNR.

### 3.2. How Much 10 Trials per Task Can Tell

With 10 trials per task, a single success is worth 10 percentage points. By Pebblous's own Fisher exact test, drawer closing's 4/10 versus 8/10 could arise by chance if that task is taken alone (two-sided p≈0.17). The tipped-over-bin task's 0/10 versus 4/10, at p≈0.09, falls in the same range. The non-empty-bin task's 0/10 versus 6/10 gives p≈0.01. Pooled across the five tasks, 18% and 66% correspond to 9 and 33 successes out of 50, a gap hard to attribute to chance (p<0.001). The evidence lies less in any one task's number than in all five tasks moving the same way.

The number of layouts tested is small too. In their limitations section, the authors state that the tabletop tests covered only five layouts per task. Fruit sorting's 5 of 5 is a result within those five layouts. Pebblous's view is that this experiment alone cannot show whether the same rates would hold at sites with far more varied objects and placements.

## 4. Against Real Data, a 25-for-25 Swap Exists but an Equal-Amount Addition Does Not

For fruit sorting and bottle placement, the paper compares a policy trained on 25 real demonstrations with one trained on 25 OMP motions generated from a single demonstration. This is a comparison in which the same number of real examples is replaced by synthetic ones. Of five unseen layouts, the number in which the robot succeeded at least once rose from 2 to 5 for fruit sorting and from 1 to 4 for bottle placement. The authors explain that the 25 real demonstrations were clustered in a few layouts and failed to extend to new ones, while OMP covered the layouts evenly.

There is also a mixed condition. The paper says that training each task on 25 real demonstrations plus 25 OMP motions gave 10/10 and 8/10. Read in sentence order, that is 10/10 for fruit sorting and 8/10 for bottle placement. This condition has 50 training examples in all. There is no comparison condition trained on 50 real demonstrations alone. Whether the mixed condition's gain came from OMP widening layout coverage or from doubling the training data cannot be separated in this experiment.

The other three tasks have weaker comparisons. For drawer closing, the text does not give the number of real demonstrations in the baseline. For the two mobile tasks, the baseline is a pretrained policy with zero task demonstrations, so there is no comparison at all against a policy fine-tuned on real demonstrations. The five-task average of 18%→66% thus bundles three baselines of different kinds.

## 5. MoRA-World's Virtual and Real Scores Correlate at 0.980, Computed Over 10 Conditions

The paper tested MoRA-World not only as a tool for producing training data but also as a place to evaluate robot policies. Each evaluation starts from the camera viewpoint recorded in a real trial and a calibrated scene. When the policy outputs an action, PhysX applies it to the scene, and MoRA-World draws a new frame and returns it as the policy's next input. Virtual and real success rates were computed for the same condition and paired.

The tabletop tasks contributed 6 conditions with 10 virtual-real trial pairs each, 60 pairs in total. For mobile manipulation, Xiaomi's robot policy XR-1 was tested on three tasks for 27 pairs, with success rates reported for 4 conditions. The authors computed the Pearson correlation and mean absolute error between virtual and real success rates across these 10 conditions.

| Scope | Conditions | Virtual-real trial pairs | Pearson r | Mean absolute error |
| --- | --- | --- | --- | --- |
| Tabletop manipulation | 6 | 60 | 0.981 | 3.3% |
| Mobile manipulation (XR-1) | 4 | 27 | 0.980 | 4.2% |
| **Overall** | **10** | **87** | **0.980** | **3.7%** |

Source: [MoRA-World paper](https://arxiv.org/abs/2612.40964), Section 7.5, Figure 21

In mobile manipulation, virtual and real success rates were identical for two tasks seen during training (16.7% and 33.3%) and for unseen door opening (83.3%). The largest gap was unseen bottle grasping, at 75.0% virtual and 91.7% real. In that case the virtual environment underestimated the real robot.

▲ MoRA-World's virtual success rate plotted against real success rate — for two mobile tasks seen in training and for unseen door opening, virtual and real matched exactly on the diagonal; only unseen bottle grasping diverged, at 75.0% virtual vs. 91.7% real. Across all 10 conditions (87 pairs) the Pearson correlation is 0.980 with a mean absolute error of 3.7%. Pebblous original diagram (reinterpretation of arXiv:2612.40964 Fig. 21a).

### 5.1. The Uncertainty in a Correlation From 10 Points

r=0.980 is not the share of individual trials predicted correctly; it is the correlation between 10 pairs of per-condition success rates. The 95% confidence interval Pebblous computed with the Fisher transformation runs from about 0.91 to 0.995. Even with only 10 points, the lower bound stays above 0.9, so the conclusion that virtual and real scores move together survives the small sample. At the same time, each condition had 10 real trials on the tabletop and fewer than 7 on average in mobile manipulation. A success rate measured over 10 trials has a standard error of up to about 16 percentage points, so this data is not enough to support using one condition's virtual score to predict that condition's real score within a few points.

The wide spread of success rates across conditions, from 16.7% to the 90s, also helps push the correlation up. When rates span a wide range, getting the ordering of conditions right is enough to produce a high correlation. The authors flag this in their limitations section as well. Success rates matched across the 10 conditions, they write, but using the simulator to choose policies would require a further test: whether virtual and real rank policies in the same order from the same initial layouts. Whether the virtual environment can decide which of two similarly performing policies to put on the real robot has not yet been tested.

## 6. Why Pebblous Is Watching This Research

OMP changes only the layout factors chosen for each task from one demonstration and keeps the appearance and lighting of the real first frame. In fruit sorting and bottle placement, 25 OMP motions succeeded in more layouts than 25 real demonstrations, which is evidence that, for the same amount of data, which variations the data contained decided the result. Pebblous reads this as showing the value of making synthetic data aimed at where a policy is weak, rather than making more of it. It is the same direction Pebblous has pursued under the name of precision-targeted synthetic data.

The robot studies covered earlier in this series each expanded a different axis. [SplatWorlds](/blog/splatworlds-3dgs-robot-scene-engine/en/) kept robot motion fixed and changed the background scene, and [Xiaomi-Robotics-U1](/blog/xiaomi-robotics-u1-embodied-editing/en/) generated views with altered backgrounds, lighting and distractor objects. MoRA-World's OMP does the opposite: it fixes appearance and changes object placement. Pebblous notes that all three studies raised real-robot success while each expanding a different axis. Which axis needs expanding depends on where the policy fails.

Pebblous sees three questions that anyone building or validating synthetic data for robot learning can take from the MoRA-World paper.

- •**What was varied?** Does the work list, per task, which factors the synthetic data changed and which it held fixed? The MoRA-World paper does this in Table 3.
- •**Was it compared against the same amount of real data?** Tell a swap comparison apart from an addition comparison. This paper has a 25-for-25 swap and no comparison that adds the same amount of real data.
- •**How was the virtual score's predictive power measured?** Check whether the correlation is per condition or per trial, and how many real trials each condition had. This paper's r=0.980 comes from 10 conditions with about 10 trials each.

<!-- stat-card -->
**Editor's Note** — Model architecture, pretraining data scale, the OMP stages, per-task real-robot results and the virtual-real correlation were checked against the body (Sections 3 to 8) and Appendix Tables 11 and 12 of arXiv paper v1. Per-task success rates for fruit sorting and bottle placement appear only in Figure 20, so they could not be quoted as numbers from the text. Working back from the five-task average gives a combined 5 of 20 successes at baseline and 15 of 20 with OMP for those two tasks; this is Pebblous's calculation, based on the paper's statement that each bar in the figure is 10 trials. Assigning the mixed condition's 10/10 and 8/10 to fruit sorting and bottle placement is likewise a reading based on sentence order. The Fisher exact test p-values and the correlation's confidence interval were computed by Pebblous from figures the paper reports. The authors' affiliations and any plans to release code or models could not be confirmed.

Other articles in the [Synthetic Data series](/series/synthetic-data/en/) are collected on the series hub. Earlier articles in the same strand include [SplatWorlds Builds 1,116 Robot Training Scenes With 3D Gaussian Splatting](/blog/splatworlds-3dgs-robot-scene-engine/en/), on a study that grew robot training data by changing background scenes, and [Xiaomi-Robotics-U1 Edits Robot Camera Views, Lifting Unseen-Layout Success to 82%](/blog/xiaomi-robotics-u1-embodied-editing/en/), on a study that raised real-robot success by editing robot camera views. For the gap between simulators and reality seen from factory inspection, see [Model Disagreement Misses Most of Factory AI's Sim-to-Real Gap](/blog/sim-to-real-gap-uncertainty-synthetic-inspection/en/).

## References

- 1.Fang, Y., Yang, S., Ma, X. et al. (28 co-authors). (2026). "[MoRA-World: A World Robots Can Practice In](https://arxiv.org/abs/2612.40964v1)." arXiv:2612.40964v1 (2026-12-24). [HTML version](https://arxiv.org/html/2612.40964v1).

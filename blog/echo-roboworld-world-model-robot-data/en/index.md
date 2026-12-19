---
title: Echo-RoboWorld World Model Shows Generated Video Helps Robots Only Up to 20%
subtitle: Swapping 20% of simulator frames for its video raised a robot policy
date: 2026-12-20
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Echo-RoboWorld World Model Shows Generated Video Helps Robots Only Up to 20%

_Swapping 20% of simulator frames for its video raised a robot policy_

## Executive Summary

> [!callout]
> A research team including the University of Hong Kong (HKU) and a lab under the Chinese e-commerce company JD has released Echo-RoboWorld, a world model that takes a robot arm's planned motion and renders the next scene as video. The authors propose using the videos it generates as training data for other robot policies. The paper was posted to arXiv (2612.18985) on December 11, 2026, and the code is public on GitHub.

> The most concrete result is an experiment on how much generated video to mix in. When 20% of the head-camera frames in the RoboTwin simulator were replaced with generated video and a policy was fine-tuned on the mix, its Elo score in the clean condition, where the scene is left unperturbed, rose 52 points above a policy trained on simulator frames alone. From 40% on, the same score fell below that baseline, reaching −128 at 80%. In a condition with randomized lighting and backgrounds, the score kept rising up to 60%, where it reached +223. On ERWBench, a 50-clip diagnostic test the authors built, Echo-RoboWorld scored 75.32, ahead of DreamDojo (58.79) and the four other comparison models.

> Some points need checking. The ratio experiment was run only inside the simulator, and the paper reports no result in which a real robot executed a policy trained on generated video and had its success rate measured. The authors describe ERWBench as "small local diagnostics rather than independent generalization tests." The paper also states that H-pack, the audit unit that bundles each generated clip with its original commanded actions and its source, always leaves task success as "unknown."

## HKU and JD Researchers Release the Echo-RoboWorld Paper and Code

The paper is titled "Action-Conditioned Video World Model as a Generalist Robotic Data Platform." The title describes the idea: a video world model that takes actions as its condition, used as a data source that serves many kinds of robots. It was posted to arXiv under cs.CV on December 11, 2026, runs 37 pages with 17 figures, and is licensed CC BY 4.0. The project page and the GitHub repository call the model Echo-RoboWorld.

The paper has 16 authors. Researchers from HKU and JD Joy Future Academy form the core, with others from HKUST, the University of Science and Technology of China, the University of Michigan and Nanyang Technological University. Embodied-AI-Daily, a GitHub repository that collects robotics research news every day, listed the paper in its December 11 world-model entry (issue #1125). That entry carries only the title and a link, with no assessment.

## Echo-RoboWorld Takes Arm-Tip Trajectories In and Puts Video Out

According to the paper, Echo-RoboWorld takes three inputs: a single first frame from the camera on the robot's head, a text description of the scene, and the trajectory the tips of both arms (the end effectors) will follow. Each arm's trajectory is written as a 3D position, a rotation expressed in six dimensions, and a gripper opening between 0 and 1, with joint angles added when they are available.

The authors do not feed the trajectory in as raw numbers. They project the commanded arm-tip positions onto the head-camera image in 2D to make a dot-shaped heatmap, load depth and gripper opening onto that heatmap, and pass the result to the video model as three channels. Only the difference from the first frame goes in. The paper says the starting point is MiniMax H3 (FL2VA and Ref2VA), a pretrained general-purpose video generator, which the authors fine-tuned with these robot trajectory conditions attached. It was not designed for robots from the ground up.

The output is future video as seen from the head camera. Echo-RoboWorld is not a policy model that issues the robot's next action. The actions sit on the input side, and the model produces video showing that "if the arm moves like this, the view changes like this." The authors propose pairing these videos with the original actions and using them as training data for a separate policy model.

*▲ Original Pebblous diagram — reconstructed from the paper's Chapter 3 description of input, conditioning, and output | Source: [arXiv 2612.18985](https://arxiv.org/abs/2612.18985), Chapter 3*

| Item | What the paper states |
| --- | --- |
| Input | One head-camera first frame, a scene description, and both arm-tip trajectories (3D position, 6D rotation, gripper opening, plus joint angles when available) |
| How actions go in | Three channels, including a heatmap of arm-tip positions projected onto the image plus depth and gripper opening, injected as the difference from the first frame |
| Output | Future video from the head-camera viewpoint (no actions are output) |
| Use | Generated video bundled with the original commanded actions and supplied as training data for other robot policies |

▲ Echo-RoboWorld inputs and outputs | Source: [arXiv 2612.18985](https://arxiv.org/abs/2612.18985), Chapter 3

## Echo-RoboWorld Trains on Mixture-H, About 980,000 Windows from Four Robot Sources

The paper calls its pretraining data mix Mixture-H. After auditing, 982,430 distinct video windows remain. They come from four robot sources: the real-robot datasets AgiBot, RoboCOIN and Galaxea, and the RoboTwin simulator. The paper also shows generation examples built from human first-person video such as Ego4D, but we could not confirm whether that video went into the training data.

### 3.1. H-pack Bundles Each Generated Clip with Its Commanded Actions and Source

The authors manage generated data in units called H-packs. According to Section 3.4 of the paper, one H-pack holds the full generated head-camera video, the first frame, the original commanded actions and any available spatial maps, plus a link that traces back to the original episode. Auditing has two layers. G0 checks that nothing is missing and verifies provenance, and G1 checks that the trajectory is valid and that video and actions line up.

An H-pack does not record whether the robot accomplished the task with those actions. The paper states that "Verified execution, success, or preference evidence (G2) is separate" and that "H-packs always leave task success unknown." The abstract likewise says generated clips are paired with commanded actions and provenance but carry no task-success labels.

### 3.2. More Data Cut Action Loss from 0.0256 to 0.0078

Section 4.4 of the paper fixes training at 32,768 steps and grows only the number of Mixture-H windows, from 10,000 to 982,430. Action loss measured on held-out validation data kept falling as data grew. Action loss here is the error when actions are read back out of the generated future video. The paper reports the same direction for each of the four robot sources taken separately.

| Mixture-H windows | 10K | 30K | 100K | 300K | 982,430 |
| --- | --- | --- | --- | --- | --- |
| Validation action loss | 0.02561 | 0.01770 | 0.01038 | 0.00812 | 0.00781 |

▲ Validation action loss by window count, training fixed at 32,768 steps (lower is better) | Source: [arXiv 2612.18985](https://arxiv.org/abs/2612.18985), Section 4.4 and Appendix Table 4

Going from 10,000 to 982,430 windows cut the loss by about 70%. The gains shrink past 300,000 windows: the gap between 300,000 and 982,430 is a little over 0.0003. The authors note that the curve is an exploratory result from a single seed and is not meant for extrapolation. Section 4.4 says of this loss that "it remains an H-domain action proxy and does not establish native closed-loop policy success."

## Echo-RoboWorld Scores 75.32 on ERWBench, DreamDojo 58.79

ERWBench is a diagnostic test made of 50 clips that the authors picked to cover a balanced mix of tasks, scenes and kinds of object handling. It compares each generated video with the real one and scores three things: visual fidelity (weight 0.30), motion consistency over time (0.50) and how well the final frame matches reality (0.20). The composite score puts the most weight on motion consistency. Each comparison model received the same scenes within whatever input format it supports.

As the paper describes it, one ERWBench example consists of a first frame, an action condition, and the future frames actually recorded over the same time span. What the score measures, then, is how closely the generated video resembles the recorded future. The paper says it checked separately whether the model follows the commanded actions, using tests that freeze or reverse the trajectory. Whether the robot accomplished the task with those actions is part of neither test.

| Model | ERWBench composite |
| --- | --- |
| Echo-RoboWorld | 75.32 |
| Cosmos 3 Nano | 71.55 |
| DreamDojo | 58.79 |
| LingBot-Video | 57.62 |
| Ctrl-World | 57.17 |
| IRASim | 44.85 |

▲ ERWBench composite score over 50 clips (higher is better) | Source: [arXiv 2612.18985](https://arxiv.org/abs/2612.18985), Section 4.1

Echo-RoboWorld ranked first overall, 16.53 points above DreamDojo. Its margin over second-place NVIDIA Cosmos 3 Nano is 3.77 points. The paper reports that Cosmos 3 Nano scored higher than Echo-RoboWorld on visual fidelity and sharpness. The authors call ERWBench and the matched AgiBot comparison "small local diagnostics rather than independent generalization tests."

### 4.1. WorldArena and the AgiBot Reconstruction Comparison

On eight scenes from the public WorldArena Track-1 evaluation, run by the authors themselves, Echo-RoboWorld placed first on three measures: aesthetic quality (0.4342), FID (197.1) and FVD (1397). It placed second on image quality (0.5511, behind CogVideoX at 0.5545), motion degree (0.5055, behind LTX-Video at 0.5124) and LPIPS (0.3806, behind Wan2.2 at 0.3130). Because Echo-RoboWorld alone received arm-tip trajectories as an extra condition, the authors write that the table should not be read as a ranking of image-to-video models. The paper also states that these results are not an official submission and did not reproduce the official scoring procedure.

In a comparison that had the model regenerate the same scenes from 12 AgiBot episodes, fine-tuning with trajectory conditions raised PSNR from 14.58 dB to 15.94 dB and SSIM from 0.60 to 0.71, and lowered LPIPS from 0.266 to 0.202, relative to before fine-tuning. The authors note that some of these 12 episodes overlap with the training data, so the result neither isolates the effect of the trajectory condition nor measures generalization to new episodes.

## In RoboTwin Fine-Tuning, Only a 20% Share of Generated Video Raised the Clean-Condition Score

Section 4.5 of the paper is the experiment that actually mixes generated video into policy training. The authors took RoboTwin simulator demonstrations and replaced part of the head-camera RGB frames, and only those, with H-pack generated video. Wrist-camera frames and ground-truth actions were left unchanged. They fine-tuned the OpenWAM α policy on this data, about 32,000 windows for 2,000 steps, and compared it by Elo score against a policy trained on simulator frames alone (0%). Testing used two conditions: a clean one with the scene left as is, and one with factors such as lighting and background randomized.

| Share of generated video | Elo change, clean | Elo change, randomized |
| --- | --- | --- |
| 20% | +52 | +123* |
| 40% | −26 | +195* |
| 60% | −101 | +223 |
| 80% | −128 | +195 |

▲ Elo change relative to the policy trained on simulator frames only (0%). Values marked * were read from the bar labels in the paper's Figure 11, not from the text | Source: [arXiv 2612.18985](https://arxiv.org/abs/2612.18985), Section 4.5

Only the 20% share raised the score in the clean condition. The paper writes that "a modest 20% H quota raises clean Elo by +52," while "40%, 60%, and 80% push clean Elo below baseline" (−26, −101 and −128). In the randomized condition the score climbed as the share grew, reaching +223 at 60% before easing to +195 at 80%.

*▲ Original Pebblous diagram (reinterpretation of Fig. 11) — values marked * were read from the bar labels in the paper's Figure 11, not from the text | Source: [arXiv 2612.18985](https://arxiv.org/abs/2612.18985), Section 4.5*

The authors offer two explanations. In their words, "synthetic head views supply visual variety that can broaden randomized robustness and aid clean generalization at low dose," but "displacing too many trusted simulator demonstrations erodes clean execution." The experiment changed only one thing, the head-camera frames, and used one policy (OpenWAM α) in one environment (RoboTwin).

Pebblous reads this table less as a single number, "the right ratio is 20%," and more as a record that the answer depends on the test condition. In the clean condition 20% is the ceiling; in the condition where lighting and backgrounds change, 60% did best. A team setting the share of synthetic robot data should first decide which condition is closer to where its policy will actually work, then measure scores at each ratio under that condition, before comparing with this table.

## Echo-RoboWorld Has No Real-Robot Success-Rate Test

Real-robot video appears in two places in the paper. Real-robot recordings from AgiBot, Galaxea and RoboCOIN are a source of training data, and they were used for open-loop generation examples, where the model renders future video from the same scene, and for image-quality comparisons. There is no closed-loop experiment in which a policy trained on generated video was put on a real robot and its task success rate measured. The only experiment that runs a policy and reports a score is the RoboTwin simulator experiment in Section 5.

The authors acknowledge this limit. Chapter 5 of the paper states: "Lower action loss does not establish policy transfer or task success." Of H-pack, it says: "Pairing does not verify the generated outcome." Whether the pattern of gains at 20% and losses beyond it holds the same shape on real robots cannot be told from this paper alone.

Pebblous sees H-pack as a useful reference case for tracking the provenance of synthetic data. If each generated clip is bundled with the commanded actions and the original episode it came from, a clip that later causes trouble can be traced back to its source data. Still, as the paper separates G0 and G1 from G2, data checked for provenance and consistency is a different grade from data showing what a robot actually accomplished. A team mixing generated data into training can keep the two grades in separate fields and, when it sets a ratio, also record which grade of data it is mixing in.

The model strand of the Physical AI series has covered other models that handle video and robot motion together. [Amazon's FAR-1 Robot Model Already Powers About 500 Robots](/blog/far-1-amazon-robotics-omni-model/en/) reported visual-understanding scores without a robot-motion evaluation, and [Runway Releases Praxis-1, an Open-Source Robot Model That Predicts Video and Motion Together](/blog/runway-praxis-1-world-action-model/en/) predicts video and motion in a single model. The gap between simulator and real-robot scores is quantified in [Humanoid World Virtual Test Scores Run 23 Points Above the Real Robot](/blog/humanoid-world-sim-to-real-gap/en/).

<!-- stat-card -->
**Editor's Note** — The model design, training data, test scores, ratio experiment and limits stated by the authors were checked against the body of the arXiv paper (2612.18985). The randomized-condition Elo values at 20% and 40% do not appear as numbers in the paper's text, so they were read from figure labels. The roughly 70% drop in action loss and the ERWBench score gaps (16.53 and 3.77 points) were calculated by Pebblous from the paper's figures. For the released code, only the repository address was confirmed; it was not run.

This article is part of the [Physical AI series](/series/physical-ai/en/). The other articles in the series are collected on the series hub.

## References

### Primary: Paper and Public Materials

- 1.Jin, W., Wu, H., Li, Y., et al. (2026-12-11). "[Action-Conditioned Video World Model as a Generalist Robotic Data Platform](https://arxiv.org/abs/2612.18985)." arXiv:2612.18985. Source for the model design, training data, ERWBench and WorldArena scores, the RoboTwin ratio experiment and the H-pack definition.
- 2.Echo-RoboWorld. (2026). "[Echo-RoboWorld project page](https://waynejin0918.github.io/echo-roboworld-page)."
- 3.Echo-RoboWorld. (2026). "[Echo-RoboWorld](https://github.com/WayneJin0918/Echo-RoboWorld)." GitHub. Public code repository.

### Aggregator

- 4.luohongk. (2026-12-11). "[Embodied-AI-Daily issue #1125](https://github.com/luohongk/Embodied-AI-Daily/issues/1125)." GitHub. A list of robotics research papers posted that day, used to confirm this paper's release date.

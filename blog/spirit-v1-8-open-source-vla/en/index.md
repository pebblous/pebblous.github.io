---
title: Spirit v1.8 Robot Model Outdoes Its Predecessor on a Tenth of the Data
subtitle: Open 5B model scores 40.4% on unseen scenes in Spirit AI
date: 2026-12-13
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Spirit v1.8 Robot Model Outdoes Its Predecessor on a Tenth of the Data

_Open 5B model scores 40.4% on unseen scenes in Spirit AI_

## Executive Summary

> [!callout]
> Beijing robotics startup Spirit AI (千寻智能) has open-sourced [Spirit v1.8](https://www.spirit-ai.com/en/research/spirit-v1-8), a robot control model. It is a 5-billion-parameter (5B) VLA (vision-language-action) model that takes camera images and a spoken-language instruction and outputs robot arm motions. The company published its research results on December 2, and according to press reports the weights and code became available for download on December 7. The code repository is under the MIT license; the model weights on Hugging Face are under Apache-2.0.

> Spirit AI's headline result is data efficiency. The company says v1.8, pre-trained on 500 hours of data, has lower action-prediction error than its predecessor v1.5, trained on 5,000 hours. It credits data handling rather than model size. It aligned the coordinate systems that differ from robot to robot, used automated checks to filter out dropped frames, position drift and motions that do not match the instruction, and adjusted the sampling ratio of each data source while watching the loss during training. The company says 95% of the data that survived the automated checks met its quality standards on human review. In a zero-shot test where the humanoid Moz1 made 970 attempts across 66 unseen scenes, the success rate was 40.4%, ahead of Xiaomi-Robotics-1 (16.0%) and π0.5 (12.0%).

> Some points need checking. Spirit AI measured every score itself, on its own Moz1 robot and a Franka arm, and there is no outside verification. The 500-hour vs. 5,000-hour comparison is about action-prediction error, not task success, and the company has not said which evaluation data the error was measured on. The figure that v1.5 would need 2.2 million hours to catch up with v1.8 is not a measurement but an extrapolation of the v1.5 curve. The 95% is counted only over data that passed the automated checks, and the share discarded by those checks has not been disclosed.

## Spirit AI Releases Spirit v1.8 Weights and Code

On December 2, 2026, Spirit AI posted the Spirit v1.8 results on its research page and said it would open-source the model weights and supporting tools. Robotics & Automation News and RoboticsTomorrow reported the release on December 7. The weights are on Hugging Face at `Spirit-AI-robotics/Spirit-v1.8-Moz1`, and the training and inference code is on GitHub at `Spirit-AI-Tech/spirit-v1.8`.

The two repositories carry different licenses. The GitHub repository says the code is released under the MIT license and adds that "Model weights and datasets are subject to the terms of their respective releases." The Hugging Face model card lists Apache-2.0. Both licenses allow commercial use, but anyone shipping the weights in a product has to follow the Apache-2.0 terms.

Spirit AI is an embodied AI startup founded in Beijing in 2024. The Spirit model went from v1 in April 2025 to v1.5 in January 2026 and v1.6 in June, making this the fourth public version. In June the company announced that v1.6 had taken first place on RoboArena, a site that compares robot models. Moz1, the robot used in the tests, is a humanoid the company builds itself.

The company's message for this release is also about data. In the announcement carried by RoboticsTomorrow, co-founder and chief scientist Gao Yang said that "data volume matters—but data efficiency matters more." He framed the key question as how much transferable capability one hour of data produces, and said the release would let developers test and reproduce that work themselves.

## Spirit v1.8 Inputs and Outputs: An Action Expert on Top of Qwen3-VL

According to the Hugging Face model card, Spirit v1.8 has two parts. It uses Alibaba's Qwen3-VL-4B-Instruct as the vision-language model that reads images and instructions, and adds a MoT (Mixture-of-Transformers) action expert that generates motions. The action expert is trained with flow matching, a generative method that learns to move step by step from random noise toward a real motion trajectory. The full model has 5 billion parameters, with weights in BF16 format.

In the GitHub code, the model is called through `SpiritExecutor.infer(observation, task, embodiment=...)`. It takes an observation (camera images and robot state), a task in natural language and the robot type, and returns actions. The Franka arm example takes left, right and wrist cameras plus an optional external camera as input, and the example command sets the control frequency to 15Hz. The repository tells users to match the state and action dimensions, action conventions and camera names to the checkpoint. The Moz1 recordings store arm and torso motions separately.

*▲ Pebblous's own architecture diagram — Spirit v1.8 from input to output | Based on: [Hugging Face model card](https://huggingface.co/Spirit-AI-robotics/Spirit-v1.8-Moz1) · [GitHub](https://github.com/Spirit-AI-Tech/spirit-v1.8)*

For a team planning to download the weights and run them on its own robot, what is missing matters as much as what is published. How many steps ahead the model outputs actions at once, how many dimensions an action has, and how long one inference takes are the values needed first when matching control frequency and hardware, and neither the research page nor the model card states them. The repository's instruction to match dimensions and camera names to the checkpoint means these values have to be read directly from the code. What the public materials confirm, and what they leave out, is as follows.

| Item | What is published |
| --- | --- |
| Input | Camera images (Franka example: left, right and wrist, optional external camera), robot state, task in natural language |
| Output | Robot actions. Example command runs at 15Hz control frequency |
| Architecture | Qwen3-VL-4B-Instruct + MoT action expert (flow matching), 5 billion parameters |
| Released checkpoints | Spirit-v1.8-Moz1 (base model), Spirit-v1.8-Franka (fine-tuned model) |
| Not published | Action length per output, action dimensions, inference speed |

▲ What Spirit v1.8's inputs and outputs disclose | Source: [Hugging Face model card](https://huggingface.co/Spirit-AI-robotics/Spirit-v1.8-Moz1) · [GitHub](https://github.com/Spirit-AI-Tech/spirit-v1.8)

## Spirit v1.8 Training Data: 95% of Auto-Filtered Data Passes Human Review

According to Spirit AI's research page, the pre-training data has three strands. The first is manipulation data collected with the company's own capture rig, uDAS. It is embodiment-free data, not tied to a robot body, and the company says uDAS has a mean position error of 1mm and an error under 2mm when the trajectories are replayed on Moz1. The second is teleoperation data that people collected by remotely operating Moz1 and other robot platforms. The third is multimodal understanding and embodied reasoning data. The released Franka data makes up less than 1% of the pre-training data.

Because each robot formats its data differently, the company says it aligned four things: coordinate frames, arm configuration, the robot's own joint readings (proprioceptive state) and camera observations. It also put the action axes and orientation conventions under one rule.

### 3.1. Two Stages of Automated Checks, Then Human Review

The data goes through two stages of automated checks. The first looks at sensor logs. According to the research page, it finds missing sensor frames, position drift and actions outside the valid range, and uses kinematic information to flag breaks in trajectories. In the second stage, a vision-language model watches the video and flags motions unrelated to the task, pointless repetition and motions that do not match the instruction.

The company says that in subsequent manual review, "95% of the data retained by the automated pipeline met our quality standards." The denominator is the data the automated checks kept. The research page does not say what share of the originally collected data the automated checks removed, how many hours a human sampled for review, or what the quality standards are.

### 3.2. Sampling Ratios Tuned With Validation Loss

Spirit AI also reworked the mix of training data. The company says the initial ratios came from label and trajectory-similarity analysis, giving more weight to under-represented data. During training, it used validation loss to estimate how the sampling ratios affected performance, and refined them by comparing gradient directions across data sources. The final per-source ratios and the hours in each source have not been disclosed. The GitHub training configuration includes a `data.sample_weights_cfg` entry that sets per-source weights for the Moz1 recordings.

## Spirit v1.8 at 500 Hours vs. v1.5 at 5,000 Hours: Action-Prediction Error

Spirit AI plotted the action-prediction error (mean squared error, MSE) of the two models as it increased the hours of pre-training data. The error is the gap between the action the model predicts and the recorded action. According to the research page, v1.8 trained on 500 hours had lower error than v1.5 trained on 5,000 hours. This comparison sets prediction error side by side, not the rate at which tasks were completed. The page does not say which evaluation data the error was measured on.

The company fitted a power law to each curve and compared the slopes. The size of the exponent, which describes how fast error falls as data grows, went from 0.0278 for v1.5 to 0.0347 for v1.8, about 25% larger. By the company's calculation, getting the relative error reduction that v1.8 gets from 10 times more data would take v1.5 about 18 times more data. v1.8's error kept falling up to 100,000 hours, the largest amount tested.

Converting the exponents into error gives a sense of scale. By Pebblous's calculation from the company's exponents, 10 times more data cuts error by about 6.2% for v1.5 and about 7.7% for v1.8. For v1.5 to cut error by 7.7%, it would need about 17.7 times more data, consistent with the company's "about 18 times." On a curve where ten times the data trims error by only a single-digit percentage, a small difference in the exponent opens a wide gap in the hours needed to reach the same error. Both the 500-hour vs. 5,000-hour comparison and the 2.2-million-hour estimate come from this shallow slope.

The research page also gives a figure of 2.2 million hours. It states that "If the fitted relationship holds at larger data scales," v1.5 would need about 2.2 million hours to match v1.8 trained on 5,000 hours. No experiment trained v1.5 on 2.2 million hours. The figure is an estimate that extends the fitted curve beyond the measured range.

*▲ Pebblous's own conceptual diagram — not the company's actual plotted values. Only the relative position of the two curves is reconstructed from the reported power-law exponents (v1.5: 0.0278 · v1.8: 0.0347). The markers at 500 hours, 5,000 hours and roughly 2.2 million hours (estimated) match the figures in the text | Source: [Spirit AI Research](https://www.spirit-ai.com/en/research/spirit-v1-8)*

What changed between the two models does not reduce to a single factor either. v1.8 changed data alignment, automated checks and sampling-ratio tuning together, and the research page does not include experiments isolating how much each change moved the slope. Whether the backbone and architecture are the same as v1.5 cannot be confirmed from the page.

## Spirit v1.8 Test Scores: 40.4% Zero-Shot on Moz1, 66.2% on Franka

Spirit AI published three tests. The zero-shot test gave Moz1 194 instructions across 66 unseen scenes, with 970 attempts per model. According to the company, the comparison models Xiaomi-Robotics-1 and π0.5 were adapted to Moz1 "using the same amount of teleoperation data and the best training configuration identified for that model." How many hours that data amounts to has not been disclosed. The few-shot test gave 20 demonstrations per task category and was measured on 31 scenes and 94 test cases. The third test moved to a single Franka arm instead of Moz1 and assigned 24 tasks. Franka data makes up less than 1% of the pre-training data.

Zero-shot here does not mean the model never saw robot data. According to the research page, the three models were first adapted to Moz1 with the same amount of teleoperation data, and then tested on unseen scenes. The page describes only this setup, without a sentence defining zero-shot. Few-shot is the case where each model was fine-tuned with the same 20 demonstrations per task category. Success rates for the three tests are in the table below.

| Test | Spirit v1.8 | Xiaomi-Robotics-1 | π0.5 |
| --- | --- | --- | --- |
| Zero-shot (Moz1, 66 scenes · 970 attempts) | 40.4% | 16.0% | 12.0% |
| Few-shot (Moz1, 20 demos per task · 94 cases) | 62.2% | 39.2% | 27.5% |
| Another robot (Franka, 24 tasks overall) | 66.2% | 15.2 pp above the next model (comparison scores not given in the text) |  |

▲ Success rate by test. All measured by Spirit AI | Source: [Spirit AI Research](https://www.spirit-ai.com/en/research/spirit-v1-8)

The company calculated that its zero-shot success rate is 153% higher than Xiaomi-Robotics-1's and 237% higher than π0.5's. Those are relative ratios; in percentage points the gaps are 24.4 pp and 28.4 pp. The 24 Franka tasks split into 17 tasks seen in training and 7 unseen tasks, with v1.8 succeeding on 71.8% and 52.9% respectively. Per-task results and the Franka scores of each named comparison model are not in the body of the research page.

### 5.1. Real Home Demos, Fine-Tuned With 100 Demonstrations per Task

The physical tests took place in real homes. According to the research page, nearly 300 combinations of basic skills and objects across six environments served as the test framework, and a single model was fine-tuned jointly with 100 demonstrations per task. The published demos are making coffee, charging a laptop, taking a Coke from the fridge, clearing the table, making a salad and tidying the sofa. No success rates are attached to these demos. How many attempts were made, how many succeeded, and whether comparison models were run under the same conditions have not been disclosed.

## Before Citing Spirit v1.8's Numbers: Self-Reported Tests and the 95% Denominator

Spirit AI measured all of Spirit v1.8's numbers itself, on its own robots. Robotics & Automation News, Interesting Engineering and other outlets relayed the company's announcement, and in what Pebblous found through December 12, no outside body has rerun the same tests. Because the weights and code are public, third parties do have a way to retest the model on robots other than Moz1.

Pebblous sees four items in this announcement for people who handle data to check.

- The denominator of the 95%. It is counted over data that passed the automated checks, so the share of originally collected data that made it into final training is unknown.
- The metric behind the 500-hour vs. 5,000-hour comparison. It compares action-prediction error; a task-success comparison under the same conditions has not been published.
- The nature of the 2.2 million hours. It is an extrapolation of the v1.5 curve beyond the measured range.
- The effect of each change. No experiment isolates how much alignment, automated checks or sampling-ratio tuning each moved the slope.

Pebblous reads the Spirit v1.8 announcement as a case where quality checks on demonstration data shape training efficiency as much as the amount collected. When Pebblous [DataClinic](https://dataclinic.ai) diagnoses a dataset, it likewise looks at the rate of defects such as missing values, outliers and label mismatches. A team collecting robot demonstration data can start by measuring what percentage of its data passes Spirit AI's check items: dropped frames, drift, out-of-range actions and instruction mismatch.

The model strand of the Physical AI series has covered other approaches. [ScaleVLA: Does a Bigger Robot Brain Need Fewer Demo Videos?](/blog/scalevla-backbone-scaling/en/) looks at research that scaled up the model backbone to reduce demonstration data. [Runway Releases Praxis-1, an Open-Source Robot Model That Predicts Video and Motion Together](/blog/runway-praxis-1-world-action-model/en/) covers a model whose training-data mix was published as ratios. The previous post, [Gemini Robotics 2.5 Hits 96% in a Mercedes-Benz Factory Pilot](/blog/gemini-robotics-2-5-mercedes-kitting-pilot/en/), is a case that mixed real demonstrations with synthetic practice without disclosing the ratio.

<!-- stat-card -->
**Editor's Note** — The scaling curves, data pipeline, test scores and home demos were checked against Spirit AI's research page (2026-12-02), and the model architecture and licenses against the Hugging Face model card and GitHub repository. The December 7 release date and Gao Yang's remarks rely on press reports. The conversion of exponents into error-reduction rates is Pebblous's own calculation. The company history includes only what could be confirmed from company materials and press coverage. The evaluation data used to measure action-prediction error, the per-source training ratios and the amount of data used to adapt the comparison models appear in none of the sources.

This article is part of the [Physical AI series](/series/physical-ai/en/). The other articles in the series are collected on the series hub.

## References

### Primary — Spirit AI official materials

- 1.Spirit AI. (2026-12-02). "[Spirit v1.8](https://www.spirit-ai.com/en/research/spirit-v1-8)." Spirit AI Research. Source for the scaling curves, data pipeline, test scores and home demos.
- 2.Spirit AI. (2026). "[Spirit-v1.8-Moz1](https://huggingface.co/Spirit-AI-robotics/Spirit-v1.8-Moz1)." Hugging Face model card. Source for the model architecture and weight license (Apache-2.0).
- 3.Spirit AI. (2026). "[spirit-v1.8](https://github.com/Spirit-AI-Tech/spirit-v1.8)." GitHub. Source for the inference interface, camera inputs and code license (MIT).

### Industry and press

- 4.Robotics & Automation News. (2026-12-07). "[Spirit AI releases open-source model to improve robot learning efficiency](https://roboticsandautomationnews.com/2026/12/07/spirit-ai-releases-open-source-model-to-improve-robot-learning-efficiency/108208/)."
- 5.RoboticsTomorrow. (2026-12-07). "[Spirit AI launches Spirit v1.8 to make every hour of robot training data count](https://www.roboticstomorrow.com/news/2026/12/07/spirit-ai-launches-spirit-v18-to-make-every-hour-of-robot-training-data-count/27484/)."
- 6.Interesting Engineering. (2026-12). "[Spirit AI open-sources Spirit v1.8](https://interestingengineering.com/ai-robotics/spirit-ai-open-sources-spirit-v1-8)."

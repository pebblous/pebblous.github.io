---
title: [Weekly Data Insight] MoRA-World Robot Practice Simulator Triples Real-Robot Success From One Demo (2027 Week 53)
subtitle: MoRA-World lifts robot success from 18% to 66%, plus 7 more stories
date: 2027-01-01
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] MoRA-World Robot Practice Simulator Triples Real-Robot Success From One Demo (2027 Week 53)

_MoRA-World lifts robot success from 18% to 66%, plus 7 more stories_

## Executive Summary

> [!callout]
> MoRA-World, a neural simulator that teaches robots in practice scenes drawn by a video-generation model, was released as a paper. Its 28 authors report that when they took a single human demonstration, expanded it into many scenes with different object layouts and trained on the result, the average real-robot success rate across five tasks rose from 18% to 66%. The correlation between success inside the simulator and success on the physical robot was r=0.980.

> Researchers at East China Normal University announced SplatWorlds, which uses 3D Gaussian Splatting to build 1,116 robot manipulation environments. Seoul-based Dalpha raised a KRW 47 billion Series A, and Delightful AI, founded by a Scale AI alumnus, took a $12.5 million seed round. The series also covered the Diversify and Translate paper, in which 5,000 synthetic samples chosen for diversity beat 5,000 chosen at random, and an RWTH Aachen experiment in which 100 detection models trained on synthetic images failed together on real footage. Outside the series, Beijing's MirroS disclosed cumulative funding of more than $100 million, and TACTdiff, a model for synthesizing clinical time-series data, appeared on arXiv.

> MoRA-World's 18% baseline is defined differently from task to task, and neither MoRA-World nor SplatWorlds includes a comparison condition that adds the same amount of real demonstrations. Dalpha has not published SIMO's prediction accuracy, and Delightful AI has not published benchmark results. The MirroS report gives neither the size of this round nor its lead investor.

## 1. MoRA-World Robot Practice Simulator Expands One Demo Into Many Layouts, Lifting Real-Robot Success From 18% to 66%

A team of 28 researchers including Ye Fang, Shuai Yang and Xin Ma posted the paper "MoRA-World: A World Robots Can Practice In" to arXiv on December 24. MoRA-World is a neural simulator in which a video-generation model draws how a scene changes as a robot moves. It was pretrained on 5,175 hours of video of seven robot types and human hands handling objects, and it is built on MiniMax H3, MiniMax's 33-billion-parameter video-generation model.

In the accompanying OMP (One → Many → Photorealistic) method, a coding agent turns a single human demonstration into a task program. The motion is re-planned for each of roughly 50 candidates with randomized object layouts, and only motions that pass two checks in the PhysX physics engine are rendered by MoRA-World as video from three cameras. According to the paper, the robot policy π0.5 trained on this data went from 18% to 66% real-world success, averaged over three tabletop tasks and two mobile tasks. Simulated and real success rates matched with a Pearson correlation of r=0.980 and a mean absolute error of 3.7%.

The correlation was computed over success-rate pairs for 10 conditions rather than over individual trials, and each condition had about 10 real-robot trials. The 18% starting point also differs by task. Two tabletop tasks start from a policy trained on 25 real demonstrations, while two mobile tasks start from a pretrained policy that never saw data for that task. The drawer-closing condition added nine corrective demonstrations from a human operator, and the paper does not compare against a condition that collects the same amount of additional real demonstrations.

For details, see [MoRA-World Robot Practice Simulator Triples Real-Robot Success From One Demo](https://blog.pebblous.ai/blog/mora-world-robot-practice-simulator/en/).

## 2. East China Normal University Unveils SplatWorlds, 1,116 Robot Manipulation Scenes Built With 3D Gaussian Splatting

Researchers at East China Normal University announced SplatWorlds, a scene engine for training robot manipulation, in an arXiv paper marked as accepted to AAAI 2027. They took 500 scenes built with 3D Gaussian Splatting (3DGS), a technique that renders a 3D scene as a mass of semi-transparent ellipsoids, and turned them into 1,116 manipulation environments, a collection they call SplatWorlds-1K.

The core of the design is storing the static background separately from the robot's interaction with objects. Once a successful motion from the simulator is saved, only the background needs to be swapped and re-rendered, which takes 3.2 seconds per new training sample on a single H20 GPU. π0.5 trained only on 50 real demonstrations per task reached 72.2% real-world success, and mixing in 900 SplatWorlds synthetic trajectories per task raised that to 91.1%.

The paper's 2,076.8x speedup over NVIDIA Cosmos 3 compares only the background-swap step; counting scene generation as well, the overall cost advantage is 6.3x. There is no comparison that adds the same amount of real demonstrations, and robots trained on synthetic data alone scored 0% real-world success on bottle handover and cube stacking. When Pebblous checked, the code and dataset buttons on the project page did not link anywhere.

For details, see [SplatWorlds Builds 1,116 Robot Training Scenes With 3D Gaussian Splatting](https://blog.pebblous.ai/blog/splatworlds-3dgs-robot-scene-engine/en/).

## 3. Dalpha Raises KRW 47 Billion Series A for SIMO, a Social World Model That Predicts How People React

Seoul AI startup Dalpha said in a December 21 press release that it raised a KRW 47 billion (about $35 million) Series A, bringing its total funding to KRW 60.3 billion. Eight investors took part, including K2 Investment, Krafton and Mirae Asset Venture Investment. The money will go toward a social world model that simulates in advance how people and society will respond to a price change or a new product launch.

The company calls the model SIMO and says it learns from behavioral, transaction and context data rather than language. Its existing business, custom AI for enterprises, has been supplied to some 300 companies, it said. Financial figures reported by Edaily in November put 2025 revenue at KRW 2.19 billion and the operating loss at KRW 5.11 billion.

How accurately SIMO predicts real reactions does not appear as a number anywhere in the press release, in Korean or international coverage, or on the company website. The lead investor and the valuation were not disclosed either, nor was the number of the 300-odd customers that actually use SIMO.

For details, see [Dalpha Raises $35M to Predict How People React, With No Accuracy Figure](https://blog.pebblous.ai/blog/dalpha-social-world-model-series-a/en/).

## 4. Diversify and Translate Paper Lifts Low-Resource F1 From 38.2 to 54.1 With 5,000 Synthetic Samples Chosen for Diversity

Sukannya Purkayastha and Goran Glavaš posted the paper "Diversify and Translate" to arXiv in December. For languages short on training data, the authors picked 5,000 of 30,000 sentences generated by a large multilingual LLM, trained small models on them, and tested across 17 languages and four tasks. Their selection method is diversity-based: sentences are grouped into 200 clusters by meaning, then sampled evenly from each cluster.

On SIB200, which sorts short texts into seven topics, F1 for the three most data-poor tier-1 languages (Bambara, Ewe and Oromo) was 38.2 with 5,000 random samples and 54.1 with 5,000 diversity-selected samples. Generating sentences in English, selecting for diversity and then translating into the target language reached 59.1, close to the 60.2 of a model trained on real labeled data. In experiments varying the training set among 5,000, 10,000 and 20,000 samples, scores rose at 10,000 and mostly fell back at 20,000.

On MASSIVE, a task that extracts details such as dates and places from voice-assistant commands, synthetic data averaged 34.8, far below the 74.9 of real labeled data. Few-shot generation, which puts real examples into the prompt, cut scores on unseen domains by up to 17 percentage points. The paper has no experiment that mixes synthetic and real data or compares against the same amount of real data.

For details, see [Synthetic Data: Why Selecting Well Matters More Than Generating More](https://blog.pebblous.ai/blog/diversify-and-translate-low-resource-synthetic-data/en/).

## 5. RWTH Aachen Team Finds 100 YOLOv8 Models Trained on Synthetic Images Lose Up to 35 Points on Real Footage

Researchers at the Laboratory for Machine Tools and Production Engineering (WZL) at RWTH Aachen University in Germany measured, in an arXiv paper, how the accuracy that part-detection models trained only on synthetic images lose on real footage relates to the disagreement between those models. They trained 25 copies each of four YOLOv8 sizes, 100 models in all, on 40,000 synthetic images from T-LESS, a public dataset of 30 industrial parts. They then measured accuracy and the spread of scores among each set of 25 models on 10,080 images taken from real footage.

According to Table 1 of the paper, the smallest model's accuracy (mAP) fell by 35.38 points on real footage, while the spread between models grew by only 2.72 points. Across sizes, the accuracy drop was roughly 13 to 34 times the increase in spread. The authors attribute most of the drop that the spread does not explain to a systematic bias shared by all the models. In their reading, models trained on the same synthetic images went wrong in the same direction on real footage.

The task was part detection, simpler than defect inspection, and the spread was computed once on the whole test set's scores rather than per image. The paper does not compare against models trained with real data mixed in.

For details, see [Model Disagreement Misses Most of Factory AI's Sim-to-Real Gap](https://blog.pebblous.ai/blog/sim-to-real-gap-uncertainty-synthetic-inspection/en/).

## 6. Scale AI Alumnus's Delightful AI Raises $12.5M Seed to Build AI Practice Labs From Failed Experiment Records

Unite.AI and The AI Insider reported that San Francisco-based Delightful AI raised a $12.5 million seed round. Nava Ventures led the round, joined by four investors including a16z speedrun and more than 20 angels. The company was founded in August 2026 by Harshel Bahl, who worked on AI training data at Scale AI, and Jorge Campos, formerly of Amgen and Pfizer.

The company says it takes lab notebooks, instrument files and patient records from research labs and hospitals and builds virtual labs and clinics that look like real workplaces. When an AI works through a task inside them, it is scored against rubrics written by scientists and clinicians. Its data-partner page lists the records it wants: experiments that failed unexpectedly, patients who did not fit clinical guidelines, and sessions in which AI tools were confidently wrong.

The company says it works with more than 50 research and medical institutions and several frontier AI labs but has not named them. The benchmark section of its research page holds a single line: "Benchmarks coming soon." One sentence says de-identification is built in by default, without describing the method.

For details, see [Delightful AI Raises $12.5M Seed to Train AI on Failed Experiments](https://blog.pebblous.ai/blog/delightful-ai-seed-failed-experiments-rl-environments/en/).

## 7. Beijing's MirroS Tops $100M in Cumulative Funding for Code-Built Robot Training Environments

PEdaily (投资界), a Chinese outlet covering startups and venture investment, reported in a December 28 [article](https://news.pedaily.cn/202612/573764.shtml) that Beijing MirroS (北京无限镜元科技有限公司) closed an angel-plus round. Founded in May 2026, the company has raised more than $100 million in total across three rounds. New shareholders include Hesai Technology, Fortune Capital, CDB Capital, Li Auto and the Zhongguancun Science City Fund. Existing investors include HongShan (formerly Sequoia China) and BlueRun Ventures.

According to the article, MirroS does not generate video. It uses multimodal coding to turn an understanding of physical laws into executable code. It builds AI agents together with the environments they learn in, and refines both using feedback from the real world. The company calls this Physical Recursive Self-Improvement. The article also introduced two evaluation suites: EmbodiVerse, which uses 143 machine bodies and 1,000 physical tasks to measure how well a single model handles unfamiliar machines, and HarnessEval-W, which measures how closely AI-generated worlds obey physical laws.

The article does not give the size of this round or its lead investor. Nor does it report figures such as the real-world success rate of robots trained in the company's environments.

## 8. Synthetic Clinical Data Model TACTdiff Released, Raising Prediction Performance by Augmenting Minority Patient Groups

A five-person team including Nazia Nafis and Venet Osmani released TACTdiff (Type-Aware Conditional Temporal Diffusion) on [arXiv](https://arxiv.org/abs/2612.46607) on December 29. It is a latent diffusion model that synthesizes data like patient records, where variables of several types, numeric and categorical, accumulate over time. It uses a separate output head for each variable type, preserves temporal order, and can be conditioned to generate either the whole patient population or a specific demographic group.

According to the abstract, TACTdiff had the smallest distance from the real distribution (Wasserstein distance) on all five datasets it was compared on against five baseline models: the clinical cohorts Sepsis, Hypotension and eICU, plus two non-clinical sets. On the Sepsis cohort, a classifier trained only on synthetic data reached an AUROC of 0.742, close to the 0.748 of one trained on real data. On the Hypotension cohort, augmenting minority-group patients with synthetic records raised minority-group AUROC from 0.738 to 0.782 without lowering performance for the majority group. On eICU, it reproduced the rare mortality rate at 1.9% against a real 1.8%, while three generative baselines reached less than half of that.

The authors write that membership inference attacks, which try to guess whether a given patient was in the training records, performed at chance level. The abstract does not describe the attack setup, and the arXiv abstract page does not list the researchers' affiliations.

More articles from the synthetic data series are collected on the [Synthetic Data series](https://blog.pebblous.ai/series/synthetic-data/en/) hub.

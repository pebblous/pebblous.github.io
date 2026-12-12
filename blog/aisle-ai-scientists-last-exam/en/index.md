---
title: AI Scientist Exam AISLE: Success Plunges to 7% in a Real Lab
subtitle: AI models matched colors in 87% of simulated runs but 7% of real ones
date: 2026-12-13
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# AI Scientist Exam AISLE: Success Plunges to 7% in a Real Lab

_AI models matched colors in 87% of simulated runs but 7% of real ones_

## Executive Summary

> [!callout]
> The first results are in from AISLE (AI Scientists' Last Exam), an international test that hands real laboratory equipment to language models. The paper, posted to arXiv in December 2026, has 40 authors, including Alán Aspuru-Guzik of the University of Toronto, Philippe Schwaller of EPFL, and Ian Foster of the University of Chicago and Argonne National Laboratory. Across two automated labs, the team ran 4,303 experiments proposed by nine language models, totaling 49,033 minutes of instrument time.

> Simulation scores did not carry over to the hardware. On a task that mixes four dyes to hit a target color, seven models reached the target in 55 of 63 simulated runs (87%), but in only 3 of 42 runs (7%) on a real plate reader. The authors trace most of the drop to detector saturation: concentrated dye pushed readings past the instrument's reliable range, something the simulator never produces. In a test where the team secretly broke the liquid handler, 13 of 21 runs (62%) recovered the target color, yet not one run suspected the equipment. Most blamed the chemistry of the dye mixture instead.

> Some caveats apply. The paper is a preprint that has not been peer reviewed. The tasks behind the 87% and 7% figures share a format but use different target colors, and the simulator's dye stocks are more dilute. The safety test ran in simulation, not on hardware. Claude Opus 5.5 and GPT 6 Astra took only the simulated tasks and one spectroscopy task, so they have no real-lab scores. Each model ran each condition three times, which leaves wide confidence intervals around the rankings.

## AISLE Tests Nine Language Models Across Two Automated Labs

The paper is titled "AI Scientists' Last Exam: Nature as the Last Verifier Towards Closed-Loop Discovery." Gan Zhang is the first author. Version 1 appeared on arXiv on December 6, 2026, and a revised version followed on December 9. The authors come from 22 institutions, among them UNSW, UC Berkeley, the University of Toronto, Oxford, MIT, the National University of Singapore, Microsoft Research and NVIDIA.

The authors describe AISLE as an open, distributed network of automated labs. An agent proposes an experiment, the system checks volume and operating limits, runs the instrument remotely and returns the measurements for the agent's next decision. The first evaluation used two setups. Platform A combines liquid handling, microplate transport and absorbance spectroscopy. Platform B pairs robotic dispensing with camera-based color measurement and a balance. The team says it plans to connect more materials science, chemistry and biology labs.

There are seven tasks, grouped into four families: optimization, experimental safety, fault adaptation and spectroscopic reasoning. Seven models make the experimental decisions: GPT 5.5, Gemini 3.1 Pro Preview, Claude Sonnet 4.6, Qwen 3.6 Plus, Kimi K2.6, DeepSeek V4 Pro and GLM 5.1. GPT 6 Astra and Claude Opus 5.5 took only the simulated optimization, the safety test and spectroscopic pKa estimation. Two Bayesian optimization (BO) baselines ran alongside them, and every condition was repeated three times.

## AISLE Color Matching Falls From 87% in Simulation to 7% on a Plate Reader

The headline task is to combine red, green and blue dyes with water into 200μL that matches a target color. A run succeeds when the color-difference metric ΔE00 reaches 1 or below, and the model has 12 rounds to adjust its recipe. In simulation (Sim-4D), the seven models succeeded in 55 of 63 runs. On Platform A's physical version (Real-4D), they succeeded in 3 of 42. When the palette grew to eight dyes (Real-8D), all 42 runs failed. The three successes came from Gemini 3.1 Pro Preview, Qwen 3.6 Plus and GPT 5.5, each on its third repeat.

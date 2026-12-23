---
title: String-LRA Catches Real Records Copied Into LLM Synthetic Tables
subtitle: UCLA-led attack tops ten baselines; number-only edits barely blunt it
date: 2026-12-24
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# String-LRA Catches Real Records Copied Into LLM Synthetic Tables

_UCLA-led attack tops ten baselines; number-only edits barely blunt it_

## Executive Summary

> [!callout]
> A new attack called String-LRA tells whether a real record leaked into a synthetic table that a large language model (LLM) produced after seeing the original table. Researchers at UCLA, New York University and the University of Utah posted the paper to arXiv on December 1, 2026. Their target is a habit of LLMs: because a model writes a table out as text, it tends to copy the original's category values and digit patterns verbatim, or with small changes. The authors argue that standard synthetic-data audits, which look for overcrowded regions in feature space, can miss this string-level copying.

> According to the paper, String-LRA reached an average AUC of 0.688 across nine generators and 34 datasets. It beat both the earlier string attack (0.643) and the strongest of ten feature-space attacks (0.661) on every one of the nine generators. Scoring takes around one CPU second. Post-hoc edits that only change numeric values lowered its AUC by at most 0.045. Protections applied during generation lowered it by 0.13 to 0.32, but they also reduced how well models trained on the synthetic tables performed.

> The experiments cover only in-context generation, where the original table sits in the prompt; fine-tuned generators were not tested. The defense experiments assume an attacker who does not know about the defense, and they ran on a single seed (post-hoc edits) or a single generator, Gemma-4-E4B (generation-time protections). The paper contains no experiment that adds the same amount of real data and compares leakage or performance.

## DCR and DOMIAS Audits Miss String Copying in LLM Synthetic Tables

Joshua Ward and Guang Cheng of UCLA, Haoyuan Cheng of NYU and Yue Zhang of the University of Utah released "Copied and Perturbed: A String-Based Likelihood-Ratio Membership Inference Attack on LLM In-Context Table Synthesis" (arXiv:2612.02259) on December 1, 2026, under cryptography and security (cs.CR). The setting is in-context generation: a few dozen rows of an original table go into an LLM prompt, and the model is asked for a similar synthetic table. The authors start from recent work showing that LLMs produce good synthetic tables this way when training data is scarce.

The usual way to check whether a synthetic table protects privacy is to run a membership inference attack (MIA). In this test, an attacker tries to guess whether a given person's record was in the original table the generator saw. Results are reported as AUC: 0.5 is a coin flip, and values closer to 1 mean the attacker can tell members apart reliably. The ten feature-space attacks the paper uses as baselines include DCR, which measures the nearest distance between synthetic and original rows, and DOMIAS, which estimates a density ratio.

The authors describe these attacks as treating a table as points in a numeric space and looking for areas that are unusually dense. An LLM, by contrast, generates a table as a sequence of characters. The paper's abstract says LLMs often memorize the category values and digit patterns in their context and reproduce them with slightly altered numbers, a signal that feature-space attacks can miss. The same group published an attack on string memorization in LLM table generators in December 2025 (arXiv:2512.08875); the new paper includes that attack as a baseline under the name LevAtt.

---
title: Jev and LLM Judges Tie at Data Selection, and All Overrate Their Picks
subtitle: All 19 judges overrated their picks; 100 human-graded items fixed most
date: 2026-12-05
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Jev and LLM Judges Tie at Data Selection, and All Overrate Their Picks

_All 19 judges overrated their picks; 100 human-graded items fixed most_

## Executive Summary

> [!callout]
> Automated judges that pick training data rate the data they pick higher than it really is, whether they are Jev-style decision models or large LLM judges. Five researchers at the asset manager The Vanguard Group, led by Lovedeep Gondara, report this in "[Evaluating Jev-Style Decision Models Against LLM Judges for Data Selection](https://arxiv.org/abs/2612.01182)," posted to arXiv on December 1. They had 19 judges select the top quarter of two public datasets and compared the confidence each judge attached against the judgments of human graders. All 19 rated their picks above the human standard.

> The gap was cheap to close. According to the paper, recalibrating judge scores with Platt scaling on 100 items that several people had graded brought every judge's average selection calibration error below 0.05. When the full calibration split was used, only 3 of 54 comparisons between judges remained statistically significant, and all three were on MultiPref. The authors say TypeSafe's hosted Jev picked data at least as well as the large LLM judge MiMo-V2.6-Flash at about a fifth of the cost, but they attribute the saving to single-pass scoring rather than to fine-tuning for decisions. Reading probabilities from unmodified open models produced similar results.

> The judges did not start out equal. Before calibration, the large LLM judge inflated its picks the least (HelpSteer2 +0.014, MultiPref +0.128). The paper does not measure how a model retrained on the selected data performs, and the authors list this as a limitation. The architecture, training data and calibration procedure of hosted Jev are not public.

## Jev-Style Models and LLM Judges, 19 in All, Tested on HelpSteer2 and MultiPref

Jev is a decision-only model from TypeSafe. It does not generate text. It returns a multiple-choice answer or a grade with a probability attached, in a single pass. The paper calls models of this kind typed decision models (TDMs). In their introduction, the authors write that TDMs are emerging as a substitute for LLM judges in data selection, marketed as cheap and well calibrated.

The authors point to three gaps in how such models are evaluated. The simplest baseline, reading probabilities from the unmodified base model (the backbone), is often missing. Calibration is measured only across all items, not on the subset a judge actually selects. And collapsing labels to a single answer hides how much human graders disagreed. The paper's test design addresses all three.

The comparison covers four backbones (Qwen3.5-9B, Qwen3.5-4B, MiniCPM5-2B, Gemma 4 12B IT), each used in four ways: a public TDM fine-tuned for decisions (JEV-9B, Kev-4B, MiniCPM-Jev, Jev-Omni); the unmodified backbone with option probabilities read off directly (backbone readout, BR); a generative judge that writes out its reasoning before the answer probability is read (GJ); and a generative judge that reasons the same way and then states a probability (GJ-v). Adding the API-only hosted Jev 1.14 and 1.13 and the large LLM judge MiMo-V2.6-Flash (309 billion total, 15 billion active parameters) brings the total to 19. According to the paper, hosted Jev 1.13 is the teacher model used to train JEV-9B.

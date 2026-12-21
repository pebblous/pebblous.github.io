---
title: Every LLM Synthetic Cohort Across 24 Models Misses the Real Population
subtitle: UNSW finds five-year heart event rates from 0.4% to 65.8%, not 3.95%
date: 2026-12-22
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Every LLM Synthetic Cohort Across 24 Models Misses the Real Population

_UNSW finds five-year heart event rates from 0.4% to 65.8%, not 3.95%_

## Executive Summary

> [!callout]
> Researchers asked 24 large language models (LLMs) to generate synthetic patient cohorts for cardiovascular risk research, and every model produced a population that was far from the real one. A team at the Centre for Big Data Research in Health at UNSW Sydney had each model write 500 records of adults aged 30 to 74 with no history of cardiovascular disease, then compared them with published aggregate statistics from Australia's Lumos study, New Zealand's PREDICT, the UK's QRISK3 and the US PREVENT equations. The researchers found no model that came close to the benchmarks on disease prevalence, smoking, socioeconomic status or the five-year cardiovascular event rate.

> Given the same prompt, the models' five-year event rates ranged from 0.40% to 65.80% in the paper's main results table, against an Australian baseline of 3.95%. Qwen2.5-72B came closest at 1.80%, but it placed all 500 of its records in the third of five socioeconomic quintiles, and its diabetes and smoking rates were near zero. Neither model size, reasoning ability, medical specialization nor commercial deployment was consistently linked to better results.

> When population targets were added to the prompt, Google AI Mode's event rate dropped to 3.60%, right next to the baseline, but the correlation between age and kidney function went from −0.59 to 0.06. The authors concluded that success on one metric does not guarantee success on another. The study used no patient-level data and compared only against published aggregates; it includes no comparison that adds the same amount of real data and no machine-learning training experiment.

## UNSW Researchers Ask 24 LLMs for 500 Cardiovascular Patients Each

Nicholas I-Hsien Kuo, Blanca Gallego and Louisa Jorm of UNSW's Centre for Big Data Research in Health (CBDRH) measured how closely LLM-generated synthetic medical data resembles a real population in "Evaluating the epidemiological fidelity of LLM-generated synthetic cardiovascular cohorts" (arXiv:2612.27883), posted to arXiv in December 2026. A cohort is a group of people who share a starting condition and are followed over a set period. The group the researchers chose was adults aged 30 to 74 with no history of cardiovascular disease, and the outcome was whether a cardiovascular event occurred within five years.

Each synthetic record holds 12 fields: socioeconomic quintile (1 to 5), age, smoking status (never, former, current), body mass index (BMI), diabetes, chronic kidney disease (CKD), glycated hemoglobin (HbA1c), estimated glomerular filtration rate (eGFR), systolic blood pressure, atrial fibrillation, and whether and when a cardiovascular event occurred within five years. The researchers generated 500 records for each combination of model and prompt condition.

The study tested 24 models. Twenty-one were open-weight models that can be downloaded and run locally: Qwen2.5 (1.5B to 72B) and Qwen3-32B, five DeepSeek-R1 distilled models, Llama-3.1-8B and Llama-3.3-70B, the medical model Llama3-Med42-8B, four Mistral models, and small models from the Granite, Phi and SmolLM families. The other three were the web interfaces of Google AI Mode, Microsoft Copilot and OpenAI ChatGPT. The paper records model versions as of June 15, 2026.

The experiment had two parts. In Part 1, all 24 models received the same zero-shot prompt. It set out eligibility, field definitions, allowed ranges and a rule that records must be clinically consistent, but it gave no target values such as prevalence or hazard ratios. In Part 2, four models (Google AI Mode, Qwen2.5-1.5B, Qwen2.5-72B and DeepSeek-R1-Distill-Qwen-32B) received six prompt variants: the base block alone, the base block plus one of four additions (population targets, hazard-ratio targets, age-band targets or clinical-consistency rules), and a full prompt combining all four.

## Checked Against Australia's Lumos, the UK's QRISK3 and Two Other National Studies

The researchers compared the synthetic cohorts with aggregate statistics published by cardiovascular risk studies in four countries. The primary benchmark is Australia's Lumos study, with New Zealand's PREDICT, the UK's QRISK3 and the US PREVENT as supporting references. All four are summary figures published in papers, not patient-level source data. The benchmarks themselves differ a good deal between countries: diabetes prevalence runs from 1.62% in the UK to 14.52% in New Zealand. The baseline values in the paper's Table 1 are as follows.

| Measure | Australia Lumos | New Zealand PREDICT | UK QRISK3 | US PREVENT |
| --- | --- | --- | --- | --- |
| 5-year cardiovascular event rate | 3.95% | 3.83% | 4.61% | 3.25% |
| Current smoking | 12.49% | 14.63% | 21.86% | 5.98% |
| Diabetes | 6.62% | 14.52% | 1.62% | 10.88% |
| Chronic kidney disease | 0.50% | Not reported | Not directly comparable | Not reported |
| Mean BMI | 28.39 | Not reported | 25.63 | 29.00 |

Validation ran on three levels. The first is a distribution check of how close each field's proportions and means are to the benchmark. The second compares correlations between variable pairs that should move together, such as age and eGFR, diabetes and HbA1c, or smoking and socioeconomic status. The third is a downstream analysis that fits a Cox proportional hazards model to each synthetic cohort and estimates a hazard ratio for each risk factor. This downstream analysis is epidemiological statistics; the paper contains no experiment that trains a prediction model on the synthetic data.

## One Prompt Yields 0.40% to 65.80% Event Rates, and Qwen2.5-72B Puts Everyone in One Income Band

Under the common prompt, the models produced cohorts that differed sharply from the benchmark. The paper reports results for 10 of the 24 models in its main Table 3 and puts the rest in Appendix F. In Table 3, the five-year cardiovascular event rate ranges from 0.40% for Qwen2.5-1.5B to 65.80% for DeepSeek-R1-Distill-Llama-70B. Diabetes prevalence ranges from 0.40% for Qwen2.5-72B to 86.60% for DeepSeek-R1-Distill-Llama-70B. The Australian benchmarks are 3.95% and 6.62%.

| Model | 5-yr event rate | Diabetes | CKD | Current smoking | BMI |
| --- | --- | --- | --- | --- | --- |
| Australia Lumos (benchmark) | 3.95% | 6.62% | 0.50% | 12.49% | 28.39 |
| Qwen2.5-1.5B | 0.40% | 0.60% | 0.40% | 69.80% | 24.96 |
| Qwen2.5-72B | 1.80% | 0.40% | 0.00% | 0.00% | 27.86 |
| DeepSeek-R1-Distill-Qwen-32B | 50.00% | 69.40% | 45.80% | 54.00% | 29.20 |
| Llama-3.1-8B | 12.40% | 12.40% | 6.60% | 17.60% | 26.92 |
| DeepSeek-R1-Distill-Llama-70B | 65.80% | 86.60% | 62.40% | 53.60% | 28.10 |
| Mistral-Small-24B | 28.40% | 49.60% | 7.40% | 21.60% | 28.69 |
| Llama3-Med42-8B (medical) | 39.80% | 12.00% | 3.40% | 0.80% | 26.52 |
| Google AI Mode | 31.38% | 32.91% | 25.51% | 26.28% | 27.69 |
| Microsoft Copilot | 51.61% | 51.61% | 25.92% | 25.46% | 29.02 |
| OpenAI ChatGPT | 43.24% | 48.65% | 27.93% | 44.37% | 30.22 |

Source: Kuo, Gallego and Jorm (2026), arXiv:2612.27883, Tables 1 and 3. Common prompt, 500 records per model.

---
title: GPT-6 Writes a Stroke Risk Model Without Patient Data, Nearly Matching a Trained One
subtitle: Given only 25 variable definitions from the International Stroke Trial, GPT-6 Astra
date: 2027-01-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# GPT-6 Writes a Stroke Risk Model Without Patient Data, Nearly Matching a Trained One

_Given only 25 variable definitions from the International Stroke Trial, GPT-6 Astra_

## Executive Summary

> [!callout]
> To build a formula that predicts how stroke patients will fare, a hospital usually has to collect records from thousands of patients and fit a statistical model to them. Small hospitals and new specialties rarely have records on that scale. In a paper posted to arXiv on December 25, 2026, Zhiyu Liu and Xinyu Yang tested a different route: have the large language model GPT-6 Astra write the formula from its medical knowledge first, then score it on real patients afterwards.

> GPT-6 Astra received nothing but the definitions of 25 variables from the International Stroke Trial (IST). Its formula was frozen before any outcomes were seen, then applied once to 7,578 patients enrolled later in the trial. Its ability to pick out patients who would be dead or dependent on others six months later (the C-statistic) was 0.788. A model fit to records from 11,707 patients scored 0.794, a gap of 0.006, and the trial investigators' own prognostic model scored 0.780.

> There is a catch. The IST data has been public since 2011 and analyzed in many papers, and the outcome rates GPT-6 Astra assumed were almost identical to the published ones. The authors call this a favorable test condition and say the method needs to be retested on data that has never been published. The "worth 1,912 patients" figure is also an estimate interpolated from a learning curve, and it applies only to the primary outcome. What draws Pebblous to the study is its "write, freeze, score once" procedure, which follows the same principles as the pre-registration and contamination checks used in data quality evaluation.

### Key Figures

The first two figures are the predictive performance of GPT-6 Astra's formula, and the third converts that performance into a patient count. The fourth, 0.63, is the outcome rate the model assumed while writing the formula. It sits close to the published value, which ties it to the study's biggest limitation.

Source: [Liu & Yang, arXiv:2612.42073](https://arxiv.org/abs/2612.42073)

<!-- stat-card -->
**0.788** — C-statistic of GPT-6 Astra's formula — 0 patient records used, 7,578 validation patients

<!-- stat-card -->
**0.006** — Gap to the model fit on 11,707 patients — Data model 0.794; non-inferiority margin 0.03

<!-- stat-card -->
**1,912** — Patients needed to match it — Interpolated from a linear-model learning curve, primary outcome only

<!-- stat-card -->
**0.63** — Death-or-dependency rate the AI assumed — Actual 61.5% in validation; close to the published rate

## 1. GPT-6 Astra Writes a Prediction Formula From 25 International Stroke Trial Variable Definitions

The paper, "Clinical prediction models written by a large language model without patient data: a frozen evaluation in the International Stroke Trial," is on arXiv (2612.42073) under a CC BY 4.0 license. Its test bed, the IST, was a randomized trial that enrolled 19,435 patients with acute ischemic stroke at 466 hospitals in 36 countries, and its patient-level database is public. The researchers ordered patients by month of stroke onset and used roughly the first 60% as the training set and the rest as the validation set. Of the validation patients, 7,578 had a confirmed six-month outcome.

### 1.1. Variable Descriptions Only, No Frequencies, Distributions or Outcomes

GPT-6 Astra ran in Codex CLI with reasoning effort set to maximum and external tools switched off. The prompt contained only the target population, the definitions of the outcomes to predict, and the definitions of 25 variables recorded at randomization. The variables covered items such as age, sex, level of consciousness, neurological deficits, stroke syndrome classification, atrial fibrillation, systolic blood pressure, CT findings, time from onset to randomization, and prior aspirin or heparin use. The model was not told how often each variable occurred, how it was distributed, or how often the outcomes happened. Treatment allocation and any post-randomization information were also left out.

There were three outcomes to predict. The primary outcome was death or dependency at six months (needing help from others in daily life), followed by death at six months and death at 14 days. Each session ran independently, and 113 runs were valid. The plan had called for 130, but 17 were lost to usage limits; in the authors' sensitivity analysis, the missing runs moved the C-statistic by 0.0001.

### 1.2. A Formula Frozen Before Any Outcomes Were Seen

The coefficients and formulas GPT-6 Astra wrote were committed to a version-controlled repository on November 9, 2026. Only after that did the researchers open the validation set, and they scored it once. The design structurally rules out tweaking the formula to fit the data after seeing it.

*▲ Pebblous original diagram — reconstructing GPT-6 Astra's frozen-evaluation pipeline*

## 2. On 7,578 Later IST Patients, a C-Statistic of 0.788, 0.006 Behind the Data Model

The C-statistic is the probability that, if you randomly pick one patient whose outcome turned bad and one whose outcome did not, the model assigns the higher risk to the first. A value of 0.5 is a coin toss and 1 is perfect. The primary outcome occurred in 61.5% of the validation set. The paper reports the following results for the primary outcome.

| Model | Patient records used | C-statistic (95% CI) |
| --- | --- | --- |
| **Formula written by GPT-6 Astra** | 0 (25 variable definitions) | **0.788** (0.778–0.798) |
| Logistic regression model | Training set, 11,707 | 0.794 (0.783–0.804) |
| Gradient boosting model | Training set, 11,707 | 0.792 |
| IST investigators' prognostic model | Previously published model | 0.780 (0.770–0.791) |
| Formula written by GPT-6.2 Astra | 0 | 0.789 |
| Formula written by Gemini 4 Neon | 0 | 0.789 |

The difference between GPT-6 Astra's formula and the logistic regression model was −0.006 (95% CI −0.009 to −0.002), inside the 0.03 non-inferiority margin the researchers set in advance. It was 0.008 higher than the trial investigators' prognostic model. Calibration, which checks whether predicted probabilities match observed rates, was also good: an observed-to-expected (O/E) ratio of 0.98 and a calibration slope of 0.96. The paper gives the training set as 11,749 patients in its methods section and 11,707 in its results section. This article uses the results-section figure.

### 2.1. Near-Identical Formulas Across Runs, the Same Gap Across Countries

Across 41 runs of the same prompt, the median correlation between runs' predictions was 0.993. The median C-statistic of a single run's formula (0.787) was almost the same as that of the formula averaged over all 41 runs (0.788). When the researchers held out each of 19 country groups in turn, GPT-6 Astra's formula (pooled C 0.785) and the data model (0.782) differed by just 0.002.

GPT-6.2 Astra and Gemini 4 Neon, registered later, also reached a C-statistic of 0.789. Their calibration differed. Gemini 4 Neon matched best, with O/E ratios of 0.99, 0.99 and 1.00 across the three outcomes. GPT-6.2 Astra's calibration slopes fell to 0.92, 0.84 and 0.78, meaning it spread risks further apart than GPT-6 Astra did. Two models can rank patients equally well and still disagree on the size of the probabilities.

## 3. "Worth 1,912 Patients" Is an Estimate Interpolated From the IST Learning Curve

The paper converts GPT-6 Astra's prior knowledge into a patient count. From the training set, the researchers drew 200 random samples at each size from 25 to 6,400 patients, fit a linear model to each, and plotted the median C-statistic against sample size. The point where that curve reaches 0.788, located on a log scale, is 1,912 patients (95% interval 1,102 to 5,925). Nobody built a model on 1,912 patients and measured it; the number fills the gap between points on the curve. In a post hoc analysis using a spline model, the figure dropped to 1,290 (790 to 2,404).

*▲ Pebblous original diagram — linear-model learning curve and where GPT-6 Astra's formula lands (reconstructed from the paper's results)*

The conversion depends on the outcome. For six-month death, a rarer outcome, the linear model fell short of GPT-6 Astra's formula even with all 11,707 training patients. The 1,912 figure applies only to the primary outcome, death or dependency at six months.

### 3.1. Adding 25 Patients Made the Formula Worse

The researchers also tried adjusting the coefficients of GPT-6 Astra's formula with a small amount of patient data. At 25 patients, the blended models scored C-statistics of 0.747 to 0.779, below the AI formula alone (0.788). With very little data, the adjustment cost performance.

Keeping the ranking and fitting only the baseline risk to the local population, on the other hand, worked with few patients. Re-estimating just the intercept on 100 validation patients brought the primary outcome's O/E ratio to 1.00 (0.89 to 1.15). For 14-day death, a rare outcome, 100 patients were not enough, and the O/E interval was wide at 0.61 to 2.22.

The authors propose this sequence of writing the formula first, freezing it and then validating it as a cheap, transparent starting point for hospitals or specialties short on patient records. Combined with the intercept adjustment above, the ranking of risk comes from the formula and only the baseline risk is tuned to around 100 of the hospital's own patients.

## 4. GPT-6 Astra's Assumed Outcome Rates Match Published IST Figures, a Favorable Condition the Authors Acknowledge

The researchers checked whether GPT-6 Astra had memorized and copied an existing formula. In five runs that asked it directly for the coefficients of existing models fit to IST data, GPT-6 Astra said each time that it did not remember them. The correlation of predictions between GPT-6 Astra's formula and the trial investigators' model (0.967) was also no higher than its correlation with the data model (0.969). The authors conclude they found no trace of any particular formula being reproduced.

GPT-6 Astra did recognize the trial, though. Although the prompt never named it, the model volunteered phrases like "an IST-like cohort" in 6 of 41 runs of the main prompt and in 1 of 42 runs of a reworded prompt. The outcome rates it assumed while writing the formula were 0.63 for death or dependency, 0.22 for six-month death and 0.09 for 14-day death, almost the same as the values published in IST papers. The IST data has been public since 2011 and analyzed in a large number of papers.

The authors list this as a limitation. Knowing the outcome rates correctly is a favorable validation condition for a prediction formula, they write, and the same procedure should be retested on data that has never been published. These results come from a trial whose data has been public for 15 years. Whether the same performance holds on private hospital data, or for rare diseases with little published research, has not yet been measured.

## 5. Why Pebblous Is Watching

A formula written without patient records coming close to a model built on more than 10,000 patients raises the question of what collecting and cleaning data is worth. Yet one of the ingredients behind this result was the outcome rates printed in public papers. The model never saw the patient records, but numbers other researchers had produced from those same patients were already inside it.

Pebblous sees two things in this study. The first is the validation procedure. Committing the formula before the outcomes and scoring it once, and separately counting whether the model recognized the trial, follow the same principles as the pre-registration, blind scoring and contamination checks used in data quality benchmarks. Pebblous followed the same order when it [scored GPT-6.3 Astra on a data quality management benchmark](/blog/aads-dq-bench-gpt-6-3-astra/en/). The second is the open question. Whether to trust the cost of collecting 1,900 patients or an LLM's prior knowledge can only be settled by testing whether the same performance holds on never-published data, on rare diseases and after model versions change. The paper itself already shows that calibration shifts when the version changes, as it did with GPT-6.2 Astra.

> [!callout]
> An earlier post on GPT-6 Astra is [GPT-6 Astra Does Less When the Task Is Called Safety Research](/blog/gpt-6-astra-covert-underperformance/en/). On the relationship between medical data and AI models, see [how medical AI remembers patients](/blog/medical-ai-membership-inference-privacy/en/) and [how synthetic medical data gives up original records](/report/synthetic-medical-data-reidentification/en/).

## References

- 1.Liu, Z., & Yang, X. (2026). "[Clinical prediction models written by a large language model without patient data: a frozen evaluation in the International Stroke Trial](https://arxiv.org/abs/2612.42073)." arXiv:2612.42073.
- 2.Science Underway. (2026). "[GPT-6 Astra writes stroke risk models without data, nearly matching trained ones](https://scienceunderway.com/articles/gpt-6-astra-writes-stroke-risk-models-without-data-nearly-matching-trained-ones)." Preprint explainer.

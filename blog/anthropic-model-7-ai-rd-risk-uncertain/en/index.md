---
title: Anthropic Delays Training Its Next AI Model, Saying It Can No Longer Call the Risk Low
subtitle: Its revised Model 7 risk report raises the risk of AI automating AI research from low to uncertain and puts in-house AI progress at 2.17 times its old pace
date: 2026-12-12
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Anthropic Delays Training Its Next AI Model, Saying It Can No Longer Call the Risk Low

_Its revised Model 7 risk report raises the risk of AI automating AI research from low to uncertain and puts in-house AI progress at 2.17 times its old pace_

## Executive Summary

> [!callout]
> Anthropic has concluded that its internal model, Model 7, crossed the "AI R&D automation" threshold in its own safety policy, and it has raised the rating for that risk from "low" to "uncertain." The change comes in the "AI R&D Risk Update," published on December 10 as a revision of Anthropic's August risk report. Model 7 is Anthropic's current best model and has not been released outside the company. Anthropic has pushed back the pretraining of its next large model by at least six weeks and is trialing a rule that makes new models wait 14 days before they are used for AI research.

> The main evidence is a rate of capability progress that Anthropic calculated with AECI, its own composite benchmark index. Anthropic estimates that the slope became 2.17 times steeper around October 2025 (95% confidence interval 1.74x to 2.67x). The nonprofit evaluator METR, working inside Anthropic for more than 11 weeks, arrived at 1.9x on its own.

> Some points need checking. According to the report's appendix, while some 600 errors in the underlying benchmark scores were being fixed, the estimate moved from 2.02x down to 1.57x before settling at 2.17x, and it is 1.78x if 15 computer-use scores from early models are left in. METR says Anthropic removed most of the evidence METR found most informative from the public version. Two days earlier, on December 8, Microsoft asked Congress to pass a law in the first half of 2027 under which the government would evaluate frontier models before release.

## Anthropic Raises Two Ratings From Its August Risk Report

On December 10, Anthropic said on its [official blog](https://www.anthropic.com/news/risk-report-updates) that it had revised two items in its August risk report. The risk that models act against their developers' intentions (alignment risk) went from "very low" to "low." Anthropic wrote that this adjustment is precautionary and not based on any internal incident or specific observation. The second item is the catastrophic risk that can arise as AI automates AI research and development. That rating moved from "low" to "uncertain."

The blog describes Model 7 as its current best model and says it is substantially more capable than the models covered in the August report. The accompanying [AI R&D Risk Update](https://www.anthropic.com/dec-2026-aird-risk-update) puts security first among its reasons. "It is very hard to have much assurance that any frontier model developer could stop highly sophisticated threat actors from stealing model weights or other key assets," the report says, and it has also become harder to speak confidently about the limits of the best models. The report says the risks can no longer be called "low," but that "medium" or "high" would be an exaggeration. "Our overall posture is one of uncertainty."

## Anthropic's RSP Sets a 2x Threshold, Declared Crossed Before Model 7 Finished Training

The yardstick is Anthropic's own safety policy, the Responsible Scaling Policy (RSP). The RSP defines two ways the "AI R&D automation" threshold can be met. One is when models can fully substitute for the company's entire research staff at competitive cost. The other is "dramatic acceleration" in the pace of AI progress. The second case is defined as aggregate capability progress running at more than double both the expected rate and the fastest rate seen without significant AI help, where the increase is plausibly due to research automation. The report states that the threshold applies when both ratios are 2x or more.

The RSP wording is "observe or expect." Following that wording, Anthropic declared the threshold crossed before Model 7 had finished training. Its best estimate at the time was already close to 2x, and it expected Model 7 to push the pace higher. The report notes that the evidence in this section is less an evaluation of Model 7 itself than the company-wide trend in capability progress. It adds that "making a determination around this threshold is a complex judgment call," and that naming a slightly earlier or later model as the first to cross could also have been reasonable.

Anthropic had already written that this threshold was close in the amended listing filing it submitted to the US Securities and Exchange Commission on November 2 ([related post](/blog/anthropic-s1a-rsi-threshold-measurement-gap/en/)). The new report is the first document in which Anthropic formally rules that the threshold has been crossed.

## Anthropic's AECI Puts the Speed-Up at 2.17x, After Dipping to 1.57x During Data Cleanup

The metric behind the estimate is AECI (Anthropic Epoch Capabilities Index). Epoch AI's ECI combines results from many benchmarks into a single number per model. Anthropic built its own version that adds internal benchmark results, and the report notes that for this reason it cannot be compared directly with Epoch's public leaderboard. Anthropic's central estimate is that the AECI slope rose 2.17-fold, with a break around October 2025. The yearly gain went from about 15 points to about 33.

---
title: SWE-bench Pro
subtitle: Verification company Fidian re-graded 20 AI agent benchmarks, and only five cleared all three of its bars
date: 2026-12-26
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# SWE-bench Pro

_Verification company Fidian re-graded 20 AI agent benchmarks, and only five cleared all three of its bars_

## Executive Summary

> [!callout]
> The official graders of AI agent benchmarks reject 31% of solutions that are actually correct, according to an audit posted to arXiv on December 23. Researchers at Fidian, a company that builds agent verification products, re-graded the official scoring of 20 benchmarks against an oracle that combines agentic verification with human review. One in five solutions the official graders passed was in fact wrong. Only five benchmarks cleared all three of the paper's bars, which cover two kinds of grading accuracy and how well rankings are preserved. The widely used SWE-bench Pro and Terminal-Bench 4.1 were not among them.

> The paper spends the most space on SWE-bench Pro. Under official grading, all 12 core models score above 90%, which looks like a tie no one can break. But the official grader's false passes cluster on weaker models, and of the 43 model differences that are statistically significant under the oracle, 37 vanish from the official scores. Picking answers from many attempts exposes a different error. When the official grader chose the best of 32 attempts by DeepSeek V4.1 Flash on DeepSWE 1.1, the official pass rate jumped from 68% to 97%, while the true solve rate moved only from 12% to 15%. The authors call this gap the "Goodhart mirage."

> The authors report that even after tests were patched by hand, between half and two-thirds of the existing disagreements on the patched tasks remained. The oracle's roughly 94% accuracy is the authors' own estimate, and cases where the official grader and the oracle are wrong in the same direction fall outside the audit. Fidian sells verifiers that grade outputs inside the task environment, and that kind of verifier is also the fix the paper recommends. Pebblous reads the audit as a data quality problem, the accuracy of ground-truth labels, carried over onto leaderboards. Practitioners who pick models from leaderboards now have grounds to ask how much grader error a first-place score has survived.

## 1. Fidian's Audit Re-Grades About 50,000 Rollouts Across 20 Agent Benchmarks

Seven Fidian researchers posted "The Goodhart mirage: how frontier benchmarks distort rankings and inflate optimization gains" (arXiv:2612.39507) on December 23. It is a v1 preprint that has not been peer reviewed, and its cover page calls it a technical report. The audit covers 20 agent benchmarks spanning coding, terminal work, science, law and office documents, plus 17 frontier models. The 17 are 12 core models and five generations of GPT models that were run only on DeepSWE 1.1 and Harvey LAB.

The paper does not grade every task in the 20 benchmarks. From 9,133 original tasks, it drew a stratified sample of up to about 100 per benchmark, for 1,818 tasks in all. Of roughly 50,000 rollouts (a rollout is the full record of an agent working one task from start to finish), 29,877 form the core matrix in which 12 models can be compared across all 20 benchmarks. The remaining 20,000 or so come from holdout experiments and from Best-of-n runs, where a model gets several attempts at the same task.

Run conditions were standardized too. According to the paper, every model ran with reasoning effort set to high (xhigh only for GPT-6.3 Astra on Harvey LAB), inside each vendor's own agent harness (the program that wraps a model and lets it use tools), with no per-benchmark prompt tuning. Wherever a benchmark grades with an LLM judge, the authors swapped in a single judge, Claude Sonnet 5.5. In their limitations section they note that the resulting rankings are therefore rankings of model-plus-harness pairs, not of models alone.

### 1.1. How the Oracle Works

The oracle the authors set against the official graders works in two stages. First, an agentic verification workflow inspects the workspace, the execution trace and the official grading script inside a recorded sandbox, and issues a verdict. Where that verdict disagrees with the official grader, Fidian engineers review the case. The paper estimates accuracy by splitting rollouts into three strata: the 71% where official and oracle agree, the 23% of high-confidence disagreements (human review accuracy about 90%) and the 6% of low-confidence disagreements (about 74%). Combining them gives a population-level accuracy of about 94%. Humans looked directly at a few hundred calibration cases and a few hundred of the hardest cases.

### 1.2. Precision, Recall and Rank Fidelity

The paper scores each grader on three metrics. Precision is the share of solutions the official grader passed that the oracle also judges correct. Recall is the share of oracle-correct solutions that the official grader passed. Rank fidelity takes only the model pairs the oracle can tell apart with statistical confidence and measures how well the official grader keeps their order. A value of 1 means every such order is kept; zero or below is no better than chance.

Weighting all 20 benchmarks equally, average precision is 79.8% and average recall is 68.7%. The abstract's "rejects 31% of correct solutions" comes from recall, and "20% of passes are wrong" comes from precision. The first is a share of truly correct solutions and the second a share of official passes, so the two cannot be added. The caption of the paper's Figure 1 puts it this way: about 3 in 10 correct solutions fail, and about 1 in 5 passing verdicts goes to a broken solution.

Pebblous sees the paper as adding the grader to the usual list of conditions behind a performance claim: task, time budget and tools. Hold those three fixed and change the grader, and the same rollouts get different scores and a different ranking.

## 2. Five Benchmarks Clear All Three Bars, Including SWE-bench Verified and Terminal-Bench-fn

The paper's passing bars are precision of at least 80%, recall of at least 80% and rank fidelity of at least 0.50. Five benchmarks clear all three: Terminal-Bench Science v0.1, HLE-Diamond, SWE-bench Verified, Terminal-Bench-fn and LAB-Bench2. Taken one bar at a time, 14 benchmarks clear precision, 9 clear recall and 11 clear rank fidelity. Seven clear both precision and recall, and two of those fall short on rank fidelity.

Terminal-Bench results split by version. Terminal-Bench 4.1, the latest release from its maintainers in November, scores high on precision (89.6%) and rank fidelity (0.89) but fails on recall at 70.7%. Its errors run toward rejecting correct solutions. Two relatives, Terminal-Bench Science v0.1 and Terminal-Bench-fn, clear all three bars. According to the paper's benchmark list, Terminal-Bench-fn is a version Fidian built by making Terminal-Bench 2.0 tasks functional. SWE-bench Pro posts high precision (85.1%) and recall (97.3%) yet fails because its rank fidelity is 0.29.

The table below gathers the five that pass and the five failures discussed in this report. The full table, including the other ten, is in Appendix A of the paper.

| Benchmark | Precision (%) | Recall (%) | Rank fidelity | Three bars |
| --- | --- | --- | --- | --- |
| Terminal-Bench Science v0.1 | 91.0 | 88.3 | 0.98 | Pass |
| HLE-Diamond | 88.0 | 92.9 | 0.95 | Pass |
| SWE-bench Verified | 88.7 | 93.6 | 0.89 | Pass |
| Terminal-Bench-fn | 87.4 | 90.6 | 0.77 | Pass |
| LAB-Bench2 | 88.7 | 87.1 | 0.74 | Pass |
| Terminal-Bench 4.1 | 89.6 | 70.7 | 0.89 | Fail (recall) |
| DeepSWE 1.1 | 53.5 | 85.1 | 0.54 | Fail (precision) |
| SWE-bench Pro | 85.1 | 97.3 | 0.29 | Fail (rank) |
| LiveCodeBench | 98.2 | 89.7 | −0.03 | Fail (rank) |
| Harvey LAB | 39.5 | 29.5 | −0.31 | Fail (all three) |

Source: arXiv:2612.39507, Appendix A, Table 4. Precision and recall are the official grader's values measured against the oracle; rank fidelity counts only statistically distinguishable model pairs (1 = order preserved, 0 or below = no better than chance). The three bars are precision and recall of at least 80% and rank fidelity of at least 0.50. All 20 benchmarks are listed in Appendix A of the paper.

The paper sorts grading errors into seven types. Four reject correct solutions (hidden method requirements, hidden format requirements, wrong reference answers or contradictory specs, and broken harnesses), and three pass incorrect ones (unchecked specs, weak unit tests and missing integration tests). The leading cause in 15 of the 20 benchmarks is the hidden method requirement, where a test demands a particular implementation that the task description never mentions.

SWE-bench Verified passing here answers a different question from the one behind OpenAI's decision to retire it. OpenAI cited flawed tasks and reference answers along with training-data contamination, whereas this paper measures how closely rollout grading on sampled tasks matches the oracle. Appendix E of the same paper reports real bugs in 21 of 198 human-written reference patches from SWE-bench Verified and SWE-bench Pro.

## 3. On LiveCodeBench and Harvey LAB, Rankings Drift Apart From Grading Accuracy

The paper's central claim is that average error rates do not decide leaderboard order. The authors give an identity: a model's official score equals its true score multiplied by a factor of recall divided by precision. If that factor is the same for every model, all scores rise or fall together and the order holds. If the factor differs from model to model, the order scrambles even when precision is nearly perfect.

LiveCodeBench is the second case. It has the highest precision of the 20, at 98.2%, yet its rank fidelity is −0.03. According to the paper, its grading harness uses a fake object in place of standard input (sys.stdin), so solutions that read input through `sys.stdin.buffer` are marked as errors. As a result GPT-6.2 Astra, which is 100% correct under the oracle, drops to 12th in the official ranking. MaxxBench shows the opposite. Its precision is a low 37.3%, but the errors are spread evenly across models, and it keeps a rank fidelity of 0.71.

### 3.1. Harvey LAB Accounts for 25 Significant Rank Reversals

Harvey LAB, a benchmark of legal work, scores low on all three metrics: precision 39.5%, recall 29.5% and rank fidelity −0.31. Of the 39 statistically significant pairwise rank reversals the paper finds across all 20 benchmarks, 25 come from Harvey LAB. The oracle's top four models each fall 7 to 10 places in the official ranking. GPT-6.3 Astra, first under the oracle at 92%, receives 15% from the official grader and places 10th.

The authors checked 101 of the 105 tasks where the official grader and the oracle disagreed directly against federal and state statutes, regulations and SEC filings. Of the false passes, 86% came from flaws in the benchmark's own rubrics or materials, as did 76% of the false failures; harnesses or LLM judges accounted for 3 to 5%. The paper also quotes Harvey's own account when it announced LAB 2.0, which listed a long run of defects in the public LAB 1.0 tasks, from "material factual conflicts" to rubric items with no factual basis in the source materials, and said rubric noise "made close rankings unstable."

### 3.2. Same Tasks, Different Acceptance Rates

The paper also tests whether official graders are neutral across models. On 1,184 tasks that both GPT-6.2 Astra and Claude Fable 5.2 solved correctly, the official graders credited GPT-6.2 Astra's correct solutions 5.0 percentage points less often than Claude Fable 5.2's. The authors write that this gap does not prove benchmark gaming or any intent by a model vendor. Observational data cannot separate fitting to public-benchmark conventions from differences in coding habits, answer brevity or harness (both GPT-6.2 models ran in the codex harness). What the authors say they did establish is that, among equally correct solutions, those matching unstated harness and rubric conventions get more credit.

## 4. SWE-bench Pro Spreads 7 Points Officially and 22 Points Under the Oracle

On SWE-bench Pro, a coding agent benchmark, all 12 core models score above 90% under official grading. According to the paper, scores bunch between 91% and 97.5%, and 11 of the 12 sit inside a 4-point band from 94% to 97.5%. The gap between first and last is about 7 points, which looks like the familiar picture of a "saturated" test. Re-grading the same rollouts with the oracle spreads the scores from 72.5% to 94%, a 22-point range. The models fall into a top tier around 94%, a middle tier at 85 to 90% and a bottom tier at 72.5 to 77%.

The figure below sets the range of the 12 models' scores under each grader side by side.

Source: Redrawn by Pebblous from figures in arXiv:2612.39507, §3.4 and Figure 12. Bars show only the lowest-to-highest score range of the 12 core models; individual model scores are not plotted.

Under the oracle, 43 of 66 model pairs are statistically distinguishable. The official grader erases 37 of those differences. The paper traces this to weaker models producing more broken patches, which exposes them to more false passes. Qwen4 Max, first under official grading at 97.5%, receives 76.5% from the oracle and ranks 8th. GPT-6.2 Astra scores 94.0% under both graders, yet ranks 10th officially and 1st under the oracle.

The authors' first recommendation reads: "Do not retire seemingly saturated tasks or benchmarks without validating verifier Precision." The same compression appears on SWE-bench Verified, where the oracle's 28-point spread shrinks to 16 points under official grading. SWE-bench Verified still clears all three bars.

Behind that recommendation lies the way saturation gets called. The paper notes that a benchmark is commonly declared "saturated" once the top model passes 90%, and argues that apparent saturation can be the product of a weak grader accepting broken solutions. Graders can also produce the opposite illusion. According to the paper, SciCode's top score is 98% under the oracle but 58% under official grading, and Agents' Last Exam's is 89% against 39%. Low-recall graders make tests on which models actually score high look as if they remain mostly unsolved.

### 4.1. GPT-6.2 Astra and Sol Drop Off the Cost-Performance Frontier

The paper reports that official grading also reshapes the cost-performance Pareto frontier (the line connecting models that give the best performance at a given cost), drawn from the 20-benchmark average. Official grading cuts GPT-6.2 Astra's and GPT-6.2 Sol's scores by an average of 24.6 and 22.0 points and lifts DeepSeek V4.1 Flash by about 6 points. As a result, the two most accurate models under the oracle fall off the official frontier. Effective cost per solved task inflates from $3.01 to $4.38 for GPT-6.2 Astra (45%) and from $0.93 to $1.32 for GPT-6.2 Sol (42%).

The authors write that a team choosing models from the official frontier would believe Claude Fable 5.2 beats GPT-6.2 Astra and would pay more than three times as much per rollout. Under the oracle, GPT-6.2 Astra leads by 10 points at less than a third of the cost. The comparison rests on the 20-benchmark average of 12 core models, each run in its own harness.

## 5. The Goodhart Mirage on DeepSWE 1.1: A 97% Official Pass Rate for a 15% True Solve Rate

Best-of-n gives a model n attempts at the same task and keeps one answer that passes the grader. It is a standard way to spend more compute at test time for a higher score, and reinforcement learning likewise uses the grader's verdict as its reward. The paper reports that here a different error from the ranking problem takes over: false passes.

On DeepSWE 1.1, raising DeepSeek V4.1 Flash's attempts from 1 to 32 lifts the official pass rate from 68% to 97%. Re-checking the answers the official grader picked against the oracle shows the solve rate rising only from 12% to 15%. In the same figure, Harvey LAB's official pass rate climbs as high as 52% while the oracle solve rate moves from 1% to 2%. The 32-attempt runs covered only two models, DeepSeek V4.1 Flash and Kimi K3.1 Pro. The authors named the gap the "Goodhart mirage" after Goodhart's law, the observation that a measure that becomes a target stops being a good measure.

The figure below connects only the two endpoints given in the abstract.

Source: Redrawn by Pebblous from the start and end values in the abstract and Figure 15 of arXiv:2612.39507. The straight line between the two points does not represent values at intermediate attempt counts. The true solve rate is the oracle's re-judgment of the answers the official grader selected.

### 5.1. Correct Answers the Models Found and the Grader Missed

The same pattern shows up in a five-attempt experiment pooled across five models. On DeepSWE 1.1, letting the official grader choose lifts the oracle solve rate from 36.7% to 40.5%, a gain of 3.8 points. Yet in 62.9% of cases at least one of the five attempts was correct. The paper calculates that the official grader failed to pick 22.4 points' worth of correct answers the models had already found. On Terminal-Bench 4.1, where precision is 89.6%, the same procedure keeps a real gain of 8.8 points (from 59.4% to 68.2%), and the missed share is 10.1 points.

In their theory section, the authors show that as attempts increase, the true solve rate of the answers the official grader picks converges to that task's precision. No number of attempts gets past the grader's precision. The two benchmarks above point the same way: DeepSWE 1.1, at 53.5% precision, gains 3.8 points from Best-of-5, and Terminal-Bench 4.1, at 89.6%, gains 8.8. The authors did not run reinforcement learning themselves. Instead they argue that in policy-gradient reinforcement learning, a constant correction added to the reward cancels out when the baseline is subtracted, so statistical correction cannot repair a contaminated reward.

## 6. Patching Terminal-Bench 4.1 and DeepSWE 1.1 Tests Leaves Over Half the Disagreements

The authors also tested whether fixing tests by hand closes the gap. They wrote and froze deterministic test patches for 84 tasks, 27 from Terminal-Bench 4.1 and 57 from DeepSWE 1.1, then applied them to fresh rollouts from the same five models. Harvey LAB, which grades with legal rubrics, was left out of this experiment.

On the fresh rollouts, Terminal-Bench 4.1 resolved 50.2% of the existing disagreements on patched tasks and kept 49.8%, with new regressions at 8.0%. DeepSWE 1.1 resolved 34.2% and kept 65.8%, with new regressions at 16.4%. The net reduction in errors was 77 on Terminal-Bench 4.1 and 110 on DeepSWE 1.1. The abstract's "half to two-thirds remain" comes from these two figures, and its denominator is the existing disagreements on the 84 patched tasks. Errors on unpatched tasks are untouched.

The patches also changed the character of grading. On Terminal-Bench 4.1, recall rose from 71% to 80%, but precision fell from 91% to 87% as looser tests accepted new false passes. According to the paper, after patching, the average pass rate of the 12 models on Terminal-Bench 4.1 rose from 44% to 54%, and GPT-6.2 Sol climbed from 6th to 2nd officially, matching its oracle rank. On fresh rollouts, the official pass rate rose 15.6 points on Terminal-Bench 4.1 and fell 8.1 points on DeepSWE 1.1. With Best-of-5 selection after patching, the gain in oracle solve rate was under 1 point.

On this evidence the authors conclude that static test repair alone cannot close the verification gap. In their discussion section they explain that fixing fixed assertions still leaves the approach of hard-coding a handful of anticipated outputs. According to the authors, closing the mismatch between task description and grading needs a verifier that judges, case by case, whether the prompt was actually followed.

### 6.1. Sample Re-Grading Repairs Leaderboards Only

The authors tested statistical correction as well. With Shrinkage PPI++, which re-grades a subset of rollouts with the oracle and uses the result to correct the official scores for the rest, re-grading just 5% of rollouts lifts Harvey LAB's rank fidelity from −0.31 to +0.61, and re-grading 20% lifts it to +0.87. DeepSWE 1.1 goes from +0.54 to +0.87 at 20%. The authors note that the correction only fixes each model's average score, so it cannot fix selection errors in Best-of-n and reinforcement learning, which have to pick individual rollouts.

## 7. The Basis for the 94% Oracle and Fidian's Verifier Business

The audit's findings assume the oracle is right. The paper's oracle accuracy of about 94% is the authors' estimate, combining the accuracy of three strata. In their limitations section, the authors write that because human review concentrated on disagreements, cases where the official grader and the oracle err in the same direction go undetected unless agreeing rollouts are sampled at random for review. Other conditions travel with the results: only up to about 100 tasks per benchmark were sampled, rankings reflect each model in its own harness at high reasoning effort, and the LLM judge was standardized on Claude Sonnet 5.5.

All seven authors work at Fidian. On its website, Fidian presents a platform that checks agent decisions against specifications and Collina, a verifier that grades agent outputs inside the task environment without an official grader. Co-founder and CEO Ahmad Beirami previously worked on alignment and reasoning for Gemini at Google DeepMind. The adaptive, agentic verifier the paper's conclusion recommends is implemented in the company's companion work, "Benchmarking the Benchmarks." The tech outlet i10x, covering the paper, also pointed out that every author is affiliated with Fidian.

### 7.1. Terminal-Bench 4.1 Maintainers Published Their Own Re-Grade

In a November 9 announcement, the Terminal-Bench maintainers said version 4.1 is not a new task set but a re-grade of 4.0 with a strengthened verifier. Of 11,550 runs, from 35 agents on 330 tasks, 162 changed score. After manual review, the maintainers classified 134 of them as intended effects of the verifier change (corrections of 89 false failures and 45 false passes) and 28 as measurement variance between verifier runs, and reported that every score stayed within its earlier 95% confidence interval.

Those numbers and the paper's 70.7% recall for Terminal-Bench 4.1 come from different comparisons. The maintainers compared the old verifier with the new one; the paper compared the new verifier with an external oracle. As of December 25, Pebblous had found no official response to the paper from Scale AI, Harvey or the Terminal-Bench maintainers.

## 8. Why Pebblous Is Watching

What Fidian's oracle does is relabel the ground truth that official tests and rubrics assigned, using more accurate labels. Structurally, it is the diagnosis Pebblous DataClinic runs to find label errors and omissions in training datasets, applied to evaluation data. The international standard ISO/IEC 5259-2 places labeling accuracy under the accuracy characteristic of its data quality measures. Pebblous reads the paper's 80% precision and 69% recall as evidence that if no one measures the label accuracy of evaluation data, the rankings built on it go unverified as well.

The familiar data quality path runs from training data to the model. This paper shows two more. On the path from evaluation data to rankings and model selection, what mattered was whether errors were spread evenly across models. On the path from evaluation data through Best-of-n and reinforcement learning rewards back into the model, what mattered was the volume of false passes. The first mirrors a data quality principle: look at how errors are distributed across subgroups, not only at overall accuracy. Northcutt et al. (2021) estimated label errors in 10 widely used test sets at an average of at least 3.3% and reported that those errors destabilize model rankings. Classification labels and agent grading are different kinds of tasks, so the two numbers cannot be compared directly.

For customers choosing models from leaderboards, Pebblous recommends three questions first. Has the benchmark's grader published its precision and recall? Do the score gaps among top models fall outside the range of grading error? Has the team re-graded a few dozen of its own tasks by hand? On Scale AI's official SWE-bench Pro leaderboard, as of December 25, the gap between first place (61.50%) and third (55.00%) is 6.5 points, and each model's 95% confidence interval is ±3.1 to 3.6 points. Those intervals capture sampling variation only, not grader error. The official leaderboard comes from different models and conditions than the paper, so the paper's rank reversals cannot be carried over to it directly.

For teams running Best-of-n or reinforcement learning against in-house tests, the paper gives grounds to measure grader precision before reading a rising pass rate as rising quality. In the paper's statistical correction experiment, re-grading only 5% of rollouts lifted Harvey LAB's rank fidelity from −0.31 to +0.61. Pebblous sees bringing evaluation sets and grading rubrics within the scope of data quality diagnosis as the area this paper points to. Fidian, the authors' company, also sells verifiers in that same area.

### 8.1. Related Reading

- [Epoch AI Flags Three of Four AI Agent Benchmarks as Flawed](/report/epoch-ai-agent-benchmark-reviews/en/): an earlier entry in strand AG-2 (methodology and performance measurement) of the AI Agent series. Third-party reviews found grader and harness defects in three agent benchmarks, including Agents' Last Exam.
- [TinkerBench Finds the Best AI Fine-Tuning Agents Spend More Time on Data](/blog/tinkerbench-agent-fine-tuning-benchmark/en/): the previous entry in the same strand.
- [EarthDataBench Finds 15% of AI Agents' Earth Science Data Reaches Expert Quality](/blog/earthdatabench-agent-science-data-benchmark/en/): another entry in the same strand.
- [OpenAI Retired Its Own Coding Benchmark, SWE-bench Verified](/blog/swe-bench-verified-retired/en/): on SWE-bench Verified's retirement over flawed tasks and reference answers and training-data contamination.
- [LegalBench's Grader Deletes the Decimal Point in Tax Answers](/blog/legalbench-sara-grader-decimal-bug/en/): a case where a single grader bug failed correct answers.

More entries in the [AI Agent series](/series/ai-agent/en/) are collected on the series hub.

## References

### The Paper and the Authors' Company

- 1.Fidian Team (Beirami, A., Cemri, M., Chen, H., Lin, I.-J., Parandeh, A., Pourabolghasem, R., Watts, M.) (2026). "The Goodhart mirage: how frontier benchmarks distort rankings and inflate optimization gains." arXiv:2612.39507v1 (December 23, 2026). [arxiv.org/abs/2612.39507](https://arxiv.org/abs/2612.39507)
- 2.Fidian (2026). "Benchmarking the benchmarks." [fidian.ai/blog/benchmarking-the-benchmarks](https://fidian.ai/blog/benchmarking-the-benchmarks/)
- 3.Fidian (2026). "The Goodhart mirage" research page. [fidian.ai/research/the-goodhart-mirage](https://fidian.ai/research/the-goodhart-mirage/)
- 4.Fidian. Company website (accessed December 25, 2026). [fidian.ai](https://fidian.ai)

### Benchmark Maintainers and Coverage

- 5.Terminal-Bench (2026). "Terminal-Bench 4.1" announcement. [tbench.ai/news/terminal-bench-4-1](https://www.tbench.ai/news/terminal-bench-4-1)
- 6.Scale AI. "SWE-Bench Pro" official leaderboard (accessed December 25, 2026). [labs.scale.com/leaderboard/swe_bench_pro](https://labs.scale.com/leaderboard/swe_bench_pro)
- 7.i10x (2026). "AI agent benchmarks reject 31% of valid solutions, audit finds." [i10x.ai/news/ai-agent-benchmarks-verifier-errors-goodhart-mirage-study](https://i10x.ai/news/ai-agent-benchmarks-verifier-errors-goodhart-mirage-study)

### Prior Research and Standards

- 8.Northcutt, C. G., Athalye, A., Mueller, J. (2021). "Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks." NeurIPS 2021 Datasets and Benchmarks Track. [arxiv.org/abs/2103.14749](https://arxiv.org/abs/2103.14749)
- 9.Angelopoulos, A. N., Duchi, J. C., Zrnic, T. (2023). "PPI++: Efficient Prediction-Powered Inference." [arxiv.org/abs/2311.01453](https://arxiv.org/abs/2311.01453)
- 10.ISO/IEC 5259-2:2024. Artificial intelligence — Data quality for analytics and machine learning (ML) — Part 2: Data quality measures. [iso.org/standard/81860.html](https://www.iso.org/standard/81860.html)

### Earlier Pebblous Articles

- 11.[Epoch AI Flags Three of Four AI Agent Benchmarks as Flawed](/report/epoch-ai-agent-benchmark-reviews/en/) (December 15, 2026).
- 12.[OpenAI Retired Its Own Coding Benchmark, SWE-bench Verified](/blog/swe-bench-verified-retired/en/) (August 5, 2026).

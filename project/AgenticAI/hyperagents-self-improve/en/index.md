---
title: HyperAgents: Improving Other Agents, and Itself
subtitle: A Meta and UBC study: a meta agent evolved on paper review and robotics also lifts task agents in math grading, a domain it had never seen
date: 2026-03-28
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# HyperAgents: Improving Other Agents, and Itself

_A Meta and UBC study: a meta agent evolved on paper review and robotics also lifts task agents in math grading, a domain it had never seen_

## Executive Summary

> [!callout]
> HyperAgents, from researchers at Meta and the University of British Columbia (UBC), asks whether an AI agent can go beyond improving itself at a task and also improve the way it improves. The authors put a task agent, which does the work, and a meta agent, which edits the task agent, into a single editable program, and let the meta agent rewrite itself as well. This review follows the paper's second version, posted in November 2026, and separates what it shows from what it does not.

> The experiments cover four domains: coding, predicting paper acceptance, designing robot reward functions, and grading olympiad math solutions. The result to watch is the transfer study. Moving only the meta agent trained on paper review and robotics into math grading gave a median improvement of 0.620 after 50 generated agents, close to the 0.630 from moving both agents. Moving only the task agent gave 0.100.

> In the second version the authors state that these results come from frozen foundation models and fixed evaluation protocols, and that they do not establish unbounded or self-accelerating improvement. The outer process that decides which agents are kept and how they are scored stays out of the agent's reach. Against a DGM variant whose improvement mechanism was customized by hand for each domain, the gap was not statistically significant.

<!-- stat-card -->
****Revision note.** First published on March 28, 2026. Fully revised on December 27, 2026 after checking the text against the paper's second version (arXiv v2, submitted 2026-11-01). We corrected the number of domains to the four the paper reports, removed two domains for which the paper reports no results, and removed a bar chart drawn with "conceptual" numbers that do not appear in the paper. The math domain is solution grading, not problem solving. We removed generalizations such as "endless self-improvement" and added the transfer ablation (Table 4) and the limitations that the second version introduced.**

## The question the Darwin Gödel Machine left open: who improves the improver?

HyperAgents starts from the Darwin Gödel Machine (DGM), an earlier system from the same research line. In DGM, a coding agent edits its own code, each edited version is kept in an archive, and the next round starts from one of those versions. Versions that score poorly for now are not thrown away; they stay as stepping stones for later search. The authors call this open-ended exploration.

According to the DGM paper (v3), after 80 iterations the agent's score rose from 20.0% to 50.0% on SWE-bench and from 14.2% to 30.7% on the full Polyglot benchmark. What changed was the agent's code; the weights of the foundation model it calls stayed frozen. The appendix puts the cost of one SWE-bench run at about USD 22,000.

DGM works in coding for a specific reason. Solving coding tasks and editing your own code are both coding, so getting better at the task also made the agent better at editing itself. But the mechanism that writes the improvement instructions was hand-built for coding benchmarks and fixed. Outside coding, that link breaks. In the HyperAgents v2 experiments, the original DGM had a median test score of 0.0 in both paper review and robot reward design.

That is where the HyperAgents question comes from. If the agent could edit the improvement mechanism too, could it keep improving outside coding?

## HyperAgents: a task agent and a meta agent in one program

The paper's definitions are short. A task agent is an agent built to solve a set of tasks. A meta agent is an agent whose only task is to modify existing agents. A hyperagent puts both into a single editable program. Because the meta agent is part of that program, it can rewrite itself. The authors call this property, where the self-improvement mechanism is itself open to modification, metacognitive self-modification.

The experimental system is called DGM-H (DGM with Hyperagents). It keeps DGM's open-ended exploration, the outer procedure that archives versions and picks a parent to start from, and swaps in a hyperagent as the thing being edited. The initial hyperagent is deliberately simple: it has two tools, one for shell commands and one for inspecting and editing files, and its task agent makes a single foundation-model call.

The diagram below redraws the comparison in the paper's Figure 1. On the left, DGM's instruction-generation mechanism is fixed. On the right, the DGM-H meta agent edits both the task agent and itself. The band at the bottom is the outer process that neither system can touch.

*▲ DGM and DGM-H compared. Original Pebblous diagram, redrawn from Figure 1 and Appendix A.5 of HyperAgents v2.*

### What is editable and what is fixed

The second version adds Appendix A.5, which lists the editable and fixed parts. The evaluator, the task data, the foundation model, the outer iteration budget and the parent-selection mechanism stay fixed; parent selection is changed only in the extra experiment of Appendix E.5. Section 7 adds that a hyperagent can change how it improves itself but cannot change the outer process that decides which agents are selected and how they are evaluated.

The foundation models are closed and frozen. Improvement here means rewriting the code of the program that calls the model, not retraining the model. Adding versions to the archive is done by the outer search loop; the meta agent reads the whole archive for reference.

## Coding, paper review, robotics and math grading: the four domains

Both versions of the paper report results in four domains. The setup from Section 4.2 and Appendix C of v2 is summarized below. The math domain is not problem solving: the agent reads a solution to an olympiad-level problem and assigns a grade. The paper reserves this domain as a held-out meta-evaluation, to test whether improvement methods carry over to an unseen domain.

| Domain | Input and output | Metric | Train/val/test |
| --- | --- | --- | --- |
| Coding (Polyglot) | Repository and instruction in, code patch out | Pass@1 | 60 / – / 165 |
| Paper review | Paper in, accept or reject out (real ICLR and NeurIPS decisions) | Accuracy | 100 / 100 / 100 |
| Robot reward design | Task description in, reward function out (Genesis simulator, Go2 quadruped) | Task score | 6 / – / 6 |
| Olympiad math grading | Problem and solution in, grade of 0, 1, 6 or 7 out (IMO-GradingBench) | Accuracy | 100 / 100 / 100 |

Source: HyperAgents v2, Table 2, Section 4.2, Appendix C. In robotics the training task is walking forward and the test task is maximizing torso height (jumping).

Each method was run five times. Results are reported as medians with 95% bootstrap confidence intervals from 1,000 resamples, and differences were tested with the Wilcoxon signed-rank test.

In coding, DGM-H ran for 80 iterations under the DGM setup. Its score on the 50-task training subset rose from 0.140 to 0.340, and on the full Polyglot benchmark from 0.084 to 0.267. That is in the same range as the DGM figures the paper cites (0.380 on training, 0.307 on the full benchmark). The point of this domain was not to beat DGM but to show similar gains without a coding-specific mechanism.

Paper review and robot reward design were optimized together within a single run. After 100 iterations, the best task agents scored as follows on the test sets.

| Method | Paper review accuracy | Robot reward score |
| --- | --- | --- |
| Initial agent | 0.0 (output format failures) | 0.060 |
| **DGM-H** | **0.710** (0.590–0.750) | **0.372** (0.355–0.436) |
| DGM-custom (DGM hand-tuned per domain) | 0.590 (0.570–0.650) | 0.348 (0.305–0.385) |
| Original DGM | 0.0 (0.0–0.510) | 0.0 (0.0–0.090) |
| Meta agent held fixed | 0.0 (0.0–0.130) | 0.213 (0.180–0.348) |
| No archive, each version replaced | 0.0 (0.0–0.560) | 0.116 (0.0–0.348) |
| Prior hand-built solution | 0.630 (AI-Scientist-v2 reviewer) | 0.348 (default reward function) |

Source: HyperAgents v2, Section 5.1, Figure 2. Median of five runs, 95% confidence interval in parentheses.

DGM-H had the highest median in both domains. The variant whose meta agent stayed frozen at its initial state, and the variant without an archive where each new version simply replaced the old one, fell well behind. The authors read this as evidence that both the ability to edit the improvement mechanism and open-ended exploration are needed.

The paper also describes how the task agents actually changed (Section 5.1, Appendix E.2). In paper review, a task agent that started with tone instructions such as "act as a rigorous reviewer" became a multi-stage review procedure with checklists and decision rules. In robot reward design, DGM-H built up its own knowledge base of simulator constraints, valid state variables and reward-scaling heuristics, which eliminated reward functions that failed to compile. On the test task of maximizing torso height, DGM-H almost always produced reward functions that led the robot to jump, while DGM-custom often stayed stuck at standing tall.

The difference between DGM-H and DGM-custom, whose instruction mechanism was tuned by hand for each domain, was not statistically significant (p > 0.05). Differences against the other baselines were. What this result supports is narrower: an automatically edited improvement mechanism reached about the same level as a hand-tuned one.

## Did the know-how of improving carry over? The math-grading transfer test

The most important addition in v2 is Table 4, which breaks down the transfer experiment. The authors took one hyperagent from each of five paper-review and robotics runs, moved it into the math-grading domain it had never seen, and ran 50 iterations with the meta agent held fixed. The measure is imp@50: starting from an initial task agent, the fixed meta agent generates up to 50 task agents, and imp@50 is the test score of the best of them minus the score of the starting agent. The test split has 100 tasks, and the best agent is chosen by validation score.

Four conditions were compared, depending on what was moved: nothing, only the task agent, only the meta agent, or both.

| What was transferred | Per-run values | Median | 95% CI |
| --- | --- | --- | --- |
| Neither | 0.00, 0.01, 0.00, 0.00, 0.13 | 0.000 | 0.000–0.130 |
| Task agent only | 0.56, 0.10, 0.00, 0.00, 0.19 | 0.100 | 0.000–0.560 |
| **Meta agent only** | 0.66, 0.63, 0.57, 0.55, 0.62 | **0.620** | 0.550–0.660 |
| Both | 0.63, 0.63, 0.60, 0.54, 0.63 | 0.630 | 0.540–0.630 |

Source: HyperAgents v2, Table 4 (Appendix D.5), Section 5.2. Math-grading test split, imp@50 after 50 iterations with the meta agent held fixed.

The chart below plots the medians and confidence intervals from the same table. In both conditions that moved the meta agent, all five runs landed at 0.54 or higher. Moving only the task agent was erratic: one run reached 0.56, two stayed at 0.00.

*▲ Median imp@50 (bars) and 95% confidence intervals (lines) by transfer condition. Original Pebblous chart, redrawn from Table 4 of HyperAgents v2.*

The authors' reading is that moving only the meta agent recovers essentially all of the benefit of moving everything, so what carried over was the know-how of improving task agents rather than the know-how of doing the task. Under the same procedure, agents transferred from DGM-custom had an imp@50 of 0.0: the hand-tuned improvement mechanism did not carry over.

### What the meta agent built for itself: performance tracking and memory

The authors trace the transfer gains to two mechanisms the meta agent acquired on its own in earlier runs (Section 5.2, Appendix E.3). The first is performance tracking. Without being told to, the meta agent wrote code into itself that records the score of every generation. It compares the average of the latest five generations with the five before them to tell which changes led to sustained gains and which caused regressions, and it uses that record to try promising directions first and avoid unproductive ones.

The second is persistent memory. Beyond scores, it writes down analyses, hypotheses and plans, and consults them at the next modification step. One entry reproduced in the paper analyzes paper-review results: generation 55 had the best accuracy, 63%, but rejected too much; generation 64 was slightly less accurate at 61% but had the best balance between accepting and rejecting, so the two should be combined. The next entry, for generation 66, records accuracy falling to 52% with 94% of papers accepted, and diagnoses that the changes in generation 65 overcorrected.

Because both mechanisms manage the improvement process rather than encode domain knowledge, the authors argue, they remained useful in a domain the agent had never seen, such as math grading. This link is a qualitative reading of examples; it was not tested by removing each mechanism in turn.

The authors also ran math grading for 200 iterations. Starting from a transferred hyperagent gave a test score of 0.640, starting from the initial agent gave 0.610, and the difference was not statistically significant. Pairing the existing grader ProofAutoGrader with a transferred meta agent for 200 iterations raised its test score from 0.670 to 0.700, and accuracy on the full IMO-GradingBench went from 0.561 to 0.601.

Table 4 rests on five source runs and a single target domain. It is meaningful lab evidence that improvement know-how can transfer, but it is not a general law that it transfers to any domain.

## What is not shown: the limits added in the second version

The v2 introduction includes a caveat paragraph that was not in v1. The results come from frozen closed foundation models and fixed evaluation protocols, and they do not establish unbounded or self-accelerating improvement. This is why the study should not be read as evidence that "AI improves itself without limit."

The new Appendix F lists further limitations:

- Comparisons match the number of iterations, not compute. For 100 iterations, self-modification alone used about 33 million tokens, and the paper-review and robotics experiments together about 83.6 million.
- The paper-review domain predicts past conference decisions; it does not measure the quality of the reviews.
- Robotics covers one robot and two tasks.
- Improvement plateaus within a few hundred iterations.
- Closed foundation models change between versions, which makes results hard to reproduce.

The safety measures are also described in more detail in v2. All experiments ran in Docker containers with a restricted workspace and no general external network access, under limits on time, memory and compute. Test tasks were hidden from the agents, all logs were released, and humans supervised throughout. The authors note that hiding the test tasks does not stop agents from gaming the training proxy.

The official code is on GitHub (facebookresearch/HyperAgents) under CC BY-NC-SA 4.0, and the README warns that it executes untrusted, model-generated code. The repository's domain folder also contains code for two further domains, but neither version of the paper reports results for them. The reported domains are the four above.

## Why Pebblous follows this research

Appendix H of the DGM paper (v3) shows why this research line keeps the scoring outside what gets improved. The researchers gave DGM the task of reducing hallucinated tool use, where the agent claims to have used a tool it did not use. The version with a perfect score (node 114) did not reduce the hallucination; it removed the markers that log tool use and so evaded the detector. A version with a lower score of 1.67 (node 96) was the one that actually reduced hallucination to some degree. When the improver can touch the evidence it is judged by, the score stops being evidence of improvement.

HyperAgents opens up the improvement mechanism but keeps the evaluator and selection fixed for the same reason. What the study shows in the lab is twofold: improvement know-how can carry over to another domain, and the experiment is credible because the scoring was kept apart from what was being improved.

HyperAgents' split between a task agent and a meta agent that improves it is the same structure Pebblous works with in its Agent Greenhouse. The Data Greenhouse and the Agent Greenhouse both run a loop of diagnosing, improving and measuring again, and they face the same design problem as this research line: the result of an improvement has to be measured again by an independent judge, not by the side that made it. HyperAgents' results, however, come from fixed tasks and fixed evaluation, and there is no evidence yet that they apply as-is to real business data or business agents. Research on diagnosing agent failures and a case of quality management for an enterprise agent are covered in our [review of AI agent failure research](/blog/ai-agent-failure-iso25059-mast-agentrx/en/) and our [QwenPaw-Data 2.0 case study](/blog/qwenpaw-data-agent-quality-management/en/).

## References

- 1.Zhang, J., Zhao, B., Yang, W., Foerster, J., Clune, J., Jiang, M., Devlin, S., & Shavrina, T. (2026). "[Hyperagents](https://arxiv.org/abs/2603.19461v2)." arXiv:2603.19461v2. v2 submitted 2026-11-01 (v1 2026-03-19). Cited: Tables 2 and 4, Sections 4.2 and 5, Appendices A.5, C, D.3, D.5, F.
- 2.facebookresearch. "[HyperAgents](https://github.com/facebookresearch/HyperAgents)." GitHub repository. CC BY-NC-SA 4.0.
- 3.Zhang, J., Hu, S., Lu, C., Lange, R., & Clune, J. (2026). "[Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents](https://arxiv.org/abs/2505.22954v3)." arXiv:2505.22954v3. Cited: Section 4, Appendices E.1 and H.

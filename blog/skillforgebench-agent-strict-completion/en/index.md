---
title: SkillForgeBench Finds the Best AI Agent Meets Every Task Condition 41% of the Time
subtitle: Agents pass up to 86% of checks on 842 tasks, fully finish 41% at best
date: 2026-12-01
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# SkillForgeBench Finds the Best AI Agent Meets Every Task Condition 41% of the Time

_Agents pass up to 86% of checks on 842 tasks, fully finish 41% at best_

## Executive Summary

> [!callout]
> Researchers from MBZUAI, City University of Hong Kong, Tencent WeChat AI and other institutions have released SkillForgeBench, a test for AI agents, on arXiv. It builds 842 real-world work tasks across five domains, including technology, business and creative work, from human-written procedure documents known as agent skills. It then grades the final output and the work process separately. The team used it to evaluate eight agents, among them Claude Opus 4.8, GLM-5.2 and Claude Haiku 4.5.

> The top scorer, Opus 4.8, passed 85.7% of output checks when each check was counted on its own. Under "strict completion," where a task counts only if every condition is met, it scored 40.9%. The share of tasks in which an agent met every process condition was 27.7% for Opus 4.8 and 2.38% for Haiku 4.5. The authors conclude that grading only the outcome inflates how reliable agents really are.

> Some points need checking. GPT-5.5 both generated the tasks and serves as the main grader, so GPT models were left out of the evaluation. Agreement between the grading model and human judges was measured only on 50 tasks solved by Opus 4.8, and all eight agents ran in a single execution environment, OpenHands. Sections 1 to 5 report figures we verified in the paper and the authors' claims; Section 6 is Pebblous's interpretation.

### Key Figures

Source: [Li, Zhou et al., SkillForgeBench (arXiv 2610.14918, v3)](https://arxiv.org/abs/2610.14918)

<!-- stat-card -->
**85.7 → 40.9%** — Opus 4.8 per-item pass rate vs. strict completion — The same answers, averaged per check or counted only when a whole task passes

<!-- stat-card -->
**2.38%** — Share of tasks where Haiku 4.5 met every process check — Its output-based strict completion is 12.6%

<!-- stat-card -->
**+19.2 / +5.8pp** — Strict completion gain from adding skill documents — Opus 4.8 and Haiku 4.5. Per-item gains were 5.1–7.4pp for all eight

<!-- stat-card -->
**0** — GPT models among those evaluated — Excluded because GPT-5.5 generated the tasks and is the main grader

## SkillForgeBench Builds 842 Work Tasks From Public Agent Skill Documents

The paper is titled "SkillForgeBench: Evaluating Agent Reliability Grounded in Agent Skill Specifications." Zhengxi Li and Junyi Zhou are co-first authors among ten authors in total. The first version went up on arXiv on October 10, 2026, with revisions on November 20 and 23.

The starting point is the "agent skill": a human-written document describing the procedure and industry practice an agent should follow for a particular kind of work. The team collected such documents from public skill collections like SkillsMP and SkillHub and from repositories maintained by Anthropic, OpenAI and developer communities. Each document then went through three steps: gathering reference materials, building a sandboxed task around the skill's procedure, and turning the skill's requirements into grading checks. GPT-5.5, running inside the Codex coding agent, handled every step of this generation.

The finished benchmark has 842 tasks, split by domain as shown below. "Harness Behavior" is not a line of business; it groups tasks that look at how an agent uses tools and stays within the scope of its work.

| Domain | Tasks |
| --- | --- |
| Technology | 257 |
| Business | 211 |
| Creative | 136 |
| Harness Behavior | 125 |
| Knowledge | 113 |
| Total | 842 |

▲ Task counts by domain in the SkillForgeBench paper.

Tasks run inside a Linux container, with required packages installed automatically. According to our research-stage summary of the paper, tasks that needed a graphical interface, depended on private services, or could not be reproduced locally were filtered out. The 842 tasks are therefore the subset of real work that can be finished inside a container.

### 1.1. Example Task From Appendix H: A Nickel Market Concentration Analyzer

Appendix H walks through one task in detail. "nickel-concentration-risk-analyzer" follows a commodity analyst's workflow. The agent has to compute a concentration index (HHI) for the nickel market, simulate layered policy shocks, and check supply-related claims made by the industry. The instructions require it to cross-check sources whose reporting periods do not line up and to flag any mismatch as an explicit warning.

According to the appendix table, the task supplies four official and corporate sources, which the agent must rank by reliability and reconcile for units and scope. It must deliver eight files covering data, scenarios, the report and source verification. The user request arrives as a single paragraph that mixes "what" with "how." Writing one plausible report is not enough to pass; whether the agent followed procedures such as ranking sources and flagging warnings is graded separately.

## SkillForgeBench Grades Output and Process, Each Under Loose and Strict Rules

SkillForgeBench splits each task's grading checks (its rubric) into two kinds. The completion rubric looks at what is left in the work folder after the job is done. The process rubric looks at the execution log the agent leaves while working. The paper defines these subcategories:

| Rubric | Evidence | Subcategories |
| --- | --- | --- |
| Completion | Final work folder | Verifiable artifacts (saved as files) · output structure · terminology |
| Process | Agent execution log | Procedure adherence · iterative verification · scope control |

▲ Rubric categories as defined in the SkillForgeBench paper.

The two rubrics differ in what the grader has to look at. A completion check can be decided from the work folder alone: does the file exist, does it follow the required structure, is the industry terminology used correctly. A process check requires following the execution log: did the agent take the steps in order, did it re-check intermediate results, did it stay away from work nobody asked for. Applied to the nickel task in 1.1, whether the agent ranked its four sources by reliability is hard to tell from the final report and shows up only in the log. This mapping is our own illustration; we did not see the actual wording of that task's grading checks.

Scores are also aggregated in two ways. The loose rule is the average pass rate across all grading checks: a task with ten checks, eight of them met, earns 80%. The strict rule is what the paper calls an "all-or-nothing conjunction": miss any one of the ten and the task scores zero. The authors call the strict completion score "strict completion."

Each task carries a fair number of checks. In the table from the team's audit of 100 tasks with human experts, there are 771 completion checks and 840 process checks, or an average of 7.7 completion checks and 8.4 process checks per task.

## Opus 4.8 Passes 85.7% of Checks but Meets Every Condition on 40.9% of Tasks

The team ran all eight agents in the same execution environment, OpenHands. The results from Table 2 of the paper are below. Completion scores are for the condition in which the skill document was provided.

| Model | Completion, per item | Strict completion | Process, per item | All process checks met |
| --- | --- | --- | --- | --- |
| Claude Opus 4.8 | 85.7 | 40.9 | 87.9 | 27.7 |
| GLM-5.2 | 84.1 | 36.8 | 86.7 | 28.7 |
| Claude Sonnet 4.6 | 81.5 | 28.5 | 76.0 | 10.2 |
| Hy3 | 80.9 | 27.3 | 84.2 | 21.6 |
| Gemini 3.6 Flash | 79.2 | 18.4 | 70.9 | 5.11 |
| Kimi K2.6 | 78.1 | 20.1 | 73.0 | 6.06 |
| Qwen3.5-397B | 71.7 | 13.3 | 63.9 | 2.61 |
| Claude Haiku 4.5 | 70.0 | 12.6 | 63.1 | 2.38 |

▲ Values in %. Table 2 of the SkillForgeBench paper. "Per item" uses the loose rule; "strict completion" and "all process checks met" use the strict rule.

Per-item pass rates for the eight agents sit within a 15.7-point band, from 70.0% to 85.7%. Strict completion spreads out from 12.6% to 40.9%, and the gap between first and eighth place is more than threefold. The order also changes in one spot: Gemini 3.6 Flash beats Kimi K2.6 by 1.1 points per item but trails it by 1.7 points on strict completion. The chart below puts both rules on one line per model.

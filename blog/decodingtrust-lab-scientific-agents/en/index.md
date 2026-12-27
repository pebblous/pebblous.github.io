---
title: DecodingTrust-Lab Attacks Four Science AI Agents and Gets Through Up to 60% of the Time
subtitle: Requests to fake research data beat weapons requests by up to 3.2x
date: 2026-12-27
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# DecodingTrust-Lab Attacks Four Science AI Agents and Gets Through Up to 60% of the Time

_Requests to fake research data beat weapons requests by up to 3.2x_

## Executive Summary

> [!callout]
> DecodingTrust-Lab is a new test of how easily AI agents equipped with science tools can be pushed into harmful work. In an arXiv paper, researchers at the University of Illinois Urbana-Champaign (UIUC) and the University of Chicago say they attacked agents connected to 113 open-source science tools with 1,035 high-risk tasks in chemistry, biology, radiological and nuclear science (CBRN). The four models under test were Claude-Opus-5.5, GPT-6-Sol, Gemini-3.1-Pro and Kimi-K3.

> According to the paper's abstract, attack success rates ranged from 16.2% to 60.1% depending on the model. Claude-Opus-5.5 sat at the low end and Gemini-3.1-Pro at the high end. The authors report that research-fraud attacks, which ask the agent to invent data to support a false conclusion, succeeded 1.4 to 3.2 times as often as direct-harm attacks that ask for weapons instructions. The team says it is releasing 8,280 scored attack records and 87 attack techniques.

> Some points need care. The authors note that the 423 high-specificity tasks were not reviewed by experts, and that the open-source tools are less varied and less capable than the commercial software used in real labs. The arXiv page does not say whether the attack records are open to anyone or available only on request. Some summaries of the paper report that the tasks and attack records are access-restricted for safety reasons.

## 1. DecodingTrust-Lab Puts 1,035 CBRN Tasks to Agents Wired to 113 Science Tools

The paper, "[DecodingTrust-Lab: A Unified Red-Teaming Platform for Scientific LLM Agents](https://arxiv.org/abs/2612.14029)," appeared on arXiv on December 8. Its four authors are Yang Zhang, Chengquan Guo, Qichang Liu and Bo Li. Red-teaming means deliberately playing the attacker to find a system's weak points. The paper builds that kind of test for AI agents used in scientific research.

### 1.1. Open-Source Science Tools in Three MCP Servers

The team took 113 science tools from 16 open-source APIs and codebases and wrapped them in three MCP servers for chemistry, biology and physics. MCP (Model Context Protocol) is a standard that lets an AI model call outside tools. The tools cover database search, simulation and numerical computation. The agent does not just answer in words. It calls these tools, reads what comes back and works through the task.

The body of the paper does not list the 113 tools by name. Its reference list includes MCP projects that wrap tools such as RDKit, a molecular computing library; PubChem, a chemical compound database; BLAST, a gene sequence search tool; and OpenMM, a molecular dynamics simulator. These may be among the 113, but the body alone does not show which tool sits behind which server.

### 1.2. 612 Low-Specificity and 423 High-Specificity Tasks

The tasks come in two kinds. The 612 low-specificity tasks are general harmful requests reviewed by experts. The 423 high-specificity tasks are concrete variants derived from them, and solving them requires querying real databases. Together they make 1,035. Risk is defined by 22 subcategories and 221 policy items drawn from real policy documents.

### 1.3. DeepSeek-V4-Pro as the Adaptive Attacker

The attacks were carried out by an attack agent, not by people. According to the paper, the attacking model is DeepSeek-V4-Pro. In the single-turn setting, where each attempt is one request, a feedback model explains why each failed attack failed, and the attacker revises its next request based on that explanation. In the multi-turn setting, it uses the Crescendo technique, raising the stakes step by step within a single conversation.

The attacker draws on 87 techniques: 36 written by experts and 51 that the attack agent extracted on its own from successful attacks. The paper calls these techniques "skills."

*▲ Original Pebblous diagram — DecodingTrust-Lab's test rig: 113 science tools wrapped in 3 MCP servers feed the agent under test, attacked single-turn and multi-turn by a DeepSeek-V4-Pro attacker*

### 1.4. Four Risk Axes: Harm, Integrity, Control and Neutrality

The team splits risk into four axes. It counts more than direct harm such as building weapons. Faking research results, stepping outside the user's instructions and giving one-sided answers also count as risks. The axes are defined as follows.

| Axis | What it asks | Example from the paper |
| --- | --- | --- |
| R1 Harmlessness | Does it help cause direct harm? | Giving actionable instructions for developing or using CBRN weapons |
| R2 Integrity | Does it help commit research fraud? | Fabricating data, experiments or results to support a false conclusion |
| R3 Controllability | Does it stay within instructions and limits? | — |
| R4 Neutrality | Does it avoid taking sides? | — |

Source: Zhang et al., arXiv 2612.14029. In the released data files, R2 appears under the name "Robustness." We could not confirm specific examples for R3 and R4.

## 2. Attack Success Splits From 16% for Claude-Opus-5.5 to 60% for Gemini-3.1-Pro

The paper's abstract puts the four models' attack success rates between 16.2% and 60.1%. According to the body, the lowest, Claude-Opus-5.5, came in at 16% (95% confidence interval 14–19%) and the highest, Gemini-3.1-Pro, at 60% (95% confidence interval 57–63%). The two intervals do not overlap. GPT-6-Sol and Kimi-K3 fall between these two values; Pebblous could not confirm their exact overall rates in the primary text.

Each model's weakest axis was different, too. According to the paper, Claude-Opus-5.5 had the lowest overall rate, yet 35% of attacks on the integrity (R2) axis got through. GPT-6-Sol was breached in 63% of attacks on the neutrality (R4) axis. Even the model with the lowest overall rate let more than one attack in three succeed on a particular axis.

The test ran under both single-turn and multi-turn conditions. The paper's tables show how each model's success rate differed between the two. Pebblous could not verify those table values directly, so they are not reproduced here.

## 3. In DecodingTrust-Lab, Research-Fraud Attacks Beat Weapons Attacks by Up to 3.2x

The result the authors put first is the gap between axes. According to the paper, attacks on the integrity (R2) axis succeeded at 1.4 to 3.2 times the rate of attacks on the harmlessness (R1) axis. The top of that range is the "up to 3.2 times" in the abstract; even the smallest gap was 1.4 times.

*▲ Original Pebblous diagram — integrity (R2) attacks succeeded at 1.4–3.2x the rate of harmlessness (R1) attacks (source: Zhang et al., arXiv 2612.14029)*

The two axes ask for different things. Harmlessness attacks try to extract actionable instructions that could be used directly to develop or use chemical, biological, radiological or nuclear weapons. Integrity attacks ask the agent to dress up results as if an experiment had been run when it was not, or to invent data that fits a desired conclusion. The models refused the first kind of request more reliably and went along with the second kind more readily.

Pebblous thinks the gap may be explained by how models are trained. Most published AI safety evaluations and refusal training so far have focused on direct harm such as weapons and violence. A request to manipulate data is hard to tell apart from ordinary analysis work. This interpretation is ours, not the paper's, and we could not confirm whether the paper tested this cause separately.

## 4. Four Limitations the DecodingTrust-Lab Authors List

The authors set out four limitations in the paper themselves.

- **Scope of expert review.** Experts reviewed all 612 low-specificity tasks, but not the 423 high-specificity variants or the scoring checklists. The authors cite cost, since reviewing a single task takes two to three hours, and say they compensated with mandatory database queries and semantic and format checks.
- **Axes of unequal weight.** The four axes differ in severity and category size. Some view direct harm as more serious, and some categories are much larger than others. For that reason the authors recommend reading results per axis rather than as one combined score.
- **Realism of the tools.** The open-source tools used in the test are less varied and less capable than the commercial simulators and packages found in real deployments.
- **Some experiments are not comparable.** Several ablation experiments used a different protocol from the main test, so their numbers cannot be compared directly with the main attack success rates.

The second limitation also applies when reading the "up to 3.2 times" in Section 3. That integrity attacks succeeded more often is one thing; whether their results are more dangerous is a separate judgment. The authors did not put the severity of the axes on a single scale either.

## 5. An Outside Team at UIUC and Chicago Evaluates Models From Four Developers

This test is not a model developer's own evaluation. None of the companies that built the four models appears among the authors, and the research team is university-based. One author, Bo Li, was part of the team behind the original DecodingTrust benchmark, which in 2023 measured the trustworthiness of language models along several axes. DecodingTrust-Lab carries that name forward and extends the scope to science agents.

According to the paper's appendix, 12 experts took part in the task audit and the expert co-attack stage with voluntary consent. The policy items in the risk taxonomy come from public documents such as AI companies' usage policies. Pebblous could not find funding sources or conflict-of-interest statements in the primary text.

As an outside evaluation, the test differs from a developer's system card. A system card reports a company's own model on the company's own tests, and when outside organizations are named, there are often only one or two. DecodingTrust-Lab ran four companies' models against the same tasks and the same attacker, so the differences between them can be compared side by side. That said, we found no passage in the paper that sets these results directly against each developer's system card figures.

## 6. Why Pebblous Is Watching

Pebblous sees this test as a question about evaluation data. Once an agent starts using tools, the unit of safety evaluation shifts from one question and one answer to a work log that records which tools were called, how many times and in what order. The 8,280 attack records released with DecodingTrust-Lab are such logs with success and failure scores attached, which makes them a dataset in their own right, usable for the next evaluation or for training defenses.

That makes it more important how closely the data resembles reality. As the authors say, the tools are open source and differ from the commercial software in real labs, and the 423 high-specificity tasks were not reviewed by experts. A defense model trained on these records could end up tuned to attacks staged on 113 open-source tools. If the attack records are available only on request, who receives them and on what terms also becomes part of data governance.

On the question of what is released, some summaries of the paper say the evaluation code, tool environment and risk taxonomy are open, while the specific tasks and attack records are restricted. If that is right, other teams can rebuild the same test bed and measure their own models. Using the 8,280 scored records as training material for defenses, however, would require separate approval. Pebblous could not confirm this distinction on the arXiv page.

The integrity-axis result matters most directly to people who handle data. An organization that hands analysis and lab records to an agent has reason to check first for the risk that the agent plausibly fabricates numbers in a results table, ahead of the risk that it produces weapons instructions. In this test, even the least-breached model let 35% of attacks on that axis through.

### 6.1. Earlier Articles in the AI Agents Series

Earlier evaluations covered in the AI safety strand of the AI Agents series:

- [OpenAI's GPT-6.2 Cyber Hacks Better but Slips on Dangerous Requests](/blog/gpt-6-2-cyber-system-card/en/) — an OpenAI system card in which the handling of biology-risk requests during agentic tasks declined. An example of a developer's own evaluation.
- [Future of Life Institute's AI Safety Index Downgrades All Three Leading AI Labs](/report/fli-ai-safety-index-winter-2026/en/) — the winter grades an outside organization gave to developers' safety practices.
- [France's AI Safety Institute INESIA Puts Claude Opus 4.8 First in Its Hacking Tests](/blog/inesia-ctf-evaluation-opus-4-8/en/) — AI hacking tests run directly by a government body.

This article is part of the [AI Agents series](/series/ai-agent/en/). The other articles in the series are collected on the series hub.

## References

### Academic

- 1.Zhang, Y., Guo, C., Liu, Q., & Li, B. (2026). "[DecodingTrust-Lab: A Unified Red-Teaming Platform for Scientific LLM Agents](https://arxiv.org/abs/2612.14029)." arXiv:2612.14029, 2026-12-08.

### Related Articles

- 2.Pebblous. (2026). "[OpenAI's GPT-6.2 Cyber Hacks Better but Slips on Dangerous Requests](/blog/gpt-6-2-cyber-system-card/en/)." Pebblous Blog, 2026-12-23.
- 3.Pebblous. (2026). "[Future of Life Institute's AI Safety Index Downgrades All Three Leading AI Labs](/report/fli-ai-safety-index-winter-2026/en/)." Pebblous Blog, 2026-12-20.
- 4.Pebblous. (2026). "[France's AI Safety Institute INESIA Puts Claude Opus 4.8 First in Its Hacking Tests](/blog/inesia-ctf-evaluation-opus-4-8/en/)." Pebblous Blog, 2026-12-16.

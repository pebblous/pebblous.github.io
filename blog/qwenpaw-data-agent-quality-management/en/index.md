---
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

## Executive Summary

> [!callout]
> Alibaba's QwenPaw-Data 2.0 is a case study in managing the quality of an enterprise data analytics agent and letting it improve itself. Suppose a company decides that revenue should exclude cancelled orders, but its analytics agent keeps using the old formula. Because the numbers still look plausible, the error is hard to spot. A bigger model will not necessarily fix this. The agent has to know the company's business rules, apply them, and check whether the result holds up.

> Researchers at Alibaba Group and the Hong Kong University of Science and Technology (Guangzhou) do not treat agent performance as the ability of a single model. They improve the knowledge the agent consults, the analytical methods it reuses, its execution environment and a separate review step together. With the Qwen3.7-Max model unchanged, turning on experience reuse raised the KramaBench score from 68.32 to 76.82 points. That figure measures experience reuse. The full self-improvement loop the paper describes is, in the authors' own words, still a development target.

> At Pebblous, the Data Greenhouse diagnoses data, augments it and verifies it again. Agents can be managed the same way, and that is the research direction of the Agent Greenhouse. We have not yet run the comparison that matters: improving only the data, only the agent, or both, under the same conditions.

The revenue example in the summary is a hypothetical case to illustrate the problem. The agent finds the numbers, sums them and draws the charts without trouble, but it does not follow the new definition. The paper's own walkthrough (Figure 4) touches a similar problem. Analyzing product revenue first required deciding which customer population and which metric to count, and part of the explanation could not be confirmed because order-level evidence was missing.

The source is a technical report first posted to arXiv on December 13, "QwenPaw-Data 2.0: An Agentic Data System for Reliable and Adaptive Enterprise Analytics." This article is based on the revised version (v2) of December 19. It lists 27 authors. The code is on GitHub under the Apache 2.0 license, and version 2.0.0 was released on November 30.

## 1. What an analytics agent has to learn

QwenPaw-Data 2.0 has four components that work together within a task. After a task ends, an improvement framework called RSI (Recursive Self-Improvement) prepares the system for the next one (Figure 3 in the paper).

DataBridge is an ontology-based semantic layer that links database tables, columns and joins to the metrics and business rules a company uses. Skill-Hub stores the procedures, reference material and scripts that analyses reuse. Host uses them to carry out multi-step work, asks the user when a goal is unclear, and records the execution path. Self-Judge reviews, in a separate reasoning context, whether the request was met and whether the results are supported by evidence. The paper describes its independence as a separate examination of recorded evidence, with no authority to change the shared harness.

RSI is designed to turn problems found during execution into candidate revisions, which are reused in later work only after testing and approval. Figure 9 of the paper shows three paths: defect fixing for behavior that failed, asset evolution for turning successful analyses into reusable assets, and harness upgrade for capability gaps the current mechanisms cannot close. Each path runs on five shared services: observability, a revision registry, an evaluation catalog, an evaluation platform and versioned release. Only approved changes return to the components that own them, and a known earlier version is kept for rollback.

Part of this flow is visible in the public code. The skill-proposal API lets a user accept or reject a proposal as a whole, or accept only selected pieces of it. Accepted, partially accepted and rejected outcomes are written to the execution trace. The 2.0.0 changelog also lists "reviewed custom skill updates."

*Figure 1. How QwenPaw-Data 2.0 is organized. Within a task, DataBridge, Skill-Hub, Host and Self-Judge work together; after the task, execution records feed the three RSI paths, and only tested and approved changes come back. Redrawn by Pebblous from Figures 3 and 9 of the paper.*

## 2. What raised the scores on the same model

The paper evaluates the system on five public benchmarks. On three of them it compares the same model with and without experience reuse. The benchmarks use different units, so the results are not combined into one figure.

| Benchmark | Tasks | Model | Without reuse | With reuse | Unit |
| --- | --- | --- | --- | --- | --- |
| KramaBench | 104 | Qwen3.7-Max | 68.32 | 76.82 | points |
| DAComp-DA (English) | 100 | Qwen3.7-Max | 62.38% | 63.16% | percent |
| DataSpace | public leaderboard tasks | Qwen4-Max | 92.44% | 93.90% | task accuracy |

KramaBench consists of 104 tasks that require finding, cleaning, integrating and analyzing material across 1,700 files from 24 sources. Choosing the wrong file can invalidate the conclusion even when every later computation runs correctly. Here the score rose by 8.50 points. DAComp-DA scores analytical reports and visualizations against rubrics, and the gain was 0.78 percentage points. Even before reuse, the system already led the reported comparison.

The score of 76.82 is 0.07 points above KramaBench's human expert reference of 76.75. The project's README says it surpasses human experts. The paper itself says the comparison indicates proximity to that reference, not a statistically established or general advantage over human analysts.

The paper's conclusions are explicit about what remains. Component-level attribution, dynamic semantic maintenance, persistent user-specific alignment, and the complete RSI process from diagnosis to validation and release all require controlled comparisons and independently reviewed evaluation assets. As future work, the authors name turning real analytical work into reproducible evaluation environments, and measuring how the whole improvement loop behaves over long sequences of tasks. They also state that self-review does not guarantee a correct answer.

## 3. Managing agents the way we manage data

The data quality management Pebblous pursues through the Data Greenhouse diagnoses whether data fits a specific task, curates or augments it when needed, and verifies it again. If training data for defect inspection lacks a particular lighting condition or defect type, for example, that condition has to be added and the effect on real detection performance has to be checked.

Applying this philosophy to agents is the direction of the Agent Greenhouse. An agent's quality goes beyond the performance of its model. It depends on how well knowledge, skills, model and controls work together on a specific task. When execution fails, the cause has to be diagnosed, the relevant component fixed, and a separate test run to confirm both the improvement and that existing abilities are intact. A process that deploys only approved versions and can roll back when problems appear matters as well.

QwenPaw-Data is a working agent that analyzes enterprise data. The agents in the Data Greenhouse diagnose and improve the quality of data itself. The difference in their tasks is what makes the comparison useful, because the Agent Greenhouse need not be limited to data quality agents. Like agents in manufacturing or R&D, an enterprise analytics agent can also be an object of quality management. Since QwenPaw-Data already researches its own improvement functions, the two areas overlap. Whether linking it to an external quality management platform adds value is something only a real comparison can show.

*Figure 2. The quality management loop for working agents and how the two greenhouses relate. Execution evidence is used to diagnose and fix knowledge, skills, model and controls, which return to service after independent testing and approval. This is a research direction drawn by Pebblous, not a system that has been built or measured.*

## 4. Questions to test next

When the revenue definition changes or a new table is added, does a data analytics agent still produce the right result? Given missing or duplicated data, does it notice the problem? When an error found in an earlier run is fixed, do other tasks get worse?

Three cases can be compared under the same model, tasks and budget: improving only the data, improving only the agent, and improving both. Analytical accuracy, completion rate, recovery rate, permission compliance, cost and time should be measured separately, and the results checked on tasks the system has not seen. The reproducible evaluation environments and long-term measurement the paper lists as future work point to the same questions. The authors note that bounded snapshots or synthetic data can rebuild a task environment without retaining the original business data, and that such data must preserve population rules, join relationships, temporal constraints and relevant statistical characteristics.

Pebblous has covered the link between data quality and AI performance in [Data Quality and AI Performance: An Analysis of 259 Studies](/blog/data-to-performance-modeling-survey/en/), why agents fail in [AI Agent Failure Diagnosis: ISO/IEC 25059, MAST, AgentRx](/blog/ai-agent-failure-iso25059-mast-agentrx/en/), and how to measure a data quality agent in [Muse Glimmer 1.5 Benchmark: Data Quality Results](/blog/aads-dq-bench-muse-glimmer-1-5/en/).

QwenPaw-Data shows that research on diagnosing and improving agent quality is taking concrete shape in enterprise data analytics. That is why Pebblous is interested. How do the work of making good data and the work of raising the quality of the agents that handle it affect each other? Measuring and improving that relationship is where the two greenhouses are headed.

## References

- 1.QwenPaw-Data Team (Alibaba Group, HKUST(GZ)) (2026). QwenPaw-Data 2.0: An Agentic Data System for Reliable and Adaptive Enterprise Analytics. arXiv:2612.20375v2, December 19, 2026. [https://arxiv.org/abs/2612.20375](https://arxiv.org/abs/2612.20375)
- 2.QwenPaw-Data 2.0 technical report, HTML version (v2). [https://arxiv.org/html/2612.20375v2](https://arxiv.org/html/2612.20375v2)
- 3.agentscope-ai. QwenPaw-Data GitHub repository (Apache 2.0). [https://github.com/agentscope-ai/QwenPaw-Data](https://github.com/agentscope-ai/QwenPaw-Data)
- 4.agentscope-ai. QwenPaw-Data CHANGELOG, version 2.0.0 (November 30, 2026). [https://github.com/agentscope-ai/QwenPaw-Data/blob/main/CHANGELOG.md](https://github.com/agentscope-ai/QwenPaw-Data/blob/main/CHANGELOG.md)
- 5.agentscope-ai. Skill proposal API (skill_proposals.py). [https://github.com/agentscope-ai/QwenPaw-Data/blob/main/packages/qwenpaw-data-host-core/src/qwenpaw_data/host/core/api/routers/skill_proposals.py](https://github.com/agentscope-ai/QwenPaw-Data/blob/main/packages/qwenpaw-data-host-core/src/qwenpaw_data/host/core/api/routers/skill_proposals.py)
- 6.agentscope-ai. Review agent skill (review-audit). [https://github.com/agentscope-ai/QwenPaw-Data/blob/main/packages/qwenpaw-data-host-core/src/qwenpaw_data/host/core/agent/review_agent/skill/review-audit/SKILL.md](https://github.com/agentscope-ai/QwenPaw-Data/blob/main/packages/qwenpaw-data-host-core/src/qwenpaw_data/host/core/agent/review_agent/skill/review-audit/SKILL.md)
- 7.Pebblous (2026). Data Quality and AI Performance: An Analysis of 259 Studies. [https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/en/](https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/en/)
- 8.Pebblous (2026). AI Agent Failure Diagnosis: ISO/IEC 25059, MAST, AgentRx. [https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/en/](https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/en/)
- 9.Pebblous (2026). Muse Glimmer 1.5 Benchmark: Data Quality Results. [https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/en/](https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/en/)

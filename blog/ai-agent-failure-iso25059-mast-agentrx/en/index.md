---
title: Why Do AI Agents Fail? A Quality Standard and Two Failure-Diagnosis Studies
subtitle: ISO/IEC 25059
date: 2026-12-25
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Why Do AI Agents Fail? A Quality Standard and Two Failure-Diagnosis Studies

_ISO/IEC 25059_

## Executive Summary

> [!callout]
> Researchers at UC Berkeley analyzed 1,642 execution traces from seven multi-agent systems and organized 14 failure modes into three categories: system design issues, inter-agent misalignment and task verification (MAST). The most common failure was repeating a step that had already been completed (15.7%), and the researchers concluded that failures stem more from design and coordination than from model limitations. Microsoft researchers' AgentRx takes a failed execution trace, finds the single step at which the run first became unrecoverable and the single cause behind it, and records the grounds for that judgment in an auditable validation log. ISO/IEC 25059, published in June 2023, set a shared vocabulary for AI system quality characteristics such as user controllability, intervenability, transparency and robustness, but it does not address agents directly. Laid side by side, the three form a sequence: define quality, classify failures, diagnose a single case.

Researchers at UC Berkeley analyzed 1,642 execution traces from seven multi-agent systems and organized 14 failure modes into three categories (MAST). Microsoft researchers released AgentRx, a diagnostic framework that takes a single failed execution trace and finds the step where things first went irreversibly wrong, along with its cause. Earlier still, the international standard ISO/IEC 25059, published in June 2023, set a shared vocabulary for talking about the quality of AI systems. Laid side by side, the three form three steps: defining agent quality, classifying failures, and diagnosing a single failed run.

## The Questions Each Work Answers

The three works look at the same subject at different magnifications. The standard decides what to measure. MAST counts the shapes in which failures recur across many execution traces. AgentRx takes hold of one failed run and pinpoints where and why it went wrong.

|  | ISO/IEC 25059:2023 | MAST | AgentRx |
| --- | --- | --- | --- |
| Question answered | What is the quality of an AI system? | How do multi-agent systems fail? | At which step, and why, did this run become irreversible? |
| Unit of analysis | AI system (product quality, quality in use) | Failure distribution across 1,642 execution traces | One failed execution trace |
| Output | Terminology for quality characteristics | Taxonomy of 14 modes in 3 categories, a dataset, an automated annotator | One critical failure step, one root-cause category, an evidence log |
| Timing | First edition, June 2023 | Third revision, October 2025 (arXiv) | Second revision, August 2026; accepted to EMNLP Findings 2026 |

## ISO/IEC 25059: A Shared Vocabulary for Quality

ISO/IEC 25059 is a standard produced by the artificial intelligence subcommittee (SC 42) under JTC 1, the joint technical committee of ISO and IEC. Its formal title is 'Quality model for AI systems', and it extends ISO/IEC 25010, the quality model in the SQuaRE family of software quality standards, to fit AI systems. The standard states that these characteristics provide consistent terminology for specifying, measuring and evaluating AI system quality, and that they also serve as a checklist for whether a set of quality requirements is complete.

The AI-specific characteristics visible in the table of contents are as follows. On the product quality side are user controllability, functional adaptability, functional correctness, robustness, transparency and intervenability. On the quality-in-use side are societal and ethical risk mitigation and transparency. The definition text for each characteristic sits in the paid standard, so it is not reproduced here. The properties of AI systems the standard points to are that they can replace human decision-making, rely on noisy and incomplete data, behave probabilistically, and can adapt during operation.

Data quality is handled separately. The standard notes that the data quality model ISO/IEC 25012 is complementary, and that the work of extending it for AI is the ISO/IEC 5259 series. Testing of AI systems is covered by ISO/IEC TR 29119-11. The content of 25059 and of the evaluation guide 25058 is summarized on the Pebblous blog in [ISO 25059 & 25058: AI Quality and Testing](https://blog.pebblous.ai/blog/iso25059-25058-ai-system-quality/en/).

The word 'agent' does not appear in the standard's text. Its subject is AI systems in general. Yet user controllability and intervenability ask whether a person can step in midway to stop or correct the system, and transparency asks whether stakeholders can see the information needed to make judgments. These questions become more pressing for agents that take many steps on their own. Agent quality characteristics can be defined starting from these terms. That is a direction of application, not something the standard says.

## MAST: 14 Ways Multi-Agent Systems Fail

### How it was built

MAST (Multi-Agent System Failure Taxonomy) is the failure taxonomy from the paper "Why Do Multi-Agent LLM Systems Fail?" by researchers at UC Berkeley. The starting point is performance. Systems in which several agents split roles and collaborate often fail to outperform a single agent, and across the seven state-of-the-art open-source systems the researchers examined, failure rates ranged from 41% to 86.7%.

Using grounded theory, the researchers read more than 150 execution traces by hand. A single trace averages more than 15,000 lines. The subjects were five frameworks, HyperAgent, AppWorld, AG2, ChatDev and MetaGPT, and six experts took part. When three annotators labeled the same traces independently, their agreement was a Cohen's kappa (κ) of 0.88. Applied to two unseen systems (OpenManus, Magentic-One) and two benchmarks (MMLU, GAIA), it still reached 0.79.

Once the taxonomy was settled, they built a device to annotate in place of humans. Giving OpenAI's o1 model an execution trace, the MAST definitions and a few examples, they reached 94% accuracy and a kappa of 0.77 against human annotations. MAST-Data is the dataset in which this annotator labeled failure modes on 1,642 execution traces from seven frameworks.

### Three categories, 14 modes

Failures fall into three categories: system design issues, inter-agent misalignment and task verification. The percentages below are each mode's share in the analysis of 1,642 traces.

| Category | Failure mode | Share |
| --- | --- | --- |
| System design issues | Disobey task specification | 11.8% |
| Disobey role specification | 1.5% |  |
| Step repetition | 15.7% |  |
| Loss of conversation history | 2.8% |  |
| Unaware of termination conditions | 12.4% |  |
| Inter-agent misalignment | Conversation reset | 2.2% |
| Fail to ask for clarification | 6.8% |  |
| Task derailment | 7.4% |  |
| Information withholding | 0.85% |  |
| Ignored other agent's input | 1.9% |  |
| Reasoning-action mismatch | 13.2% |  |
| Task verification | Premature termination | 6.2% |
| No or incomplete verification | 8.2% |  |
| Incorrect verification | 9.1% |  |

Summing the per-mode figures by category gives about 44% for system design issues, about 32% for inter-agent misalignment and about 24% for task verification. The three most common are step repetition (15.7%), reasoning-action mismatch (13.2%) and unaware of termination conditions (12.4%).

### What the researchers conclude

The point the researchers press hardest is that failures do not arise from the limits of the underlying model alone. Many of them come from how the organization is designed and how agents coordinate with one another. That is why they consider better base models alone unlikely to resolve all of MAST's failures. They interpret inter-agent misalignment as a breakdown of 'theory of mind', the ability to gauge what another party knows and does not know. Adding a verifier reduces failures but does not solve them on its own, they add, and verification is needed at multiple levels.

They also ran intervention experiments. Revising ChatDev's role prompts raised the success rate on a set of easy programming tasks (ProgramDev) from 25.0% to 34.4%. Changing the agent topology to a cyclic graph brought it to 40.6%. That is a gain of up to 15.6 percentage points with the same model. On AG2's math tasks, changing prompts and topology also raised success rates, though the topology change with GPT-4 was not statistically significant. The researchers judge these improvements to fall short of substantial, and argue that fundamental redesign beyond individual fixes is needed.

The researchers do not claim that MAST captures every possible failure. Closed systems whose full execution traces cannot be inspected were left out of the analysis, and they acknowledge that some failures, such as hallucination or instruction following, stem from the limits of the language models themselves.

## AgentRx: Diagnosing a Single Failed Run

### What it looks for

AgentRx is the diagnostic framework proposed in the paper "AgentRx: Diagnosing AI Agent Failures from Execution Trajectories" by Microsoft researchers. It was first released in February 2026, a revised version followed in August, and it was accepted to EMNLP Findings 2026. The name is short for 'Agent Diagnosis'.

Agent failures are hard to locate. Execution is probabilistic, runs are long, multiple agents interact, and the outputs that tools return are noisy. AgentRx does not look for every failure. It defines the 'critical failure' as the first failure by any agent in the execution trajectory that is never recovered from, and it finds that one step and one root-cause category.

### Five stages

The inputs are the list of tools and each tool's input/output format (schema), domain policies if any, and the failed execution trace.

1. Convert execution traces, which differ from domain to domain, into a common format.
2. Generate, once, constraints that apply to the whole run from the tool schemas and domain policies, and at each step generate constraints for that step from the task instruction and the trajectory so far.
3. Each constraint carries a condition (a guard) that determines when it applies. A constraint is checked only when its guard holds; structured values are checked programmatically, and conditions written in natural language are checked by a language-model checker.
4. Leave a log recording each violated constraint and its evidence along with the step number. This is an auditable validation log that a person can later follow and verify.
5. A language-model judge reviews this log together with a yes/no checklist of questions per category and picks the critical failure step and category. Violations are only evidence, so the judge can overrule them, and if the evidence is insufficient it may decline to reach a conclusion.

### Nine root causes

The researchers hand-annotated 170 failed trajectories and released them as a benchmark: 39 from tool calling in retail tasks (τ-bench), 42 from multi-agent cloud incident diagnosis (Flash), 44 from a general-purpose multi-agent system that handles web and files (Magentic-One), and 45 selected from the traces of earlier work such as MAST. Agreement among the three annotators averaged a kappa of 0.89, and annotation alone took 62.5 hours.

The root-cause taxonomy has nine categories: Instruction/Plan Adherence Failure, Invention of New Information, Invalid Invocation, Misinterpretation of Tool Output, Intent–Plan Misalignment, Under-specified User Intent, Intent Not Supported, Guardrails Triggered, and System Failure. The distribution differs by domain. Misinterpretation of Tool Output accounted for about a third of failed trajectories in both Flash and Magentic-One, while in τ-bench Under-specified User Intent was the most common at 33.3%. In Magentic-One, Guardrails Triggered accounted for 20.5%. The researchers state that four of the nine categories, Invalid Invocation, Intent Not Supported, Guardrails Triggered and System Failure, have no corresponding mode in MAST.

### Performance and cost

The comparison point is a judge adapted from the method of Who&When, a study of failure attribution in multi-agent systems, so that it looks for 'the first step at which the run became unrecoverable'. The rate of exactly identifying the critical step rose from 18.8% to 42.7% on τ-bench, from 22.7% to 36.4% on Magentic-One, and from 64.3% to 82.5% on Flash. The researchers report that step localization improved by 75% on average; this is the mean of the per-domain relative improvements. Against their own baseline that sees only the trajectory without the violation log, root-cause classification improved by 30%.

They also report cost. The baseline judge costs $0.05 per trajectory, while AgentRx with one-shot constraint generation costs $0.18, about 3.6 times as much, and about 81% of that cost comes from constraint generation. The Microsoft Research blog post announcing the open-source release reported improvements of 23.6% in failure localization and 22.9% in root-cause attribution, based on 115 failed trajectories. Because those figures differ from the revised paper's, this article follows the revised paper.

The researchers name three limitations. The taxonomy may not capture every failure in other task domains. Weak verification signals or false alarms can mislead the judge. In one Magentic-One case, the correct answer was a hallucination in which the agent believed it had received a PDF, but the judge pointed to a later Guardrails Triggered symptom as the cause. They also warn that treating diagnostic results as guarantees leads to overconfidence in explanations. They further note that a taxonomy learned from existing benchmarks inherits those benchmarks' blind spots.

## Laying the Three Side by Side

The three works do not substitute for one another. The standard supplies the vocabulary of a 'good system' but says nothing about how agents break down. MAST counts the shapes of breakdown but does not pinpoint which step of a particular run was the cause. AgentRx pinpoints a single case but does not decide what counts as quality. The AgentRx paper itself draws the line: MAST studies failure patterns across many runs, whereas AgentRx diagnoses failed runs one at a time.

Points of overlap are visible too. The mapping below is not written in any of the three documents; it is this article's interpretation.

| ISO/IEC 25059 characteristic | Related MAST failures | Related AgentRx categories |
| --- | --- | --- |
| Functional correctness | Disobey task specification, Incorrect verification | Instruction/Plan Adherence Failure |
| User controllability, intervenability | Unaware of termination conditions, Premature termination | Guardrails Triggered |
| Transparency | Reasoning-action mismatch, Information withholding | The auditable validation log that records violation evidence itself |
| Robustness | Loss of conversation history | Misinterpretation of Tool Output, System Failure |

When the standard's terms connect to failures observable through MAST and AgentRx, it becomes clear, characteristic by characteristic, what to test and which failures to count. Conversely, tracing a cause that AgentRx identifies back up to a MAST mode and a characteristic in the standard makes it possible to say which quality characteristic a single failure is a defect of.

## How Pebblous Plans to Apply Them

Pebblous started out diagnosing data. DataClinic spreads data out in a high-dimensional space and first diagnoses what is missing and where the gaps are. Prescription comes after that. We intend to apply the same order to agents that take on work. The three works sit in three positions within that effort.

| Study / standard | Main content | How Pebblous plans to apply it |
| --- | --- | --- |
| ISO/IEC 25059:2023 | Quality model for AI systems | Defining agent quality characteristics |
| MAST | Classifies 14 multi-agent failure modes into three categories | Capability-defect taxonomy |
| AgentRx | Analyzes agent execution histories to diagnose failure points and causes | Diagnostic methodology for Agent Clinic |

First, redefine the quality characteristics of 25059 for agents. Whether a person can step in, whether the grounds for a judgment are visible, whether the agent holds up in a changed environment: turn these into questions that can be observed at the level of an agent's units of work.

Second, borrow MAST's classification to build a capability-defect taxonomy. Capability here is not only the ability of the language model. As MAST shows, many failures come from instruction and role design, coordination between agents, and verification. So the model, knowledge, skills and tools an agent uses, along with the design that ties them together, all count as places where defects can sit.

Third, adopt AgentRx's approach as Agent Clinic's diagnostic methodology. Pinpoint in the execution trace the first step that was never recovered from, and leave the grounds for that judgment as a record that can be followed. Only when a diagnosis is kept together with its evidence can we test again whether the prescription was right.

## Open Questions

Joining the three works together also leaves gaps. 25059 does not address agents directly, and the content of its next edition has not yet been published. MAST came from open-source systems centered on coding, math and general-purpose tasks, so the failure distribution of industrial, on-site work has to be measured separately. AgentRx needs tool schemas to generate constraints, and because its judge is a language model, it can mistake a symptom for the cause when evidence is weak. The researchers' warning not to treat diagnostic results as guarantees is the point that those building diagnostic tools should take to heart first.

## Sources

- ISO/IEC. (2023). [ISO/IEC 25059:2023 Software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Quality model for AI systems](https://www.iso.org/standard/80655.html).
- Cemri, M., Pan, M. Z., Yang, S., et al. (2025). [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657) arXiv:2503.13657 v3.
- Barke, S., Goyal, A., Khare, A., Singh, A., Nath, S., Bansal, C. (2026). [AgentRx: Diagnosing AI Agent Failures from Execution Trajectories](https://arxiv.org/abs/2602.02475). arXiv:2602.02475 v2, EMNLP Findings 2026.
- Microsoft Research. [Systematic debugging for AI agents: Introducing the AgentRx framework](https://www.microsoft.com/en-us/research/blog/systematic-debugging-for-ai-agents-introducing-the-agentrx-framework/).
- Pebblous Blog. [ISO 25059 & 25058: AI Quality and Testing](https://blog.pebblous.ai/blog/iso25059-25058-ai-system-quality/en/).

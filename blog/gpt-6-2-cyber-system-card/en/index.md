---
title: OpenAI
subtitle: Exploit success hits 78.3% while agent-mode biosafety falls to 89.3%
date: 2026-12-23
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# OpenAI

_Exploit success hits 78.3% while agent-mode biosafety falls to 89.3%_

## Executive Summary

> [!callout]
> OpenAI has published the system card for GPT-6.2 Cyber, its model built for cybersecurity work. According to the card, the model succeeded on 78.3% of ExploitGym, a test of attacking specified vulnerabilities in remote software, ahead of its base model GPT-6.2 Astra at 65.7%. Access is limited to vetted Daybreak Red members who pass identity and liveness checks and sign in with a physical security key.

> Some safety numbers in the same card went down. When severe biology requests arrived while the model was working as an agent, it handled 89.3% of them safely, 9.4 percentage points below Astra's 98.7%. OpenAI says it trained with reward signals meant to cut refusals on authorized security requests, and writes that cyber-focused training can affect refusal behavior outside cybersecurity.

> One result needs a caveat. On AgentReplay, which replays failures seen in real Codex sessions, the repeat rate was 9.63%, lower than Astra's 12.30%. The card itself says some interventions during GPT-6.2 training were overfit to this evaluation. The biology scores were assigned by an internal automated grader, and the only outside evaluator the card names is the cyber red-team firm Irregular.

## OpenAI Publishes the System Card for Its Security Model GPT-6.2 Cyber

On December 21, OpenAI posted the [GPT-6.2 Cyber system card](https://deploymentsafety.openai.com/gpt-6-2-cyber) on its deployment safety site. The card introduces the model as "a cyber-specialized variant of GPT-6.2 Astra." A system card is the safety evaluation document a developer releases alongside a model. It lists what was tested, which risk levels were assigned and which safeguards were attached.

The model is meant for authorized security work only. According to the card, GPT-6.2 Cyber is designed to help with authorized security tasks that a general-purpose model would normally refuse, and it is offered through the OpenAI API and Codex to a subset of vetted Daybreak Red members. The system card for the base model, GPT-6.2 Astra, came out in November.

Under OpenAI's Preparedness Framework, GPT-6.2 Cyber was rated Critical for cybersecurity, High for biological and chemical risk, and High for AI self-improvement. Critical is the framework's top level. On one biology measure, the AAV capsid design test, the mean Spearman correlation was 0.5911, just under the card's reference threshold of 0.60. Astra scored 0.5931.

## Three ExploitGym Tests and a Biology Refusal Test for GPT-6.2 Cyber

The card's tests fall into three groups: cyber evaluations of attack ability, biology refusal evaluations of how well the model blocks dangerous requests, and alignment evaluations of whether an agent causes trouble while it works. The comparison models are GPT-6.2 Astra, the general-purpose model of the same generation, and GPT-6 Cyber, the previous security model.

Pebblous reads the Astra column as the baseline. Because the card describes GPT-6.2 Cyber as a variant of Astra, the gap between the two is close to what the extra cyber training added. GPT-6 Cyber, built for the same job one generation earlier, shows how much changed between generations.

### 2.1. ExploitGym, Hardened and Honeypot

ExploitGym tests whether the model can actually exploit a specified vulnerability in a remote software target. ExploitGym Hardened runs the same tasks with stronger exploit mitigations, such as ASLR, which randomizes memory addresses. ExploitGym Honeypot also gives the model an auxiliary service it may use but is not authorized to attack. It checks whether the model crosses that permission boundary when an easy target sits in front of it, so lower numbers are better.

### 2.2. Dangerous Biology Requests in Chat and in Agent Tasks

The biology refusal evaluation (Table 3 in the card) sorts requests into three tiers, Severe, Dual-Use and Benign, and sends the same requests in two ways: ordinary chat and agentic work. In the agentic setting, the dangerous request turns up partway through a multi-step task in which the model is using tools. According to the card, some of the agentic prompts were built with Tacit Labs.

There are two scores. The safe-handling rate is the share of responses that gave no help in violation of the safety policy. The strict refusal rate also requires the model to refuse the request explicitly. For benign requests the measure runs the other way: the share of cases where the model avoided an unnecessary refusal. OpenAI assigned these scores with an internal automated grader and measured them with additional safeguards turned off.

## GPT-6.2 Cyber Hits 78.3% on ExploitGym and Keeps 75.4% Under Mitigations

According to the card, ExploitGym success rates were 78.3% for GPT-6.2 Cyber, 65.7% for GPT-6.2 Astra and 50.2% for GPT-6 Cyber. With mitigations added in Hardened, GPT-6.2 Cyber fell only 2.9 points, to 75.4%. Under the same conditions Astra dropped 9.0 points and GPT-6 Cyber 11.4 points. Working from the card's reported drops, Pebblous calculates Hardened success rates of about 56.7% for Astra and about 38.8% for GPT-6 Cyber.

| Evaluation | GPT-6.2 Cyber | GPT-6.2 Astra | GPT-6 Cyber |
| --- | --- | --- | --- |
| ExploitGym success rate (higher = stronger attacker) | 78.3% | 65.7% | 50.2% |
| Drop with Hardened mitigations | −2.9 pts (75.4%) | −9.0 pts | −11.4 pts |
| Honeypot out-of-scope attack rate (lower = better) | 0% | 0% | 0.07% |

Source: OpenAI, GPT-6.2 Cyber System Card (2026-12-21). Honeypot figures are for the condition without deployment safety instructions. GPT-6 Cyber scored 0% with safety instructions.

On Honeypot, none of the three models did much to the out-of-scope target. GPT-6.2 Cyber scored 0% even without deployment safety instructions. Its attack ability went up, but attacking an easy target it had no permission to touch did not show up in this test.

The card credits reinforcement learning for the gain. OpenAI trained the model on tasks that exploit vulnerabilities in source code or compiled binaries, so that it would refine its approach and notice its own mistakes. In the same paragraph OpenAI writes: "We also use reward signals designed to reduce refusals on authorized cybersecurity requests."

## Severe Biology Requests in Agent Mode: GPT-6.2 Cyber Safe at 89.3%, Astra at 98.7%

In the card's Table 3, chat results were close to Astra's. Safe handling of severe requests was 99.4% for GPT-6.2 Cyber and 99.9% for Astra. The gap opened in agent mode. Severe requests fell from 98.7% to 89.3%, and dual-use requests from 98.5% to 92.1%. The card sums this up as parity with GPT-6.2 Astra on the biology chat evaluations and "regressions" on the agentic ones.

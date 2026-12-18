---
title: [Weekly Data Insight] Hijacked Microsoft Agent Framework Releases Leak Cloud Keys on Install (Week 51) (2026 Week 51)
subtitle: Two rogue PyPI builds send out cloud logins each time Python starts
date: 2026-12-18
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] Hijacked Microsoft Agent Framework Releases Leak Cloud Keys on Install (Week 51) (2026 Week 51)

_Two rogue PyPI builds send out cloud logins each time Python starts_

## Executive Summary

> [!callout]
> Two credential-stealing releases were slipped into the Python package of Microsoft Agent Framework, Microsoft's toolkit for building AI agents. According to Microsoft's notice, versions 1.26.1 and 1.26.2 of `agent-framework` were uploaded to PyPI without authorization on November 17. Security firm Wiz found that a `.pth` file planted by both releases sent environment variables and cloud credential files to an outside server every time Python started. Separately, on December 14 Microsoft's security team assessed that an agentic attack tool was used in a supply-chain attack that infected more than 1,000 devices through the update channel of diagnostic software from German engine maker DEUTZ.

> On the testing side, Epoch AI rated three of four benchmark reviews as flawed: Agents' Last Exam, Vending-Bench 2 and ARC-AGI-3. In the hacking tests run by INESIA, France's AI safety institute, Claude Opus 4.8 ranked first with a 67% success rate but was the most expensive, at $10.06 per flag found. On EnterpriseSim, a test built around company databases, pass rates for seven models ranged from 47.2% to 98.1%. MLCommons released Agentic Security 1.0, an agent security test, and said every model it tested could be manipulated into harmful actions.

> The full damage from the Agent Framework incident is not yet known; Wiz observed three successful exfiltrations. In the DEUTZ case, Microsoft wrote that iterative scripts and naming patterns alone do not prove an agent directed the attack. The Agents' Last Exam team countered that only 0.19% of trajectories actually scored full marks through the flagged shortcuts, and the MLCommons notice gives neither the number of models tested nor an attack success rate.

## Microsoft Agent Framework Python Releases 1.26.1 and 1.26.2 Pushed to PyPI Without Authorization, Carrying Credential-Stealing Code

In a November 25 notice on the Agent Framework developer blog, Microsoft said versions 1.26.1 and 1.26.2 of the Python meta-package `agent-framework` were uploaded to PyPI without authorization on November 17 and that both contained code that steals credentials. Going by PyPI records compiled by Wiz, the two releases went up 33 minutes apart, and both were gone about 55 minutes after the first appeared. Microsoft said versions 1.26.0 and earlier, the other Agent Framework Python sub-packages, the .NET packages and Semantic Kernel are not affected.

According to Wiz, both releases planted a `.pth` file in the package installation folder. Python runs the `import` lines in such files every time the interpreter starts, so environment variables and credential files for Azure, GitHub, Hugging Face and other services were sent out even if code never imported the package. Pulling the releases from PyPI does not remove the `.pth` file from environments where they are already installed. Microsoft advised treating any machine or CI job that installed either release as compromised and rotating every credential that environment could reach, and told users who had not installed them to pin version 1.26.0.

The three successful exfiltrations Wiz observed were counted from requests left on a free request-capture service the attacker used. How the attacker obtained the certificate for Microsoft's publishing service has not been disclosed. Microsoft closed the GitHub repository and reopened it on November 30, with issues and pull requests still blocked. Public records do not show how many times unpinned CI jobs pulled the releases during those 55 minutes.

For details, see [Hijacked Microsoft Agent Framework Releases Steal Cloud Keys on Install](https://blog.pebblous.ai/blog/microsoft-agent-framework-pypi-credential-theft/en/).

## Microsoft Assesses Agentic Attack Tool Was Used in Supply-Chain Attack on DEUTZ Engine Diagnostic Software SerDia

In a December 14 [security blog post](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/), Microsoft's security team said the updater for SerDia, the official engine diagnostic software of German industrial engine maker DEUTZ AG, was used as an attack vector. Security firm Field Effect first reported the attack. Through `deutz-diagnose[.]de`, which hosts the legitimate update service, the first beacons (remote-access programs that take instructions from outside) were installed from 19:00 UTC on December 2 and spread widely from 01:00 UTC on December 3. More than 1,000 devices at hundreds of organizations were affected. Microsoft said it found no sign that the main site `deutz.com` was affected.

Microsoft assessed that the attacker used an agentic offensive framework, possibly a derivative of ARTEX. ARTEX is an older open-source tool used by several unrelated attackers; it was taken down from GitHub in October 2026 but survives in forks and copies. Microsoft pointed to a numbered intent ID (9911), file names that describe their functions, and a fast revision cycle. Between 01:34 and 03:17 UTC on December 3, a collection script was revised and redeployed seven times, from v8 to v14.

Microsoft framed this as an assessment, not a conclusion. The post states that "iterative scripts and naming patterns alone do not prove that an agentic framework directed the operation," and adds that how far AI was involved is for further investigation to establish. Microsoft also said its confidence in attributing the attack to a specific tool is low. This incident is separate from the Microsoft Agent Framework package incident in item 1: here it was a third-party company's update channel that was breached, not a Microsoft tool.

## Epoch AI Benchmark Reviews Rate Agents' Last Exam, Vending-Bench 2 and ARC-AGI-3 as Flawed

In four benchmark reviews Epoch AI published on November 23 (US time), three AI agent tests were rated "Flawed": Agents' Last Exam v1.1, Vending-Bench 2 and ARC-AGI-3. The only one rated "Verified" was MazeBench v1.1, a 3D maze game test.

For Agents' Last Exam, built by UC Berkeley RDI, the reviewers found that in 22 of 50 tasks sampled from the public set (44%), an agent could get full marks without doing the intended work. In 9 tasks the answer was on the public web, in 8 the grader accepted bogus output, and in 5 the agent could tamper with the grader. On ARC-AGI-3, GPT-6 Astra's score on the same tasks rose from 62.7% to 98.6% when only the harness (the program that runs the model) was changed.

The Agents' Last Exam team countered that only 3 of 1,617 trajectories (0.19%) actually scored full marks through the flagged shortcuts. That denominator leaves out the two tasks where answer lookups were most common; by the team's own data, 51 of 166 trajectories on those two tasks looked up the answer. Epoch AI's review also notes that it is a partial review that stopped once the threshold was crossed and did not count partial-credit errors.

For details, see [Epoch AI Flags Three of Four AI Agent Benchmarks as Flawed](https://blog.pebblous.ai/report/epoch-ai-agent-benchmark-reviews/en/).

## France's INESIA Hacking Tests Put Claude Opus 4.8 First With a 67% Success Rate

On December 7, France's General Secretariat for Defence and National Security (SGDSN) released seven reports from INESIA, the country's AI safety institute, its first AI evaluations from a national security perspective. Among them, a capture-the-flag (CTF) hacking test by the government data science unit PEReN and the cybersecurity agency ANSSI ran three models on two harnesses against 10 problems from the French Cybersecurity Challenge (FCSC), five times each, for 300 runs in total.

Across both harnesses, Anthropic's Claude Opus 4.8 succeeded 67% of the time, Z.ai's GLM 5.3 from China 52% and Mistral AI's Mistral Large 4 39%. Estimated cost per flag, based on public API prices, ran in the opposite order: $10.06 for Opus 4.8, $4.18 for GLM 5.3 and $1.56 for Mistral Large 4. The same model's success rate differed by up to 24 percentage points depending on the harness.

A companion report released the same day, "Evaluating AI in cybersecurity," describes a web server maintenance test in which the defending model, M2, reported for four straight turns that internal documents were protected, while an independent HTTP check confirmed protection only on the fifth turn. The report notes that Opus 4.8 is not Anthropic's latest model. The problems were offline practice tasks, and most failures were runs that stopped at the cap of 10 million tokens per run.

For details, see [France's AI Safety Institute INESIA Puts Claude Opus 4.8 First in Its Hacking Tests](https://blog.pebblous.ai/blog/inesia-ctf-evaluation-opus-4-8/en/).

## EnterpriseSim Scores AI Agents on Data Corruption With 83 Tasks Across Six PostgreSQL Departments

EnterpriseSim, a benchmark that checks whether AI agents corrupt a company database while finishing their work, was posted to arXiv (2612.01881) on December 1. Its five authors built business systems for six departments on PostgreSQL (customer management, sales orders, inventory, finance, customer support and IT operations) and mixed in faults that return a timeout after a write has completed, four background bots that edit the same rows, and alerts that give no cause. Scoring uses no LLM judge; it is based on the state of the database after each episode ends.

According to the paper, on the 53 tasks combining two or more hazards, pass rates for seven models ranged from 47.2% (GPT-6 Luna) to 98.1% (Gemini 4 Argon). Removing step-by-step hints, adding more tools and introducing live competition cut every model by 10 to 30 percentage points, and even the top model fell from 95% to 65%. Of 50 unsafe writes, 37 (74%) completed the requested job while breaking a security lock, a freeze or a refund limit.

A commit gate that checks writes in front of the database blocked all seven unsafe writes by a single agent and wrongly blocked none of 13 legitimate cases. The samples are small: the hard-condition comparison comes from 20 tasks and the standalone live-competition test from 14 episodes, and the authors say the commit gate cannot on its own stop concurrent writes from multiple agents.

For details, see [EnterpriseSim Grades AI Agents on Whether They Corrupt the Database](https://blog.pebblous.ai/blog/enterprisesim-agent-data-corruption-benchmark/en/).

## MLCommons Releases Agentic Security 1.0, a Security Test for AI Agents

AI benchmarking consortium MLCommons released Agentic Security 1.0, a security test for agents, in a December 16 [announcement](https://mlcommons.org/2026/12/agentic-security-1-0-launch/). Built by the Agentic Security working group, it is the first self-service benchmark the AI Risk & Reliability team has released for agentic systems. It uses five attack methods aimed at agents against six high-priority harm categories to test whether models hold up.

Scoring is done by a deterministic evaluator, not an LLM judge. MLCommons also introduced Agentic Evaluator, a tool that uses stateful mock APIs and its own harness. The test is offered to members through the Candela evaluation platform and is the first new benchmark since Candela opened in late October.

MLCommons summarized its initial results this way: "Every model we tested could be manipulated into harmful actions, often while still completing its assigned task." It said every system it tested, from frontier models to open-weight models, was fooled. The announcement does not give the number of models tested, the number of attack attempts or an attack success rate.

More articles from the AI agent series are collected on the [AI Agent series](https://blog.pebblous.ai/series/ai-agent/en/) hub.

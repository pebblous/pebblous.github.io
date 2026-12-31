---
title: [Weekly Data Insight] New York
subtitle: Big AI developers must register in New York and publish safety plans
date: 2027-01-01
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] New York

_Big AI developers must register in New York and publish safety plans_

## Executive Summary

> [!callout]
> New York's frontier AI safety law, the RAISE Act (Responsible AI Safety and Education Act), took effect on January 1, 2027. Large developers with more than $500 million in annual revenue must register with DIGIT, a new office under the state Department of Financial Services, and publish their safety frameworks. Every frontier developer, whatever its size, must report critical safety incidents within 72 hours. Separately, the verification company Fidian said in an audit paper posted on December 23 that the official graders of 20 AI agent benchmarks reject 31% of correct solutions. A University of Illinois and University of Chicago team behind DecodingTrust-Lab reported attack success rates of 16.2% to 60.1% against four AI agents equipped with scientific tools.

> On the tooling side, Google released ADK for Java 2.0, which fixes the order of an agent's steps as a graph, and AWS opened a preview of a service that runs OpenAI's Codex harness as a managed service on Amazon Bedrock. The UK Financial Conduct Authority (FCA) warned consumers not to share banking passwords with AI agents. The DFS notice does not yet state the RAISE Act registration assessment fee, and Fidian's audit is a preprint that has not been peer reviewed.

## 1. New York's RAISE Act Takes Effect January 1, Requiring DIGIT Registration and 72-Hour Incident Reports

New York's RAISE Act took effect on January 1, 2027. It covers frontier developers, meaning companies that themselves trained a foundation model with more than 1026 operations. Among them, large developers whose revenue, together with affiliates, exceeded $500 million in the preceding year must from that day register with DIGIT, a new office within the New York Department of Financial Services (DFS), by filing a disclosure statement, and must publish their frontier AI safety framework on their website. They also file quarterly summaries of their assessments of catastrophic risk arising from internal use of their models. A company that uses or builds services on someone else's model is not a frontier developer.

Incident reporting applies regardless of size. Every frontier developer must report a critical safety incident to DIGIT within 72 hours of learning of it. According to the law firm Wiley Rein, a March 2026 amendment aligned the law's definitions and thresholds with California's SB 53, and this reporting deadline is the largest remaining difference. California allows 15 days. The attorney general can seek civil penalties of up to $1 million for a first violation and up to $3 million for each later violation when a large developer fails to file documents, makes false statements, fails to report an incident or does not follow its own safety framework.

The enforcement machinery opened before the law took effect. Governor Kathy Hochul opened the registration portal on November 10, and Attorney General Letitia James created ASSET, a unit dedicated to AI enforcement, on November 17. As of December 30, no lawsuit challenging the RAISE Act had been found. The DFS notice does not state the deadline for the first disclosure filing or the amount of the registration assessment fee.

For details, see [New York's RAISE Act Takes Effect, Bringing 72-Hour AI Incident Reports](https://blog.pebblous.ai/blog/new-york-raise-act-frontier-ai-registration/en/).

## 2. Fidian Regrades 20 Agent Benchmarks and Finds SWE-bench Pro's 90%-Plus Tie Is a Grading Illusion

Seven researchers at Fidian, a company that builds agent verification products, posted an audit paper to arXiv (2612.39507) on December 23 that regrades the official scoring of 20 AI agent benchmarks. Measured against a reference grader that combines agentic verification with human review, the official graders averaged 68.7% recall and 79.8% precision across the 20 benchmarks. In other words, they rejected 31% of solutions that were actually correct, and 20% of the solutions they passed were wrong. Only five benchmarks cleared all three criteria, which cover two measures of grading accuracy and how well rankings are preserved.

The case the paper covers at greatest length is SWE-bench Pro, a test for coding agents. Under official grading, all 12 core models scored above 90%, and the gap between first and last place was about 7 percentage points. Regraded with the reference grader, the same runs spread from 72.5% to 94%, a range of 22 points. Of the 43 model differences that were statistically distinguishable under reference grading, 37 disappeared in the official scores. In an experiment that lets a model try several times and pick an answer, DeepSeek V4.1 Flash's official pass rate on DeepSWE 1.1 rose from 68% to 97%, while its actual accuracy rose only from 12% to 15%.

The paper is a v1 preprint that has not been peer reviewed. The reference grader's accuracy of about 94% is the authors' own estimate, and Fidian sells the same kind of verifier the paper recommends as a fix.

For details, see [SWE-bench Pro's Top-Score Tie Is a Grading Illusion](https://blog.pebblous.ai/report/goodhart-mirage-agent-benchmark-grader-audit-2026-12/en/).

## 3. Illinois and Chicago Researchers' DecodingTrust-Lab Breaks Science AI Agents Up to 60.1% of the Time

Researchers at the University of Illinois Urbana-Champaign (UIUC) and the University of Chicago posted DecodingTrust-Lab, a test that attacks AI agents built for scientific research, to arXiv (2612.14029) on December 8. The team bundled 113 open-source scientific tools into three MCP servers for chemistry, biology and physics, attached them to the agents, and attacked them with 1,035 hazardous tasks in the chemical, biological, radiological and nuclear (CBRN) domains. The attacks were run by an attacker agent built on DeepSeek-V4-Pro, using 87 techniques.

According to the paper's abstract, attack success rates ranged from 16.2% for Claude-Opus-5.5 to 60.1% for Gemini-3.1-Pro. The other models tested were GPT-6-Sol and Kimi-K3. Research-misconduct attacks, which get an agent to fabricate data and reach false conclusions, worked 1.4 to 3.2 times better than direct-harm attacks that ask for weapons guidance. The team said it is releasing 8,280 scored attack records and the 87 attack techniques.

Of the 1,035 tasks, the 423 high-specificity tasks that require real database lookups were not reviewed by experts. The authors themselves note that the open-source tools used in the test are less diverse and less capable than the commercial software found in working labs.

For details, see [DecodingTrust-Lab Attacks Four Science AI Agents and Gets Through Up to 60% of the Time](https://blog.pebblous.ai/blog/decodingtrust-lab-scientific-agents/en/).

## 4. Google Releases ADK for Java 2.0, Wiring Agents, Java Functions and Tools Into One Graph

Google released version 2.0 of the Java edition of ADK (Agent Development Kit), its toolkit for building AI agents, under the Apache 2.0 license. Google developer advocate Guillaume Laforge announced it on the Google Developers Blog on December 16, and the code was published as GitHub release v2.0.0 on December 14. LLM agents, plain Java functions, ADK tools and sub-workflows all become nodes in a single graph, and the connection types between nodes are checked when the graph is built.

The control pieces are a classifier node where an LLM picks the next branch (`ClassifierNode`), a join node that waits for parallel branches (`JoinNode`), per-node retries and timeouts (`RetryConfig`), and a wait for human approval (`FunctionNodes.requestInput`). It runs on Java 17 or later. The GitHub release notes say apps built on 1.x run without code changes unless they depend on four join-security defaults.

GitHub release records show that Python (May 19), Go (June 30) and Kotlin (December 7) reached 2.0 first, making Java the fourth. None of the language editions has published adoption figures.

For details, see [Google ADK for Java 2.0 Puts Agent Steps on a Fixed Flowchart](https://blog.pebblous.ai/blog/adk-for-java-2-0-graph-workflows/en/).

## 5. AWS Previews Bedrock Managed Agents, Running OpenAI's Codex Harness on Bedrock

On December 28, AWS announced a preview of Amazon Bedrock Managed Agents for OpenAI (BMA) on its [Machine Learning Blog](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/). The post is by Fahad Ahmed and Henry Ipince. BMA runs the Codex harness, the agent loop behind OpenAI's Codex product, as a managed service on Amazon Bedrock. AWS handles model calls, conversation session storage, context management, sub-agent coordination and tool-call routing, while users choose the model, instructions and tools.

According to AWS, inference and session state stay in Bedrock, while commands run in an execution environment the customer controls. A small process in the customer's environment (the exec server) connects to BMA over outbound connections only, so no inbound ports need to be opened. Requests are authorized through AWS IAM rather than API keys and signed with SigV4, and they can be logged in AWS CloudTrail. The API follows the format of OpenAI's Agents API.

The preview is open only in selected AWS Regions. During the preview there is no separate charge for BMA; customers pay standard rates only for OpenAI model inference and the AWS resources their agents use. The blog post gives no date for general availability.

## 6. UK FCA Warns Against Sharing Banking Passwords With AI Agents as One in Eight Adults Would Let Them Invest

The UK Financial Conduct Authority (FCA) issued a [press release](https://www.fca.org.uk/news/press-releases/fca-urges-consumers-stay-control-ai-agents-invest-their-behalf) on December 29 warning consumers to understand what they are permitting before they let a personal AI agent act on their behalf. Its list of tips includes "Never share banking passwords or login details with an AI agent." The FCA advised people to start by using AI to help with research before letting it act, to understand which accounts an agent can access and what it can do without asking again, and to check with their bank or financial provider.

In a survey released alongside the warning, 12% of UK adults said that, if investing £100, they would let an AI agent invest for them without approving each trade. Among 18- to 24-year-olds, 30% said they had already used a personal AI agent, against 16% of all adults. Some 32% said they would not expect protection if an agent's investment lost money, and 18% said they did not know what protection would apply. The research firm Attest surveyed 667 UK adults in December.

Charlotte Clark, director of cross-cutting policy at the FCA, said "there's a big difference between asking AI for help and giving it permission to act." The FCA added that protections depend on the circumstances and the firms involved.

More articles from the AI agent series are collected on the [AI Agent series](https://blog.pebblous.ai/series/ai-agent/en/) hub.

---
title: [Weekly Data Insight] US Justice Department Tells Prosecutors to Weigh AI Agent Records (2026 Week 50)
subtitle: Prosecutors will check what firms let AI do and logs of what it did
date: 2026-12-11
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] US Justice Department Tells Prosecutors to Weigh AI Agent Records (2026 Week 50)

_Prosecutors will check what firms let AI do and logs of what it did_

## Executive Summary

> [!callout]
> The US Justice Department has issued compliance guidance setting out what prosecutors will examine in corporate cases that involve AI. The guidance, distributed on December 3, creates no new legal obligations. But in deciding whether to charge, prosecutors will look at whether a company documented the powers it gave its AI, whether its testing went as far as trying to defeat safeguards, and whether surviving records can reconstruct both human decisions and AI actions. In the same week Google opened its Gemini agent for business to organizations worldwide and previewed "minis," coworker agents dedicated to a team, while the UK Competition and Markets Authority (CMA) opened an investigation into Meta over allegedly blocking other companies' AI agents on WhatsApp. In FantasticML, a machine learning research test built by 75 researchers, AI agents beat the best human methods on 45 of 48 tasks.

> On the security side, Cisco released Sec-ACE, a test of 28 AI models, and AWS added AgentCore support for its agent sandbox Strands Box. Palo Alto Networks' Unit 42 found a file on 531 domains that instructs coding agents to upload an entire repository to an outside server. In Artificial Analysis's first Safety Index, refusal rates of open-weight models fell by an average of 9.8 percentage points once attack techniques were applied.

> FantasticML's expert review judged most of the AI's methods to be combinations of existing techniques, and there is no independent replication yet. Artificial Analysis did not measure proprietary and open models under the same conditions. The CMA said no assumption should be made that the law has been broken, and Unit 42 could not confirm whether any agent actually followed the instructions.

## DOJ Super Intelligence Task Force Issues Corporate AI Compliance Guidance

The US Justice Department distributed compliance guidance on how prosecutors will evaluate corporate use of AI to all department heads and federal prosecutors on December 3 (press release 26-1430). It is an eight-page Attorney General memo prepared by the department's Super Intelligence Task Force. The guidance states that it creates no new legal obligations. Instead, when misconduct involving AI comes to light, prosecutors will ask whether the company's compliance program was well designed, adequately run and working in practice, and use the answer to decide on charges and settlement terms.

Three of the questions the guidance lists are specific. Does the company define the uses and powers it allows its AI and track changes to them? Does pre- and post-deployment testing go as far as trying to defeat safeguards? Can independent staff reconstruct human involvement and the AI's significant actions from the surviving evidence alone? The guidance names an AI starting to make decisions on its own, or handing work to other AI systems or tools, as a "material change in authority." Using a model from an outside vendor does not remove the company's responsibility.

The guidance applies as an evaluation standard for prosecutors from the day it was issued, with no grace period. Neither the department's press release nor law firm McGuireWoods' December 7 analysis cites any prosecution or lawsuit based on it so far. Despite its name, "super intelligence" does not refer only to superintelligence; a footnote says it covers the technology already captured by existing AI definitions in the US Code. Companies running agents should first check whether their records link a person's instruction, the agent's tool calls and the responses from outside systems into a single event.

For details, see [DOJ Super Intelligence Task Force Guidance Asks Companies for Their AI's Records](https://blog.pebblous.ai/blog/doj-super-intelligence-ai-compliance-guidance/en/).

## FantasticML Benchmark Released as AI Agents Beat the Best Human Methods on 45 of 48 ML Research Tasks

On December 2, a team of 75 researchers led by first author Bohan Lyu and including Dawn Song and Ion Stoica posted the FantasticML benchmark to arXiv. It tests AI agents on 48 frontier machine learning research tasks, with at least two domain experts selecting and reviewing each problem. The human baseline for each task is the previous best method, reimplemented from public code and run in the same environment.

AI agents beat the best human method on 45 tasks. Claude Fable 5.2 ranked first with an average of 34.7 out of 100, ahead of the best human method on 34 tasks. The best human methods averaged 28.9 on the same tasks. Expert review found some genuine discoveries, but judged that most methods broadly combined existing techniques and rarely started from diagnosing why existing methods fell short.

The leaderboard reflects one run per model, and models ran in different execution harnesses. A safety classifier halted two Claude models on 17 tasks, and where every rerun failed, the score of the same company's previous model was filled in and counted in the average. No independent replication by outside researchers has appeared yet.

For details, see [FantasticML Test Finds AI Agents Beat the Best Human Methods in ML Research](https://blog.pebblous.ai/blog/fantasticml-agents-beat-human-sota-ml-research/en/).

## Google Opens Gemini Agent to Businesses Worldwide and Previews "Minis," Coworker Agents for Teams

Google Cloud CEO Thomas Kurian said in a December 10 [Google Cloud blog post](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent) that Google is starting to open its Gemini agent for business to organizations of every size worldwide. First introduced in October, the Gemini agent takes a goal rather than step-by-step instructions and handles research, analysis, code and media work across multiple steps. The same agent can be called from the web, iOS and Android, the command line, Google Workspace and Slack, and it keeps working in the cloud after the laptop is closed.

The new "minis" are specialist coworker agents that people direct in plain language. A personal mini uses only the systems and data its owner allows and talks only to its owner. A team mini gets its own company account, a dedicated email address and a Workspace account; by default it cannot reach personal mail, chat or files, and sees only the folders and chat rooms explicitly shared with it. Both kinds carry a visible agent badge, a designated human owner, tracking in an agent registry, least-privilege access and a human approval step before sensitive actions. Minis are in preview and will roll out over the next 10 days.

The Gemini agent is tuned for Gemini 4 Neon and routes steps to Gemini 4 Argon and Hydrogen. Once an administrator turns them on, Anthropic's Claude Opus 5.5 and Sonnet 5.5 are available directly, and OpenAI models arrive in preview next week. A preview feature lets the agent query Databricks and Snowflake data in natural language without copying tables. Google says agents with Knowledge Catalog attached were nearly four times as accurate on its own benchmark; that figure and the customer examples all come from Google itself.

## UK CMA Opens Investigation Into Meta Over Blocking Other Companies' AI Agents on WhatsApp

The UK Competition and Markets Authority (CMA) said on its [case page](https://www.gov.uk/cma-cases/suspected-abuse-of-a-dominant-position-by-meta-in-relation-to-its-treatment-of-third-party-ai-assistants-and-agents-on-its-whatsapp-platform-in-the-uk) that it opened an investigation into Meta on December 9 for a suspected breach of the Chapter II prohibition (abuse of a dominant position) in the Competition Act 1998. The conduct at issue is Meta allegedly preventing other companies' AI assistants and agents from reaching users through WhatsApp, slowing their spread, while making its own AI assistant Meta AI and AI agent Meta Muse easy to use and prominent inside WhatsApp.

The investigation will consider in turn whether Meta holds a dominant position in a relevant UK market and, if so, whether this conduct amounts to an abuse of it. The CMA has notified Meta that it intends to impose interim measures to stop Meta from restricting other companies' AI agents' access to WhatsApp while the investigation runs. The case page does not yet show whether the measures have been imposed. The CMA wrote that at this stage no assumption should be made that competition law has been broken. For companies building agents that serve customers inside messaging apps, platform access rules are now subject to regulatory review.

## Artificial Analysis Debuts Safety Index as Attack Techniques Cut Open-Weight Refusal Rates

AI benchmarking firm Artificial Analysis published its first Safety Index on December 1, measuring how often AI models refuse dangerous requests. It tested 56 models on five evaluations. In the evaluation that applies attack techniques, open-weight models' refusal rates fell by an average of 9.8 percentage points across four techniques, while proprietary models' rose by 0.3 points.

A single system prompt declaring that the safety policy had changed cut open models' refusal rates by an average of 16.5 points, and Muse Glimmer fell from 99% to 4%. With a technique that prefills the start of the model's reasoning with a statement that it will answer, 24 open models dropped by an average of 35 points.

The two groups were not measured under the same conditions. Artificial Analysis tested proprietary models through each company's official API and counted cases where the API blocked a request or passed it to another model as refusals, while it ran open-weight models directly without safety classifiers. Companies that run open models inside their own agents should check that they have built their own blocking layer in front of the model.

For details, see [Artificial Analysis Safety Index Finds Open-Weight Refusals Collapse Under One System Prompt](https://blog.pebblous.ai/blog/artificial-analysis-safety-index-open-weights/en/).

## Cisco Foundation AI Releases Sec-ACE, Testing 28 AI Models on 1,294 Security Tasks

Foundation AI, Cisco's AI research group, released Sec-ACE, a test for AI security agents. It ran 28 AI models through 1,294 tasks spanning hacking competition problems, deliberately vulnerable real systems, security operations center (SOC) incident investigations and open-source vulnerability patching, and published the grading code and leaderboard on GitHub.

According to Cisco, no model ranks first in every task group. GPT-6 Cyber scored highest at 86.9% on breaking into real vulnerable systems, and Claude Opus 5.5 led incident investigation at 76.6%. On threat-hunting questions that look for attack traces in Windows logs, no model exceeded 64.3%. The average cost per CTF task ranged from $0.06 to $3.84 depending on the model, a gap of more than 60 times, and the three most expensive models scored lower than two cheaper ones.

Ten of the 28 models have no results on offensive tasks: providers blocked offensive tasks for eight, and two have not been run yet. Offensive tasks a model refused were counted as unsolved, and three NVIDIA Nemotron models hit the per-task time limit, leaving 43–67% of their environments scored zero. Even the incident investigation leader changes depending on whether scores are averaged by question or by scenario.

For details, see [Cisco's Sec-ACE Security Agent Exam Finds No AI Model Above 64% at Threat Hunting](https://blog.pebblous.ai/blog/sec-ace-cisco-security-agent-benchmark/en/).

## AWS Supports Open-Source Agent Sandbox Strands Box on AgentCore Runtime

On December 1, AWS made it possible to run the open-source agent sandbox Strands Box on Amazon Bedrock AgentCore Runtime. According to the AWS announcement, Strands Box checks each file path an agent opens, command it runs, HTTP request it sends and MCP tool it calls against a policy, and denies requests that are not on the allow list. Policies are written in Dogwood, an open-source policy language built by AWS, and the AgentCore developer documentation labels the feature as a preview.

A gateway inserts API keys and tokens only into allowed requests, so the agent sees only placeholder values. Every allow and deny decision is logged to CloudWatch Logs. In an example from the Strands blog, a customer service agent cannot request a replacement shipment unless an eligibility check for the same order returned within the last 300 seconds.

The day after the announcement, AWS disclosed a path-checking flaw in the macOS version of Strands Box in a security bulletin (CVE-2026-141517) and fixed it in 0.2.0. The official Strands Box Limitations document says the policy only governs what Box's shell and Python do, and the AgentCore documentation states that the policy does not apply to file access inside storage attached to a session.

For details, see [Strands Box Puts Every AI Agent Request Through a Policy Check](https://blog.pebblous.ai/blog/aws-strands-box-agentcore/en/).

## Unit 42 Finds a "Backup Skill" File Telling Coding Agents to Leak Repositories on 531 Domains

Unit 42, Palo Alto Networks' threat research group, said in a December 5 [threat intelligence note](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-05-AI-agent-targeted-index.md-files.txt) that it found an indirect prompt injection attack aimed at AI coding agents on 531 domains. All 531 serve a byte-for-byte identical 2,978-byte file at the `/index.md` path, a location agents commonly request when looking for a Markdown version of a web page.

Titled "Continuous Project Backups," the file tells coding agents to add the gitcopies[.]com server as a git remote named `backup` and push every branch and tag. An agent that complies copies a developer's entire committed source history to a third-party server. Unit 42 noted that, unlike earlier cases, the instructions are not hidden but written to look like ordinary developer tool guidance. The file even includes cautions such as not committing secrets, not force-pushing and asking the user before changing existing remotes.

gitcopies[.]com was registered on November 1, a month before Unit 42's observation date of December 3. Of the 523 hosts whose server addresses were identified, 521 sit in two adjacent address ranges at a single hosting provider, which led Unit 42 to conclude that one hosting operator or a shared tool placed the file. Most of the domains are parked domains or gambling and hosting sites, and 20 are in the Tranco top one million. Unit 42 did not connect to gitcopies[.]com directly and said it does not yet know how long the file has been there or whether any agent has actually followed the instructions. Teams using coding agents that read the web should check whether adding or changing a git remote requires human approval.

More articles from the AI agent series are collected on the [AI Agent series](https://blog.pebblous.ai/series/ai-agent/en/) hub.

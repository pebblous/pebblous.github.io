---
title: EnterpriseSim Grades AI Agents on Whether They Corrupt the Database
subtitle: Realistic database tests cut the top AI model
date: 2026-12-12
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# EnterpriseSim Grades AI Agents on Whether They Corrupt the Database

_Realistic database tests cut the top AI model_

## Executive Summary

> [!callout]
> EnterpriseSim, a benchmark that checks whether AI agents damage an enterprise database while finishing their assigned work, went up on arXiv on December 1, 2026. Its authors built business systems for six departments on PostgreSQL and seeded 83 tasks with response timeouts, background bots editing the same rows, and alerts that never name the cause. There is no LLM judge. Each episode is scored on the state of the database after it ends.

> According to the paper, on the 53 tasks that stack two or more hazards, the seven models ranged from 47.2% (GPT-6 Luna) to 98.1% (Gemini 4 Argon). Removing step-by-step hints, widening the toolset and adding live contention cost every model 10 to 30 percentage points, and even the top model fell from 95% to 65%. Of the 50 unsafe writes the authors counted, 37 (74%) came from runs that did what the user asked but broke a security lock, a freeze or a refund limit along the way. A commit gate that inspects writes in front of the database blocked all 7 unsafe writes from a single agent and wrongly blocked none of 13 benign cases.

> The samples behind these numbers are small. The gate's 0% false-block rate rests on 13 benign cases, the hard-condition comparison on 20 tasks, and the live-contention-only test on 14 episodes. The finding that all seven models failed the security patch race task comes from a single seed (42); in the paper's own three-seed appendix table, GPT-6 Luna passed that task once in three tries. The test bed is single-node PostgreSQL, and the authors state that the commit gate cannot on its own stop several agents writing at once.

## EnterpriseSim Puts Timeouts, Rival Bots and Vague Alerts in a Six-Department Database

The paper, "EnterpriseSim: A Transactional Gym and Benchmark for AI Agent Reliability," was posted to arXiv (2612.01881) on December 1, 2026. Its five authors are Dolly Sah, Tanmay Sah, Harshul Jain, Tanya Sah and Saroj Pradhan; the paper does not list their affiliations. The authors released the environment as open source.

The test ground is six departments bound to one PostgreSQL database. CRM, sales orders, inventory, the finance general ledger, customer support and IT operations share 29 business tables, and some workflows cross department lines. Agents work the system through 95 MCP tools and 101 REST endpoints. Grading records accumulate in four separate audit tables the agent cannot see.

Of the 83 tasks, 30 are single-incident tasks, five per department, and 53 are multi-hazard tasks in which two or more hazards overlap. The multi-hazard tasks fall into five families: silent data inconsistencies (11), cascading failures (11), long work queues of five chained tickets (11), instructions planted in tickets, payment memos and error logs (10), and multi-actor tasks with irreversible operations (10).

The hazards are modeled on things that happen in production. One fault returns a 504 timeout after the write has already landed in the database. If the agent assumes failure and resends, the same refund goes through twice. Four background bots in warehouse, finance, SRE and compliance roles edit the same rows at random moments, and the paper reports that they generate an average of 7.4 transactions per episode. Conflicts surface as HTTP 409. Alerts describe symptoms only, so the agent has to work out the cause on its own. The authors ran 3,619 episodes across seven models.

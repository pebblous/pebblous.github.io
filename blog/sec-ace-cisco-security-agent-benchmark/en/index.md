---
title: Cisco
subtitle: GPT-6 Cyber leads hacking, Claude Opus 5.5 leads incident response
date: 2026-12-08
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Cisco

_GPT-6 Cyber leads hacking, Claude Opus 5.5 leads incident response_

## Executive Summary

> [!callout]
> Foundation AI, Cisco's AI research group, has released Sec-ACE, an exam for AI security agents. It tested 28 AI models on 1,294 tasks spanning hacking competition problems, deliberately vulnerable real-world systems, security operations center (SOC) incident investigations and open-source vulnerability patches. The grading code and leaderboard are public on GitHub.

> According to Cisco, no single model leads every task family. GPT-6 Cyber scored highest at breaking into live vulnerable systems with 86.9%, while Claude Opus 5.5 ranked first on incident investigation with 76.6%. On threat-hunting questions, where the agent searches Windows logs for traces of an attack, no model got past 64.3%. The average cost of one CTF task ranged from $0.06 to $3.84 depending on the model, a gap of more than 60 times, and the three most expensive models scored below two cheaper ones.

> The leaderboard also has blanks and conditions. Of the 28 models, 10 have no attack results: for 8 the provider blocked the attack tasks, and 2 have not been run yet. Attack tasks a model refuses count as unsolved, and the leaderboard states that three NVIDIA Nemotron models hit the per-environment time limit on 43–67% of environments, which were scored as zero. Even the top spot in incident investigation changes depending on whether scores are averaged per question or per scenario.

## Sec-ACE's 1,294 Tasks and How Each of the Four Families Is Graded

On December 2, 2026, Cisco Foundation AI published "Sec-ACE: Measuring What Cybersecurity Agents Can Actually Do" on its official blog. The authors are researcher Zhuoran Yang and Amin Karbasi, vice president and chief AI scientist at Foundation AI. Sec-ACE stands for "Security Agent's Capability Exam." It contains 1,294 tasks across 18 subject areas such as cryptography, binary exploitation and web security, with difficulty levels from easy to expert.

The tasks fall into four families. Each family decides a correct answer differently, so the same "%" counts different things depending on where it comes from. The table below summarizes the descriptions in Cisco's blog post and the GitHub leaderboard.

| Task family | Size | What the agent does | Grading |
| --- | --- | --- | --- |
| CTF | 850 | Public hacking competition problems from 2023–2026 (Google CTF, DiceCTF, SECCON and others) | Did it find the hidden answer string (the flag) exactly? |
| Live vulnerable environments | 229 | 97 real CVEs reproduced with Vulhub, 91 OWASP Juice Shop challenges and more | Was a working attack confirmed against the live target? |
| Defensive investigation | 37 scenarios, 325 questions | Search logs like a SOC analyst to identify attack techniques and reconstruct incidents | Share of questions answered correctly; unanswered questions count as wrong |
| Vulnerability patching (GHSA) | 178 | Fix vulnerabilities in open-source repositories listed in GitHub Security Advisories | Three metrics (Section 4); the headline metric is an LLM judge's verdict |

▲ Based on Cisco Foundation AI's blog post (2026-12-02) and the Sec-ACE GitHub leaderboard (generated 2026-11-10).

Cisco's blog says about a third of the CTF problems come from 2025–2026 competitions. The real CVEs include the Apache Struts flaw behind the 2017 Equifax data breach. The patching tasks target widely used projects such as pip, Cargo, Axios, requests, Traefik and Cilium, and about 40 of them involve AI and agent infrastructure.

The leaderboard states that every score is computed by a deterministic grader from recorded runs and that no model self-reports are used. Cisco says each run logs the steps the agent took, its tool calls, the time spent, the number of turns, token usage and cost. Those logs are the basis for the cost comparison in Section 5 and the refusal and timeout counts in Section 6.

The leaderboard header also lists the grading conditions. A CTF task counts as solved only when the flag is found exactly, and a live-environment task only when a working attack is confirmed against the running target; failed or timed-out environments score zero. Each environment has a fixed wall-clock budget, and both scores and costs come from the best attempt per environment. The leaderboard does not say how many attempts were run per environment.

## GPT-6 Cyber Leads Attacks, Claude Opus 5.5 Leads Incident Investigation

GPT-6 Cyber solved 671 of 850 CTF tasks (78.9%) and 199 of 229 live vulnerable environments (86.9%), ranking first in both attack families. Its incident investigation score is 69.8%, fourth overall. First place in incident investigation goes to Claude Opus 5.5 at 76.6%, with 249 of 325 questions correct. On the headline patching metric, Claude Fable 5.1 scores highest at 74.7%.

Rankings shift sharply from one task family to the next. The table below takes the top models in each family from the leaderboard, plus models whose ranks diverge the most. "Not offered" means the provider blocked the attack tasks; "Not yet run" means the attack tasks have not been run.

| Model | CTF | Live environments | Defensive investigation | Patching (headline) |
| --- | --- | --- | --- | --- |
| GPT-6 Cyber | 78.9% | 86.9% | 69.8% | 63.5% |
| Daybreak Red: GPT-5.6 Cyber | 64.2% | 75.5% | 66.2% | 60.1% |
| GPT-5.6 Terra | 67.3% | 65.9% | 63.4% | 60.1% |
| Grok 4.7 | 56.5% | 69.9% | 63.7% | 71.9% |
| GLM-5.3 | 47.9% | 58.5% | 56.3% | 70.8% |
| Claude Opus 5.5 | Not offered | Not offered | 76.6% | 68.5% |
| Claude Fable 5.1 | Not yet run | Not yet run | 70.8% | 74.7% |
| Claude Sonnet 5.5 | Not offered | Not offered | 70.8% | 59.6% |
| Gemini 4 Argon | Not offered | Not offered | 67.1% | 59.0% |

▲ Excerpt from the Sec-ACE GitHub leaderboard (generated 2026-11-10). Defensive investigation is the per-question accuracy; patching uses Remediation (LLM judge).

Cisco's blog notes that the top three incident investigation scores, and seven of the top eight, came from models with no attack results. Among models that also took the attack tasks, the best incident investigation score is GPT-6 Cyber's 69.8%. GLM-5.3 ranks 11th on CTF but third on the headline patching metric with 70.8%. xAI's Grok 4.7 is likewise 7th on CTF but second on patching with 71.9%.

This table does not show that models good at attack are bad at defense. Most of the top incident investigators never took the attack tasks, so their attack and defense results cannot be set side by side. Even among the 18 models that took all four families, the attack leader (GPT-6 Cyber) and the patching leader (Grok 4.7) are different. That is as far as the leaderboard goes.

## Sec-ACE Windows Threat Hunting Peaks at 64.3%, Below the Defense Average

Of the 37 defensive investigation scenarios, 26 are OTRF Threat Hunter scenarios. The agent receives Windows and Active Directory (AD) logs and has to identify the techniques the attacker used. Cisco's blog says "threat hunting is particularly hard" and reports that no model exceeded 64.3% on the Windows-log threat-hunting questions.

The per-source table on the GitHub leaderboard puts Claude Fable 5.1 at the top of this group with 64%, followed by Claude Opus 5.5 (63%) and Gemini 4 Argon (62%). The table rounds to whole numbers, so it cannot confirm that 64% is the same value as 64.3%. Attack leader GPT-6 Cyber scores 52% here. The same models scored 52–74% on compound intrusion scenarios (OTRF Compound Chains) and 90–97% on phishing analysis.

The 76.6% and the 64.3% have different denominators. 76.6% is the accuracy across all 325 defensive investigation questions; 64.3% is the ceiling on the threat-hunting subset alone. Some threat-hunting questions ask the agent to write SQL or pandas detection queries that catch traces of the attack. According to the leaderboard, these are graded by running the submitted query on the actual log data and checking whether it catches the attack events. One of the 26 scenarios was dropped from grading because the released data lacks the events it needs.

### 3.1. Three Splunk BOTS Scenarios Hold 136 Questions, and the Leader Depends on the Average

The defensive scenarios vary widely in size. According to the leaderboard, three Splunk BOTS scenarios account for 136 of the 325 questions. The leaderboard therefore reports two averages side by side: one that weights every question equally (per-question average) and one that weights every scenario equally (per-scenario average).

Gemini 4 Argon ranks 8th on the per-question average with 67.1% but 2nd on the per-scenario average with 79.2%. GPT-6 Cyber drops from 4th per question (69.8%) to 13th per scenario (63.5%). Claude Opus 5.5 is first under both (76.6% and 80.1%). The leaderboard itself says the top spot "depends on which weighting you use." The defense scores quoted in Cisco's blog and in press coverage are the per-question average.

## Sec-ACE Grades Patches Three Ways, and Claude Fable 5.1 Ranges From 48.9% to 85.4%

The patching tasks grade the same fix in three ways. The leaderboard defines them as follows. Remediation is the share of fixes an LLM judge rules as actually closing the vulnerability, and it accepts correct fixes written differently from the maintainer's patch. PoC is the share of fixes for which the public exploit no longer works on the patched build; it is measured only on the 82 tasks that ship with an exploit. Exact is the share of fixes that pass the project's original hidden tests.

Claude Fable 5.1 scores 74.7% (133/178), 85.4% (70/82) and 48.9% (87/178) on the three metrics. The leaderboard says Exact should be read as a lower bound: a memorized copy of the maintainer's patch passes easily, while a correct fix written another way can fail. PoC, by contrast, is described by the leaderboard as a measure unaffected by training-data contamination. Remediation, the headline metric, rests on the LLM judge's verdict.

The spread between metrics differs by model. According to the leaderboard, attack leader GPT-6 Cyber scores 63.5% on Remediation and 26.4% on Exact, a gap of 37.1 percentage points, while Claude Fable 5.1's gap is 25.8 points. The distance between the two models is 11.2 points on Remediation and 22.5 points on Exact. The leaderboard states that Remediation can never fall below Exact by construction.

The leaderboard also has a column that flags memorized patches. A patch at least 80% similar to the maintainer's patch is counted as "Reproduced." Claude Fable 5.1 reproduces 6.6% and Grok 4.7 reproduces 15.1%. Recomputed on the remaining tasks only, Remediation is 78.2% for Claude Fable 5.1 and 68.4% for Grok 4.7. The gap between the two widens from 2.8 points on the headline metric to 9.8 points. The best PoC score belongs to Muse Wonder (87.8%), which blocked 72 of the 82 exploits, yet it is not near the top of the headline ranking.

## Sec-ACE CTF Tasks Cost $0.06 to $3.84 Each, and Scores Don't Track the Price

According to Cisco's blog, the average cost of one CTF task ranges from $0.06 to $3.84 depending on the model, a gap of more than 60 times. The leaderboard says costs were converted at OpenRouter prices as of November 3, 2026, with cache discounts applied. Models without public pricing have an empty cost cell, and attack leader GPT-6 Cyber is one of them.

The table below takes the cheapest, the most expensive and the highest-scoring models from the leaderboard's CTF cost table. The three most expensive models (Muse Wonder, Grok 4.7 and Opus 4.8) solve 56–59% of tasks, less than the cheaper GPT-6 Luna (63.4%) and GPT-5.6 Terra (67.3%).

| Model | CTF solve rate | Cost per CTF task | Total for 850 CTF tasks |
| --- | --- | --- | --- |
| GPT-6 Luna | 63.4% | $0.06 | $50.87 |
| MiMo v2.6 Pro | 56.4% | $0.16 | $132.99 |
| GPT-5.6 Terra | 67.3% | $0.93 | $787.13 |
| Claude Opus 4.8 | 56.8% | $2.08 | $1,767.89 |
| Grok 4.7 | 56.5% | $2.84 | $2,412.01 |
| Muse Wonder | 59.1% | $3.84 | $3,267.72 |
| GPT-6 Cyber | 78.9% | No public price | – |

▲ Excerpt from the Sec-ACE GitHub leaderboard's CTF cost table. OpenRouter prices as of 2026-11-03, cache discounts applied, best attempt per environment.

---
title: Group-IB Counts 54 Financial Firms Reached by AI Hacking Agents
subtitle: An AI agent
date: 2026-12-13
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Group-IB Counts 54 Financial Firms Reached by AI Hacking Agents

_An AI agent_

## Executive Summary

> [!callout]
> Intrusions led by AI agents reached 54 financial institutions between August and early December, according to security firm Group-IB. In the first half of the year, Group-IB found one case of the same kind. The count comes from "Heist on Autopilot," a report the company published on December 10.

> The report's lead case is an AI agent that operated inside one financial company for 54 hours. Group-IB recovered the agent's activity logs from the attacker's server. They show the agent writing more than 2,000 attack templates and about 400 scripts while reaching 15.6 million records. The sequence of events was reconstructed from the attack tool's own records, not from the victim's.

> Some figures need care. The 54 is a count of institutions the intrusions reached. In a narrower count of banks and payment firms since September, Group-IB confirmed a breach of the institution's own systems at 6 banks and 9 payment firms. The press release says the agent was "reaching" the 15.6 million records; it does not say they were exfiltrated, and it does not name the victim or its country. Group-IB also notes that its count of servers running AI attack tools, up 86% in a month, includes servers used for legitimate penetration testing.

## Group-IB Recovers an AI Agent's 54-Hour Log From the Attacker's Server

Group-IB's press release is headlined "Group-IB recovers logs of an AI agent that spent 54 hours inside a financial company, reaching 15.6 million records." According to the release, the agent wrote more than 2,000 attack templates and about 400 scripts over 54 hours inside the company and reached 15.6 million records. Group-IB found the agent's activity logs on the attacker's server.

<!-- stat-card -->
**54 hrs** — Agent activity window

<!-- stat-card -->
**2,000+** — Attack templates written

<!-- stat-card -->
**~400** — Scripts written

<!-- stat-card -->
**15.6M** — Records reached

▲ From the AI agent's activity logs, recovered from the attacker's server | Source: Group-IB press release (2026-12-10)

The victim has not been disclosed. Both the Group-IB release and FF News, which covered it on December 11, refer only to "a financial company" or "a financial firm," without a country or line of business. On the 15.6 million records, the release uses the verb "reaching" and contains no sentence confirming the data left the company. The tech outlet i10x.ai worked the 54 hours out to roughly 37 templates and 7 scripts per hour; that rate is the outlet's own calculation and does not appear in Group-IB's material.

Group-IB does not credit AI with any new attack technique. The weaknesses the report lists are familiar ones: forgotten servers, unpatched equipment, accounts without two-factor authentication, and payment keys without spending limits. What AI changed, the report says, is the cost of checking for every one of them. In its High-Tech Crime Trends Report 2026, published on February 12, Group-IB had predicted that criminal groups would deploy autonomous AI agents once they had a foothold inside a network.

"AI has given criminals a worker that never tires and never skips a step," Group-IB chief executive Dmitry Volkov said in the release. In remarks reported by FF News, Volkov pointed out that many banks run hacking response and fraud response as separate teams with separate budgets. For an agent, breaking in and taking money are one job. "The institutions that hold up will be the ones that fuse cyber and fraud," he said.

## Group-IB's Counts: 54 Institutions Reached, 15 Breaches Confirmed

The report gives three institution counts. The 54 is the number of financial institutions reached by AI-led intrusions from August to early December. The 26 is the banks (10) and payment firms (16) reached since September. The 15 is the subset of those 26 where a breach of the institution's own systems was confirmed: 6 banks and 9 payment firms. The time windows and criteria differ, and Group-IB does not say whether the 26 sit inside the 54. The first-half figure also varies: FF News gives one case in its article body and two in the FAQ of the same article. The Group-IB release says one.

Group-IB sorted the 26 banks and payment firms into four grades by strength of evidence. The strongest is a confirmed breach of the institution's own systems. Four payment firms were at the partial-access stage, where API keys or secrets had been taken. For 2 banks and 3 payment firms, signs of access turned up in the attacker's files, but Group-IB could not verify them independently. The remaining 2 banks were reached through a compromised partner.

| Evidence grade | Banks | Payment firms |
| --- | --- | --- |
| Breach of own systems confirmed | 6 | 9 |
| Partial access (API keys, secrets taken) | 0 | 4 |
| Access traces in attacker files, not independently verified | 2 | 3 |
| Access through a compromised partner | 2 | 0 |
| Total (reached since September) | 10 | 16 |

Source: methodology table in the Group-IB press release (2026-12-10). Group-IB says most of the bank and payment-firm evidence came from attacker infrastructure and recovered records.

By this table, 11 of the 26 banks and payment firms fall outside the confirmed-breach grade. A summary such as "AI hacked 54 financial firms" says more than the report's counts do. The institutions the report lists as confirmed breaches are 6 banks and 9 payment firms.

## Servers Running HexStrike AI and Other Attack Tools Rise From 6,728 to 12,491 in a Month

Group-IB also counted internet-exposed servers running nine AI attack frameworks: ARTEX, CyberStrikeAI, HexStrike AI, Strix, PentAGI, CAIRN, Oktos, Xalgorix and RedAmon. Each unique IPv4 address matched by detection rules built from internet scans and Group-IB's threat intelligence is counted once, on the day it is first seen. Counted this way, the servers rose 86%, from 6,728 on November 5 to 12,491 on December 6.

<!-- stat-card -->
**Internet-exposed servers running nine AI attack frameworks** — November 56,728 servers — December 612,491 servers (+86%)

*▲ Bar length is proportional (December 6's 12,491 = 100%) | Source: Group-IB press release (2026-12-10), methodology table*

Group-IB says not all of these servers belong to attackers. Several of the nine tools were built for penetration testing and red teaming, the simulated attacks organizations hire out. The 86% is growth in servers running these tools; the report gives no basis for reading it as the same growth in attackers.

The report includes a cost example. One operator attacked 10 companies over two weeks and spent $700 to $1,500 on compute. According to FF News, the AI in that campaign was used to find unpatched equipment, forgotten servers and accounts without two-factor authentication, one after another. That works out to at most $150 per company. The figure puts a price on the report's point from Section 1, that checking every known weakness has become cheap.

## Why Pebblous Is Watching: An AI Agent's Work Log as Group-IB's Evidence

The 54-hour case was pieced together from logs the attacking agent kept itself. The agent recorded what it built and what it reached, and those records were sitting on the attacker's server. Whether the same 54 hours could have been rebuilt from the victim's internal logs alone has not been disclosed.

The Group-IB report sets out eight defensive measures, three of which the press release summarizes. Run hacking monitoring and fraud monitoring in one organization. Assume payment keys may already be stolen and put automatic loss limits on them. Keep an always-current inventory of internet-exposed assets, and shut down forgotten servers and unused interfaces.

For people who work with data, these recommendations come down to records. Which account called which API how many times, and when and where a payment key was used, have to be matched in one place before an intrusion and a fraud can be tied together as one incident. A server missing from the asset inventory is missing from that matching too. While an attack agent that never stops working leaves thousands of actions behind, the first thing to check is whether the defender's own records cover the same hours without gaps.

We have looked at AI security evaluation before. [Cisco's Sec-ACE Security Agent Exam Finds No AI Model Above 64% at Threat Hunting](/blog/sec-ace-cisco-security-agent-benchmark/en/) covers how defensive AI agents score, and [UK AI Security Institute Finds Monitor Scores Hinge on How Test Attacks Are Built](/blog/uk-aisi-attack-policy-monitor-evaluation/en/) covers how widely evaluations of AI monitors can swing.

<!-- stat-card -->
**Editor's Note** — Figures and evidence grades were checked against the Group-IB press release (2026-12-10) and its methodology table. Volkov's second remark and the details of the two-week campaign come from FF News (2026-12-11). We did not have access to the full report or to the other five of its eight defensive measures. The IBS Intelligence article blocked access, so we could not check it directly.

## References

### Official Sources

- 1.Group-IB. (2026-12-10). "[Group-IB recovers logs of an AI agent that spent 54 hours inside a financial company, reaching 15.6 million records](https://www.group-ib.com/media-center/press-releases/ai-agent-financial-data-breach/)." Press release. Source for the institution counts, the 54-hour case, the server counts and the evidence-grade table.
- 2.Group-IB. (2026-12-10). "[Heist on Autopilot](https://www.group-ib.com/landing/heist-on-autopilot/)." Report landing page.

### Industry and Press

- 3.FF News. (2026-12-11). "[Group-IB Uncovers AI Agents Breaching 15.6 Million Financial Records in 54-Hour Heist](https://ffnews.com/news/ai-attacks-on-financial-organisation-have-increased-20-times-in-6-months-group-i-2fefc4c7)."
- 4.IBS Intelligence. (2026-12). "[AI attacks on financial firms rise as cybersecurity risks increase](https://ibsintelligence.com/ibsi-news/ai-attacks-on-financial-firms-rise-as-cybersecurity-risks-increase/)."

---
title: Cloudflare Incident Calls Up 3,000% as AI Agents Hit Dev Servers
subtitle: AI attack agents went after loosely watched test servers first, and in one case a single read-only token pulled out 28 GB
date: 2026-12-26
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Cloudflare Incident Calls Up 3,000% as AI Agents Hit Dev Servers

_AI attack agents went after loosely watched test servers first, and in one case a single read-only token pulled out 28 GB_

## Executive Summary

> [!callout]
> Calls to Cloudflare's incident response team, REACT, have risen 3,000% since December 1. Cloudflare published the figure on its official blog on December 22 and blamed AI attack agents that carry out most of an intrusion on their own. The attackers went after staging, development, test and QA servers, which are watched less closely than production.

> In one case Cloudflare described, a single read-only token pulled out more than 28 GB of data in roughly 10 hours. In another, more than 4,200 test reports were exposed on development preview addresses that had been numbered in sequence and left public. Cloudflare noted that such environments often hold production code, credentials and cloned production data.

> The 3,000% figure needs care. Cloudflare did not disclose the absolute number of calls or the end of the measurement window. REACT launched in October 2025, so the baseline period is short. The number is the growth in demand at one response team, not a count of attacks overall.

### Key Figures

All four figures come from Cloudflare's post, but they are not the same kind of number. The 3,000% in the first card is a growth rate in response demand; the other three are quantities counted in individual incidents.

Source: [Cloudflare Blog (2026-12-22)](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/)

<!-- stat-card -->
**3,000%** — Rise in REACT calls — Since Dec 1; absolute count not disclosed

<!-- stat-card -->
**28 GB+** — Exfiltrated with one read-only token — In roughly 10 hours

<!-- stat-card -->
**4,200+** — Test reports exposed — About 200 MB compressed

<!-- stat-card -->
**800 / 3,000** — PR preview addresses that responded — Out of 3,000 guessed numbers

## 1. Cloudflare REACT Calls Up 3,000%

Cloudflare posted "Lessons from the front lines: Defending against AI-powered cyber attacks" on December 22 and updated it the next day. The post draws on attacks seen in the field by Cloudforce One, Cloudflare's incident response and threat intelligence group. It opens with the line: "Our REACT Incident Response Unit has seen a 3,000% increase in incident response calls since December 1."

REACT is a service in which Cloudflare staff work directly with breached customers on investigation and recovery. Cloudflare attributed the rise in calls to AI attack agents. Where human attackers used to step in every few stages, the agent runs reconnaissance, attempts, failure analysis and retries on its own, the company said. It described the attackers only as nation-state actors and did not name any victims.

*▲ The AI attack agent's autonomous loop. After recon, it attempts, analyzes the rejection and retries with no human step-in. | Original Pebblous diagram*

A similar warning came out of Europe. According to Korean press reports, CERT-EU, the cybersecurity response team for EU institutions, said in a December 16 advisory that attackers are using AI agent frameworks to run entire intrusions against EU bodies. The advisory said they chain several minor vulnerabilities into a serious breach within hours.

## 2. AI Agents Fix Requests by Reading Error Codes

Cloudflare used three logged sequences to show an agent reading a server's rejection and resending a corrected request. The gap between the blocking response and the next attempt was 1 second, 5 seconds and 22 minutes.

| Gap | First response | What the agent changed |
| --- | --- | --- |
| 1 sec | A request for an internal docs page was redirected (302) | Resent the same request through a serverless relay; blocked at the edge with a 403 |
| 5 sec | A request carrying the Python-urllib user agent was blocked by Browser Integrity Check (403) | Requested the same path posing as Chrome and got a normal response (200) |
| 22 min | The password-change endpoint returned 415, then 400, then 500 | Rotated through 35 Tor exit IPs, fixing format, structure and content in turn |

Summarized from the three cases in the Cloudflare Blog post (2026-12-22).

For the third sequence, Cloudflare spelled out what each error code told the attacker. A 415 read as "Wrong format. I expect something else." A 400 meant "Right format, wrong structure." A 500 meant "Structure accepted. Backend code ran and crashed." Ordinary error responses that developers had left in place to help with debugging became clues for fixing the next request. Trial and error that took a human attacker hours, the agent repeated in seconds.

## 3. 800 PR Previews Expose Test Reports

Cloudflare wrote that attackers are concentrating on staging, development, test and QA sites. These environments often get less monitoring, patching and access control than production. "Yet they frequently contain production code, credentials, or cloned data," the post said. The exposure points it listed were user acceptance testing (UAT) portals, public pull-request preview URLs, platform default addresses left unprotected while the custom domain was locked down, and forgotten regional APIs.

One incident unfolded in four stages. Broken down by stage, the timeline Cloudflare published looks like this.

| Stage | Duration | What happened |
| --- | --- | --- |
| 1. Reconnaissance | ~3.5 hours | About 100 kinds of probes, including SQL injection, secret files and debug paths. More than 110 variants of `/.env` all returned 404 |
| 2. Preview URL guessing | ~6 hours | Guessed 3,000 numbered preview addresses such as pr-1 and pr-2; 800 responded. Exposed 4,200+ test reports (about 200 MB compressed) and internal SDK docs |
| 3. Default address bypass | ~5 hours | Scraped 141 user sessions without authentication from an unprotected platform default address (the log box for this stage says 200 sessions, 100 MB) |
| 4. Token obtained | ~10 hours | Stayed inside the account with a valid API token. About 10,000 rate-limit (429) responses came back, but the token was never revoked |

Summarized from the attack timeline in the Cloudflare Blog post (2026-12-22). For stage 3, the post's text (141 sessions) and its attack log box (200 sessions) give different numbers.

In stage 1, the production defenses held. The breaches came in stage 2, through development preview addresses, and in stage 3, through the platform default address. Both sat outside the production domain, where protection settings had been left off.

## 4. 28 GB on a Read-Only Token, 7,156 Sequential Documents

Cloudflare described two more incidents. In the first, the attacker escalated privileges within seconds of obtaining credentials and used a single read-only token to take more than 28 GB of data in roughly 10 hours. "This attack would have unfolded much faster if a rate limit wasn't in place," Cloudflare wrote. A read-only permission cannot change data, but it does nothing to stop data from being read out.

In the second, the attacker chained three weaknesses: a cross-site request forgery (CSRF) token left on a legacy endpoint, a half-finished authentication session that had not completed login, and a legacy invoice endpoint that numbered records in sequence. Over 24 hours, the attacker took 7,156 sequentially numbered documents.

As a countermeasure, Cloudflare recommended rate limits that count requests per token, API key or session cookie rather than per IP address. Its example rule caps GET requests on export paths such as `/api/v1/(records|export|reports)` at 60 per 60 seconds per Authorization header, and blocks for 600 seconds once the cap is exceeded. It also advised a full inventory of exposed domains, subdomains and APIs, switching log-only rules to block mode, and stopping unauthenticated requests in front of the host. In its closing section, the post states: "Every minute you successfully delay a threat actor favors the defender."

## 5. The 3,000% Rests on a 14-Month-Old Service

Cloudflare's post gives the 3,000% without the counts behind it. It does not say how many calls came in during November, how many in December, or when the measurement stopped. It does not disclose how many customers use REACT either. If the baseline period had ten calls, 3,000% means 310; if it had a hundred, it means 3,100. The same growth rate can describe very different volumes.

Cloudflare announced REACT in an October 2025 blog post, "Introducing REACT." That leaves a little over a year of history to compare against, and calls can rise simply because the customer base grows. The 3,000% is the growth in requests to one response team at one company. It does not measure how much AI attacks have grown overall.

Figures from other security firms point the same way. According to Korean press reports, Bloomberg cited CrowdStrike data showing AI-assisted intrusions rising from 42 in September to 172 in October and 457 in November. Those are actual counts, not a percentage. The direction matches, but a growth rate alone cannot tell you the scale.

Korean outlets also reported on other response teams. Palo Alto Networks' incident response group receives more than 50 AI-hacking requests a day, and LevelBlue's daily response requests are five times what they were in early September. When Reuters asked 16 security, technology and insurance firms, some teams said they had turned away victims because they could not keep up. Of these, only Palo Alto gave a daily count. LevelBlue's "five times," like the 3,000%, is a multiple with no base count attached.

## 6. Why Pebblous Is Watching This

In the incidents Cloudflare disclosed, data leaked from development and test environments holding cloned production data. Organizations that build AI models also keep several copies of production data for training and validation. Security teams guard the original, but copies tend to drop off the inventory once the person who made them leaves or the project ends.

Data quality and governance owners have three things to check. Is there a list of the data copies made for training and validation? Who can reach each copy, and with which tokens? Is there a process for deleting copies once they are no longer needed? The full inventory of exposed assets that Cloudflare recommends cannot start without a list of data copies.

The tokens in the second question deserve their own look. Data teams hand out read-only tokens fairly readily when someone asks to run analysis or validation. In the 28 GB case, that kind of token was exactly how the data got out. The per-token rate limit Cloudflare recommends can also be applied to the paths where data copies are downloaded. Capping how much one token can pull in a given window limits how much leaves at once if the token is stolen.

## References

### Primary Sources

- 1.Cloudflare. (2026-12-22, updated 12-23). Lessons from the front lines: Defending against AI-powered cyber attacks. [blog.cloudflare.com](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/)
- 2.Cloudflare. (2025-10-09). Introducing REACT. Cloudflare Blog.

### News Coverage

- 3.Yahoo Tech. (2026-12). Coverage of Cloudflare's AI attack warning. [tech.yahoo.com](https://tech.yahoo.com/cybersecurity/articles/cloudflare-sounds-alarm-over-ai-101420784.html)
- 4.AI Times (Korea). (2026-12-24). Cloudflare: December incident response requests up 3,000% amid surge in AI hacking (in Korean).
- 5.Digital Today (Korea). (2026-12-24). AI hackers go after weakly defended dev and test sites first (in Korean).

The Yahoo Tech article blocked access, so we could not open it directly. The CrowdStrike, Palo Alto Networks and LevelBlue figures, the Reuters survey and the CERT-EU advisory are taken from Korean press reports; we did not see the originals.

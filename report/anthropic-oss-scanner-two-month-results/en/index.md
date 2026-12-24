---
title: Anthropic
subtitle: High-severity fix rate of 36% nearly matches the hand-verified era
date: 2026-12-25
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Anthropic

_High-severity fix rate of 36% nearly matches the hand-verified era_

As of December 25, 2026. We read Anthropic's December 22 interim report in full, along with its October 8 launch announcement, the OSS Scanner FAQ, the GitHub README and the dashboard for its Coordinated Vulnerability Disclosure (CVD) program. Figures marked "Pebblous calculation" were recomputed from the numbers in those sources.

## Executive Summary

> [!callout]
> Anthropic has published two months of results for OSS Scanner, a free service that sends AI-written vulnerability reports straight to open-source maintainers without a human reviewing them first. According to the Frontier Red Team's December 22 interim report, 85,077 reports went to 594 projects between the first batch on October 15 and December 15, and 21,337 of them (25%) have been fixed. Among reports the scanner rated high or critical severity, the fix rate is 36%, close to the roughly 37% for reports that research firms verified by hand between April and October.

> Alongside the fix rate, Anthropic disclosed time to fix, run-to-run variation, precision as judged by outside reviewers, and how often its severity ratings matched theirs. Each figure reads differently once you check what it counts. Most of the rise in the reviewers' pass rate, from 88% before launch to 99% in December, comes from screening out duplicates: of the 12 pre-launch findings that failed, 11 were real but duplicated, and only one was invalid. The 11% that moves from run to run is the number of findings, and the 4.7-day median for high-severity fixes is computed only from reports that were fixed.

> The fix rate's population is filtered as well. Only projects that passed an eligibility review, met a capacity requirement, chose to opt in, and stayed clear of a rule that pauses scans when reports pile up are in it. Anthropic has not disclosed whether two runs find the same vulnerabilities, how many fixes a project that never opted in would make, or how long unfixed reports stay open. Whether 25% is a result or noise can only be settled once those three figures are public.

<!-- stat-card -->
**85,077** — AI reports sent in two months — Oct 15 to Dec 15, 594 projects

<!-- stat-card -->
**36%** — Fix rate, high-severity reports — About 37% for human-verified reports

<!-- stat-card -->
**±11%** — Run-to-run spread in findings — Same version, same code

<!-- stat-card -->
**11 of 12** — Pre-launch failures that were real duplicates — One was invalid

## OSS Scanner's First Two Months: 21,337 of 85,077 Reports Fixed

On December 22, Milad Nasr, Sam Barani, Punit Shah and Nicholas Carlini of Anthropic's Frontier Red Team published "OSS Scanner: Early results and updates." OSS Scanner is a free, opt-in service that Anthropic announced on October 8. It runs the company's most capable models over the code of enrolled open-source projects to find vulnerabilities, then emails maintainers a report that includes reproduction steps and a suggested patch.

The README in the anthropics/oss-scanner repository on GitHub describes the scan. Each project is built in an isolated virtual machine, then moved to a network with no internet access for analysis. The reports are "model-generated and are not reviewed by a human," so there is no standard 90-day disclosure deadline and the reports are never published. People do handle part of the process. According to the FAQ, a person reviews every enrollment request to confirm that the requester is a core maintainer and that the security contact is the right one. What goes out without human review is the content of the reports.

The work began in April. Alongside the release of [Claude Mythos Preview](/report/claude-mythos-preview/en/), Anthropic stepped up its search for vulnerabilities in open-source software, and by late May it had found tens of thousands of potential security flaws. Disclosure could not keep up with discovery. Under its Coordinated Vulnerability Disclosure (CVD) program, Anthropic contracted several research firms to verify findings by hand before sending them. Of the 1,338 reports sent this way between April and early October, at least 496 (about 37%) were fixed. Some maintainers asked to get findings before verification, and by early October Anthropic had sent 3,214 unverified reports on top of those. OSS Scanner turned that experience into a service.

The interim report's figures run to December 15. By then 594 projects had enrolled and 85,077 reports had gone out. Maintainers had publicly fixed 21,337 of them (25%). Of the 12,253 reports (14% of the total) the scanner rated high or critical severity, 4,378 (36%) were fixed. Anthropic says that within two weeks of the first reports on October 15, maintainers had fixed as many high- and critical-severity vulnerabilities as in the previous six months of manual reporting. That comparison sets counts against counts, not rates. On the day of publication, Anthropic corrected the overall median time to fix from 6.4 days to 6.6.

The table below sets the human-verified CVD reports beside OSS Scanner's high-severity reports. The two cover different periods: about six months for CVD and about two for OSS Scanner. OSS Scanner sent a little over nine times as many high-severity reports, 12,253 against 1,338 (Pebblous calculation), and the fix rates differ by one percentage point. The severity mix is not identical, though, since Anthropic describes the 1,338 CVD reports only as "most" high or critical.

| Group | Period | Reports sent | Reports fixed | Fix rate |
| --- | --- | --- | --- | --- |
| CVD, manually verified | April to early October | 1,338 | at least 496 | about 37% |
| OSS Scanner, high/critical | Oct 15 to Dec 15 | 12,253 | 4,378 | 36% |
| OSS Scanner, all | Oct 15 to Dec 15 | 85,077 | 21,337 | 25% |

Source: Anthropic, "OSS Scanner: Early results and updates" (2026-12-22). Anthropic says "most" of the 1,338 CVD reports were high or critical severity. OSS Scanner's severity ratings were assigned by the scanner.

Anthropic's central claim is that the high-severity fix rate held up after the human verification step was removed, and the published numbers are consistent with it. On October 1, a week before OSS Scanner was announced, Google [stopped accepting product vulnerability reports in its open-source bug bounty program](/report/google-oss-vrp-ai-slop-freeze/en/). In a notice about the same program the previous March, Google had singled out AI-generated reports and hallucinations as a problem. Within the same month, an organization that receives vulnerability reports and one that sends them made different decisions.

## Fix Rates of 25% and 36% Come From a Four-Times-Filtered Pool

Anthropic's post calls the 21,337 fixes "scanner-reported issues." According to the description under its chart, the "other bugs" category includes hardening suggestions, proposals to make the code more robust. Press coverage used broader words. On December 23, SecurityAffairs put "more than 21,000 vulnerabilities" in its headline, and The Hacker News, the same day, wrote "21,337 Flaws." Fixes for reports rated high or critical severity number 4,378.

The overall 25% depends heavily on the severity mix. Of the 85,077 reports, 72,824 (86%) were rated low or medium severity, and that group's fix rate is 23.3% (Pebblous calculation, 16,959 ÷ 72,824). Anthropic explains that before launch it sent high-severity findings first because few maintainers had the capacity to vet lower-risk ones, and that automated reports and suggested patches now make it easier to handle low- and medium-severity issues too. The chart below splits the same two months of reports by severity.

---
title: Wyoming State of Emergency Over Cyberattacks… AI Claim Rests on Attack Speed
subtitle: Fourth state this December; the AI label is the tech chief
date: 2026-12-31
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Wyoming State of Emergency Over Cyberattacks… AI Claim Rests on Attack Speed

_Fourth state this December; the AI label is the tech chief_

## Executive Summary

> [!callout]
> Wyoming has declared a cyber state of emergency and called in the National Guard after a string of attacks on state systems. Gov. Mark Gordon signed Executive Order 2026-13 on Dec. 28. He said attacks on state web servers took some personal information belonging to residents and state employees. Wyoming is the fourth state to declare an emergency in December, after Maryland, Missouri and Kansas, all of which declared over attacks on unemployment systems.

> Jeff Clines, chief information officer of the state's Department of Enterprise Technology Services (ETS), concluded that the Dec. 20 and Dec. 25 attacks were assisted by artificial intelligence. According to local reporting, his basis was the attacks' speed and sophistication. As reported, the order's preamble describes the four incidents as vendor, server and application problems; the AI language came from the governor's statement and Clines's briefing. Clines said the state would not share all the details because it expects further attacks.

> None of the four states, and no federal agency or security company, has released technical indicators tying the attacks to a specific AI tool or model. The Kansas Department of Labor went further and said an AI agent took personal data, but it has not published forensic material either. For now, the AI attribution is circumstantial. What is established is that the target was personal data that state governments had accumulated over years.

The four numbers below show both the scale of the episode and what is missing from the public record. The count of states, the number of agencies under review and the Kansas exposure window come from officials. The last figure, zero, is the number of technical indicators released to back up the AI attribution.

<!-- stat-card -->
**4th** — State to declare in December — After Maryland, Missouri, Kansas

<!-- stat-card -->
**30+** — Agencies under review — Wyoming agencies, boards, commissions

<!-- stat-card -->
**8.5 yrs** — Kansas exposure window — Claimants, Jul 2018 to Dec 2026

<!-- stat-card -->
**0** — Public AI indicators — Linking a tool, model or actor

## 1. Gov. Gordon Declares a Wyoming State of Emergency With Executive Order 2026-13

Gordon signed the order declaring a state of emergency over multiple cyber incidents on Dec. 28, and it took effect immediately. It puts the state Office of Homeland Security in charge of coordinating the response and ETS in charge of the technical work. The adjutant general may order National Guard members to state active duty for cybersecurity support. Wyoming Public Media reported that five Guard members are now assisting with the investigation and response.

A team of threat hunters and analysts from the federal Cybersecurity and Infrastructure Security Agency (CISA) has joined the response. The Wyoming Cyber Assistance Response Effort (CARE) Team is expected to work with any affected local governments. Gov.-elect Eric Barlow said he has been briefed and plans to continue the work the Gordon administration started.

The order's preamble and local reporting give this sequence of events.

| Date | Event |
| --- | --- |
| Dec. 8 | CGI, the vendor behind the state's financial system, detects suspicious activity at its data center and takes systems offline |
| Dec. 9 | Security firm CrowdStrike notifies ETS of a large-scale exploitation event targeting state servers |
| Dec. 20 | Attack exploiting web server and application vulnerabilities |
| Dec. 25 | A similar attack at 2 a.m., which the governor said was stopped quickly |

Gordon said the data loss was tied mainly to the Dec. 25 attack. He did not say how many people or records were affected. The governor's website, the business registration portal, the Secretary of State's site and others will stay offline until security reviews are complete, and more than 30 agencies, departments, boards and commissions are under review. Clines said Wyoming's unemployment insurance system is secure: the system that was hit in other states was not breached here.

Officials have said little about how the attacks worked. Clines said the Dec. 20 and Dec. 25 attacks tried to steal the machine keys used for encryption, and that the state has not seen ransomware deployed. On recovery, he said, "This is not a quick patch fix," explaining that the affected applications have to be rebuilt.

## 2. After Maryland, Missouri and Kansas, Wyoming Is December's Fourth Emergency

December's emergencies began in Maryland. Gov. Wes Moore declared one on Dec. 11 after the BEACON unemployment insurance site went down, describing it as a coordinated, AI-driven cybersecurity incident, Maryland Matters reported. Missouri and Kansas followed. SecurityWeek reported Wyoming as the fourth state to declare a cyber emergency this month.

| Declared | State (governor) | Target and official account |
| --- | --- | --- |
| Dec. 11 | Maryland (Wes Moore) | BEACON unemployment site. Vendor Sagitec flagged anomalies. Described as a coordinated, AI-driven incident |
| Dec. 15 | Missouri (Mike Kehoe) | Attempted unauthorized access to the UInteract unemployment system. Some functions suspended; emergency runs to March 2027 |
| Dec. 21 | Kansas (Laura Kelly) | Labor department unemployment system. An AI agent took personal data, per the department. Disaster declared in all 105 counties |
| Dec. 28 | Wyoming (Mark Gordon) | Web servers and applications. AI-assisted per the tech chief; unemployment system secure |

The clearest difference in the table is the target. In the first three states, attackers hit unemployment insurance systems; in Wyoming, they hit the financial system vendor and state web servers. No one has released evidence that the four attacks used the same method.

Four states have declared emergencies, but more have been attacked. Reports put the number of states whose unemployment systems were affected anywhere from about 20 to about 40. A federal criminal investigation into the outages at unemployment sites in Maryland, Kansas and elsewhere is under way. No agency has said whether the four states' attacks were one campaign by the same attacker.

## 3. Wyoming's AI-Assisted Call: The Public Basis Is Speed and Sophistication

According to Wyoming Public Media, Clines judged the Dec. 20 and Dec. 25 attacks to be AI-assisted, citing their sophistication and speed. In his statement, Gordon pointed to "the rapid advancement of artificial intelligence and its use by bad actors" and said the realities of cybersecurity and hacking capabilities "have shifted significantly" in recent months. "We must anticipate further attempts to attack our system," Clines said, adding that the state would not share all the information about the attacks.

The order itself reads differently. As reported, its preamble describes the four incidents in terms of a vendor data center, servers and web application vulnerabilities. Maryland's declaration, by contrast, framed its incident as AI-driven from the start. The Wyoming order names no tool or model used in the attacks.

### 3.1. Kansas Labor Department Names an AI Agent

The Kansas Department of Labor went a step further. It said it detected suspicious activity on Dec. 7 in an unemployment insurance system run by an outside vendor, and that an AI agent extracted names, dates of birth, contact details, Social Security numbers and bank information stored there. Quartz reported that claimants from July 1, 2018 through Dec. 9, 2026 may be affected. Kansas has not said which agent was involved or what led it to conclude AI was at work.

### 3.2. Trend Figures Are Not Incident Attribution

There are numbers showing AI turning up in more intrusions. CrowdStrike data cited by Bloomberg counted intrusions judged to be AI-assisted rising from 42 in September to 172 in October and 457 in November. Those figures describe an industry-wide trend. They are not evidence that Wyoming's Dec. 20 attack was one of them.

Security outlets and fact-checkers note that no state, federal agency or security vendor has yet published indicators of compromise (IOCs) linking the attacks to a specific AI tool, model or actor. The U.S. Labor Department's Office of Inspector General also used the phrase AI-assisted cyberattacks without saying whether AI found the vulnerabilities or helped file fraudulent claims. BleepingComputer added the caveat that officials have not said an autonomous AI system independently planned and executed the operation. AI helped and AI did it alone are different claims, and what Wyoming has offered is circumstantial support for the first.

> [!callout]
> Fast and sophisticated is a human judgment. Request intervals in the logs, traces of automation tooling and a reconstructed attack chain are records. So far, Wyoming and Kansas have made public only the former.

*▲ Pebblous original diagram — what's public (observation) vs. what's missing (records) in the AI-attribution claim*

## 4. Why Pebblous Is Watching the Wyoming State of Emergency

The AI attribution has already driven real decisions: an emergency declaration, a National Guard call-up, requests for federal help. Pebblous sees the attribution as a question of evidence data. Proving or refuting that AI was involved after the fact requires access logs, request timestamps and account change histories kept at enough resolution. Without those records, the call rests on the impressions of whoever is in charge.

Some facts hold whether or not the attackers used AI. The Kansas unemployment system held eight and a half years of claimants' Social Security numbers and bank details in one place. How long old records are kept, and who can pull them out by which route, is decided by whoever holds the data. As attacks get faster, retention scope and access control set the size of the damage.

Some limits of this account. We could not open the PDF of the Wyoming executive order; its contents here rely on local reporting and the preamble summary that reporting quotes. The BleepingComputer and SecurityWeek articles blocked access, so we checked them through search summaries. Counts of affected states and the CrowdStrike figures vary in scope from outlet to outlet, so we have not pinned them to a single number.

## References

### Wyoming Coverage

- 1.Wyoming Public Media. (2026). "[Gordon declares state of emergency over cyberattacks](https://www.wyomingpublicmedia.org/politics-government/2026-12-28/gordon-declares-state-of-emergency-over-cyberattacks)." Dec. 28, 2026.
- 2.Cowboy State Daily. (2026). "[Wyoming declares state of emergency over cyberattacks, puts National Guard on call](https://cowboystatedaily.com/2026/12/28/wyoming-declares-state-of-emergency-over-cyberattacks-puts-national-guard-on-call/)." Dec. 28, 2026.
- 3.Toulas, B. (2026). "[Wyoming declares state of emergency after flood of cyberattacks](https://www.bleepingcomputer.com/news/security/wyoming-declares-state-of-emergency-after-flood-of-cyberattacks/)." BleepingComputer.
- 4.SecurityWeek. (2026). "[Wyoming Becomes Fourth State to Declare Cyber Emergency in December](https://www.securityweek.com/wyoming-becomes-fourth-state-to-declare-cyber-emergency-in-december/)."

### Other States and Analysis

- 5.Maryland Matters. (2026). "[Moore declares state of emergency following AI attack on unemployment insurance site](https://marylandmatters.org/2026/12/11/moore-declares-state-of-emergency-following-ai-attack-on-unemployment-insurance-site/)." Dec. 11, 2026.
- 6.Quartz. (2026). "[Kansas declares disaster after AI-driven hack exposes claimants' data](https://qz.com/kansas-disaster-declaration-ai-cyberattack-unemployment-122326)."
- 7.Cybernews. (2026). "[US cyberattacks push four states into emergency mode](https://cybernews.com/security/cyberattack-state-emergency/)."
- 8.Ogun Security. (2026). "[Did an AI Attack Hit U.S. Unemployment Systems? A Fact Check](https://www.ogunsecurity.com/post/us-unemployment-systems-ai-attack-fact-check)."

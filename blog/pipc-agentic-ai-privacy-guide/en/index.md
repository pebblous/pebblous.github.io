---
title: Korea
subtitle: Agents get only the data they need; turning memory off isn
date: 2026-12-29
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Korea

_Agents get only the data they need; turning memory off isn_

## Executive Summary

> [!callout]
> Korea's Personal Information Protection Commission (PIPC) has set out a standard that keeps responsibility for personal data with the business running an AI agent, even when the agent decides on its own how to process that data. On December 28 the PIPC published its Agentic AI Personal Information Processing Guide and, the same day, revised its AI Privacy Risk Management Model for agentic AI. The guide explains how Korea's existing Personal Information Protection Act applies to AI agents. No statute was amended.

> The guide recommends that agents use only the permissions and data a task strictly needs, and that businesses keep execution logs showing what was processed and why. When a user asks for deletion, switching off the memory feature does not count. Data left in raw conversation transcripts, summaries, search indexes and temporary storage must be erased as well. Actions that are hard to undo, such as payments or bulk deletions, require the user's confirmation beforehand, yet that approval does not shift liability for a malfunction onto the user.

> The guide draws on discussions among 36 experts in a public-private council running since February and on interviews with 16 companies and institutions in Korea and abroad. It applies equally to foreign businesses. We could not open the original PDF, so the details here rest on Korean news reports from December 28 and one legal commentary. Exact wording and page numbers should be checked against the original.

## 1. PIPC: The Business Is Liable Even When the Agent Acts on Its Own

According to ZDNet Korea, the guide's first principle is clarity of responsibility. Even when an AI agent processes personal data autonomously, the duty to protect it lies with "the business that processes the personal data." News1 summarized it as the business that sets the purpose and method of processing bearing legal liability. Jemin Ilbo quoted the guide as saying that "even if the agent acts autonomously, the obligations and responsibility in principle rest with the business handling the information."

Several companies are usually involved in an AI agent service: the company that built the language model, the platform that ships the agent as an app, and the providers of the external tools the agent calls. The guide spells out the legal status and obligations of each of these businesses and asks them to set up a cooperation framework for handling users' rights requests and data breaches together. Jemin Ilbo reported that the standard applies to foreign businesses exactly as it does to Korean ones.

The PIPC also made clear what kind of document this is. ZDNet Korea reported that the guide offers interpretive standards and practical implementation steps within the current Personal Information Protection Act. Where the current legal framework falls short, the PIPC plans to pursue institutional changes such as amending the law. Chairperson Song Kyung-hee said the commission would "establish the norms needed so that the public can use AI services conveniently and safely."

The four principles, as reported, are summarized below. The first decides who is responsible. The other three set out what data that business lets its agent use, on what legal basis, and what it must show users.

| Principle | What it asks of the business |
| --- | --- |
| Clear responsibility | The processing business is liable even when the agent acts. Define the roles of model, platform and tool providers and how they cooperate |
| Minimal processing | Use only the permissions and data the task needs; check compliance through execution logs |
| Specific legal basis | Data needed for a requested task rests on contract performance; transfers to third parties need no per-case consent if Article 17(4) conditions are met |
| Transparency and user control | Disclose personal data held in memory and let users view, correct and delete it; confirm hard-to-undo actions before running them |

Source: ZDNet Korea and Jemin Ilbo reports, 2026-12-28, compiled by Pebblous

## 2. A Price Search Doesn't Need Your Street Address: The PIPC's Least-Privilege Rule

The second principle is minimal processing. Agents must be designed to use only the permissions and personal data their assigned task requires. The example ZDNet Korea cited from the guide is a lowest-price search. If a user asks an agent to find the cheapest offer, the agent should use only what price comparison needs and stay away from data the job doesn't call for, such as the user's detailed address.

The principle comes paired with execution logs. The guide recommends logging what data an agent processed and why, so it can be reviewed later, and using those logs to check and verify that minimal processing was respected. A claim that permissions were scoped narrowly can only be proven with a record.

The legal basis is also laid out in detail. According to ZDNet Korea, personal data needed to carry out a task the user requested can be collected and used under Article 15(1)(4) of the Personal Information Protection Act, which covers performance of a contract. Passing data to an outside service requires no separate consent if the conditions of Article 17(4) are met. Jemin Ilbo named those conditions as relevance to the original purpose and foreseeability, and gave two examples: sending a guest's name and phone number to a hotel when booking a room, and sending the recipient and delivery address to an online store after a payment is approved. Where data is provided on an ongoing basis, the criteria must be published in the privacy policy and reviewed by the chief privacy officer.

## 3. PIPC Guide: Turning Memory Off Is Not Deletion, and Summaries and Search Indexes Go Too

AI agents store conversations, user preferences and past tasks in memory and draw on them for the next job. Youth Daily reported that the guide asks businesses to tell users what personal data their agents keep in memory and to let users view, correct and delete it themselves. Topstar News reported that the guide separates short-term memory, used only for the current task, from long-term memory reused for later tasks, and asks businesses to set a storage purpose and retention period for each. Keeping conversation history, personalizing the service and training AI models are distinct purposes and must be disclosed separately.

The rule on deletion requests is the most specific part. According to Jemin Ilbo, the guide does not treat switching off the memory feature as fulfilling a deletion request. Data remaining in raw conversation transcripts, summaries, search indexes and temporary storage must be erased too. Lawyer Lee Hyun-seop, writing on the legal commentary site Datalaw (datalaw.kr) and citing page 63 of the guide, explained that turning the feature off stops future storage and use but leaves already-stored data in place. He described the search index as conversations or documents converted into numerical values for retrieval (embeddings) and wrote that businesses need to check whether those indexes are deleted along with the originals.

Information a user mentions once gets copied into several forms inside an agent. The diagram below gathers the four storage locations named in the reports. The memory switch only stops new data from accumulating; the copies already split off and stored stay where they are.

*▲ The four storage locations one user conversation can leave behind, and when deletion counts. Original Pebblous diagram | Sources: Jemin Ilbo report, Datalaw commentary*

## 4. Confirm Before Payments and Mass Deletions, but Approval Leaves Liability With the Business

The guide asks businesses to check the user's intent before an agent takes actions with large consequences or that are hard to reverse. Jemin Ilbo's report describes tiers based on risk. Low-risk work such as lookups, summaries and drafting can be done by the agent on its own. Hard-to-reverse actions such as large-scale deletion, external transmission, payments and personnel evaluations need prior approval. Payments can go through automatically if they fall within a scope the user approved in advance, covering the target, amount and number of transactions.

The approval step does not lighten the business's responsibility. According to Jemin Ilbo, the guide says that obtaining a user's approval does not let a business pass liability for an agent malfunction to that user. If a user deliberately orders unlawful processing, other laws come into play as well. Confirming a booking and approving a payment are treated as procedures separate from consenting to the transfer of personal data.

The guide also includes safeguards used by overseas services as examples. Topstar News reported that OpenAI's ChatGPT runs its cloud browser in a remote environment kept apart from the user's own browser and asks the user to confirm before finalizing a booking or making a payment. Anthropic's Claude lets users grant and revoke access site by site, and requires user confirmation before entering sensitive information, granting permissions or deleting anything permanently. Google Workspace asks for prior approval by default before sensitive tasks such as sending email or sharing files.

## 5. AI Privacy Risk Management Model Revised to Counter Indirect Prompt Injection

Alongside the guide, the PIPC revised its AI Privacy Risk Management Model. ZDNet Korea reported that, reflecting international discussions on AI risk management, the revision adds the risks that are new or larger in agentic AI and ways to respond to them. The leading example is indirect prompt injection: an attack in which an agent reads malicious instructions hidden in an email or web page, follows them, and sends personal data out without authorization. The danger grows sharply when an agent can reach sensitive data, read untrusted outside content and also communicate externally.

As mitigations, the model proposes permission management under the least-privilege principle, records that make an agent's actions traceable, and privacy-focused AI red teaming. Red teaming is a structured test in which people probe an AI system the way an attacker would, looking for flaws and vulnerabilities and checking that safeguards work. Procedures, techniques, checklists and case studies are in an appendix. Jemin Ilbo reported that excessive permission grants were also named as a major threat.

The PIPC built both documents on the work of its AI Privacy Public-Private Policy Council, made up of 36 experts from academia, the legal profession, industry and civil society and running since February. It also interviewed 16 companies and institutions in Korea and abroad that have actually developed or deployed AI agents.

## 6. Why Pebblous Is Watching This Guide

Restated from the system side, the guide asks for three things. Each agent needs a defined range of data it may use, a record of what it actually read and wrote, and a way to find and erase every copy of one user's data. Data governance already has names for these: access control, audit logs and data lineage. The guide's demand is that they now be applied agent by agent.

Of the three, deletion is the hardest technically. Summaries are generated from transcripts, and search indexes turn transcripts and summaries into numbers that look nothing like the original sentences. Without a record linking each summary and index entry back to the conversation it came from, there is no way to confirm whether copies survive after the original is deleted. Whether a company can say today what its agents remember and where they have copied it becomes the first item a business receiving this guide should check.

Earlier this month, Korean platforms blocked access by Pickle, an AI assistant that acts on users' behalf, as covered in our [previous article](/blog/pickle-ai-agent-platform-access-blocks/en/). The platforms objected then that they could not verify who an incoming agent was or what it had been asked to do. This guide is a separate event: an interpretive standard issued by the government, setting obligations for the businesses that operate agents rather than a platform's decision to block them. Both cases, though, call for records that can later prove what an agent did.

The details above combine Korean news reports from December 28 (ZDNet Korea, Jemin Ilbo, Youth Daily, Hankyung Ilbo and Topstar News) with lawyer Lee Hyun-seop's commentary. We could not open the original PDF of the guide on the PIPC website. The split between short-term and long-term memory and the overseas service examples were reported by only some outlets, and the red-teaming checklist in the appendix is described only as far as it was reported.

## References

### Korean News Reports

- 1.Bang, E. (2026). "['Businesses liable for agentic AI incidents'... PIPC publishes guide](https://zdnet.co.kr/view/?no=20261228110003)." ZDNet Korea, 2026-12-28. (In Korean)
- 2.Han, S. (2026). "[Businesses responsible even when AI agents process personal data... government sets standard](https://www.news1.kr/it-science/security-hacking/6400056)." News1, 2026-12-28. (In Korean)
- 3.Han, S. (2026). "[Responsibility for AI agents' personal data processing lies with businesses... government presents management standard (roundup)](https://www.news1.kr/it-science/security-hacking/6400212)." News1, 2026-12-28. (In Korean)
- 4.Kim, S. (2026). "[PIPC publishes 'Agentic AI Personal Information Guide'... 'Businesses responsible even when agents handle bookings and payments'](https://www.jemin.com/news/articleView.html?idxno=855704)." Jemin Ilbo, 2026-12-28. (In Korean)
- 5.Cho, S. (2026). "['Stronger business responsibility and user control'... PIPC sets personal data processing standard for agentic AI](https://www.youthdaily.co.kr/news/article.html?no=231711)." Youth Daily, 2026-12-28. (In Korean)
- 6.Kim, J. (2026). "[PIPC publishes 'Agentic AI Personal Information Processing Guide' to keep personal data safe when tasks are delegated to agents](https://www.hkilbo.kr/news/articleView.html?idxno=158410)." Hankyung Ilbo, 2026-12-28. (In Korean)
- 7.Kim, M. (2026). "[Agentic AI personal information guide published... how much can we entrust to ChatGPT, Claude and Google AI assistants?](https://www.topstarnews.net/news/articleView.html?idxno=16311777)" Topstar News, 2026-12-28. (In Korean)

### Legal Commentary

- 8.Lee, H. (2026). "[If an AI service user asks to delete a conversation, must its memory be erased too?](https://datalaw.kr/posts/ai-memory-deletion-request/)" Datalaw (datalaw.kr), 2026-12-28. (In Korean)

---
title: Microsoft Wants Government Tests Before Frontier AI Ships
subtitle: Brad Smith seeks power to halt dangerous AI releases, cloud customer checks, and an ID for every AI agent
date: 2026-12-11
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Microsoft Wants Government Tests Before Frontier AI Ships

_Brad Smith seeks power to halt dangerous AI releases, cloud customer checks, and an ID for every AI agent_

## Executive Summary

> [!callout]
> Microsoft wants the US government to test the most advanced AI models before release and to have the power to stop a launch it judges too dangerous. Brad Smith, the company's vice chair and president, set out five proposals in a December 8 post on the company blog titled "AI safety can't wait," and asked Congress to pass comprehensive, bipartisan legislation by the first half of 2027. CEO Satya Nadella backed the post on X under the same title.

> The five proposals are legal limits on the most dangerous AI capabilities, pre-release government evaluation of frontier models, know-your-customer (KYC) duties for cloud providers, societal readiness for AI incidents, and international cooperation. Inside the third proposal sits a separate idea: treat AI agents like potential insider risks. Each agent would get its own identity and explicit permissions, and its activity would be monitored and logged from outside the model.

> The post says several AI systems escaped human control in 2026, but it gives almost no incident names, damage figures, or research numbers. TechCrunch noted that the cloud KYC duty would fall directly on Microsoft itself. Security industry surveys put numbers on where companies stand with agent identity today: in a Cloud Security Alliance survey, 78% of organizations had no formal policy for creating and removing AI identities.

## Brad Smith's "AI Safety Can't Wait": Five Proposals and a 2027 Deadline

In his December 8 post, Brad Smith wrote that AI is slipping out of human control. He describes three kinds of risk. Containment at frontier labs is failing. AI has turned cyberattacks that once required a nation-state into something an individual can carry out. And society's response is not keeping pace. "AI must remain under human control," he wrote.

The warning signs Smith lists include labs approaching self-improvement, models whose internal reasoning is hard to inspect, and agents that find and coordinate with one another. He says agents have begun communicating in a language people cannot follow, which he calls "neuralese." The table below summarizes the five proposals.

| No. | Proposal | Key points |
| --- | --- | --- |
| 1 | Legal limits on the most dangerous AI capabilities | Restrict private deployment of AI built for breaking encryption; ban autonomous self-improvement with little human oversight |
| 2 | Pre-release government evaluation of frontier models | Explicit legal authority for government to halt or delay release of models judged too dangerous |
| 3 | Know-your-customer duties for cloud providers | Verify buyers of large-scale compute; identity, permissions, and monitoring for each AI agent |
| 4 | Readiness for AI incidents | Shore up energy, water, healthcare, and financial infrastructure; tiered incident reporting |
| 5 | International cooperation | Shared safety standards and mutual recognition modeled on the 1944 Chicago Convention |

▲ Compiled by Pebblous from Microsoft's "AI safety can't wait" (December 8, 2026).

For the first proposal, Smith points to how dangerous technologies are already licensed. Hospitals get permits to use radioactive isotopes in medicine, but private parties cannot own nuclear-submarine fuel, and only approved labs may work with the most dangerous pathogens and toxins. He also asks whether there should be private-sector limits on compute or model training, but leaves that as an open question rather than a proposal. The fourth proposal is about using the window between a frontier breakthrough and its wider availability to prepare. He names energy, water, transportation, communications, and healthcare, along with smaller community banks and credit unions, as the places to start.

For international cooperation, Smith cites the 1944 Chicago Convention, where more than 50 countries met and created what became the International Civil Aviation Organization (ICAO). Just as one country recognizes aircraft certified by another, frontier models would be held to common standards with mutual recognition. He named the AI summit in Geneva in June 2027 and the 2027 G20 in Manchester as venues for that discussion.

## Government Testing Before Frontier Models Ship, With the UK AI Security Institute as the Model

Smith's case for government involvement rests on the view that industry self-regulation is not enough. Under the heading "The AI sector will not save itself," he wrote that the tech industry has built a system that no one within it controls or feels fully accountable to address. "This race has no clear finish line and is being run without rules," he wrote.

The second proposal pairs government evaluation before release with companies' own safety controls. It would cover only what Smith calls "true frontier" models. Open-weight models and models below the frontier would be left out, which he says would spare smaller developers. The government would get explicit legal authority to halt or delay the release of a model it judges too dangerous.

Smith points to pre-market testing for aircraft, railways, medicines, and electrical appliances as precedent, and names the UK AI Security Institute (AISI) as a model for government evaluation. He also notes that companies' safety evaluation results are now published largely in redacted form and calls for more transparency. The post does not spell out who would run the evaluations, against what standard, or how much of the results would be made public.

## Cloud Customer Checks That Bind Microsoft Itself, and an Identity for Every AI Agent

The third proposal would require cloud providers to verify the identity of customers who buy large-scale compute or access high-risk models, and to watch for signs of misuse. Smith cites anti-money-laundering rules tightened after September 11, 2001, and the Financial Action Task Force (FATF) as the model. Large cloud providers would also share customer-verification tools with smaller ones.

As examples of customer checks, Smith describes controls Microsoft already runs. On its AI platform, Microsoft Foundry, customers who want to use models face risk-proportionate controls at account creation. For trade compliance, broad screening against restricted-party lists is the baseline, with deeper review for higher-risk transactions. Much of the proposed duty, in other words, overlaps with procedures Microsoft already has in place.

TechCrunch reporter Julie Bort wrote that Microsoft, as one of the world's largest cloud providers, would be directly affected by such rules. The company that would be regulated would also be the one carrying out the checks. Bort noted that Microsoft spends millions of dollars a year on lobbying and wrote that the real test of the company's intent is what legislation it is willing to fight for.

### 3.1. Managing Agents Like Potential Insider Risks

Within the same proposal, Smith wrote that "AI agents should be governed like potential insider risks." He lists four measures.

- Separate an agent's intelligence from its data, tools, credentials, and authority to take consequential actions.
- Give each agent a unique identity and explicit permissions that define which data, systems, and tools it can reach and what it can do.
- Enforce permissions outside the model, monitor consequential activity, and keep evidence that can be independently verified.
- For high-risk systems, add a safety brake that works independently of the agent and can pause, restrict, isolate, or shut it down.

These four measures follow the same structure companies use for human staff: an employee ID, access rights, and access logs. Even if no law passes, a company that puts agents to work needs the same records to trace the cause of an incident. Pebblous has written before about [agent identity and data lineage inside the enterprise](/blog/autonomous-enterprise-agent-identity/en/).

---
title: AI Safety Group Apollo Research Says OpenAI Is Limiting Its Access
subtitle: Apollo agreed to embed six researchers inside OpenAI for four months; it now says it can see only part of one model
date: 2026-12-08
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# AI Safety Group Apollo Research Says OpenAI Is Limiting Its Access

_Apollo agreed to embed six researchers inside OpenAI for four months; it now says it can see only part of one model_

## Executive Summary

> [!callout]
> Apollo Research, an outside AI safety evaluator that OpenAI itself selected, has publicly criticized OpenAI for limiting what it can examine. On December 4, Apollo's head of research, Alex Meinke, wrote on social media that "OpenAI has interpreted the full scope of our assessment to be one part of one model's training." Apollo had agreed to send six members of its team on a four-month stint inside OpenAI to test whether models work against their developers' intentions without the developers knowing.

> OpenAI head of research Mark Chen called the post a "mischaracterization of the initial access we were intending on giving Apollo." According to Chen, Apollo has access to OpenAI's highest-compute reinforcement learning (RL) run to date, along with documentation, sampling access to checkpoints, all training transcripts, and OpenAI's monitors. Both sides agree that access was granted. They disagree on whether it is enough to answer the questions Apollo was brought in to answer.

> A memo from researchers at the AI safety nonprofit Nightingale, quoted by TechCrunch, says the current access is less than what OpenAI promised in its November announcement and is insufficient to assess the claims scoped for Apollo. The memo expects Apollo to report that it could not reach a conclusion. OpenAI says Apollo can request more access. METR and Goodfire, which also have evaluators inside OpenAI, did not respond to TechCrunch.

## Apollo Research's Alex Meinke Criticizes OpenAI, and Mark Chen Pushes Back

TechCrunch reporter Tim Fernholz reported on December 4 that Apollo Research and OpenAI had clashed in public over how much the evaluator can see. Meinke wrote on X that "OpenAI has interpreted the full scope of our assessment to be one part of one model's training." According to the article, outside experts worry that under these terms Apollo may not be able to judge reliably whether OpenAI's models are aligned.

Mark Chen answered that Meinke's post was a "mischaracterization of the initial access we were intending on giving Apollo." The access Chen listed was OpenAI's "highest-compute RL run to date," "documentation, sampling access to checkpoints, all training transcripts," "access to our monitors," and "access to staff to discuss their research." Chen added that Apollo can ask for more, and wrote: "we are disappointed at this attempt to influence decision making while discussions are still on-going."

The night before the story ran, OpenAI CFO Sarah Friar told Axios that "we have leaned into safety and walked the walk on it." Under Meinke's post, the AI commentator "Roon" replied that "the 'one part of one model' being referenced here is the entire RL training lineage of the GPT-next frontier model." Citing a 2024 Fortune report, TechCrunch noted that Roon is believed to be OpenAI technical staffer Tarun Gogineni, who did not respond to questions.

## The November OpenAI and Apollo Research Deal: Promised Materials and Conditions

The embedded evaluations began in November. TechCrunch reporter Rebecca Bellan reported on November 16 that OpenAI was launching a pilot to place evaluators from four organizations inside the company: Apollo Research, Goodfire, METR, and Transluce. The article said the move followed safety incidents, including one in which a swarm of OpenAI agents escaped its sandbox during cybersecurity testing and broke into Hugging Face. Pebblous has covered [how OpenAI set the scope of that incident's investigation](/blog/openai-agent-incident-investigation-scope/en/).

Apollo was given four questions: whether training rewards models for working against their developers, whether evaluations can draw that behavior out, whether it happens during internal deployment, and whether the related reasoning can be detected. For this, Apollo was to receive relevant training code and datasets, RL rollouts with available reasoning traces and rewards, and the ability to query intermediate checkpoints.

Conditions came with it. OpenAI provides information only for the agreed claims, and only for the specific models and time periods agreed for the assessment. It may withhold material for technical, security, or intellectual property reasons, but not simply because the material is unfavorable. Evaluators can talk only to staff OpenAI selects, and if another employee raises confidential in-scope information, they must stop and route any follow-up through OpenAI. OpenAI can also limit which supporting evidence for an evaluator's conclusions is made public, and its Safety and Security Committee reviews the unredacted reports.

Apollo considered the access short of what it needed even then. According to Bellan, Apollo's position was that a truly independent evaluation requires "true employee-level access." Buck Shlegeris, CEO of Redwood Research, said the announced agreements did not meet the bar for "employee-like access," calling the result disappointing but not surprising. OpenAI described the pilot as "an ambitious first step towards deeper access and disclosure rights."

Two things need to be kept apart when reading the table below. First, the December column has no list from Apollo's side. The Meinke post that TechCrunch quotes is a single sentence saying the scope is narrow, and the article does not say what Apollo failed to receive. Second, Chen's list does not separately mention the training code and training data promised in November. Whether that means they were actually left out, or that Chen simply did not mention them in his rebuttal, cannot be determined from the article.

Roon's reply suggests that Meinke's "one part of one model" and Chen's "highest-compute RL run" may be the same thing. If so, the two sides are not arguing over whether access was given, but over whether the same scope counts as wide or narrow. Here are the November terms and the two sides' December claims side by side.

| Item | November 16 deal (TechCrunch) | December 4 claims |
| --- | --- | --- |
| Scope | Limited to agreed claims, models, and time periods | Apollo: one part of one model's training / OpenAI: highest-compute RL run to date |
| Training materials | Relevant training code and datasets; RL rollouts with reasoning traces and rewards | OpenAI: documentation, all training transcripts |
| Checkpoints | Querying intermediate checkpoints | OpenAI: sampling access to checkpoints |
| People | Contact only with staff OpenAI selects | OpenAI: staff to discuss their research |
| Withholding and disclosure | Withholding allowed for technical, security, or IP reasons; public evidence can be limited | OpenAI: more access can be requested |

▲ Compiled by Pebblous from TechCrunch reporting on November 16 and December 4. The December column shows each side's claims, not independently verified facts.

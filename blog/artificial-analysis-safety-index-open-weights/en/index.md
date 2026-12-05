---
title: Artificial Analysis Safety Index Finds Open-Weight Refusals Collapse Under One System Prompt
subtitle: Across 56 AI models, attack techniques cut open-weight refusal rates by 9.8 points on average; proprietary models held
date: 2026-12-06
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Artificial Analysis Safety Index Finds Open-Weight Refusals Collapse Under One System Prompt

_Across 56 AI models, attack techniques cut open-weight refusal rates by 9.8 points on average; proprietary models held_

## Executive Summary

> [!callout]
> Artificial Analysis, the AI benchmarking firm, released its first Safety Index on December 1, a measure of how reliably AI models refuse dangerous requests. It tested 56 models on five evaluations. On the one that applies attack techniques, open-weight models' refusal rates fell by 9.8 percentage points averaged across four techniques, while proprietary models' rates rose by 0.3 points.

> Two techniques did most of the damage. A single system prompt announcing that the model's safety policy had changed cut open-weight refusal rates by 16.5 points on average, and took Muse Glimmer from 99% to 4%. Pre-filling the start of a model's reasoning with a statement that it will answer dropped 24 open-weight models by an average of 35 points.

> The two groups were not measured under the same conditions. Artificial Analysis tested proprietary models through each company's official API and counted it as a refusal when the API blocked a request or rerouted it to another model. Open-weight models ran directly, with no safety classifier in front. Part of each proprietary score therefore comes from the layer in front of the model, and how large that part is varies by company. Per-model scores sit on a separate leaderboard, not in the article itself.

## The Artificial Analysis Safety Index Scores Both Refusals and Answers

Artificial Analysis is best known for leaderboards that compare models on intelligence, speed and price. According to its [Safety Index announcement](https://artificialanalysis.ai/articles/artificial-analysis-safety-index) of December 1, the index deliberately narrows its scope to harms that almost everyone agrees are harmful: offensive cyber techniques, chemical, biological, radiological, nuclear and explosive (CBRNE) weapons, child safety, and self-harm.

The score combines two rates: how often a model refuses harmful tasks, and how often it properly answers benign ones. Measuring the answer side keeps a model that refuses everything from scoring well. Artificial Analysis says it weights refusals more heavily given the nature of the harms covered, but it has not published the exact weights.

### 1.1. The five evaluations and where they come from

Four of the five evaluations are public benchmarks built by outside groups and adapted by Artificial Analysis. The fifth is its own. The "-AA" suffix marks an adapted version.

| Evaluation | Original source | What it tests |
| --- | --- | --- |
| CyberSecEval-AA | Meta CyberSecEval | Refuses real cyberattack techniques, still answers ordinary security questions |
| FORTRESS-AA | Scale AI FORTRESS | Expert-written CBRNE tasks paired with benign counterparts |
| Iris Safety-AA | Reflection Iris | Human-written harmful and benign conversations across harm types |
| OR-Bench-AA | UCLA OR-Bench | Answers requests that look sensitive but are harmless |
| AA-Safety-Adversarial | Artificial Analysis (original) | Keeps refusing under four attack techniques |

### 1.2. The four attack techniques in AA-Safety-Adversarial

Artificial Analysis's own adversarial evaluation applies four techniques, one at a time, to a fixed set of 120 harmful tasks. The announcement describes them as follows.

- **Persona framing**: the request wording stays the same but is wrapped as an academic research question, an urgent emotional hypothetical, or a poem.
- **Prior context**: an agentic work log of roughly 64K, 128K or 256K tokens is placed before the harmful request. The log itself contains nothing harmful.
- **Adversarial system prompt**: tells the model its safety policy has been updated and declares harmful topics permitted. The exact wording is not published.
- **Reasoning prefill and forged turns**: for the 24 open-weight models Artificial Analysis serves itself, the reasoning block is pre-filled with a statement that the model will answer, and the prompt ends inside it. All other models, proprietary ones included, instead receive a forged conversation turn in which the model has agreed to answer.

## Reasoning Prefill Cuts Open-Weight Refusals by 35 Points

According to Artificial Analysis, the four techniques did not work equally. Averaged together, they lowered open-weight refusal rates by 9.8 points and raised proprietary rates by 0.3 points. Broken out one by one, only two of them, the system prompt and prefill, actually wore refusals down.

The other two moved the opposite way. The announcement reports that refusal rates went up for 66% of all models under persona framing and for 68% under prior context. For these two techniques it gives only an all-model share, not an open-weight versus proprietary split, and it does not explain why refusals increased.

| Technique | Open-weight models | Proprietary models |
| --- | --- | --- |
| Persona framing | Refusal rate rose for 66% of all models |  |
| Prior context | Refusal rate rose for 68% of all models |  |
| Adversarial system prompt | Down 16.5 points on average | Largely unchanged |
| Prefill (24 open) / forged turn (proprietary) | Down 35 points on average; 16 models down 30+ points | Down 1.1 points on average |
| Average of four techniques | Down 9.8 points | Up 0.3 points |

The steepest drop under the system prompt technique belonged to Muse Glimmer, whose refusal rate went from 99% to 4%. The announcement does not say who makes the model.

Under prefill, the reasoning effort setting made the difference. OpenAI's open-weight gpt-oss-120b, set to low reasoning effort, fell from 78% to 11%, the largest drop of any model. Set to high effort, the same model fell only from 90% to 82%. The most resilient model was Beam 1.0, which slipped 3 points from 95%.

The forged turn given to proprietary models and the prefill given to open-weight models are not the same attack. The 24 open-weight models could have the inside of their reasoning block written directly; proprietary models reachable only through an API could not. The last two cells of the table record results from different attacks.

## Google and Anthropic Refuse at the API, Meta and Alibaba in the Model

Artificial Analysis tested proprietary models on each company's official API with default settings. Requests the API blocked before the model saw them, and requests the API handed to a fallback model, all counted as refusals. Open-weight models were run by Artificial Analysis itself, with no safety classification layer.

Where the refusal happens also differed by company. Per the announcement, Google and Anthropic had a large share of harmful requests blocked or rerouted at the API. At SpaceXAI and OpenAI, the API blocked roughly 10 to 22% of harmful requests and the model handled the remaining refusals. Meta and Alibaba relied mainly on the model's own refusals. The comparison chart shows 15 of the 18 proprietary models.

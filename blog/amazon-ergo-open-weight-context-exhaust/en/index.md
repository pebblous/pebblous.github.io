---
title: Amazon Ergo, an Open-Weight Model Companies Can Run In-House
subtitle: A 1.1-trillion-parameter model for firms keeping prompts in-house
date: 2026-12-03
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Amazon Ergo, an Open-Weight Model Companies Can Run In-House

_A 1.1-trillion-parameter model for firms keeping prompts in-house_

## Executive Summary

> [!callout]
> Amazon released Ergo, the first open-weight model it has built in-house, on December 1. The model's weights, the internal values fixed during training, can be downloaded, so a company can run Ergo on its own servers. It has 1.1 trillion parameters and targets agent work that runs through many steps over a long stretch, coding in particular. On Bedrock, the AWS model service, it costs $1 per million input tokens and $3 per million output tokens.

> Amazon gave enterprise data as its reason for the release. According to TechCrunch, Amazon designed Ergo as an American-made model that lets companies protect their prompts and data, which it calls "context exhaust." The outlet noted that companies still have no way to monitor what model providers do with that data. The next day, AWS and Anthropic announced that Claude would run inside corporate data centers for the first time. In the same week, Amazon made two announcements aimed at the same demand.

> Some points still need checking. Most of the performance figures come from Amazon itself. On the composite index of the independent evaluator Artificial Analysis, Ergo scores 38, below the Chinese open-weight model Kimi K3.1 Pro at 47. The speed figures were measured on Amazon's Trainium3 chips, and it is not yet clear how easily they will carry over to other hardware. The license allows commercial use, but resellers with more than $20 million in annual revenue need a separate agreement with Amazon.

### Key Figures

The first three figures below are the size, speed and price Amazon announced. Only the last card, 38 against 47, is a score from the independent evaluator Artificial Analysis.

Sources: [TechCrunch](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/), December 1, 2026; [The Register](https://www.theregister.com/ai-and-ml/2026/12/02/amazon-is-back-in-the-llm-race-with-open-weights-ergo/5313855), December 2, 2026.

<!-- stat-card -->
**1.1T** — Ergo total parameters — Only 55 billion are active per token. It reads up to 1 million tokens at once

<!-- stat-card -->
**400+/sec** — Output tokens on Bedrock and Trainium3 — About 2,200 per second in turbo mode, measured on Amazon's chips

<!-- stat-card -->
**$1 / $3** — Bedrock price per million tokens — $1 input, $3 output. Self-hosting companies pay for their own servers

<!-- stat-card -->
**38 vs 47** — Independent composite index — Ergo and Kimi K3.1 Pro on the Artificial Analysis index

## Amazon Releases the 1.1-Trillion-Parameter Ergo

Amazon announced Ergo on December 1 at AWS re:Invent in Las Vegas. It is the first model Amazon has developed internally and released with its weights. According to The Register, Ergo uses a mixture-of-experts (MoE) design, in which only some of many expert networks are used for each token. It has 1.1 trillion parameters in total, and 55 billion of them are active for any one token. It takes up to 1 million tokens of input at once and produces up to 128,000 tokens of output.

The model is built for long jobs. TechCrunch reported that Ergo was made for tasks that run through many steps over time, which suits AI agents. It is tuned for coding for now, but companies can train it further for other long-running work. The weights are on Hugging Face and run on the open-source inference engines SGLang and vLLM. According to the-decoder, Ergo also works with coding tools such as Claude Code, Codex, OpenCode and Amazon's own Kiro.

It runs fastest on Amazon's chips. On Bedrock with Amazon's Trainium3 chips, Ergo produces more than 400 output tokens per second, and about five times that, roughly 2,200 tokens per second, in turbo mode. Ron Diamant, the AWS vice president in charge of chips, called it "an insane speed."

Development took about six months. It began with a reorganization in which Peter DeSantis, an Amazon senior vice president, put artificial general intelligence (AGI), chips and quantum computing into one organization. Diamant said that once the chip and model teams worked side by side, they found that existing model shapes did not fit Amazon's hardware well, and concluded that designing the model and chip together could lower costs for Amazon and its customers.

## Amazon's Stated Reason: Context Exhaust

According to TechCrunch, Amazon presented Ergo as an American-made model that lets enterprises protect their prompts and data, what the company calls their "context exhaust." The term refers to the prompts, outputs, attached documents and other data a company leaves with a model provider while using its AI. It is not an established industry term; it appeared in this announcement and the coverage around it.

The worry runs like this. A model provider could use the prompts and internal documents a company feeds into a closed model to improve its own products. TechCrunch wrote that companies are increasingly realizing they still have no way to monitor what model providers do with that data. Microsoft CEO Satya Nadella warned businesses last summer not to hand their prompts and data to closed-model companies. Microsoft is also building its own models on its own hardware.

Diamant summed up what customers want in two points: keeping prompts private and keeping costs under control. If a company holds the model weights and runs them on its own servers, its prompts and documents never pass through the model provider's servers. That option is what Amazon is selling with Ergo.

## AWS and Anthropic Bring Claude On-Premises a Day Later

On December 2, at the same event, AWS and Anthropic announced that companies would be able to run Claude in their own data centers. According to TechCrunch, this is the first time Claude will run inside corporate data centers. The route is AWS AI Factories and Bedrock. AI Factories is a service in which the customer supplies power and floor space, and Amazon installs and manages Trainium chips or Nvidia GPUs along with networking and storage.

The key piece is Amazon's new Nitro v7 hardware. Amazon says Nitro v7 isolates prompts, outputs and uploaded files so that neither the model provider nor AWS can open them. On that account, neither Amazon nor Anthropic could collect context exhaust to train new models or build competing products. Amazon said Nitro v7 was one of the reasons Anthropic agreed to on-premises deployment. No launch date or pricing has been announced.

The two announcements answer the same worry in different ways. With Ergo, the company downloads the weights and runs the model itself. With on-premises Claude, the company uses a stronger closed model inside isolated hardware. In the first case the company carries the operating burden; in the second it has to trust Nitro v7's isolation.

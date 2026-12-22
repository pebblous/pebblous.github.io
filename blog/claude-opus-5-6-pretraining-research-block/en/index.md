---
title: Claude Opus 5.6 Blocks Pretraining Research, Anthropic
subtitle: Anthropic
date: 2026-12-23
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Claude Opus 5.6 Blocks Pretraining Research, Anthropic

_Anthropic_

## Executive Summary

> [!callout]
> Anthropic's new model, Claude Opus 5.6, will not help with pretraining research on large language models (LLMs). When a request touches pretraining data, tokenizers, model architecture, optimizers or scaling, a classifier catches it and hands it to the previous model, Opus 5.5. Anthropic released Opus 5.6 and Sonnet 5.6 on December 21 and attached the classifier to Opus 5.6 only.

> The policy first appeared three days earlier, in a December 18 post by co-founder Sam McCandlish. In the same post he wrote that "our internal research models do not have these limits." Anthropic estimates the block affects fewer than 0.1% of sessions. In a test by the hardware review site Hardware Busters, though, a request for 25 lines of PyTorch covering learning-rate warmup and gradient clipping was blocked twice in a row.

> The 0.1% figure is Anthropic's own estimate, with no outside verification. The criteria the classifier uses to sort requests have not been published either. Because pretraining data work is on the block list, teams that have relied on Claude for training-data cleaning and tokenizer work will have to test for themselves which requests get stopped.

## McCandlish Announces the Block on December 18, Opus 5.6 Ships It Three Days Later

Sam McCandlish, Anthropic co-founder and Responsible Scaling Officer, published "Expanding our safeguards on AI research" on December 18. "Starting with our next Opus model," he wrote, the company would block work on LLM pretraining data, tokenizers, model architectures, optimizers and scaling, at all model sizes.

Three days later, on December 21, Anthropic released Claude Opus 5.6 and Sonnet 5.6. The launch post said Opus 5.6 ships with "a new classifier that blocks research on pretraining large language models." Sonnet 5.6, released the same day, does not have the classifier. Prices are unchanged from the previous generation: Opus 5.6 costs $4 per million input tokens and $20 per million output tokens.

The two announcements do different jobs. The December 18 post sets out the scope of the block and the reasons for it. The December 21 post names the first model to carry it and gives the company's estimate of its reach. The 0.1% figure appears only in the launch post.

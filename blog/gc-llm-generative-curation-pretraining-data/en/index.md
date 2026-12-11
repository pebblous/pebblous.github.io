---
title: GC-LLM Curation Keeps 13.5x More Training Data From the Same Web Crawl
subtitle: Stanford
date: 2026-12-12
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# GC-LLM Curation Keeps 13.5x More Training Data From the Same Web Crawl

_Stanford_

## Executive Summary

> [!callout]
> Handing the job of picking language-model training text out of web pages to a single LLM that follows a human-readable written spec leaves far more usable data, according to a new paper. Michael J. Ryan, William Held, Suhas Kotha, Yejin Choi, Diyi Yang and Percy Liang of Stanford University and Open Athena call the method GC-LLM (Generative Curation with LLMs) in "[Generative Curation Yields Bigger and Better Data for Pretraining LLMs](https://arxiv.org/abs/2612.02061)," posted to arXiv on December 1. GC-LLM replaces both the extractor that pulls body text out of HTML and the filter that decides whether a document stays, swapping rules and classifiers for two written specs.

> The paper reports that GC-LLM kept 128.3 billion training tokens from one fixed Common Crawl pool: 13.5 times the 9.5 billion of a DCLM reproduction, and about 1.3 times the 95.2 billion of Nemotron-CC. Keeping more did not hurt training. The abstract says models pretrained on this data reached bpb (bits per byte, lower is better) up to 12.9% below the two baselines. To run at web scale, the authors built a lightweight version, GC-Cascade, that chains FastText with 26M- and 68M-parameter models; it agrees with the LLM's filtering decisions 94.6% of the time. They also released Atlantic-CC, a 17.1-trillion-token dataset produced by running GC-Cascade over all of Common Crawl.

> The paper does not settle on a single size for the gain. The abstract gives up to 12.9%, the results section gives 7.6 to 14.6% at 2.9B, and the introduction and conclusion give 7.6 to 36.3%, with no text connecting the three ranges to specific comparisons. Downstream evaluation centers on bpb; standard benchmark accuracy does not appear as numbers in the body. Atlantic-CC's Hugging Face address is printed in the paper, but its license and the snapshot range it covers could not be found in the text.

## GC-LLM Swaps DCLM-Style Rule Chains for Two Written Specs

Web-scale pretraining data has so far been built by chaining cheap, fast tools. A rule-based extractor pulls body text out of HTML first, and heuristic rules and lightweight quality classifiers then filter the result in turn. DCLM, Nemotron-CC and FineWeb all work this way. In their conclusion, the authors write that web curation pipelines have relied on "chains of fast but imprecise rule-based extractors and filters." Errors at each stage pass to the next and pile up; that accumulation is the data defect the paper targets. It covers documents with their body text cut off, documents mixed with menus and ads, and usable documents thrown away because a classifier scored them low.

GC-LLM replaces that chain with one LLM and two natural-language specs. The filter spec, printed in Appendix D, reads a page's plain text and asks whether a person would skim past it or read it through. Pages worth reading get `KEEP`; the rest get `[NO_USEFUL_CONTENT]`. Non-English pages also get `[NO_USEFUL_CONTENT]`. The extraction spec has the model rewrite each kept page as clean Markdown, leaving out menus, sidebars, footers, ads and related-post lists, and stopping where the page's own content ends.

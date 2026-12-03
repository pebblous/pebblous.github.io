---
title: Google Releases CellGemma, a Cell-Response Model That Fits One GPU
subtitle: Apache 2.0 release clears the mean-response baseline on all 32 tests
date: 2026-12-04
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Google Releases CellGemma, a Cell-Response Model That Fits One GPU

_Apache 2.0 release clears the mean-response baseline on all 32 tests_

## Executive Summary

> [!callout]
> Google DeepMind has released CellGemma, an open model that predicts how a cell changes after a treatment such as a drug or a gene edit. It went up on Hugging Face under the Apache 2.0 licence on December 1, 2026, and it is built on E4B from the Gemma 4 family, which Google released in April this year. Google says the model runs on a single workstation GPU. The technical report published the same day lists authors from Google DeepMind, Google Research and the University of Pennsylvania, among them Carl H. June, a pioneer of CAR-T cell therapy.

> According to the model card, CellGemma beat the baseline of simply predicting the population mean response on all 32 held-out splits drawn from 10 datasets. On normalised recovery it scores 48.9%, against 32.7% for that baseline on the same measure. The technical report changes how heavy that number is. Of the eight competing methods run in the same evaluation, the best existing open model with broad coverage reached 31%, short of the 32.7% mean-response baseline. In cell response prediction, beating the average has itself been an open problem.

> Google also ran a virtual knockout screen across 19,880 genes together with a 15,000-compound screen, and announced that a drug picked out of it made thyroid cancer cells killable by CAR-T cells. The technical report describes a narrower result than the announcement. Five candidates were actually tested; one of them raised the surface antigen in all three cell lines, and with that one, CAR-T killing improved in two of the three. In the remaining line the antigen went up while killing barely moved. There is no animal or clinical data yet, and the model card states the model must not be used for clinical diagnosis or treatment decisions.

### Key Figures

The numbers quoted most often from the release, set beside the comparison values you need to read them. The first two cards say how well CellGemma predicted; the last two give the yardstick for that score and the actual width of the wet-lab result.

Sources: [google/cellgemma-e4b model card](https://huggingface.co/google/cellgemma-e4b), [CellGemma technical report](https://storage.googleapis.com/deepmind-media/gemma/cellgemma-report.pdf)

<!-- stat-card -->
**32 / 32** — Splits above the baseline — Every held-out generalisation split across 10 datasets

<!-- stat-card -->
**48.9%** — Normalised recovery — The mean-response baseline scores 32.7%. Still below half of the theoretical maximum

<!-- stat-card -->
**31%** — Best existing open model — Highest of eight competing methods, short of the 32.7% baseline

<!-- stat-card -->
**2 of 3** — Cell lines with better CAR-T killing — With one of the five tested candidates. No animal or clinical data yet

## Google DeepMind Releases CellGemma on Gemma 4 E4B Under Apache 2.0

Google DeepMind announced CellGemma on its official blog on December 1, 2026. It sits on Hugging Face as `google/cellgemma-e4b` and anyone can download it without an access request. The licence is Apache 2.0, which permits commercial use and modified redistribution. Nine community quantisations appeared shortly after release, and the model can also be loaded in Google Colab and AI Studio.

The base model is Gemma 4 E4B. It has 8 billion total parameters and 4.5 billion effective parameters per forward pass, with 42 layers, a 16K context and a 282,000-token vocabulary, shipped as a text-only model in BF16 safetensors. Attention mixes a 512-token sliding window with global attention.

Its predecessor is Cell2Sentence-Scale (C2S-Scale), a 27-billion-parameter model that Google DeepMind released with Yale University in October 2025. That model predicted a drug candidate that would make immunologically cold tumours visible to immune cells, and Yale researchers confirmed it in the lab. CellGemma is one sixth of that size. Running virtual screens on a single workstation GPU rather than a cloud cluster is the difference Google puts forward.

Google chief executive Sundar Pichai called the model "an exciting milestone for AI in biology" on the day of release. The Google DeepMind blog framed the problem it addresses: a drug rarely does only one thing inside a cell, and there is often no reliable way to choose which drug to test or which gene target to look at first.

## Twenty Thousand Genes, One Token Each: the Two-Stage Design

CellGemma reads a single cell as a "cell sentence": the list of genes expressed in that cell, written out in order of activity. To make that work, roughly 20,000 human protein-coding gene symbols were added to the tokenizer. One gene is one token.

Prediction runs in two stages. In stage one the language model picks only the genes that will go up and down relative to the mean response, and emits them as a ranked list of `+GENE` and `-GENE` entries. In stage two a small per-dataset network called the ExpressionDecoder takes that ranking plus the pre-treatment expression and turns it into continuous expression values and log fold changes. The numbers come from the decoder, not from the language model.

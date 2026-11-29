---
title: ACU-Bench Flags Forecast Text That Contradicts the Data
subtitle: Conflicting text made 6 of 10 AI forecasting models less accurate
date: 2026-11-30
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# ACU-Bench Flags Forecast Text That Contradicts the Data

_Conflicting text made 6 of 10 AI forecasting models less accurate_

## Executive Summary

> [!callout]
> A new time series forecasting dataset labels whether numeric records and the text attached to them agree. [ACU-Bench](https://arxiv.org/abs/2611.17680), posted to arXiv on November 13, 2026 by researchers at Kanazawa University in Japan and Virginia Tech in the US (Xintong Wang, Haihan Nan, Ruidong Li), collects 1,762 text–time series pairs from three domains: weather station temperatures, financial prices and Wikipedia pageviews. Each pair records whether the direction the text describes matches the direction of the recent record (Aligned), runs against it (Conflicting), or is not stated (Unspecified).

> The researchers ran 10 pretrained models on the benchmark without any further training. When the text pointed the same way as the record, error fell for 9 models. When it pointed the opposite way, error fell for only 4, and the other 6 did worse than without the text. A revision-control rule the researchers propose was applied to the 4 models whose error grew with the text, and it cut mean absolute scaled error (MASE) by 4.49–21.98% relative to the text-conditioned forecast.

> Some points need checking. The 4.49–21.98% is measured against forecasts that the text had already made worse. Against forecasts with no text at all, the same four models improve by 0.13–2.66%. Labels are also skewed by domain: all 476 Wikipedia pairs are Unspecified, and finance has no Unspecified pairs. The dataset is released under CC BY-SA 4.0, but the dataset card does not state the terms of use for TimesX, the source of the finance text.

### Key Figures

Source: Wang, Nan & Li, [arXiv:2611.17680](https://arxiv.org/abs/2611.17680) · [Hugging Face dataset card](https://huggingface.co/datasets/WANG12022/ACU-Bench)

<!-- stat-card -->
**414 pairs** — Text runs against the recent record — Conflicting pairs out of 1,762: 165 weather, 249 finance

<!-- stat-card -->
**6 of 10** — Models whose error grew with conflicting text — With aligned text, error fell for 9 of 10

<!-- stat-card -->
**−21.98%** — Qwen3-8B error after revision control — Versus the text-conditioned forecast. Versus no text: −2.04%

<!-- stat-card -->
**0** — Unspecified texts in finance — All 476 Wikipedia pairs, by contrast, are Unspecified

## ACU-Bench's 1,762 Pairs Across Three Domains

ACU-Bench takes its name from the initials of Aligned, Conflicting and Unspecified. The paper is titled "Aligned, Conflicting, or Unspecified? A Diagnostic Benchmark for Multimodal Time Series Forecasting." Multimodal time series forecasting feeds text such as news, reports or forecast discussions into models that would otherwise predict the next values from past numbers alone. In the abstract, the authors describe the benchmark as the "first real-world diagnostic benchmark organized by the relation between text and historical records." The word "first" is the authors' claim, and we did not verify it.

Each pair consists of 96 past observations, one text, and 12 future observations to predict. For weather, hourly temperatures (Fahrenheit) from five US ASOS automated stations are matched with Area Forecast Discussions written by National Weather Service (NWS) forecasters, retrieved from the Iowa Environmental Mesonet (IEM) archive. Finance uses daily and weekly prices for 64 commodities and exchange rates from TimesX, along with event descriptions. Wikipedia pairs daily pageviews (2015–2018) for 445 biography articles with paragraphs from Wikipedia and Wikinews. According to the paper, the Wikipedia paragraphs were left as written apart from replacing pronouns with names and adding dates.

Counted by domain and label together, the distribution is uneven. Weather yields 767 pairs from 401 numeric windows. Of these windows, 366 carry two parts of a forecast discussion, one that states the direction outright and one that only describes the process, while 35 carry only the process description. All 519 finance pairs have a stated direction, and all 476 Wikipedia pairs have none.

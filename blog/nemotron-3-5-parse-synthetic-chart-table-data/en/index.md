---
title: NVIDIA Opens the Synthetic Chart and Table Data Behind Nemotron 3.5 Parse
subtitle: About 18.9 million charts, tables and pages drawn from known answers, plus the training recipe
date: 2026-12-13
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# NVIDIA Opens the Synthetic Chart and Table Data Behind Nemotron 3.5 Parse

_About 18.9 million charts, tables and pages drawn from known answers, plus the training recipe_

## Executive Summary

> [!callout]
> NVIDIA has released the three synthetic datasets and the fine-tuning recipe it used to train Nemotron 3.5 Parse, its document-parsing model. In a Hugging Face blog post on November 26, NVIDIA researchers said they were publishing 9.98 million charts, 1 million tables and about 7.91 million multilingual document pages, roughly 18.89 million samples in all. The model itself came out in October; this release opens up the material and training steps behind it.

> The data is built backwards from the answer. Values and labels are fixed first, charts and tables are rendered from them, and the model is then trained to look at the image and recover the original values. NVIDIA reports that adding a GRPO reinforcement-learning stage after supervised fine-tuning raised the overall score on its development evaluation from 66.24 to 71.38, and cut the number of pages where the model looped on repeated text without finishing from 126 to 29.

> All of these figures were measured by NVIDIA on its own evaluation sets, and no outside reproduction has appeared yet. The 66.24-to-71.38 gain is the effect of adding the reinforcement-learning stage; NVIDIA has not published an ablation that trains with and without the synthetic data. The release lists the datasets, the training recipe and the scoring code, but not the generator code that produced the charts and tables.

## NVIDIA Releases Three Nemotron 3.5 Parse Training Datasets and Its Recipe

On November 26, 2026, NVIDIA's Ryan Chesler, Marek Wawrzos and Steve Han published a Hugging Face blog post opening up the training data and fine-tuning method behind Nemotron 3.5 Parse. The post releases three synthetic datasets, the fine-tuning recipe and scoring code, the model weights, and DFlash2, a draft model that speeds up inference. The recipe and scoring code live in the NVIDIA-NeMo/Nemotron repository on GitHub.

Nemotron 3.5 Parse takes an image of a document page and turns it into structured data. According to the model card, it returns the reading order, the type of each element (title, paragraph, table, chart and so on) and a bounding box for each one. It is meant to sit at the front of retrieval-augmented generation (RAG) pipelines and AI agents that need to read documents. It has about 631 million parameters. The model card dates the release to October 17 and the addition of DFlash2 support to November 4.

The size and contents of the three datasets are below. Counts follow the Hugging Face blog; the chart dataset's card also shows 998 shard files totalling 754 GB.

| Dataset | Samples | Contents |
| --- | --- | --- |
| Synthetic Charts V1 | 9.98M | Rendered chart images with category, series and value annotations |
| Synthetic Tables V1 | 1M | Rendered HTML tables with ground truth for rows, columns, headers and cell relationships |
| OCR Synthetic Multilingual v2 | ~7.91M | Synthetic document pages in many languages with ground-truth parse output |
| Total | ~18.89M |  |

Data Phoenix reported the exact size of the multilingual set as 7,907,809 pairs. The same report said it covers 149 language and script entries across 28 writing systems.

Everything in the release can be downloaded free from Hugging Face and GitHub, and NVIDIA is not selling any priced product in this announcement. The recipe, however, runs on NVIDIA's own training tools, NeMo Automodel and NeMo RL, and the speed figures the blog highlights were measured on NVIDIA H200 GPUs. Pebblous reads the release less as a data sale than as an invitation to build document AI on NVIDIA's tools and GPUs.

## Synthetic Charts V1: 9.98 Million Charts Drawn From Values Set in Advance

The Hugging Face blog sums up how the chart and table data was made in one sentence: render many variations of charts and tables where the answer is already known, then train the model to walk that process in reverse. This is the opposite order from collecting human-made charts and labelling them by hand. Values, labels, shapes and layouts are decided first and the image is drawn from them, so the answer exists before the picture does.

The data is generated in one direction and learned in the other. The generator goes from answer values to a chart; the model goes from the chart back to the values. The dashed line in the diagram below is the scoring step, where the values the model recovers are checked against the values set at the start. That scoring comes back in the reinforcement-learning stage in Section 3.

---
title: K-Prism Hallucination Test Leads Four New Korean AI Datasets
subtitle: Korean institute posts 1,002 questions that catch AI inventing answers
date: 2026-12-03
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# K-Prism Hallucination Test Leads Four New Korean AI Datasets

_Korean institute posts 1,002 questions that catch AI inventing answers_

## Executive Summary

> [!callout]
> The Korea Electronics Technology Institute (KETI) has released four datasets for training and evaluating Korean-language AI on AI Hub, the Korean government's public data portal, and on Hugging Face. According to a ZDNet Korea report on November 3, they are K-Prism, which checks whether multimodal AI makes up answers that contradict the facts; KoEVD, which tests whether a model recognizes harmful requests; K-MIND, an empathy-dialogue corpus that records facial expressions and tone of voice; and KoMMERCE, which evaluates fashion-shopping customer conversations. The work was funded by the Institute of Information & Communications Technology Planning & Evaluation (IITP), and related papers were accepted to the main conferences of ACM SIGKDD, LREC and AACL-IJCNLP 2026.

> K-Prism consists of 1,002 Korean questions: 504 text-only questions and 498 that come with an image. Each image question records one correct answer for the original image and another for an altered version, which separates a model that notices the picture has changed from one that repeats the answer it gave before. KoEVD attaches 71,395 candidate responses to 13,552 harmful or sensitive prompts, and marks each candidate as a response to accept or to reject.

> Some points still need checking. The K-Prism dataset card on Hugging Face does not say who wrote and reviewed the questions or how, what license governs their use, or when the data was released. In the preview sample, the same answer option appears twice in one question, and several options attach the wrong Korean particle after a color name. The KoEVD card, published the same day, documents its construction process, an 800-item annotator-agreement audit, a research-use license and its limitations. We could not find K-MIND or KoMMERCE in the KETI-NLP organization on Hugging Face, so for those two we report only what the press coverage says.

### Key Figures

The four numbers below give the size of the data covered here. For K-Prism we show both the question count and the number of original images. Because the 498 image questions share 165 original images, the question count alone overstates how varied the pictures are.

Sources: [ZDNet Korea](https://zdnet.co.kr/view/?no=20261103103216) · [K-Prism card](https://huggingface.co/datasets/KETI-NLP/K-prism) · [KoEVD card](https://huggingface.co/datasets/KETI-NLP/KoEVD)

<!-- stat-card -->
**1,002** — K-Prism hallucination questions — 504 text questions, 498 image questions

<!-- stat-card -->
**165** — K-Prism original images — The 498 image questions share these 165 images

<!-- stat-card -->
**71,395** — KoEVD response candidates — Accept or reject labels attached to 13,552 harmful or sensitive prompts

<!-- stat-card -->
**115.6 hrs** — K-MIND face-to-face dialogue — One-on-one conversations among 286 speakers, recorded on video and audio

## KETI Releases Four Korean Datasets

On November 3, KETI released four datasets for building and evaluating Korean AI that empathizes, answers from facts and behaves safely, as the institute put it. ZDNet Korea reports that two centers in KETI's AI research division, the AI Foundation Model Research Center and the Complex Intelligence Research Center, built the data, with MAUM AI co-developing K-MIND and Selectstar co-developing KoMMERCE. The article does not name any partner for K-Prism or KoEVD.

The table below lists the size and purpose of each dataset as reported. K-Prism's split into text and image questions comes from its Hugging Face card.

| Dataset | Size | Purpose | Partner |
| --- | --- | --- | --- |
| K-Prism | 1,002 Korean questions (504 text, 498 image) | Diagnosing hallucination in multimodal AI and evaluating answer reliability | Not in the article |
| KoEVD | 13,552 harmful or sensitive prompts, 71,395 response candidates | Evaluating whether a model spots harmful requests and picks safe responses and actions | Not in the article |
| K-MIND | 286 speakers, about 115.6 hours of one-on-one face-to-face dialogue (video and audio) | Training empathetic dialogue AI, including intonation, speaking rate, facial expression and gaze | MAUM AI |
| KoMMERCE | 15,293 fashion-shopping consultations | Evaluating multimodal dialogue on nine criteria, such as reading customer emotion and intent and remembering requirements | Selectstar |

Source: [ZDNet Korea, 2026-11-03](https://zdnet.co.kr/view/?no=20261103103216). The text and image split for K-Prism follows its Hugging Face card.

Shin Sa-im, head of KETI's AI research division, described the release as bringing together the institute's research capabilities in Korean AI, and said KETI would support domestic companies building models specialized in the Korean language and culture. The article states that all four datasets were published on both AI Hub and Hugging Face. In the KETI-NLP organization on Hugging Face we found the K-Prism and KoEVD repositories but no repository named K-MIND or KoMMERCE. K-MIND, being video data, may have gone to AI Hub only, but we could not confirm this.

## K-Prism Pairs Answers for Original and Altered Images

The Hugging Face card introduces K-Prism as "Korean diagnostic benchmark data for evaluating hallucination in vision-language models." Hallucination is when an AI produces an answer that sounds plausible but is not true. The files split into `Text_track.json` with the 504 text questions, `Image_track.json` with the 498 image questions, and an `images/` folder holding 165 original images, about 303 MB in total.

Every question is multiple choice. The shared fields are `id`, `image`, `question`, `passage`, `options` and `explanation`. Text questions record a single correct answer in `answer`. Image questions have two: `answer_a` is the correct answer for the original image and `answer_b` the correct answer for the altered image. Answer indices start at 1, and the card asks users to preserve the option order.

The image track is designed around comparing those two answers. If a model that answered the original correctly picks the same answer for the altered image, it may not have looked at the picture again and may instead be leaning on its earlier judgment or on language habits. The altered images, however, are not in the dataset. The card says the evaluation perturbations are generated by the evaluation code, which lives in the GitHub repository `alsgur0720/K-Prism`. Reproducing a score requires the same version of that code along with the data.

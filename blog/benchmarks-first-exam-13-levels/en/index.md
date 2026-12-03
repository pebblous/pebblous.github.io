---
title: Only One of 4,631 AI Benchmarks Asks a Question With No Known Answer
subtitle: 13-level arXiv study: 74% of new AI tests grade one fixed answer
date: 2026-12-04
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Only One of 4,631 AI Benchmarks Asks a Question With No Known Answer

_13-level arXiv study: 74% of new AI tests grade one fixed answer_

## Executive Summary

> [!callout]
> A new arXiv paper places every AI benchmark released over four months on a single 13-level scale, ordered by how hard an ability a passing score requires. In "Benchmarks' First Exam," posted on December 1, Koutian Wu and Ergan Shang take 33,735 records gathered between July 23 and November 23, 2026, and assign levels from L0 to L12 to 4,631 benchmarks.

> Only one of those benchmarks, in the paper's words, "asks a question whose answer nobody held when it was posed." It is a live test by Zhao and colleagues that scores language-model forecasts of macroeconomic indicators when the official figures come out. Among new benchmarks, 74.0% sit at L0 to L2, scoring a single fixed answer to a question, and that share did not fall over the four months. The abstract closes: "Hard is not the same as unknown: the field keeps building harder exams for answers it already has."

> No person did the labelling. gpt-6-luna read titles and abstracts and assigned the levels, and two models from other families relabelled samples. They agreed on which records are benchmarks at κ=0.78, but on exact levels only at κ=0.19. About 69% of new benchmarks were left unclassified because their abstracts did not say what is scored. The authors read by hand only the records labelled L9 or above.

### Key Figures

Source: [Wu & Shang, Benchmarks' First Exam (arXiv 2612.02337)](https://arxiv.org/abs/2612.02337)

<!-- stat-card -->
**1** — Benchmark at L9 or above, with an answer nobody held — Out of 4,631 levelled benchmarks

<!-- stat-card -->
**74.0%** — New benchmarks at L0–L2 — One fixed answer. Catalog benchmarks: 90.4%

<!-- stat-card -->
**κ=0.78** — Model agreement on what counts as a benchmark — 1,500 records relabelled. Exact level: κ=0.19

<!-- stat-card -->
**~69%** — New benchmarks left unclassified — 7,106 of 10,271. Abstracts did not say what is scored

## Benchmarks' First Exam Draws 4,631 Benchmarks From 33,735 Benchmark Radar Records

The paper is titled "Benchmarks' First Exam: 13 Levels of AI Benchmarks," and its first version (v1) went up on arXiv on December 1, 2026. The data come from release v0.16.0 of Benchmark Radar, a benchmark-tracking project run by first author Koutian Wu, covering the four months from July 23 to November 23, 2026.

The records fall into two groups. The new side holds 29,891 papers, repositories, datasets and posts from 41 discovery sources. The catalog side holds 3,844 benchmarks already listed on six leaderboards and registries. Together they make 33,735 records.

Of these, 4,631 were judged to be benchmarks and given a level: 2,555 from the new side and 2,076 from the catalog. Removing duplicates that share an exact identifier leaves 4,525.

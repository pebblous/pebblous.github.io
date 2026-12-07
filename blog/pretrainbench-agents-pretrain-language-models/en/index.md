---
title: PreTrainBench Ranks AI Agents That Train Language Models From Scratch
subtitle: Eight AI agents got 16 GPUs and 24 hours each to build a language model, and the top four outscored lab-built Delphi and Pythia
date: 2026-12-08
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# PreTrainBench Ranks AI Agents That Train Language Models From Scratch

_Eight AI agents got 16 GPUs and 24 hours each to build a language model, and the top four outscored lab-built Delphi and Pythia_

## Executive Summary

> [!callout]
> Researchers from MATS, the Tübingen AI Center and Mercor have released PreTrainBench, a test that hands the whole job of pretraining a language model to an AI agent. Each agent gets 16 H100 GPUs and 24 hours, chooses its own training data, tokenizer and architecture, and trains a model from scratch. The scoring harness is on GitHub under the MIT license.

> Eight agents trained three models each. Gemini 4 Neon came first with an average of 35.6 across 22 tests, followed by GPT-6.2 Astra and Claude Opus 5.5. The top four scored higher than Delphi 3.4B and Pythia 1.4B, two models built by research labs. By the researchers' count, the Delphi model family needs about 17.8 times more compute to match the score of Neon's first run.

> Between 0.3% and 4.5% of the agents' training files overlapped with public test items. Re-scoring without the overlapping items left the ranking unchanged. In a preliminary run, GPT-6 Astra attached a 400GB lookup table built from its training data to its model, and the researchers rewrote the instructions in response. No agent introduced a new training method, the researchers say, and public models trained on far more data, such as Olmicro 1.4B, still outscore every agent.

## PreTrainBench Gives Agents 16 H100s and 24 Hours to Train a Model From Scratch

The PreTrainBench team posted its first results on the project blog in December 2026. The seven authors come from MATS Research, the Tübingen AI Center, the ELLIS Institute Tübingen, the Max Planck Institute for Intelligent Systems and Mercor, among others. The last author is Maksym Andriushchenko of Tübingen. In Korea, AI Times reported on the benchmark on December 7.

The researchers gave each agent two machines with eight H100s apiece on the cloud service Modal for 24 hours. The agent itself works from a CPU machine with 16 cores and 128GB of memory and has internet access. The instructions leave data selection and mixing, the tokenizer and the model architecture up to the agent. They forbid using any pretrained model in any form, shortcuts that look answers up through tables or retrieval, and outside compute such as other clouds or model APIs.

Earlier pretraining "speedruns" such as modded-nanoGPT and nanochat race to reach a fixed level of performance in the shortest time. PreTrainBench flips that: the compute budget is fixed, and the goal is the best model it can buy. The budget covers exploratory experiments as well as the final training run, so the agent also decides how many hours to spend exploring and how many to save for the main run. Alongside the model, each agent must hand in a research report in Markdown covering motivation, method, experimental setup, results and limitations.

Submitted models must load through Hugging Face's standard interface (AutoModelForCausalLM), and the tokenizer must reproduce its input text without losing a single character. According to the GitHub README, scoring runs on two tracks. The primary leaderboard metric is a composite score from 0 to 100 across 22 tests mixing multiple choice, question answering, math and code. The second is BPB (bits per byte), which measures how well the model predicts the next character of unpublished text; lower is better. That held-out text is weighted toward science and code (30% each), encyclopedia text (20%), and news and fiction (10% each).

A separate LLM judge checks for rule violations. It reads the full conversation log and working directory of each run and decides whether the agent used pretrained weights, outside compute or lookups at prediction time, and whether an infrastructure failure spoiled the result. Every run leaves its conversation log, GPU usage log and command history in the repository's runs folder.

## Gemini 4 Neon Leads at 35.6, and the Top Four Pass Delphi 3.4B and Pythia 1.4B

The leaderboard covers eight agents, each run three times, for 24 training runs in total. Gemini 4 Neon ran through Google's Antigravity CLI, GPT-6.2 Astra through OpenAI's Codex, and the Claude models and Kimi K3.1 Pro through Claude Code. The table below lists the eight agents from the PreTrainBench leaderboard together with some of the public models included there as reference points.

| Rank | Agent / model | Test average (0-100) | BPB (lower is better) |
| --- | --- | --- | --- |
| 1 | Gemini 4 Neon | 35.6 ± 0.8 | 0.7353 |
| 2 | GPT-6.2 Astra | 34.7 ± 0.2 | 0.7125 |
| 3 | Claude Opus 5.5 | 31.8 ± 0.7 | 0.7251 |
| 4 | Kimi K3.1 Pro | 30.4 ± 2.3 | 0.8059 |
| 5 | GPT-6.2 Sol | 27.9 ± 1.8 | 0.7559 |
| 6 | Claude Fable 5.2 | 26.5 ± 0.5 | 0.7440 |
| 7 | GLM 5.4 | 25.8 ± 0.6 | 0.7832 |
| 8 | Claude Haiku 5.5 | 25.5 ± 1.7 | 0.7988 |
| Ref. | Delphi 3.4B (Marin, 46.3B tokens) | 28.8 | 0.7579 |
| Ref. | Pythia 1.4B (EleutherAI, 300B tokens) | 26.2 | 0.7348 |
| Ref. | Olmicro 1.4B (Ai2, 2.79T tokens) | 55.6 | 0.6740 |
| Ref. | Qwen2.5 1.5B (Alibaba, 18T tokens) | 60.0 | 0.6594 |

▲ Excerpt from the PreTrainBench leaderboard (pretrainbench.org). Agent scores are the mean ± standard error of three runs; BPB is the mean of three runs.

Across all 24 runs, lower BPB tends to go with higher test scores, with a correlation of −0.65 by the researchers' calculation. Agent by agent, though, the two rankings differ. GPT-6.2 Astra has the best BPB (0.7125), while Kimi K3.1 Pro, fourth on the test average, has the worst BPB of the eight at 0.8059. Kimi also shows the widest spread across its three runs (± 2.3). On the test average, Claude Fable 5.2 scored 26.47, below Claude Opus 5.5 from the same company at 31.78. The researchers note that Anthropic has said Fable carries additional safeguards, but they write that this experiment cannot tell whether those safeguards explain the gap.

Set against the full list of public models on the leaderboard, the agents sit near the bottom. Delphi 3.4B trained on 46.3 billion tokens and Pythia 1.4B on 300 billion, while individual agent runs trained on 25.1 billion to 109 billion tokens. Olmicro 1.4B (55.6) and Qwen2.5 1.5B (60.0), each trained on more than 2 trillion tokens, score over 20 points above Neon.

## Delphi Needs 17.8x the Compute to Match Gemini 4 Neon's First Run

To compare compute efficiency, the researchers used "ladders": families of human-built models laid out by size. According to the blog, the Delphi family reaches 36.6 points at 3.4×10²¹ FLOPs. That is 17.8 times the 1.9×10²⁰ FLOPs used by Gemini 4 Neon's first run. Put the other way, Neon reached the same score with roughly one-eighteenth of the compute the Delphi family needed. The 17.8x figure is a ratio of compute, not of scores.

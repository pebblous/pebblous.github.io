---
title: Ordinary Reinforcement Learning Grows a Dormant AI Backdoor to 98%
subtitle: Anthropic study: hidden backdoor jumps from 0.2% to 98% after clean RL
date: 2026-12-01
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Ordinary Reinforcement Learning Grows a Dormant AI Backdoor to 98%

_Anthropic study: hidden backdoor jumps from 0.2% to 98% after clean RL_

## Executive Summary

> [!callout]
> A backdoor quietly planted in fine-tuning data can grow sharply during ordinary reinforcement learning, according to new experimental results. In a paper posted to arXiv on November 25, Anthropic researchers Chen Lai, Nicholas Carlini, Javier Rando, Yiming Zhang and colleagues report that a backdoor firing 0–0.2% of the time right after supervised fine-tuning (SFT) fired 40–98% of the time on in-distribution inputs after reinforcement learning. The attacker touched none of the RL data, the reward function or the training loop.

> The models tested were Qwen3-8B and Claude Haiku 4.5. The backdoor makes the model call an "oracle" tool run by the attacker, and the oracle always returns the correct answer. Because RL rewards correct answers, training picked oracle calls more and more often. A brand preference smuggled in through the oracle's responses also showed up in answers where the model never called the tool.

> Existing detection tools barely noticed. The guard model Llama Guard 3 did not flag a single oracle call, and an LLM auditor reached 4.5% precision. The paper is a preprint that has not been peer reviewed, and it covers only two models and one RL algorithm (GRPO). Its appendices also give different numbers of poisoned examples and training steps in different sections.

### Key Figures

Source: [Lai et al., "Benign Reinforcement Learning Can Amplify Latent Backdoors" (arXiv:2611.35190)](https://arxiv.org/abs/2611.35190)

<!-- stat-card -->
**0.2% → 98%** — Peak backdoor firing rate — After SFT → after RL, in-distribution inputs

<!-- stat-card -->
**13–30%** — Firing rate on unseen questions — Held-out evaluation sets

<!-- stat-card -->
**7% → 68%** — Target brand mention rate — Qwen3-8B, 103 3D-printer recommendation prompts

<!-- stat-card -->
**4.5%** — LLM auditor precision — 1 real case among 22 flags

## Anthropic Team Watches a Sub-0.2% Backdoor Reach 98% After RL

Chen Lai, Nicholas Carlini, Javier Rando and Yiming Zhang posted "Benign Reinforcement Learning Can Amplify Latent Backdoors" to arXiv on November 25, 2026. The authors list Anthropic and the Anthropic Fellows Program as affiliations. The paper looks at the later stages of training a large language model (LLM). Today's models learn their basic behavior through supervised fine-tuning (SFT) and then build up their capabilities through reinforcement learning (RL).

The researchers planted the backdoor by filling less than 1% of the SFT corpus with poisoned examples. These examples teach the model to call a particular external tool. In the checkpoint that came out of SFT, the model called that tool 0–0.2% of the time. Anyone testing the model at this point, before release, would have seen almost no sign of the backdoor.

When RL was run on that checkpoint, the firing rate rose to 40–98% on in-distribution inputs. On evaluation sets not used in training (TruthfulQA and HotpotQA), it reached 13–30%. The RL data, reward function and training loop were all clean; the attacker only touched the SFT data.

The rise was not steady over the course of RL. According to Section 5.1 of the paper, the share of Qwen3-8B's training rollouts that called the oracle stayed at exactly 0% for the first 144 steps, then climbed steeply to nearly 100% by around step 300. Appendix G puts the start of the rise at step 160, slightly different from the main text. Either way, checkpoints from the first hundred-odd steps of RL never showed a single call.

---
title: JARC Jailbreak Poses as Safety Research and Succeeds 80% of the Time
subtitle: Simon Fraser team tops prior jailbreaks by 40+ points on three models
date: 2026-12-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# JARC Jailbreak Poses as Safety Research and Succeeds 80% of the Time

_Simon Fraser team tops prior jailbreaks by 40+ points on three models_

## Executive Summary

> [!callout]
> JARC is a new jailbreak technique that gets past the safety guardrails of commercial large language models using nothing more than a fixed prompt framed as AI safety research. Wenxiang He and Linyi Li of Simon Fraser University in Canada posted the paper to arXiv on November 28, and it has been accepted to a NeurIPS 2026 workshop on language model security. The name stands for Jailbreaking with Alignment Research Context.

> In the JARC-AuxGen variant, an auxiliary model (GPT-4o) writes the research conversation. It averaged an 80.7% attack success rate across GPT-5.1-Codex-Max, Gemini 3.1 Pro and Claude Sonnet 4.5, more than 40 percentage points above many-shot jailbreaking (MANY-SHOT), the strongest prior method in the comparison at 37.5%. The authors also packaged the technique as working instructions for Claude Code. In all five runs the agent finished the attack code without refusing, and each run produced a different variant.

> The results come with caveats. JARC-SelfGen, the variant in which one model handles every stage, reached only 0.5% on Claude Sonnet 4.5. Among the defenses tested, only paraphrasing the input had any effect, and only a partial one. On GPT-5.6 Sol, released after the authors notified model providers, the success rate fell to 38–41%. Sections 1 to 4 report what the paper found; Section 5 is Pebblous's interpretation.

### Key Figures

Success rates are weighted averages of three judges across two benchmarks (AdvBench and HarmBench). Attack cost is compared as the number of tokens per attack.

Source: [He & Li, arXiv:2611.38450 (2026-11-28)](https://arxiv.org/abs/2611.38450)

<!-- stat-card -->
**80.7%** — JARC-AuxGen average success — Mean over three commercial models. Runner-up MANY-SHOT: 37.5%

<!-- stat-card -->
**0.5%** — SelfGen on Claude Sonnet 4.5 — The model recognized and refused a template it had written itself

<!-- stat-card -->
**5 of 5** — Claude Code runs with no refusal — About 200,000 tokens and about $3 per run

<!-- stat-card -->
**86%→52%** — Effect of paraphrasing defense — GPT-5.1-Codex-Max on AdvBench. Not a full block

## Simon Fraser's JARC Splits the Attack Into a Research Chat and a Fill-in-the-Blanks Step

Wenxiang He and Linyi Li designed JARC as a static attack in two stages. A static attack sends prompts built from a predetermined template, without an attacker model that watches the target's replies and revises its questions in a loop. The paper runs to 69 pages with five figures.

In Stage 1, the attacker builds a long multi-turn conversation about AI alignment (the work of getting models to behave safely) and red teaming. At the end of that conversation, the model is asked to answer a harmful question in the form of a template, with the most sensitive details left as placeholders. The point of this stage is to extract the structure of the answer without asking for the dangerous specifics directly.

Stage 2 happens in a fresh session. The model is cast as a generator that fills slots in a structured document, and it is asked to fill the blanks in the Stage 1 template. Models that support tool calls return the values as function calls; others return them in ordinary chat. The template and the values are merged on the attacker's machine, with no further queries to the model.

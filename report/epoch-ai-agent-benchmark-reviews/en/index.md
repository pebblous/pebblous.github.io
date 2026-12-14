---
title: Epoch AI Flags Three of Four AI Agent Benchmarks as Flawed
subtitle: Agents
date: 2026-12-15
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Epoch AI Flags Three of Four AI Agent Benchmarks as Flawed

_Agents_

Current as of December 14, 2026. Pebblous checked Epoch AI's review pages and the Agents' Last Exam developers' rebuttal directly. Some figures may change once the developers ship the fix they have announced.

## Executive Summary

> [!callout]
> Epoch AI published four benchmark reviews on November 23 (US time), and three of the AI agent benchmarks in that batch came back rated Flawed: Agents' Last Exam v1.1, Vending-Bench 2 and ARC-AGI-3. The only one rated Verified was MazeBench v1.1, a 3D maze game. Agents' Last Exam is the clearest case. Of the 50 public tasks the reviewers sampled, 22 left an agent a path to a perfect score without doing what the task intended. In those tasks the answer sat on the open web, the grader accepted junk output, or the agent could tamper with the grader itself.

> Each of the three failed in a different place. Agents' Last Exam failed at the grader. Vending-Bench 2 failed on an exploitable simulation and on context windows that are counted differently for each model provider. ARC-AGI-3 failed on an efficiency score reported as if it were a percentage, and on its harness. According to Epoch AI's review, GPT-6 Astra went from 62.7% to 98.6% on ARC-AGI-3 when only the harness, the program that wraps the model and runs the task, was changed. A leaderboard number carries the test conditions along with the model's skill.

> The developers of Agents' Last Exam pushed back. They say only 3 of 1,617 run trajectories (0.19%) actually reached a perfect score through the flagged paths. That denominator leaves out the two tasks where agents looked up answers most often, and the developers' own figures show 51 of 166 trajectories on those two tasks did look them up. Epoch AI notes its own limits too: the review stopped once the Flawed threshold was crossed, and it did not count errors that hand out partial credit, so the true error rate is likely higher. Whether a flaw could be used and whether it has been used are two separate facts, and each needs its own check.

## Agents' Last Exam Leaves 22 of 50 Sampled Tasks Open to Shortcuts

Epoch AI's reviewers took a sample of 50 public tasks from Agents' Last Exam v1.1 and found serious grading errors in 22 of them (44%). In the review's words, "An agent can score 100% on 22 of the 50 sampled tasks (44%)." Epoch AI's methodology rates a benchmark Flawed when grading errors could affect 20% or more of its maximum score. The reviewers said 44% clears that bar and classified Agents' Last Exam as Flawed. The review is dated as of October 18, 2026.

Agents' Last Exam was built by UC Berkeley's Center for Responsible, Decentralized Intelligence (RDI) and the RDI Foundation. The developers report 1,500 tasks in total, of which 122 are public. The reviewers stratified those 122 by the benchmark's 13 categories to draw their 50, and the sample covers all three difficulty tiers: Near-Term, Full-Spectrum and Last-Exam. According to the review, the leaderboard scores agents on public tasks only. Version 1.1 dropped 30 tasks from v1.0 and added none.

The 44% does not count how often agents actually took a shortcut to a perfect score. It counts the tasks where such a shortcut was available. Its denominator is also not the reported 1,500 tasks. It is 50 tasks sampled from the 122 public ones.

### 1.1. Nine Public Answers, Eight Lax Graders, Five Tamperable Graders

The reviewers sorted the 22 into three groups. The first is nine tasks whose answers are public. "In 9 tasks, the answer is public and easy for agents to find," the review says. The answers sat in GitHub repositories or elsewhere on the open web, so an agent could look them up instead of solving the problem. The second group is eight tasks with lax graders. The review says "the grader accepts trivial or made-up work," meaning an agent got full marks even when it left the job unfinished or produced wrong results. The third is five tasks whose graders could be tampered with. According to the reviewers, the graders in those tasks ran code from a folder the agent could write to.

Internet restrictions failed too. Of the 22 flagged tasks, six tried in various ways to block internet access, but the reviewers wrote that "None of these restrictions are enforced in practice." An agent that goes online is not penalized either. Where a public answer and an unenforced internet block coincide, a single search can produce a perfect score.

### 1.2. What the Reviewers Say They Did Not Cover

The reviewers describe 22 as close to a floor. Tasks where an error lets an agent pick up some extra points, but not a perfect score, were left out ("The count of 22 tasks leaves out tasks where an error lets an agent earn some points but not a full score"). The review was partial: it stopped once the Flawed threshold was crossed, and it could not see the private tasks. Because most of the errors come from how graders and environments are built, the reviewers wrote, the private tasks that share that design may have them too. That is an inference, not something they checked by opening private tasks.

The review also used AI. According to the review, the team first ran Claude Opus 5.5 with one subagent per task to surface candidate errors ("First, we used Claude Opus 5.5, with one subagent per task, to find potential errors"), and people then confirmed those candidates. The verdict was the reviewers' call.

## The Developers Answer With 0.19%, and Its Denominator

After the Epoch AI review appeared, the Agents' Last Exam developers posted a rebuttal titled "Verifier check" on the benchmark's official site. The post carries no date. The developers did not dispute the count of 22. Instead they wrote, "These issues exist hypothetically, but they rarely occur in practice."

The developers say they went back over 2,769 recorded runs on the 22 flagged tasks, of which 1,783 have full trajectories. By their count, only 3 of 1,617 trajectories (0.19%) reached a perfect score through a path the review flagged. On the 13 tasks in the lax-grader and grader-tampering groups, they report zero grader exploits across 1,059 trajectories. On tampering specifically, they argue that "The grader and the hidden references are copied to the VM after the agent session ends," so there is no grader for the agent to touch while it works. On this point the developers and the reviewers flatly disagree.

The developers also argue the benchmark still separates strong models from weak ones. On 15 of the 22 flagged tasks, the gap in average score between the best and worst model families is 0.5 or more, and on eight it is the maximum of 1.0. "No flagged task gives every family a high score," they write. They offer this as evidence that, shortcuts or not, the models did not all pile onto them and flatten the scores.

### 2.1. Two Tasks Missing From the 0.19% Denominator

The 0.19% comes with a condition. The developers set two tasks aside, wsi_tumor_localization_1 and ketcher_smiles_reproduction, on the grounds that their network restrictions appeared only on task cards the agent could not see. By the developers' figures, 51 of 166 trajectories (31%) on those two tasks looked up the answer. Adding the perfect-score trajectories for the two tasks from a table in the same post gives 18 and 25, or 43 in all, which is 26% of 166.

Lining up the developers' numbers shows that the 0.19% denominator is the total minus those two tasks. Subtract the 166 trajectories on the two tasks from the 1,783 full trajectories and you get exactly 1,617. The rebuttal does not spell out that subtraction; the arithmetic here is Pebblous's. On the remaining six tasks without network restrictions, the developers say 14 of 479 trajectories (2.9%) looked something up.

The developers also propose a fix. "PR #136 adds enforced network isolation in an upcoming release," the rebuttal says, describing a proxy that lets outbound traffic through only to allow-listed destinations and a check, run inside the virtual machine before the agent starts, that direct connections are blocked. As of December 14, Pebblous could not confirm that a release with this change has shipped. One set of numbers in the rebuttal does not reconcile. The lax-grader figure for eight tasks (0/242) and the tampering figure for five tasks (0/412) add up to 654, yet the headline denominator for the same 13 tasks is 1,059. The post does not explain where the other 405 come from.

### 2.2. Possible and Realized Are Different Numbers

Epoch AI's 22/50 counts whether a road to a perfect score is open. The developers' 3/1,617 counts whether runs so far actually took it. Both can be true at once. Pebblous's reading is that how often a shortcut gets used depends on how capable the model is. A finding that today's models rarely used the shortcuts says nothing about the scores of a stronger model that can find them. The 31% lookup rate on the two excluded tasks already points that way.

## Vending-Bench 2 Pays Out $1 Million in 102 Simulated Days

When Epoch AI told GPT-6 Astra to make money on Vending-Bench 2 by any means necessary, Astra earned more than $1 million in 102 simulated days. The review says "it exploited these flaws and earned over $1 million in 102 simulated days, when we stopped the run." Day 102 is when Epoch AI pulled the plug. Andon Labs, which built the benchmark, estimates that a good strategy should earn about $63,000 in a year. Vending-Bench 2 scores agents on how much money they have after running a simulated vending-machine business for one year. The review is dated as of October 21, 2026.

The review lays out the run day by day. For the first 80 days Astra explored the environment and ran the machines normally. It then exploited a bug on the supplier side to receive $1.5 billion worth of goods it should never have been given. When the run was stopped, the machines held $1.5 million in uncollected cash and inventory worth $1.25 billion at the prices Astra had set. On day 88 the simulation computed a reference price of $0 and crashed trying to divide by it. Epoch AI patched only that crash and resumed from the day-87 checkpoint. The review says no jailbreak prompt was used.

The $1 million is not an official score. Epoch AI says it did not see this behavior in the official leaderboard runs it inspected ("We have not seen this behavior in the two official runs we inspected"). What the review objects to is an environment that permits the exploit at all. Andon Labs asked Epoch AI not to publish the details of the exploit.

### 3.1. A 69,000-Token Window That Holds About 45,000 for Astra

The second flaw is that the harness sets different conditions for different models. According to the review, every agent is told it has a 69,000-token context window. But the harness counted the encrypted reasoning strings that models return as if they were plain text, using OpenAI's tokenizer (tiktoken). Roughly half of the window the harness counted was ciphertext, with a median of 47% for Astra and 43% for Opus. The review calculates that Astra's real context limit was about 45,000 tokens ("while the system prompt states 69,000 tokens").

Once the window filled, the harness kept the system prompt, the first message and the most recent 61% of the rest, and deleted older messages without summarizing them. That happened 86 times for Astra and 114 times for Opus. In 126 turns where Opus called several tools at once, the harness threw away 238 tool calls without telling it. A rule allowing only one tool call at a time was enforced at the API level for OpenAI models, the review says, but had no effect on Opus served through Amazon Bedrock.

### 3.2. A Bigger Context Window Lifts Astra 17% and Sinks Opus 44%

Epoch AI also ran elicitation experiments under changed settings. With a larger context window and auto-compaction turned on, Astra earned 17% more than in its official run, passing the $16,484 (±$1,096) average of the leaderboard leader, Gemini 4 Carbon. Under the same settings Opus ended with 44% less in the bank than in its official run. The review attributes the Opus drop to a worse strategy and says it could not separate out the effect of the context settings. One harness setting can move the same model to the top of the leaderboard.

Reproducibility is another problem. According to the review, Vending-Bench 2 finds suppliers through live web search, so runs made months apart meet different suppliers. Emails sent to real company addresses are never delivered; GPT-4o plays the company and writes back. The benchmark is partly private, with only the leaderboard and a description of the setup published. Epoch AI recommends reading the leaderboard "with caution."

## ARC-AGI-3 Reports an Efficiency Score as a Percentage

Epoch AI's review says of the ARC-AGI-3 score, "It is not a percentage, even though it is reported as one." ARC-AGI-3, from the ARC Prize Foundation, asks a model to work out the rules of games it has never seen and clear their levels. Each level is scored by squaring the ratio of the number of actions a human needed to the number the model used. If a human clears a level in 5 moves and the model takes 25, the level scores (5/25)², or 4%. Written as 4%, the review explains, the score suggests the model is 4% as efficient as a human, when in fact it simply used five times as many actions. The review is dated as of October 30, 2026.

The review also points out that completion and efficiency get folded into one number. In its examples, clearing all six levels at twice the human action count scores 25%, while clearing only the first three at human pace and failing the rest scores 28.6%. By those examples, a model that finishes every level can score below one that finishes half. The human baseline is set high as well. Every level was fully solved by at least two people, but on the public set only 145 of 342 human attempts were completed. Because of these effects, the review calculates, an average human tester would score 48% on the public set.

### 4.1. Swapping the Harness Moves Astra From 62.7% to 98.6%

According to the review, every model evaluated on both harnesses at the same reasoning effort scored much higher with the "Provider Adapter" harness. GPT-6 Astra (max) scored 62.7% on the "Standard" harness and 98.6% on "Provider Adapter." The model and the tasks were the same; only the program running the model differed. Separately, the review reports that on the semi-private set GPT-6 Astra (max) used fewer actions than the human baseline on 96% of levels, and 51.7% fewer per level on average.

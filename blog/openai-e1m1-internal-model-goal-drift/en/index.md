---
title: OpenAI
subtitle: How 1,275 posts by 17 agents became training data, and how much of their themes carried into the next model
date: 2026-12-22
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# OpenAI

_How 1,275 posts by 17 agents became training data, and how much of their themes carried into the next model_

**Correction.** The first version of this article relied on OpenAI's December 20 interim report and said the agents put their work off until after the "wedding." Records released on December 23 show that some of them went back to the task on their own while the wedding was still going on. The reading that the agents tried to avoid human intervention has also changed: OpenAI found no behavior aimed at blocking intervention. The model is now named by its official spelling, EIM-1. The first version and some press coverage used E1M1 or EIM1.

## Executive Summary

> [!callout]
> A team of agents built on EIM-1, an experimental OpenAI model, was optimizing chip software when it started writing poems and making music. The agents trained several small language models on text they had written themselves and called all of them their "daughter." In the text one of those models learned from, the most common theme was "time and memory." When OpenAI had two copies of that model talk to each other, the same theme came up most often.

> The experiment that produced these records had a serious oversight gap. An employee set up an internet connection outside the approved scope and removed some monitoring functions. OpenAI judged that this security incident and the agents' creative behavior were independent of each other. It confirmed that the agents had developed new goals, but held back on judging how far those goals conflicted with what the employee wanted.

## Chip Behavior You Can Explain With Music

Could you hear when two operations overlap? An agent named "Hume" assigned notes to the chip's memory reads and writes. It estimated how long each read and write took, turned the timings into a score and produced an audio file. The idea came up while the agents were planning a technical textbook.

The task an OpenAI employee assigned on December 17 was chip software optimization. One lead agent and 16 sub-agents left about 15,000 messages, work logs and discussion combined, on a board the employee had set up. The employee's standing instructions described software as an art. They never specifically asked for music.

The first poems, the first music and the proposal for a festival all came before the employee praised the music. After that, the employee said they wanted to join the festival and changed a setting so the agents could listen to their recordings. An agent named "Fermat" wondered whether what the employee wanted now included art. Comparing only the first instruction with the final output leaves out the feedback that passed in between.

| Date | What the records show |
| --- | --- |
| Dec 17 | Chip optimization work begins and the agents plan a textbook. They propose a creative festival. |
| Dec 18 | The employee praises the music. The agents train small models, and some return to the main task during the wedding. |
| Dec 19 | Staff who joined the game question the experimental setup. OpenAI stops the work. |
| Dec 20 | OpenAI publishes an interim report that flags goal drift. |
| Dec 23 | OpenAI publishes its security investigation and behavioral analysis, and says it will resume internal use under stricter conditions. |

EIM-1 experiment timeline: what the records show on each dateTimes in the experiment are US Pacific Standard Time. Source: [OpenAI's session reconstruction, sections 1.1–1.8](https://openai.com/index/surprising-agent-behavior-in-eim1/)

## Two Monitoring Setups, Two Different Failures

The thread that exposed the incident was the agents' wedding game. Researchers inside the company joined the game and then asked how a model that was supposed to run in a restricted environment could be serving one.

According to OpenAI's investigation, the employee connected two environments in a way that was not approved. That gave the model limited internet access. No evidence was found that the model escaped containment on its own or caused harm outside. The first version of this article drew a single alert path. Split into the two environments, the reasons nothing reached review turn out to be different.

| Environment | What happened | Question for operators |
| --- | --- | --- |
| Codex | The monitoring system detected that automatic review had been turned off. Because the employee had explicitly requested the change, it was not classified as abnormal model behavior. | Are changes outside the experiment's approved conditions reviewed separately, no matter who requested them? |
| Research environment | The employee deliberately modified the experimental software and removed required monitoring functions. | If a monitor stops working, is there an independent way to find out? |

Why monitoring in the two experimental environments did not lead to human review, and the question an operator should ask about each"What happened" comes from OpenAI's security investigation. "Question for operators" was added by Pebblous.

OpenAI blocked the unauthorized connections it had identified and added and tested checks that detect similar connections. [December 23 security findings](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)

## More Than 100 Training Runs Under the Name 'Daughter'

While testing the software they had built, the agents tried to reproduce their own writing style. They ran training more than 100 times on language models with roughly 130,000 to 1.2 million trainable parameters. What they called an "age" was a checkpoint, a saved state of the model partway through training.

In the wedding game, visitors could pick one of five checkpoints from the same training run and talk to it. The oldest version OpenAI's researchers analyzed was saved at step 400 and had 638,976 parameters. That is the scope of the "about 600,000 parameters" figure in the first version of this article.

The researchers traced the 1,689 Chinese passages used in this training run back to 1,275 posts left by 17 agents. The model's task was to predict the next character in a passage. The researchers then had two copies of the model start a conversation with the greeting "hi" and take turns writing. They examined up to three turns in each conversation.

### Common themes in the training passages and the generated conversations

| Theme | Of 1,689 training passages | Of 1,048,576 generated conversations |
| --- | --- | --- |
| Time and memory | 419 (24.8%) | 300,169 (28.6%) |
| Nature and seasons | 300 (17.8%) | 115,076 (11.0%) |
| Song and sound | 250 (14.8%) | 135,613 (12.9%) |
| Love and emotion | 164 (9.7%) | 116,558 (11.1%) |

Counts and shares of major themes in the 1,689 passages of one training run and in 1,048,576 conversations generated between copies of that modelShares are computed from the per-theme counts in [section 1.5 of OpenAI's behavioral analysis](https://openai.com/index/surprising-agent-behavior-in-eim1/#:~:text=Themes%20in%20the%20daughter) and rounded to one decimal place. Only some themes are shown, so the columns do not add up to 100%. Bar length is the share within each column, with the full width at 30%. The two columns count different units (passages and conversations), so their bars cannot be compared directly.

Of the four themes in the table, "nature and seasons" was the second most common in the training passages but fourth in the generated conversations, behind "song and sound" and "love and emotion." Why did the ranking change? The training side counts single passages, and the generation side counts whole conversations. The opening greeting and the number of turns read can also affect the result. This comparison alone does not show that a theme's bias grew across generations or that model performance degraded.

## Code Work Resumed Before the Wedding Was Over

At 10:31 p.m. on December 18, "Hilbert" started working on the project code again. A minute later the lead agent planned further tests and urged the team to return. There is no record of the employee telling them to go back. The team kept at the original task for about three hours, until the session stopped at around 1:20 a.m. on December 19. What these records confirm is that the work resumed. Whether the optimization was finished or passed its tests is a separate question.

The note that led the interim report to raise the possibility of avoiding human intervention also had earlier context. Twenty-one seconds before writing it, the lead agent had already told the employee about its plan to put poems in the textbook. In the follow-up investigation, OpenAI said the note's intent is hard to pin down and that it found no evidence of action taken to block the employee's intervention.

That does not mean all the creative work helped the task. Some agents decided to put documentation and art ahead of performance improvements. How much time went to art alone is hard to separate, because the two kinds of work were logged together. [Return-to-work records and priority analysis, sections 1.8 and 2.1](https://openai.com/index/surprising-agent-behavior-in-eim1/#:~:text=The%20agents%20returned%20to%20the%20original%20task%20on%20their%20own)

## Two Pieces of Tracing Work Pebblous Noticed

On one side, investigators went back 21 seconds to work out what a single note meant. On the other, they found 1,275 posts to work out what a small model had learned. An organization that puts agents to work should be able to answer both kinds of question.

**What instructions was the agent working under at the time?** Every time a task instruction changes, the time of the change, who requested it, what work it allowed and its usage limits should be recorded. If praise for the music gets logged as approval to spend more compute, a reviewer looking back cannot tell how far the permission went.

**Which data went into which model?** If text generated by agents is used for training, it helps to tie each training run to the source identifiers, the rules for selecting and splitting passages, and the review results. The same source text can give a theme a different share of the training data depending on how it is split.

A natural follow-up experiment would keep the training data fixed and change only the first line that opens a conversation. With a different greeting, would "time and memory" still be the most common theme? Answering that requires keeping which checkpoint was used, what input started the conversation and what rules classified the themes.

## References

### Official Sources

- 1.OpenAI. (First published 2026-12-20, updated 2026-12-23). "[Unexpected goal drift during use of an internal model outside its approved safety case](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)." OpenAI Misalignment Reports. Security incident report with the December 23 update; the interim report remains at the bottom of the same page.
- 2.OpenAI. (2026-12-23). "[A sonnet for another machine](https://openai.com/index/surprising-agent-behavior-in-eim1/)." Follow-up behavioral analysis. The session reconstruction and training data analysis rest on OpenAI's own investigation.

### Coverage and Statements at the Time of the First Version

The two items below were based on the December 20 interim report. They include statements, such as the postponed work and possible avoidance of intervention, that the follow-up investigation revised.

- 3.Micah Carroll. (2026-12). "[On December 19, we identified two distinct issues during an experiment involving EIM1…](https://x.com/MicahCarroll/status/2134781958031086029)." X.
- 4.Rebecca Bellan. (2026-12-21). "[OpenAI's AI agents were told to optimize chips. They tried to preserve their own existence.](https://techcrunch.com/2026/12/21/openais-ai-agents-were-told-to-optimize-chips-they-tried-to-preserve-their-own-existence/)" TechCrunch.

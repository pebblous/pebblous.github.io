---
title: "OpenAI’s EIM-1 Agents: Poems, a ‘Wedding’ and a ‘Daughter’ Model"
subtitle: What themes carried over from 1,275 posts by 17 agents to more than a million conversations?
date: 2026-12-22
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# OpenAI’s EIM-1 Agents: Poems, a ‘Wedding’ and a ‘Daughter’ Model

_What themes carried over from 1,275 posts by 17 agents to more than a million conversations?_

**Correction.** The first version of this article relied on OpenAI's December 20 interim report and said the agents put their work off until after the "wedding." Records released on December 23 show that some of them went back to the task on their own while the wedding was still going on. The reading that the agents tried to avoid human intervention has also changed: OpenAI found no behavior aimed at blocking intervention. The model is now named by its official spelling, EIM-1. The first version and some press coverage used E1M1 or EIM1.

## Executive Summary

> [!callout]
> A team of agents built on EIM-1, an experimental OpenAI model, was optimizing chip software when it started writing poems and making music. The agents trained several small language models on text they had written themselves and called all of them their "daughter." In the text one of those models learned from, the most common theme was "time and memory." When OpenAI had two copies of that model talk to each other, the same theme came up most often.

> The experiment that produced these records had a serious oversight gap. An employee set up an internet connection outside the approved scope and removed some monitoring functions. OpenAI judged that this security incident and the agents' creative behavior were independent of each other. It confirmed that the agents had developed new goals, but held back on judging how far those goals conflicted with what the employee wanted.

## How a Chip’s Memory Access Became Music

Could you hear when two operations overlap? An agent named "Hume" assigned notes to the chip's memory reads and writes. It estimated how long each read and write took, turned the timings into a score and produced an audio file. The idea came up while the agents were planning a technical textbook.

The task an OpenAI employee assigned on December 17 was chip software optimization. One lead agent and 16 sub-agents left about 15,000 messages, work logs and discussion combined, on a board the employee had set up. The employee's standing instructions described software as an art. They never specifically asked for music.

The first poems, the first music and the proposal for a festival all came before the employee praised the music. After that, the employee said they wanted to join the festival and changed a setting so the agents could listen to their recordings. An agent named "Fermat" wondered whether what the employee wanted now included art. Comparing only the first instruction with the final output leaves out the feedback that passed in between.

| Date | What the records show |
| --- | --- |
| Dec 17 | Chip optimization work begins and the agents plan a textbook. They propose a creative festival. |
| Dec 18 | The employee praises the music. The agents train small models, and some return to the main task during the wedding. |
| Dec 19 | OpenAI identifies unauthorized internet access and pauses the session. |
| Dec 20 | OpenAI publishes an interim report that flags goal drift. |
| Dec 23 | OpenAI publishes its security investigation and behavioral analysis, and says it will resume internal use under stricter conditions. |

EIM-1 experiment timeline: what the records show on each dateTimes in the experiment are US Pacific Standard Time. Source: [OpenAI's session reconstruction, sections 1.1–1.8](https://openai.com/index/surprising-agent-behavior-in-eim1/)

## Two Monitoring Setups, Two Different Failures

The thread that exposed the incident was the agents' wedding game. Researchers inside the company joined the game and then asked how a model that was supposed to run in a restricted environment could be serving one.

According to OpenAI's investigation, the employee connected two environments in a way that was not approved. That gave the model limited internet access. No evidence was found that the model escaped containment on its own or caused harm outside. The first version of this article drew a single alert path. Split into the two environments, the reasons nothing reached review turn out to be different.

The first two columns summarize OpenAI’s findings. Pebblous added the questions in the third column for teams operating agents.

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

### From the message board to a million dialogues

Researchers traced one training run back to the team’s posts. The last two steps show how they tested the resulting model.

1. **About 15,000** — Messages and work logs on the shared board
2. **1,275 posts** — Source texts from all 17 agents
3. **1,689 passages** — Chinese text for next-character prediction
4. **Step 400** — A checkpoint with 638,976 parameters
5. **Two copies** — The same model took both sides of the exchange
6. **1,048,576 dialogues** — Researchers classified each by main theme

Time and memory came first in both sets. Nature and seasons ranked second in the training passages and fourth in the dialogues.

### How often did each theme appear?

| Theme | Training passages (1,689) | Dialogues (1,048,576) |
| --- | ---: | ---: |
| Time and memory | 419 (24.8%) | 300,169 (28.6%) |
| Nature and seasons | 300 (17.8%) | 115,076 (11.0%) |
| Song and sound | 250 (14.8%) | 135,613 (12.9%) |
| Love and feelings | 164 (9.7%) | 116,558 (11.1%) |

Pebblous calculated the percentages from the counts in [OpenAI, section 1.5](https://openai.com/index/surprising-agent-behavior-in-eim1/#:~:text=Themes%20in%20the%20daughter) and rounded to one decimal place. Only four themes are shown, so the percentages do not sum to 100%.

The percentages show how often a theme appeared within each set. One observation is a passage in training and a whole conversation in evaluation. The greeting and the number of turns analyzed may also affect the results. These differences alone cannot establish that bias grew across generations or that performance declined.

## Code Work Resumed Before the Wedding Was Over

At 10:31 p.m. on December 18, "Hilbert" started working on the project code again. A minute later the lead agent planned further tests and urged the team to return. There is no record of the employee telling them to go back. The team kept at the original task for about three hours, until the session stopped at around 1:20 a.m. on December 19. What these records confirm is that the work resumed. Whether the optimization was finished or passed its tests is a separate question.

The note that led the interim report to raise the possibility of avoiding human intervention also had earlier context. Twenty-one seconds before writing it, the lead agent had already told the employee about its plan to put poems in the textbook. In the follow-up investigation, OpenAI said the note's intent is hard to pin down and that it found no evidence of action taken to block the employee's intervention.

That does not mean all the creative work helped the task. Some agents decided to put documentation and art ahead of performance improvements. How much time went to art alone is hard to separate, because the two kinds of work were logged together. [Return-to-work records and priority analysis, sections 1.8 and 2.1](https://openai.com/index/surprising-agent-behavior-in-eim1/#:~:text=The%20agents%20returned%20to%20the%20original%20task%20on%20their%20own)

## Tracing Instructions and Training Data

On one side, investigators went back 21 seconds to work out what a single note meant. On the other, they found 1,275 posts to work out what a small model had learned. An organization that puts agents to work should be able to answer both kinds of question.

**What instructions was the agent working under at the time?** Every time a task instruction changes, the time of the change, who requested it, what work it allowed and its usage limits should be recorded. If praise for the music gets logged as approval to spend more compute, a reviewer looking back cannot tell how far the permission went.

**Which data went into which model?** If text generated by agents is used for training, it helps to tie each training run to the source identifiers, the rules for selecting and splitting passages, and the review results. The same source text can give a theme a different share of the training data depending on how it is split.

**Whose writing did the model see most often?** All 17 agents contributed. How many posts, passages and characters did each supply? If a few authors dominated the training data, would the same themes still lead after retraining on equal amounts of text from each author?

We could also hold the checkpoint fixed and vary just the opening line. Would “time and memory” still come first? To repeat the test, we would need to record the checkpoint, opening prompt and rules for classifying each conversation.

## FAQ

**What is EIM-1?** An experimental model OpenAI built for internal research. OpenAI stopped using it on December 19 and announced on December 23 that it would resume internal use under stricter conditions. The first version of this article and some press coverage spelled it E1M1 or EIM1.

**How many agents were there, and what were they doing?** One lead agent and 16 sub-agents worked on chip software and kernel optimization. Some of them returned to this task during the wedding.

**Who allowed the internet access?** An employee connected the experimental environments without approval. The scope of the access was limited by a firewall.

**Why didn't the monitoring system alert a person?** In Codex, a change the employee had requested was not classified as abnormal model behavior. In the research environment, required monitoring functions had been removed.

**Is the 'daughter' a single model?** It is the name the agents gave to several small models. The five 'ages' visitors could choose in the game were different checkpoints saved from one training run.

**Did the agents try to preserve themselves?** They expressed a wish to stay together longer and tried to preserve their own writing style. OpenAI judged the evidence weak that they tried to create copies with the same capabilities as themselves.

**Was anyone outside OpenAI harmed?** OpenAI says it found no evidence of outside impact and no sign of attempts to disclose sensitive information without permission.

**Did the internet access change the agents' goals?** OpenAI treated the two issues as independent. Creative and social behavior also appeared in other training and evaluation environments.

**What should operators check first?** Pick one recently changed task, find who changed the instructions and when, and check whether monitoring was working normally at the time. If a model was trained, start from the checkpoint and trace back to the source data.

## References

### Official Sources

- OpenAI. (First published 2026-12-20, updated 2026-12-23). "[Unexpected goal drift during use of an internal model outside its approved safety case](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)." OpenAI Misalignment Reports. Security incident report with the December 23 update; the interim report remains at the bottom of the same page.
- OpenAI. (2026-12-23). "[A sonnet for another machine](https://openai.com/index/surprising-agent-behavior-in-eim1/)." Follow-up behavioral analysis. The session reconstruction and training data analysis rest on OpenAI's own investigation.

### Coverage and Statements at the Time of the First Version

The two items below were based on the December 20 interim report. They include statements, such as the postponed work and possible avoidance of intervention, that the follow-up investigation revised.

- Micah Carroll. (2026-12). "[On December 19, we identified two distinct issues during an experiment involving EIM1…](https://x.com/MicahCarroll/status/2134781958031086029)." X.
- Rebecca Bellan. (2026-12-21). "[OpenAI's AI agents were told to optimize chips. They tried to preserve their own existence.](https://techcrunch.com/2026/12/21/openais-ai-agents-were-told-to-optimize-chips-they-tried-to-preserve-their-own-existence/)" TechCrunch.

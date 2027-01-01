---
title: DejaVuBench Finds AI Agents With Memory Spend Less but Score No Better
subtitle: NVIDIA test: AI memory cuts cost, but run scores swing up to 41 points
date: 2027-01-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# DejaVuBench Finds AI Agents With Memory Spend Less but Score No Better

_NVIDIA test: AI memory cuts cost, but run scores swing up to 41 points_

## Executive Summary

> [!callout]
> Companies attach external memory, such as note files or Mem0, to their coding, customer support and data analysis agents. The idea is to reuse the rules and procedures an agent worked out on earlier jobs, so it stops repeating the same exploration and succeeds more often. On December 7, 2026, NVIDIA researchers posted DejaVuBench to arXiv, a benchmark that tests whether that expectation holds.

> DejaVuBench consists of six task streams, each requiring 6 to 35 million new tokens per run. The researchers ran nine models, including Claude Opus 5.5, Sonnet 5.5 and GPT-6.1-Sol, on the same tasks three times each with different seeds (random starting values), and compared a baseline that solves every task fresh without memory against conditions that use external memory.

> The paper concludes that external memory reduces exploration cost but does not consistently raise success rates. On the data analysis stream DABStep, adding Mem0 to Sonnet 5.5 cut input tokens per task by about 65%, while the pass rate went from 69.8% to 70.4%. Under memory conditions, the standard deviation across seeds reached as much as 41 points; for the baseline, the maximum was 5. The authors trace this to agents writing an early wrong conclusion into memory and reusing it without checking. On SWE-Marathon, where the agent retries the same task, the variable that separated pass rates was how detailed the verifier feedback was. GPT-6-Astra passed 46.7% when told only pass or fail, and 80.0% when told what failed.

> Some points need checking. There are only three seeds, the retry streams have about 15 tasks or fewer, and two of the streams are synthetic environments the researchers built. The paper gives no address for downloading its code and data. Pebblous treats the memory an agent accumulates as data whose origin and scope must be checked and verified. Most of the failures the paper records came from memories that skipped that check.

## 1. DejaVuBench Runs Six Task Streams at 6 to 35 Million Tokens Each

The DejaVuBench paper (arXiv:2612.10884) was written by Dongyang Fan (NVIDIA and EPFL), Alex Gronskiy, JP Vasseur and Besmira Nushi of NVIDIA. Its title is "Do Agents Learn from Experience over Ultra-Long Horizons?", and v1 went up on December 7, 2026. The authors explain that one task stream takes 6 to 35 million new tokens, far beyond a 1-million-token context window. Since the model cannot see all of its past work at once, what it chooses to remember affects its score.

The paper measures two ways of carrying experience forward. The first is cross-task transfer, where the agent works through different tasks in sequence. Company policy changes partway through, and unrelated distractor tasks are mixed in. The second is cross-attempt transfer, where the agent retries the same task several times and gets feedback from a verifier (a program that judges the answer) after each failure.

- **DABStep** (447 tasks, cross-task): answer analysis questions over seven shared data files. The original set has 450 questions; three were dropped because their ground truth is empty and an empty answer counts as correct.
- **PolicyDesk** (1,000 tasks, cross-task): a synthetic environment imitating customer support and back-office work at a SaaS company. It has 900 operational tickets and 100 distractors, and policies such as refund rules change at tasks 90, 300, 600 and 800. The agent has to infer undocumented policy from API responses.
- **APIArch** (500 tasks, cross-task): a synthetic environment where the agent handles financial operations through the HTTP API of a fictional company, LedgerCo. It has 400 core tasks and 100 distractors, and the number of skills a task needs grows from 1–2 to 6–8 over the stream.
- **SWE-Bench-Verified-Hard** (45 tasks, cross-attempt): hard items from SWE-Bench Verified classified as taking more than an hour to solve.
- **EdgeBench-Lite** (10 tasks, cross-attempt): nine optimization problems and one interactive game drawn at random from 51 public tasks.
- **SWE-Marathon** (15 tasks, cross-attempt): the 15 CPU-only tasks out of 20 project-scale software tasks that take hours each.

The nine models evaluated are Claude Haiku 5.5, Sonnet 5.5 and Opus 5.5; GPT-6-Luna, GPT-6.1-Sol and GPT-6-Astra; DeepSeek-V4.1-Flash; Qwen3.8-27B; and Nemotron-3.5-Super-VL. Each model was compared under four conditions. The baseline solves each task in a new session without memory. ICL (in-context learning) keeps the whole conversation running and summarizes (compacts) it when the window fills. File memory lets the agent write, edit and delete its own Markdown notes. In Mem0, a separate model (GPT-6-Luna) extracts facts from the conversation at the end of each session and stores them, and the 10 most relevant notes are inserted into the prompt for the next task. Mem0 only appends, so it cannot overwrite an old note.

To isolate the effect of memory, the researchers used their own harness (the execution frame around the model) with only four tools: bash, file read, file write and finish. The harness compacts the context when it reaches 75% of the window. The authors report that this harness performs about as well as the model vendors' own tooling. On DABStep, the Sonnet 5.5 baseline scored 69.8%, and the same model run through Claude Code scored 69.4%.

## 2. Mem0 and File Memory Cut Input Tokens While Pass Rates Scatter

With Mem0, Sonnet 5.5 cut input tokens per task on DABStep from 79,800 to 28,200, a reduction of about 65%. The pass rate was 69.8% for the baseline and 70.4% with Mem0. The paper states that the tokens used by the separate model Mem0 relies on to extract notes are not included in this count. File memory also cut input tokens, to 46,200 or about 42% less, and its mean pass rate was 72.6%, but with a standard deviation of 17.2 points across seeds.

The same model behaved differently once the task stream changed. The table below reproduces only the Sonnet 5.5 rows of the paper's Table 2. Figures in parentheses are the standard deviation over three seeds, and tokens are input tokens per task, in thousands.

| Condition | DABStep pass rate | Input tokens | PolicyDesk pass rate | Input tokens | APIArch pass rate | Input tokens |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline (no memory) | 69.8% (1.0) | 79.8 | 61.6% (0.9) | 43.0 | 57.9% (2.4) | 408.3 |
| ICL (continued conversation) | 66.3% (3.0) | 608.9 | 65.3% (24.1) | 926.3 | 98.6% (0.1) | 1,412.1 |
| File memory | 72.6% (17.2) | 46.2 | 63.7% (23.2) | 38.7 | 31.8% (39.8) | 149.8 |
| Mem0 | 70.4% (6.4) | 28.2 | 63.3% (14.8) | 43.9 | 32.0% (25.0) | 358.9 |

Source: DejaVuBench paper, Table 2 (Fan et al., arXiv:2612.10884v1). Pass rates are means over three seeds; parentheses show the sample standard deviation. Mem0 tokens exclude the usage of the note-extraction model.

On APIArch, Sonnet 5.5 with file memory scored 31.8%, 26 points below the 57.9% baseline. ICL, which kept the conversation history, reached 98.6%, but used more than three times the baseline's input tokens. Other models did not point in one direction either. DeepSeek-V4.1-Flash rose from 48.1% to 86.0% on PolicyDesk with file memory, while GPT-6.1-Sol fell from 72.2% to 32.4% on APIArch with file memory. The authors wrote that the effect of external memory varies widely with model, task and seed, and is not consistent.

The paper explains why efficiency does not turn into success. An agent reuses stored knowledge of the environment and stored procedures, so it does not have to look up the same information every time. But it reuses wrong rules, outdated procedures and conclusions that only fit one task in exactly the same way. The authors add that memory can make an agent follow a failing approach more efficiently.

## 3. Three Runs of One DejaVuBench Setup, Pass Rates From 0% to 100% by Seed

In the introduction, the authors summarize that memory makes results path-dependent. Under memory conditions, the standard deviation of pass rates across seeds reached up to 41 points; without memory, the maximum was 5. In Table 2, the 41-point cell is GPT-6.1-Sol with file memory on APIArch (mean 32.4%, standard deviation 41.0). Among baseline cells, the largest standard deviation is Nemotron-3.5-Super-VL on DABStep (4.5).

The case tables in the appendix show where the spread comes from. On the 45 DABStep questions about total fees, file memory passed 0%, 98% and 100% across the three seeds. Seed 42 chose to average the relevant fee rules on its first task, wrote that into its notes, and kept averaging for the rest of the stream. Seeds 43 and 44 chose to sum. The paper states that the task documentation does not say how to combine several rules that apply to one transaction, and that the correct answer is the sum, reading "total fee" literally. The baseline, with no memory, judged each task separately and stayed at 7–11% per seed.

On the 88 APIArch rebate payout tasks, file memory also split by seed: 0%, 0% and 80%. Seeds 42 and 43 wrote down a wrong formula for the payable amount on the first task and never tested it again. Seed 44 checked the amount with the API's preview feature and then stored the correct formula. Mem0 scored 19%, 49% and 1% on the same tasks, and the paper explains that contradictory notes piled up in the store, so the outcome depended on which note was retrieved.

Some agents trusted old notes after a policy changed. In PolicyDesk, direct refunds for EU customers are blocked at first, allowed in a middle stretch, then blocked again. According to the paper's Figure 4, Sonnet 5.5 with file memory on seed 43 wrote a general procedure, "for the EU, always try a refund first, and fall back to a credit note if it fails," and kept getting these tasks right. Seeds 42 and 44 trusted a note written before the change, "EU refunds always fail," even during the stretch when refunds were allowed. Under ICL, all three seeds ignored API warnings and insisted on direct refunds.

*▲ Pebblous original diagram (reinterpretation of the paper's Figure 4) — in the PolicyDesk refund experiment, the same file-memory setup diverged by seed after the policy changed.*

Memory can also flip within a single run. The DABStep documentation says that a null field value applies to every value of that field. According to the paper, GPT-6-Luna changed this interpretation from "applies to all" to "applies to none" while rewriting its notes, then changed it back to "applies to all," and got tasks wrong in between. GPT-6-Luna with Mem0 on seed 44 retrieved a calculation result stored for a different task and submitted it as its answer, which was wrong.

The authors used Opus 5.5 as a judge model to classify more than 10,000 memory read and write events. Most harmful reads were observations that only fit one particular task, or rules the agent had inferred incorrectly. Content from distractor tasks often leaked into memory for later tasks, but no core task was observed failing because of it. The paper concludes that agents tolerate irrelevant information but are weak at keeping once-correct memories up to date.

One attempt outside the paper tried to reproduce the effect. On December 15, 2026, an independent developer posted to dev.to a rebuild of DejaVuBench's core setup on a real workload of classifying 200 job postings. It is a small experiment with one model, GPT-6-Luna, and three seeds. On the 70 postings before the policy changed, the memory conditions scored 10–13 points above the baseline, but after the rules changed they matched the baseline or fell behind it. The standard deviation across seeds was 0.9 points for the baseline and 9.4–11.4 points for the notes and rulebook conditions. The author names the limits: one model, three seeds, one fixed task order and one work domain.

Stale rules survived in this replication too. According to the author's table, after the first rule change, of 33 hybrid postings, the number wrongly labeled "onsite" averaged 5.0 under the rulebook condition, 2.7 under free-form notes and 0 for the baseline, over three seeds. The rulebook only grew. In two of three seeds, the agent was carrying 194 active rules after processing 195 tasks. The author wrote that because the accumulated rules went into every prompt, input tokens per task diverged to 225 for the baseline and 13,642 for the rulebook. Unlike the paper's Mem0 case, memory in this replication raised cost.

## 4. SWE-Marathon Retries Show Verifier Feedback Detail Deciding the Pass Rate

In the cross-attempt experiments, the researchers let the agent retry each task up to 10 times and stopped on success. Each attempt starts in a new session with a reset workspace; the only things carried over are the notes the agent wrote or the continued conversation history. The comparison point is Best-of-10, which solves the task 10 separate times without memory and counts it as solved if any attempt succeeds. Verifier feedback came in two forms: binary feedback, which reports only pass or fail, and detailed feedback, which includes the failing tests and error messages.

On the 15 SWE-Marathon tasks, GPT-6-Astra with file memory passed 80.0% (12 tasks) with detailed feedback and 46.7% (7 tasks) with binary feedback. Opus 5.5 passed 93.3% (14 tasks) with detailed feedback and 60.0% (9 tasks) with binary feedback. The paper states that detailed feedback produced far higher scores than binary feedback for every model evaluated. The authors' interpretation is that diagnostic feedback helps turn earlier failures into actionable fixes.

The effect of memory alone was small. With binary feedback, file memory solved the same number of tasks as Best-of-10 for GPT-6-Astra, and one more task for Opus 5.5. On SWE-Bench-Verified-Hard, Sonnet 5.5 and GPT-6.1-Sol beat Best-of-10 with memory, but GPT-6-Luna and Qwen3.8-27B showed no difference, and Nemotron-3.5-Super-VL did worse. The authors conclude that the gain from memory depends on the model's ability to diagnose failures and on how detailed and frequent the feedback is.

The paper also counted what agents used memory for. In SWE-Marathon runs, more than 80% of helpful memory reads went to restoring work progress from a previous attempt. Opus 5.5 saved its work as archives or snapshots and copied them into the next attempt, and GPT-6-Astra wrote instructions for rebuilding the previous state. Memory reads that analyzed the cause of a failure and applied it to the next attempt were only a fraction. The paper notes that preserving work is not the same as learning from failure.

The EdgeBench experiment showed that changing only how feedback arrives changes the effect of memory. The researchers compared 10 attempts with a single submission each against five 2-hour sessions with unlimited submissions. GPT-6.1-Sol did better with longer attempts, while Sonnet 5.5 improved when it could submit often. The authors state that evaluating the benefit of memory requires accounting for attempt length and feedback frequency together.

## 5. Six Measurement Conditions Built Into the DejaVuBench Numbers

The AG-2 track of the AI Agent series looks at the measurement conditions behind performance claims. The DejaVuBench numbers carry the following conditions with them.

- **Number of seeds**: every condition ran on three seeds (42, 43 and 44). The 41-point standard deviation comes from three runs, and more seeds could change both the mean and the spread.
- **Execution tooling**: results were measured in a four-tool harness the researchers built. Mem0 or note features inside real products may use different retrieval and tools.
- **Scope of the cost count**: the roughly 65% saving is measured in agent input tokens and leaves out the tokens of the separate model Mem0 uses to extract notes.
- **Gaps in the task documentation**: the DABStep total-fee questions, where seeds split between 0% and 100%, are questions whose documentation does not specify how to combine fees. Whether the first interpretation happened to match the answer decided the score under memory conditions.
- **Sample size**: SWE-Marathon has 15 tasks, so one task is worth 6.7 points. The gap between 46.7% and 80.0% is five tasks. EdgeBench-Lite has 10 tasks.
- **Feedback protocol**: the large differences in the cross-attempt experiments came from feedback detail rather than memory method. For work without a verifier that gives detailed feedback, these numbers are hard to expect as they are.

The paper also draws some limits itself. Many ICL runs went through more than 15 compactions, yet pass rates did not drop late in the stream. But in a survey of 102 internal agent users at NVIDIA in July and August 2026, performance loss from compaction was the most frequently reported failure type. The authors state that their result shows robustness within the evaluation conditions and does not prove robustness in real deployments, and that the survey reflects one organization and is not a representative sample. They also note in the conclusion that a controlled environment cannot capture all the complexity of real deployment.

On December 8, 2026, the day after the paper appeared, AI Weekly reported the same numbers with an editor's note. The outlet wrote that agent memory is being marketed as a way to compound accuracy over long runs, but that according to this paper, what memory mainly saves is exploration cost. The outlet's reading is that reliable gains need richer verifier feedback than most production pipelines provide.

Pebblous uses these conditions to separate capability from measurement effects. That memory reduces input tokens is a measurement repeated across many models and tasks, so the measurement method alone is unlikely to explain it. By contrast, the mean pass rate of a single memory cell swings heavily on where the first task's interpretation went in three seeds, so one number is a weak basis for ranking models or memory methods. The large gains on SWE-Marathon are more accurately read together with the measurement condition of detailed feedback than as an effect of memory.

## 6. Pebblous on DejaVuBench: Agent Memory Is Data That Needs Verification

The failures DejaVuBench records have something in common. The agent's notes did not say when, on which task, or on what evidence a rule came about, and the agent did not check whether the rule still held before reusing it. In their conclusion, the authors also call for memory systems that separate reusable knowledge from individual observations, verify retrieved lessons, and revise rules that have been superseded.

Pebblous reads this requirement as a data quality item. If a company attaches memory to an agent, that memory becomes something to manage, like training data or operational data. Each note needs a recorded origin (which task, at which policy point) and scope, contradictory notes need to be found, and old rules need a retirement procedure when policy changes. The evidence is the observation that a step of asking the environment once before writing to memory decided the score, as when APIArch seed 44 confirmed its formula with the preview API before saving it.

The dev.to replicator went as far as adding such a check step. In a design not found in the paper, every time a rule was superseded, the model was called once more to review all remaining active rules against the new evidence and retire any that might be stale. Calls per task rose about 4%, from 2.21 to 2.30, and total correct answers were similar at 160.0 and 158.0 out of 200, but the standard deviation across seeds fell from 9.4 points to 2.9. The author calls this a crude check left to the model and suggests recording each rule's scope in a structured field instead. Pebblous reads this suggestion as pointing the same way as the origin and scope records in the previous paragraph.

The same check applies to evaluation. When piloting an agent with memory, judging by a success rate from a single run can mean relying on one sample that depends on which note was written on the first task. As the authors recommend, it is safer to measure token efficiency, task success and run-to-run variance together, and to confirm the variance with repeated runs on different seeds.

### 6.1. Related Reading in This Series

These posts from the AG-2 track of the AI Agent series looked at the measurement conditions behind agent scorecards.

- [SWE-bench Pro's Top-Score Tie Is a Grading Illusion](/report/goodhart-mirage-agent-benchmark-grader-audit-2026-12/en/): the previous post in this track, on score ties created by grader errors.
- [TinkerBench Finds the Best AI Fine-Tuning Agents Spend More Time on Data](/blog/tinkerbench-agent-fine-tuning-benchmark/en/): a case where the same model's score changed with the scoring formula and the scoring body.
- [SkillForgeBench Finds the Best AI Agent Meets Every Task Condition 41% of the Time](/blog/skillforgebench-agent-strict-completion/en/): a benchmark that measured the gap between per-check pass rates and whole-task completion.

Other posts in the [AI Agent series](/series/ai-agent/en/) are collected on the series hub.

## References

### Academic

- 1.Fan, D., Gronskiy, A., Vasseur, J., & Nushi, B. (2026). "[DejaVuBench: Do Agents Learn from Experience over Ultra-Long Horizons?](https://arxiv.org/abs/2612.10884)" arXiv:2612.10884v1, 2026-12-07.

### Press and Replication

- 2.AI Weekly. (2026). "[NVIDIA DejaVuBench: Agent Memory Unreliable Across Seeds](https://aiweekly.co/alerts/nvidia-dejavubench-agent-memory-unreliable-across-seeds)." AI Weekly, 2026-12-08.
- 3.dm_maslennikov. (2026). "[I replicated DejaVuBench on a real production workload. Agent memory helps until the rules change](https://dev.to/dm_maslennikov/i-replicated-dejavubench-on-a-real-production-workload-agent-memory-helps-until-the-rules-change-313a)." DEV Community, 2026-12-15.

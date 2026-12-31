---
title: SpaceX
subtitle: NYT: SpaceX fed Grok 100k Claude answers; Anthropic won audit rights
date: 2027-01-01
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# SpaceX

_NYT: SpaceX fed Grok 100k Claude answers; Anthropic won audit rights_

## Executive Summary

> [!callout]
> SpaceX engineers spent more than a year collecting coding answers from Anthropic's Claude and using them as training data for SpaceX's own AI, Grok, The New York Times reported on December 30. Citing more than ten current and former employees, the paper said the goal was one million examples of Claude working through coding tasks step by step, and the project stopped at around 100,000. Teaching your own model with another company's model outputs is called distillation, and Anthropic's terms of service forbid it.

> Anthropic complained to SpaceX in November. The people training Grok then lost access to Claude permanently, and Anthropic gained the right to audit how SpaceX uses its models. Elon Musk wrote on X that "The NY Times trades in half-truths and outright lies." He added that Grok trains on about 130 trillion tokens, so the Anthropic coding examples were a negligible sliver. He did not deny that Claude's answers had gone into Grok's training.

> The report rests on anonymous sources, and Anthropic has not commented. Musk framed the clash as a fight over who owns "tainted data." Between these two companies, the question of who owns data that has passed through someone else's model is already being settled with access bans and audit clauses.

### Key Figures

The four numbers below come from different places. The 100,000 examples and the several hundred participants are the collection scale the Times reported from employee accounts. The 130 trillion tokens is a figure Musk offered himself in his rebuttal on X, so it should be read against the reported numbers, not alongside them. The $120.5 billion compute deal shows that the two companies are trading partners for computing power even as they compete through Grok.

Sources: [AI Times](https://www.aitimes.com/news/articleView.html?idxno=219036), [Gizmodo](https://gizmodo.com/elon-musks-spacex-secretly-used-claude-to-train-grok-report-2000859014), [The Next Web](https://thenextweb.com/news/spacex-grok-training-claude-anthropic-distillation) (100,000 examples and several hundred people from the New York Times report; 130 trillion from Musk's post on X; deal size from AI Times)

<!-- stat-card -->
**100,000** — Claude coding examples actually collected — The target was 1 million

<!-- stat-card -->
**Hundreds** — People on the Grok training project — Reported to have run for over a year

<!-- stat-card -->
**~130T** — Grok training tokens, per Musk — His basis for calling the Claude share microscopic

<!-- stat-card -->
**$120.5B** — Maximum size of the two companies' compute deal — Through 2029, Anthropic uses SpaceX data-center compute

## 1. The New York Times Reports SpaceX Collected 100,000 Claude Answers

On December 30, The New York Times cited more than ten current and former SpaceX employees in reporting that company engineers had spent over a year using Claude's answers to train Grok. What they collected was Claude's step-by-step work on coding tasks. The aim was to raise Grok's coding ability, and several hundred people took part, according to AI Times.

Gathering another model's answers and reasoning and using them as training data for your own model is called distillation. It lets a lab catch up with a leading model's abilities faster and more cheaply than training from human-made data alone. Gizmodo reported that Anthropic's terms bar customers from using its services to train or develop AI models without written permission.

According to Gizmodo, reaching the target of one million Claude coding examples was estimated to take about 500 billion tokens and cost several million dollars. The project stopped after collecting roughly 100,000.

The reports say collection continued even after access was cut. In January, a SpaceX executive told staff their Claude access had been shut off. Employees then used personal accounts, and when those were blocked as well, they reached Claude through Blackbox AI, a coding platform that offers several companies' AI models in one place.

## 2. Anthropic Permanently Cuts Off Grok's Training Team and Wins the Right to Audit SpaceX

Relations between the two companies thawed once in 2026, then soured again. According to AI Times, many employees got their Claude access back in April, when SpaceX agreed to rent data-center compute to Anthropic. The two signed a compute deal worth up to $120.5 billion through 2029. SpaceX is both a compute supplier to Anthropic and a competitor to it through Grok.

Tension flared again in October, when Musk brought Claude into Grok Bot, an AI agent. Anthropic executives objected that SpaceX could use the data Claude produced while working to train its own models. In November, Anthropic's leadership learned of the collection effort involving several hundred people and complained to SpaceX.

Right after the complaint, SpaceX blocked its employees' Claude access and halted the Grok training project. Anthropic obtained the right to audit how SpaceX uses its models. A few days later, access was restored for Tesla and some SpaceX staff, but the people training Grok lost theirs for good.

Anthropic has said it runs classifiers inside the Claude API to detect covert distillation. In an October report, it described those attempting distillation as persistent and creative. Whether those classifiers caught SpaceX in this case has not been reported. Anthropic declined to comment on the report.

## 3. Musk Says He Cut Off Access Himself and Calls the Dispute One About Tainted Data

Musk posted a rebuttal on X the day the report ran. "To be clear, they did not cut us off, I cut them off," he wrote. According to The Next Web, Musk called the clash a dispute over "tainted data" and said access was restored within days.

The issue he put forward is data ownership. As AI Times relayed his post, Musk argued that it makes no sense for Anthropic, OpenAI or Google to gain ownership of SpaceX or Tesla data merely because that data was processed with their AI. The Next Web noted that Anthropic's standard terms give customers rights to what they put in and ownership of the answers they get back. The terms of the separate contracts SpaceX and Tesla signed with Anthropic have not been disclosed.

On scale, he answered with a number. "Regarding Grok, we train with ~130 trillion tokens. Some microscopic number of Anthropic coding examples is irrelevant," Musk wrote. He also said Tesla had signed a long-term usage deal with Anthropic the week before and that relations were very good. He did not directly deny that Claude's answers had been used to train Grok.

*▲ Pebblous original diagram — SpaceX-Anthropic Claude-to-Grok distillation dispute timeline (Apr-Dec 2026)*

In the same post, Musk wrote that "The NY Times trades in half-truths and outright lies." Earlier in December, the Times sued SpaceX for using copyrighted material to train AI, and SpaceX has not responded to the suit, according to Gizmodo.

## 4. The Year Anthropic Exposed Chinese Distillation, the Same Charge Reaches US Companies

In 2026, Anthropic disclosed one after another that Chinese AI companies, including DeepSeek, MiniMax, Moonshot AI and Alibaba, had distilled Claude without permission. The Trump administration also warned in an April memo of organized campaigns to systematically extract the capabilities of American AI models. Pebblous covered how Chinese companies collect US model answers and train on them in its November report, [Distillation — How China Trains AI on US Output](/report/china-ai-distillation-us-model-outputs-2026-11/en/).

This report brings the same charge to a dispute between US frontier AI companies. It is not the first time for Musk's side. According to AI Times, Musk admitted in April, during his lawsuit with OpenAI, that Grok's training had partly drawn on distillation of OpenAI models. When SpaceX acquired Cursor in August, OpenAI threatened to stop supplying its models, citing the Musk companies' record of contract breaches. OpenAI recently agreed to keep supplying models to Grok Build (Cursor) on condition that use of the models' answers is tightly restricted.

Both OpenAI and Anthropic keep supplying models to Musk's companies, but have written conditions into their contracts that limit and verify where the answers go. The ban on distillation has moved beyond a line in the terms of service into supply conditions and audit rights.

## 5. Why Pebblous Is Watching This

The question this dispute exposes is data provenance. Whether a training set contains answers generated by another AI is hard to tell from the finished data alone. Anthropic's demand for audit rights and Musk's talk of "tainted data" are both, in the end, a fight over which data passed through which model.

Teams that handle data have three things to check. First, does each record in the training data say whether a person made it, or which model and which version did? Second, does data generated through an external API or bought from outside actually permit training under that API's or vendor's terms of use? Third, when an audit request arrives, can the team produce those records at the level of individual records? These three points are Pebblous's interpretation, not claims made by the parties in the reports.

We could not open the New York Times original because of its paywall. The facts were checked by matching the reports from Gizmodo, AI Times and The Next Web against one another.

## References

### Original Report

- 1.The New York Times. (2026, December 30). "[Elon Musk's SpaceX Secretly Used Anthropic's Claude to Train Grok](https://www.nytimes.com/2026/12/30/technology/ai-elon-musk-spacex-anthropic-openai.html)." **The New York Times**.

### International Coverage

- 2.Wright, W. (2026, December 30). "[Elon Musk's SpaceX Secretly Used Claude to Train Grok: Report](https://gizmodo.com/elon-musks-spacex-secretly-used-claude-to-train-grok-report-2000859014)." **Gizmodo**.
- 3.The Next Web. (2026, December 31). "[Musk disputes report on SpaceX's use of Claude to train Grok](https://thenextweb.com/news/spacex-grok-training-claude-anthropic-distillation)." **The Next Web**.

### Korean Coverage

- 4.Lim, D. (2026, December 31). "[SpaceX secretly trained Grok with Claude; halted after Anthropic protest](https://www.aitimes.com/news/articleView.html?idxno=219036)" [in Korean]. **AI Times**.

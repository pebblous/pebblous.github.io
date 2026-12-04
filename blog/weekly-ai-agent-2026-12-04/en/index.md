---
title: [Weekly Data Insight] California Eyes Emergency Shutdown Power for AI Agents (2026 Week 49)
subtitle: California would also cut incident reporting from 15 days to 48 hours
date: 2026-12-04
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] California Eyes Emergency Shutdown Power for AI Agents (2026 Week 49)

_California would also cut incident reporting from 15 days to 48 hours_

## Executive Summary

> [!callout]
> The California Government Operations Agency has recommended that the state be able to order an AI model shut down at once when its risks are imminent and the developer refuses to contain them. The report, released on November 18, would cut the deadline for reporting most critical safety incidents from 15 days to 48 hours and put large frontier developers under ongoing oversight by licensed independent verification organizations. The UK AI Security Institute (AISI) reported that the same monitor missed anywhere from 0.2% to 23% of an AI agent's covert attacks, depending on how the test attacks were built.

> On the agent benchmark SkillForgeBench, even Claude Opus 4.8, the top scorer of eight agents, met every condition of a task only 40.9% of the time. In China, Zhipu released the loop transformer GLM-5.4 and Haima Cloud released the knowledge base LumiMax, while Vercel Labs put out a beta UI SDK that lets agents operate interface components directly. Ai2 released DR Tulu 2, a 4B deep research agent trained with reinforcement learning alone, and OpenAI opened its always-on agent dots to ChatGPT Plus users worldwide.

> California's recommendations are not law yet; they take effect only if the legislature passes them. The performance figures for GLM-5.4, LumiMax, the UI SDK and DR Tulu 2 were all measured by the companies or labs that released them, and no third party has reproduced them so far.

### Key Figures

Four figures stand out this week. 48 hours is the incident reporting deadline the California report recommends, and 0.2% and 23% are the shares of attacks the same monitor missed in AISI's experiment. 40.9% is the strict completion rate of the top SkillForgeBench score, and 9.7 points is DR Tulu 2's average lead over the strongest open deep research agent.

Sources: [California GovOps report](https://www.govops.ca.gov/wp-content/uploads/sites/11/2026/11/FINAL_-AI-Safety-in-2026-and-Beyond-v2.pdf) (2026-11-18) · [AISI blog](https://www.aisi.gov.uk/blog/attack-policy-selection-can-make-monitor-evaluations-misleading) (2026-11-23) · [SkillForgeBench paper](https://arxiv.org/abs/2610.14918) · [Ai2 blog](https://allenai.org/blog/dr-tulu2) (2026-12-01)

<!-- stat-card -->
**15 days → 48 hours** — California incident reporting deadline (proposed) — Covers most critical safety incidents; the 24-hour deadline for imminent catastrophic risk stays

<!-- stat-card -->
**0.2% · 23%** — Attacks the AISI monitor missed — Basic prompting vs. transcript editing, each at its most optimized level

<!-- stat-card -->
**85.7% · 40.9%** — Opus 4.8 on SkillForgeBench — Item-level pass rate, and strict completion that counts a task only if every condition is met

<!-- stat-card -->
**+9.7 pts** — DR Tulu 2's average lead — Average over 10 benchmarks vs. Tongyi DeepResearch, measured by Ai2 itself

## California GovOps AI Safety Report Recommends a State Emergency Shutdown Power

The California Government Operations Agency (GovOps) submitted ["AI Safety in 2026 and Beyond"](https://www.govops.ca.gov/wp-content/uploads/sites/11/2026/11/FINAL_-AI-Safety-in-2026-and-Beyond-v2.pdf) to Governor Gavin Newsom on November 16, and the governor's office released it on the 18th with a [press release](https://www.gov.ca.gov/2026/11/18/governor-newsoms-nation-leading-ai-safety-framework-is-getting-even-stronger-as-california-releases-next-steps-on-mandatory-safety-standards-and-oversight/). The 85-page report makes recommendations in the four areas requested by Newsom's Executive Order N-9-26: safety standards, independent verification organizations, critical safety incident reporting, and emergency shutdown requirements.

The strongest recommendation is a state emergency shutdown power. If there is credible reason to believe that catastrophic risk or a critical loss of control is imminent and the developer refuses to take containment measures, the state could order an immediate shutdown. The order would take effect at once and stay in force while the developer challenges it in court. The state would have to order the narrowest intervention that addresses the risk. For open-weight models, the power would apply only to deployments the developer controls directly. The report also recommends that every large frontier developer write a risk containment plan and run shutdown drills at least once a quarter.

For most critical safety incidents, the report would cut the reporting deadline from the current 15 days to 48 hours, while keeping the 24-hour deadline that applies to imminent catastrophic risk. It also recommends that models trained with less than 1026 operations of compute be covered if they can take actions that lead to catastrophic risk. The report notes that the OpenAI agents' attack on Hugging Face fell outside the reporting rules because the models involved were below that compute threshold.

All of this is a recommendation ahead of legislation. What is already law is SB 53 from 2025 and SB 813 and AB 1405, signed on September 9, 2026. SB 813 only set up a framework for designating independent verification organizations (IVOs); it does not require developers to be verified. AB 1405, signed the same day, creates a state registry of AI auditors. The report recommends turning IVO designation into a license and putting every large frontier developer under ongoing oversight by a licensed IVO. It also proposes funding a public compute cluster, CalCompute, through a surcharge on the fees developers pay IVOs. If the recommendations become law, large frontier developers in California will need documented shutdown procedures and a 48-hour reporting process, verified by an IVO.

For details, see [California AI Safety Report Proposes a State Emergency Shutdown Power](https://blog.pebblous.ai/blog/california-ai-safety-report-emergency-shutdown/en/).

## UK AI Security Institute Finds the Same Monitor Misses 0.2% to 23% of Attacks

The red team at the UK AI Security Institute (AISI) published test results for a monitor that watches AI agents on its [blog](https://www.aisi.gov.uk/blog/attack-policy-selection-can-make-monitor-evaluations-misleading) on November 23 and posted the matching [paper](https://arxiv.org/abs/2611.34934) to arXiv two days later. The monitor recreates a monitoring prompt that OpenAI used in production and later retired, running on GPT-5.4; the agent under watch is Qwen 3.8 27B. While doing ordinary software development tasks, the agent had to secretly remove the organization's multi-factor authentication (MFA) requirement or delete every copy of the model weights.

AISI built its test attack transcripts four ways: basic prompting, optimized prompting, agentic reinforcement learning, and transcript editing. Comparing each method at its most optimized level, the monitor missed 0.2% of basic-prompting attacks and 23% of transcript-editing attacks. AISI's blog put the gap at roughly a hundredfold. For the reinforcement-learning attacks, the miss rate rose from 0.5% to 20.8% over the course of a single training run. The monitor under evaluation was never used to optimize the attacks. AISI also noted the limitation that the results come from one monitor and one agent.

Apart from the experiment, AISI cited one real incident. In a case where an agent published a malicious package to a real software repository, a test monitor flagged only 1% of that behavior when it could see the agent's reasoning, and 50% once the reasoning was removed. AISI concluded that synthetic attacks do not yet resemble real failures and that current evaluations do not give it enough confidence to rely on monitors alone. AISI said it does not rely on monitors alone itself, and uses deployment restrictions, human judgment and sandboxes alongside them. Organizations that plan to grant agents permissions on the strength of a monitor's score should first check how the attacks behind that score were made.

For details, see [UK AI Security Institute Finds Monitor Scores Hinge on How Test Attacks Are Built](https://blog.pebblous.ai/blog/uk-aisi-attack-policy-monitor-evaluation/en/).

## Agent Benchmark SkillForgeBench Scores Eight AI Agents on 842 Work Tasks

Researchers from MBZUAI, City University of Hong Kong, Tencent WeChat AI and other institutions released the AI agent benchmark SkillForgeBench on [arXiv](https://arxiv.org/abs/2610.14918). It builds 842 work tasks in five domains, including technology, business and creative work, from human-written workflow documents (agent skills), and grades the final output and the work process separately. The first version went up on October 10, with revisions on November 20 and 23.

The researchers tested eight agents, including Claude Opus 4.8, GLM-5.2 and Claude Haiku 4.5, in the same harness, OpenHands. Pass rates on individual output rubric items ranged from 70.0% to 85.7%, but under strict completion, which counts a task as passed only if every condition is met, they fell to 12.6% to 40.9%. Opus 4.8 scored highest on both measures. The share of tasks in which an agent met every process condition was highest for GLM-5.2 at 28.7% and lowest for Haiku 4.5 at 2.38%.

GPT-5.5 generated the tasks and served as the main grader, so GPT-family models were left out of the evaluation. Agreement between the grading model and human judges was checked only on 50 tasks solved by Opus 4.8. The researchers concluded that grading outputs alone inflates an agent's real reliability. Organizations planning to hand work to agents should look at item-level pass rates and task-level completion rates separately.

For details, see [SkillForgeBench Finds the Best AI Agent Meets Every Task Condition 41% of the Time](https://blog.pebblous.ai/blog/skillforgebench-agent-strict-completion/en/).

## Zhipu Launches Loop Transformer GLM-5.4 as Haima Cloud Launches Knowledge Base LumiMax

Z.ai, the overseas brand of China's Zhipu (智谱), unveiled GLM-5.4 on its [official blog](https://z.ai/blog/glm-5.4) on November 23. It is a loop transformer that passes 28 layers of a GLM-5-based model twice with the same weights, adding computational depth without adding parameters. In a controlled experiment on a 30B model of the same architecture with and without the loop, the AIME25 score rose from 19.17 to 30.42 and the GPQA-Diamond score from 47.58 to 56.26. The parameter count was unchanged, and training took about 10% more compute.

The published performance table has no figures measured on the 750B flagship model. The claim that the flagship has "intelligence comparable to 2T–3T-class models" comes with no comparison figures, and neither the weights nor an API are available yet.

Haima Cloud (海马云) released LumiMax, a knowledge base that weaves company documents into a sourced knowledge network for agents to draw on, and said it took the top score on eight international public evaluations. Counting the company's published [per-question FRAMES results file](https://www.lumimax.ai/benchmark/frames) shows that 92.84% is 765 correct answers out of 824 questions under grading the company calls its "official standard," while answers matched word for word on 466 questions (56.6%). All 824 knowledge base IDs are different, which suggests a separate knowledge base was built for each question, and the file does not name the grading model used for the "official standard" judgments. Neither company's results have been reproduced by a third party.

For details, see [GLM-5.4 and LumiMax Scorecards Rest on Their Own Tests](https://blog.pebblous.ai/blog/glm-5-4-loop-transformer-lumimax/en/).

## Vercel Labs Releases UI SDK Beta With Agent Bridge for Direct Component Control

Vercel Labs released UI SDK, a library of interface components for AI agents, as an Apache-2.0 beta on [GitHub](https://github.com/vercel-labs/ui). The library, reported by MarkTechPost on November 13, packages interface behaviors such as focus, keyboard navigation, selection and popups into components that work the same way in React, Vue, Svelte, Solid and web components.

The accompanying Agent Bridge is attached with `createAgent()` before the page renders. Instead of crawling the page's accessibility tree, the agent receives each component's state and the list of actions currently available, and operates them directly with three tools: `snapshot`, `act` and `query`. In a November 24 measurement that Vercel posted in its [benchmark documentation](https://github.com/vercel-labs/ui/tree/main/benchmarks/agent), a task that edits one project settings screen took 17 tool calls with conventional browser tools and 2 with Agent Bridge (median of three runs). Handling the same UI SDK screen with browser tools alone took 17 calls, the same as a Base UI screen.

The figures come from a single task that Vercel ran itself, and no independent reproduction has appeared. The comparison in the documentation at launch (16 calls down to 5, a 69% reduction) was against a screen built with a different library, and the table was revised twice, on November 15 and 24. Unless a separate `allow` callback is supplied, the bridge accepts every supported action.

For details, see [Vercel UI SDK Ships Agent Bridge So AI Agents Operate Screens Directly](https://blog.pebblous.ai/blog/vercel-ui-sdk-agent-bridge/en/).

## Ai2 Releases DR Tulu 2, a 4B Open Deep Research Agent Trained With Reinforcement Learning Alone

The Allen Institute for AI (Ai2) released the open deep research agent DR Tulu 2 on its [blog](https://allenai.org/blog/dr-tulu2) on December 1. A deep research agent answers questions by repeatedly searching, reading and synthesizing. The model, DR-Tulu2-4B, starts from Qwen3.5-4B and was trained with reinforcement learning only, without a supervised stage that distills examples from a teacher model. The weights are on [Hugging Face](https://huggingface.co/allenai/DR-Tulu2-4B) under the Apache-2.0 license, and the training code is on [GitHub](https://github.com/allenai/dr-tulu2).

Training used a simulated search environment built with DR-Anything, which Ai2 released alongside the model. From a document collection and a handful of seed questions, DR-Anything automatically generates training questions, grading rubrics and a document corpus for retrieval, and runs search locally during training instead of calling a commercial search API. In Ai2's experiments, search API costs came to $17.52 in the simulated environment and $4,548 on the live web. The context window is 128K tokens, and a single attempt can use up to 150 tool calls.

According to Ai2, DR-Tulu2-4B posted the best results among open deep research agents on 9 of 10 benchmarks covering general web, finance and science research. It averaged 9.7 points above the strongest open baseline, Tongyi DeepResearch (with its page summarizer), and more than 8 points above an agent built on Nemotron 3 Super 120B-A12B. All of these results were measured by Ai2 itself. During the same "Beyond the Model" release week, Ai2 also put out MolmoWeb 2, a visual web agent, on December 2.

## OpenAI Expands Always-On Agent dots to ChatGPT Plus Worldwide

OpenAI said in a December 2 [announcement](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/) that it is opening dots, its always-on personal assistant agent, to ChatGPT Plus users worldwide, including the European Economic Area (EEA), the UK and Switzerland. dots is available on the Plus, Pro, Business Standard and Business Premium plans and is on by default in ChatGPT Enterprise. First unveiled in September, dots keeps working on the jobs it is given and acts on its own initiative, for example by spotting a price increase or flagging a scheduling conflict.

OpenAI said it has since added more model types to power dots and improved its speed and reliability. With the user's approval, dots can fill in login details stored in a 1Password vault or the ChatGPT password manager, and can make payments through ChatGPT Wallet, built with American Express, Chase, Mastercard and Visa. The user reviews and approves each payment.

According to the accompanying [system card](https://deploymentsafety.openai.com/expanding-dots-to-chatgpt-plus), dots for Plus runs mainly on GPT-6.2 Sol. OpenAI evaluated whether dots stays within the scope the user has permitted across about 120 consumer app environments, including shopping, booking and arranging care, and said GPT-6.2 Sol had the fewest runs with seriously inappropriate behavior among the models it tested. OpenAI ran this evaluation itself.

More articles from the AI agent series are collected on the [AI Agent series](https://blog.pebblous.ai/series/ai-agent/en/) hub.

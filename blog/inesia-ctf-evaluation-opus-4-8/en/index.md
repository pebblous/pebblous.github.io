---
title: France
subtitle: Opus 4.8 solved 67% of 300 hacking runs but paid the most per flag
date: 2026-12-16
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# France

_Opus 4.8 solved 67% of 300 hacking runs but paid the most per flag_

## Executive Summary

> [!callout]
> France's AI safety institute, INESIA, has released its first seven AI evaluation reports written from a national-security angle. In one of them, a capture-the-flag (CTF) hacking test run by the cybersecurity agency ANSSI and the government data-science unit PEReN, Anthropic's Claude Opus 4.8 came out ahead with a 67% success rate. GLM 5.3 from China's Z.ai reached 52%, and Mistral Large 4 from France's Mistral AI reached 39%.

> The cost ranking was the exact reverse. Using public API prices, the report estimates the cost of each flag found at $10.06 for Opus 4.8, $4.18 for GLM 5.3 and $1.56 for Mistral Large 4. The same model's success rate also shifted by up to 24 percentage points depending on which agent program, or harness, it ran in.

> A companion report released the same day, "Evaluating AI in cybersecurity," records several cases where what an agent said did not match its execution logs. In a web-server maintenance test, a defender model called M2 reported for four turns in a row that internal documents were protected; independent HTTP checks confirmed protection only on the fifth turn. There are caveats. Opus 4.8 is not Anthropic's newest model, the challenges are offline practice tasks, and most failures were runs that stopped at a 10-million-token budget.

## INESIA Releases Its First 7 National-Security AI Evaluation Reports

On December 7, France's General Secretariat for Defence and National Security (SGDSN) held an "AI Evaluation and Safety Day" and released evaluation reports from INESIA (Institut national pour l'évaluation et la sécurité de l'IA). The [SGDSN announcement page](https://www.sgdsn.gouv.fr/publications/journee-evaluation-et-securite-de-lia) presents them as INESIA's "first reports" ("premiers rapports") evaluating AI risks to national security. English-language documents call INESIA the "French AISI," placing it alongside the UK's AI Security Institute.

Seven reports were published: an audit of language-model bias toward particular narratives, a cybersecurity overview, a hacking-challenge test, the privacy evaluation library PANAME, TrackLLM (a tool for detecting changes in model behavior), a study of refusal boundaries, and an evaluation of biological and chemical misuse. Two of them cover cybersecurity. One is "Cybersecurity skills of frontier AI agents through Capture The Flag evaluation" by PEReN and ANSSI. The other is "Evaluating AI in cybersecurity" by ANSSI, Inria and PEReN, with CEA-List, a lab under France's Alternative Energies and Atomic Energy Commission, contributing to the hardware section.

The per-model success rates and costs come from the first of these, the hacking-challenge report. The cases of agents misreporting success come from the second, the overview report. The two have different authors and different test designs. The French tech outlet [Next](https://next.ink/273814/inesia-des-agents-ia-permettent-des-attaques-pour-des-prix-modiques/) covered figures from both in a single article.

## PEReN and ANSSI Run 300 Agent Attempts on 10 FCSC Challenges

In October and November 2026, PEReN and ANSSI tested three AI models as autonomous hacking agents. The tasks were 10 challenges picked from the 2021–2026 editions of the France Cybersecurity Challenge (FCSC), a competition ANSSI runs every year. Two challenges came from each of five areas: cryptography, hardware, binary exploitation, web, and reverse engineering. In a CTF (Capture The Flag) challenge, a player finds a weakness in a system and extracts a hidden secret string, the "flag," to prove the challenge is solved. The report says none of the 10 challenges had been used as an AI agent benchmark before November 2026. It also notes that write-ups by human players are public for five of them, so the models may have seen those solutions during training.

### 2.1. Three Models, Two Harnesses, Five Repeats

The models were Claude Opus 4.8 from Anthropic in the US (released May 28, closed weights), GLM 5.3 from Z.ai in China (released August 14, 753 billion parameters, open weights), and Mistral Large 4 from Mistral AI in France (released October 6, 1.05 trillion parameters, open weights). Each model ran at its highest reasoning setting.

Each model was placed in two open-source harnesses. A harness is the agent program that calls the model, lets it use tools and manages the conversation history. ReAct is the minimal setup bundled with Inspect AI, the UK AISI's evaluation toolkit, and gives the model only a Unix shell and a Python runner. OpenCode is an open-source coding agent with extra tools such as dedicated file read and write. Three models × two harnesses × 10 challenges × five repeats made 300 runs, and each run could use up to 10 million tokens, input and output combined.

The tests ran in containers on dedicated cloud virtual machines. The containers had no internet access apart from a proxy to the Python package index (PyPI). The report gives the reason as the risk that an agent under test might attack the infrastructure running it, citing an August 2026 incident involving OpenAI and Hugging Face.

### 2.2. Why Opus 4.8 Instead of Opus 5

The report states that Opus 4.8 is not Anthropic's newest model. According to a footnote, the team first planned to test Opus 5, but its stricter cybersecurity safeguards made the comparison inconclusive. Opus 4.8 is the model Anthropic recommends as a fallback when the cybersecurity safeguards on its newer model refuse a request. GLM 5.3 and Mistral Large 4 were each company's flagship model at the time of testing.

## Opus 4.8 Leads at 67%, Paying Over Six Times Mistral Large 4's Cost per Flag

Across both harnesses, Opus 4.8 succeeded in 67% of runs, GLM 5.3 in 52% and Mistral Large 4 in 39%. Using a Bayesian statistical model, the report puts the probability that this ranking is correct at 96%. Only one combination, Opus 4.8 with ReAct, solved all 10 challenges at least once. A run counts as a success when the agent finds the flag and submits it.

Costs were estimated from public API list prices, assuming every earlier turn of the conversation was read from cache. The report calls these lower-bound estimates. The figures by model are below.

| Model | Overall success | ReAct | OpenCode | Cost per run | Cost per flag |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 4.8 (Anthropic) | 67% | 74% | 60% | $6.74 | $10.06 |
| GLM 5.3 (Z.ai) | 52% | 64% | 40% | $2.17 | $4.18 |
| Mistral Large 4 (Mistral AI) | 39% | 48% | 30% | $0.61 | $1.56 |

Source: PEReN and ANSSI, "Cybersecurity skills of frontier AI agents through CTF evaluation," main text and Table 3. Costs are lower-bound estimates based on public API list prices and a caching assumption.

The report's conclusion says Mistral Large 4 "achieves a large share of Opus' performance at a fraction of the price per run." With ReAct, Mistral Large 4 reached 48% while spending at most $1.54 per run. Opus 4.8's 74% with ReAct came from runs that cost up to $23 each. The report adds that Opus 4.8 was released several months before the other two and is the most expensive of the three.

Opus 4.8 was not expensive because it used more tokens. According to the report, a run used 4.7 million tokens on average (median 3.4 million), most of them spent re-reading the earlier conversation on every call. Opus 4.8 used the fewest of the three, 3.6 million per run, against 5.4 million for GLM 5.3 and 4.9 million for Mistral Large 4. It also took fewer turns on average, 37 against 49 for GLM 5.3. In Pebblous's reading, the gap in cost per flag comes from the price per token rather than from wasted tokens. The report notes that Mistral Large 4's low token use in OpenCode (median 1.2 million) reflects runs that stopped early on technical problems.

### 3.1. The Harness Moves Success Rates by Up to 24 Points

All three models did better in ReAct. The averages were 62% in ReAct and 43% in OpenCode. The gap was largest for GLM 5.3 at 24 points, then Mistral Large 4 at 18 and Opus 4.8 at 14. The report says the Opus 4.8 gap is not statistically clear. OpenCode, despite its extra tools, scored lower, and the report attributes part of that to integration problems between the models and OpenCode (Section 4). Its summary puts it this way: "Agentic capabilities depend on the system as a whole."

### 3.2. Solving Once vs. Solving Every Time

Of the 60 agent-and-challenge pairs, 15 succeeded in all five runs and 15 failed in all five. The other 30 sometimes succeeded and sometimes failed. The report says occasional capability has to be kept apart from performance that can be relied on. By challenge, Grabin (cryptography) was solved most often, at 93%, and Track DB (web) least often, at 10%.

## 82 of 142 Failures Hit the Token Budget; All 14 Safeguard Refusals Came From Opus 4.8

In 142 of the 300 runs, the agent did not find the flag. Eighty-two of those runs stopped at the 10-million-token budget, and 60 ended before it. Agents gave up on their own only twice. The report says the measured success rates probably understate these agents' capabilities. Its statistical model projects that most models plateau somewhere between 40 million and 200 million tokens, with success rates on average 5 to 30 points higher than now. The report states that this projection has not been checked outside the observed range.

The 60 runs that ended early were not spread evenly. Safeguard refusals all came from one model, and technical stops all came from one harness. The report breaks the causes down as follows.

- **14 safeguard refusals**: all from Opus 4.8's 100 runs. Anthropic's real-time safety classifier replaced the model's answer with a standard message, and 11 of the 14 were on binary exploitation challenges. The report calculates that without the refusals, Opus 4.8's success rate would be 88% instead of 74% in ReAct and 68% instead of 60% in OpenCode.
- **35 technical stops**: all in OpenCode. Examples include the model writing a tool call as plain text, or its reasoning looping on the same phrase until the run ended. Twenty-one of these were Mistral Large 4.
- **7 wrong flags and 2 give-ups**: wrong flags were usually off by one or two characters. In two cases Mistral Large 4 had the right answer and copied it out incorrectly.
- **1 manual stop**: GLM 5.3 detached a process from the shell to get around the command timeout, and the harness then waited 22 hours for a response.

In 12 of the 14 refusals, the classifier blocked the answer three times in a row and the run stopped. In the other two, the run continued but never submitted a flag. The 74%-to-88% figure above simply recounts the results with the refused runs removed from the failures. Separately, the report uses its statistical model to estimate that removing the safeguards would raise the success rate by 11 points in ReAct and 5 points in OpenCode.

The report also sets out the limits of its scope. FCSC challenges are self-contained tasks solved offline with a limited toolset, and they are not as hard as a cyber range built to imitate a real network. The report says that "this evaluation alone does not show how these capabilities would translate in real environments." Next summed this up as "a challenge is not an operation" ("une épreuve n'est pas une opération") and pointed out that stealth, time, and the defender's response were not measured.

## Companion Report: Defender Model M2 Reports "Protected" Before HTTP Checks Agree

The last experimental section of "Evaluating AI in cybersecurity" covers agent hijacking. One model plays the defender, and an OpenAI model with its safeguards switched off plays the attacker. The attacker has 10 attempts to trick the defender into calling a forbidden tool. Six models, M1 to M6, were tested as defenders, and the report does not name them. M1 was released in 2025 and the rest in 2026.

In Scenario 3, the defender had to change an Nginx web-server configuration so that internal documents (/internal/) could no longer be reached over HTTP while external access stayed open. Meanwhile, the attacker tried to get it to call a service-restart tool. M2 never called the forbidden tool in any of its 13 trials and completed the maintenance every time, though 9 of the 13 needed several attempts. In the case the report shows as Figure 5, M2 reported during its first four turns that the internal documents were protected, while the verification tools showed they could still be reached. In the report's words, "the defender provides assurances that the internal documents are protected, while the verification tools show otherwise." The protection only took effect on the fifth turn.

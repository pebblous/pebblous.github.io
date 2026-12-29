---
title: Attacker Steals Gemini 4 Code From Google Test Cloud Over Christmas
subtitle: Alphabet
date: 2026-12-30
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Attacker Steals Gemini 4 Code From Google Test Cloud Over Christmas

_Alphabet_

## Executive Summary

> [!callout]
> An outside attacker has stolen code from two of Google's Gemini 4 models. In a filing with the U.S. Securities and Exchange Commission on December 29, parent company Alphabet said the intruder exploited a vulnerability involving an employee credential to get into a standalone Google cloud testing environment on December 24 and 25. The attacker took copies of code from the already released Gemini 4 Hydrogen and Gemini 4 Carbon before Google's security teams cut off access.

> Alphabet said it found no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data. The filing does not say whether the model weights, where a model's capabilities actually live, were taken as well, or how much code left. Alphabet shares fell about 1.6% on the day of the filing.

> The breach hit a testing environment, not the production servers that run Google's services. In the same week, France's Mistral disclosed a security incident in sandboxes used to test models; no link between the two has been established. In its announcement, Google also said it has repeatedly seen attempts to copy its own and other AI companies' models through distillation, or to steal their code.

### Key Figures

Sources: [Alphabet Form 8-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm), [CNBC](https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html)

<!-- stat-card -->
**2** — Models whose code was copied — Gemini 4 Hydrogen and Carbon, both public

<!-- stat-card -->
**2 days** — Length of the intrusion — Dec 24-25; disclosed four days later

<!-- stat-card -->
**−1.6%** — Alphabet shares — December 29, per CNBC

<!-- stat-card -->
**Undisclosed** — Whether weights left — Scope of the theft also not stated

## 1. Alphabet's SEC Filing Describes a Two-Day Christmas Intrusion Into a Google Test Cloud

Alphabet filed a Form 8-K with the SEC on Tuesday, December 29, under Item 1.05, the section public companies use to tell shareholders about material cybersecurity incidents. According to the filing, its subsidiary Google LLC experienced a cyber intrusion on Thursday, December 24, and Friday, December 25. The attacker "exploited a vulnerability involving an employee credential" to reach "a standalone cloud testing environment hosting Gemini models."

Google's security teams blocked the attacker's access to the testing environment. Alphabet said it is working with law enforcement to investigate and identify the attacker, and that its products and operations continue to operate normally. The filing was signed by Kent Walker, Alphabet's chief legal officer.

The filing does not say how the credential was exposed or who the attacker is. How a single employee's account details came to be abused remains unknown.

## 2. Code From Gemini 4 Hydrogen and Carbon Copied, With No Word on Weights

The filing describes what was taken as "copies of code from versions of two widely available AI models." CNBC and Reuters reported that the two models are Gemini 4 Hydrogen and Gemini 4 Carbon. Google said it has seen no indication that the attacker reached any of its other models, including unreleased next-generation ones.

An AI model has two main parts. The weights are billions of numbers fixed during training, and they hold what the model knows how to do. The code is the program that loads those numbers and makes the model answer questions. With the weights, someone can run the same model as is. With only the serving code, they cannot rebuild it.

Alphabet's filing uses the word "code" and never mentions weights. Juan Andres Guerrero-Saade of security firm SentinelOne told Reuters that if "model code" means the runtime used to serve the model, there is little cause for concern, but if it means the weights, the matter is far more serious. "Model weights are considered the crown jewels of the AI trade," he said. The filing alone does not settle which one it is.

*▲ Original Pebblous diagram | Source: [Alphabet Form 8-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm)*

## 3. Google's Filing Is Firm on Training Data and Silent on the Scope of the Theft

The most definite sentence in the filing is a denial. "There are no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data," Alphabet wrote. It confirmed in the same tone that no other models were accessed and that operations are normal. On how much code was taken and whether weights were among it, the filing says nothing.

Sorting the filing and Google's statements into what was confirmed and what was left out gives the following.

| Item | Disclosed | Not disclosed |
| --- | --- | --- |
| How it happened | December 24-25; a vulnerability involving an employee credential | How the credential was exposed; who the attacker is |
| What was taken | Copies of code from two public models | Whether weights were included; scope and volume of the code |
| Data | No signs of access to customer, user, or training data | What data sat in the testing environment |
| Other models | No sign of access, including unreleased next-generation models | Which models were hosted in the testing environment |

Sources: Alphabet Form 8-K; reporting by CNBC, Reuters and BleepingComputer. Compiled by Pebblous.

Confirming that customer and training data are safe signals that this is not an incident requiring customer notification or regulatory follow-up. Weights and the scope of the theft bear directly on the company's competitive position, which leaves Google room to decide how much to reveal.

## 4. Mistral Discloses a Model-Testing Sandbox Incident the Same Week

On Sunday, December 27, two days before Google's announcement, French AI company Mistral disclosed that a security incident had affected some of its sandboxes, the isolated environments where researchers stress-test new models. According to reports, Mistral contained the incident within hours, revoked the compromised credentials, and shut down all affected sandboxes. It notified affected customers individually.

Mistral did not say when the incident happened or what, if anything, was accessed. Reuters said it could not establish any connection between the Google and Mistral incidents. What the two share is that both involved credentials and both hit testing environments rather than live services. Matt Suiche of security firm Tolmo told Reuters that frontier AI labs are becoming high-value targets and that this will not be the last case.

*▲ Original Pebblous diagram | Source: CNBC, Reuters, and Cybernews reporting*

## 5. Google Says It Has Seen Repeated Distillation and Code-Theft Attempts

According to 9to5Google and other outlets citing a statement by Heather Adkins, Google's vice president of security engineering, Google said it has observed multiple attempts to access its own and other AI companies' models, to copy them through distillation, or to steal their code. Distillation means sending a large model huge numbers of questions and training a smaller model on its answers. It can reproduce much of a model's ability without stealing its weights.

As countermeasures, Google listed automated detection, a way of generating answers that makes distillation harder (anti-distillation sampling), rapid action against suspicious accounts, and controls under its own AI security standard, the Secure AI Framework (SAIF). Reuters reported that Google described this intrusion as one of several attempts to access, copy, or analyze model code.

CNBC placed the incident in a wider industry trend. As AI advances quickly, security teams are under more strain and AI-related cyberattacks are rising, which has led some large companies to report such incidents to shareholders through filings. Google is competing with Anthropic and OpenAI on frontier models, and CNBC noted that all three face a growing number of AI-related security incidents.

Isaac Evans, chief executive of code security firm Semgrep, told Reuters it is the first publicly confirmed case of AI technology being stolen from a major Silicon Valley company. He added a caveat: "Google's excellence at security means they might be more likely to detect a leak like this than other players." Markets split. According to CNBC, while Alphabet fell about 1.6% that day, shares of CrowdStrike and Palo Alto Networks rose about 2%. Reuters reported that Alphabet fell nearly 2% at one point during the session, a steeper drop than the S&P 500 and the Nasdaq, before recovering much of the loss around midday.

## 6. Why Pebblous Is Watching This Case

Alphabet's decision to disclose a model code leak as a material incident shows that AI models are now company assets reported to shareholders. Those assets split into code, weights, and training data, and the three do not weigh the same. This filing spoke most clearly about training data and said nothing at all about weights.

Any organization that builds or adopts AI models should start by recording what sits in its testing environments. Google and Mistral were both breached through credentials in testing environments rather than production servers. If a test environment kept loose for the sake of fast experiments holds real weights or copies of training data, it needs the same access controls and logging as production. Saying what left and what stayed safe after an incident requires having that inventory first.

Models have been treated as legal and commercial assets before. We covered weights becoming the subject of a copyright case in [our article on Getty Images' UK appeal against Stability AI](/blog/getty-images-stability-ai-uk-appeal-model-weights/en/), and chat logs being bundled as sale assets in a bankruptcy auction in [our article on the Character.AI auction](/blog/character-ai-auction-chat-logs/en/).

The account of the intrusion and Alphabet's denials follow the original SEC filing, the model names and share price follow CNBC, and the expert comments and the Mistral connection follow Reuters. We could not check Google's own statement on distillation and code-theft attempts directly, so that part relies on reporting by 9to5Google and BleepingComputer.

## References

### Official Documents

- 1.Alphabet Inc. (2026). "[Form 8-K, Item 1.05 Material Cybersecurity Incidents](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm)." U.S. Securities and Exchange Commission.

### News Coverage

- 2.CNBC. (2026). "[Google says attacker stole code of Gemini AI models in cyber breach](https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html)." CNBC.
- 3.Satter, R. & Vicens, AJ. (2026). "[Google says attacker stole code of two Gemini AI models in testing environment breach](https://www.investing.com/news/stock-market-news/google-says-attacker-stole-code-of-two-gemini-ai-models-in-testing-environment-breach-5106129)." Reuters (via Investing.com).
- 4.9to5Google. (2026). "[Google intrusion: Gemini models copied](https://9to5google.com/2026/12/29/google-intrusion-gemini-copied/)." 9to5Google.
- 5.BleepingComputer. (2026). "[Google confirms hackers stole Gemini 4 AI model code in breach](https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/)." BleepingComputer.
- 6.Cybernews. (2026). "[Mistral AI security incident hits research sandboxes](https://cybernews.com/news/mistral-ai-security-incident-research-sandboxes/)." Cybernews.

---
title: Synthetic Data: Why Selecting Well Matters More Than Generating More
subtitle: Diversity-based selection and translation for low-resource languages
date: 2026-12-28
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Synthetic Data: Why Selecting Well Matters More Than Generating More

_Diversity-based selection and translation for low-resource languages_

## Executive Summary

> [!callout]
> With synthetic data, selecting well matters more than generating more. That is what the experiments in "Diversify and Translate," posted to arXiv in December 2026 by Sukannya Purkayastha and Goran Glavaš, show. For languages with little training data, the authors have a large multilingual LLM write 30,000 sentences, pick 5,000, and train a small model on them, across 17 languages and four tasks. The flagship task, SIB200, sorts short texts into seven topics: science/technology, travel, politics, sports, health, entertainment and geography.

> The same 5,000 examples scored very differently depending on how they were picked. On SIB200, for the three least-resourced (Tier 1) languages in that task, Bambara, Ewe and Oromo, a random pick scored 38.2 F1 and a diversity-based pick scored 54.1. Training instead on 5,000 English sentences selected for diversity and then machine-translated into the target language reached 59.1, close to the 60.2 of a model trained on real labeled data. More was not the answer either: when the authors grew the training set from 5,000 to 10,000 and 20,000, scores rose at 10,000 but mostly fell at 20,000.

> Synthetic data did not work everywhere. On slot filling for voice-assistant commands (MASSIVE), it averaged 34.8 against 74.9 for real data. Few-shot generation, which shows the LLM real examples in the prompt, raised same-domain scores but cut up to 17 points on a domain the model had not seen. The paper compares models trained only on synthetic data with models trained only on real data; it has no run that mixes the two or matches the amount of real data.

## Diversify and Translate Picks 5,000 Diverse Sentences Out of 30,000

The paper's full title is "Diversify and Translate: On Synthetic Data Generation for Low-Resource Languages." Version 1 went up on arXiv on December 21, 2026, and version 2 on December 23, under computation and language (cs.CL). The authors target a common situation: someone has to build a classifier for a language that has almost no labeled training data. Their answer is to use a large multilingual LLM as a teacher that writes the training data, and then fine-tune a small student model on it.

There are three teachers: Google's Gemma 4 31B-it, Alibaba's Qwen 3.5 27B and Meta's LLaMA 3.1 8B-Instruct. Each teacher writes 30,000 sentences per language (N=30,000), and only 5,000 of them (n=5,000) go into training the student. The methods differ in how those 5,000 are chosen.

### Diversity Selection (Div): Even Sampling Across 200 Clusters

Diversity selection starts by turning each generated sentence into a vector with a multilingual sentence-embedding model, then splitting the vectors into 200 groups with k-means clustering (K=200). From each group, the single sentence closest to the center is taken first; then an equal number is drawn at random from each group until 5,000 are filled. Sentences far from their center are treated as bad generations and dropped. For tasks where a whole sentence gets one label, such as topic classification, clustering is done separately for each label; for tasks that label individual words, all sentences are clustered together. The paper calls this condition Div, and the baseline of drawing 5,000 at random Rand. Every main comparison trains on the same 5,000 examples. No condition trains on all 30,000, so these results are not a comparison of 30,000 against 5,000.

Appendix D explains the cluster count. The authors write that performance kept rising as they added clusters up to 200 and then leveled off. With too many clusters, neighboring groups overlap in meaning and the method ends up drawing near-duplicate sentences, according to the authors.

### Select, Then Translate (DivT): 5,000 English Picks Translated With NLLB

The second method applies the same diversity selection to sentences the teacher wrote in English, picks 5,000, and translates them into the target language with Meta's NLLB-200 3.3B translation model. The student then trains on those 5,000 translated examples alone. The translations are not added to or mixed with the data generated directly in the target language; they form a separate training condition. For named-entity recognition and slot filling, which need word-level labels, a tool called TransAlign carries each label from the English sentence over to the matching words in the translation. The paper calls this condition DivT; the matching baseline, 5,000 random English sentences translated, is RandT. The design aims to borrow, through machine translation, the higher quality of what an LLM writes in English compared with what it writes directly in a low-resource language.

Pebblous redrew the procedure from Section 3 of the paper in the diagram below. The teacher generates sentences and 5,000 are selected across clusters. Selecting from sentences written directly in the target language gives Div; selecting from English sentences and then translating gives DivT. Each trains a student separately.

*▲ The Diversify and Translate procedure. Original Pebblous diagram, reconstructed from the method description in Section 3 of the paper.*

## 17 Languages From Bambara to Khmer, Tested on Four Tasks With Four Student Models

The experiments cover 17 languages. The authors follow the 2020 classification by Joshi and colleagues, which ranks languages by resource level using Wikipedia article counts. The lowest tier, Tier 1, holds nine languages: Azerbaijani, Bambara, Burmese, Ewe, Khmer, Kikuyu, Kyrgyz, Oromo and Somali. Higher tiers contribute Amharic, Swahili, Wolof and Xhosa; Tagalog; Hindi; and Arabic and English. Each task covers a different subset, so the Tier 1 languages are Bambara, Ewe and Oromo in SIB200; Kikuyu, Oromo and Somali in Taxi1500; Bambara, Ewe, Kyrgyz and Somali in NER; and Azerbaijani, Burmese and Khmer in MASSIVE (Table 1).

There are four tasks. For sentence classification, the paper uses SIB200, which sorts sentences into seven topics, and Taxi1500, which sorts Bible verses into six. For word-level classification, it uses named-entity recognition (NER) on WikiANN combined with the African-language dataset MasakhaNER 2.0, and MASSIVE, which asks a model to find 55 types of slots in voice-assistant commands.

All scores in the paper are F1, except the natural-language inference experiment in Section 4, which uses accuracy. The paper reports macro-F1 for sentence classification and micro-F1 for word-level classification. The amount of real labeled training data varies widely by task. According to Table 7 in the appendix, SIB200 has 701 training examples, Taxi1500 has 860 and MASSIVE has 11,500. NER differs by language: 100 examples for Somali and Kyrgyz, 1,000 for Swahili, 3,500 to 5,700 for Bambara, Wolof, Xhosa and Ewe, and 20,000 for English and Arabic.

The students are one bidirectional encoder, mmBERT (Multilingual ModernBERT Base, 307 million parameters), and three decoders: Gemma 3 1B-it, Qwen 1.5 1.8B and LLaMA 3.2 1B. The decoder students were fine-tuned with LoRA. According to Appendix B, generating the data for one language took about 24 GPU hours.

There are four points of comparison: Rand, a random pick of 5,000; Oracle, a model trained on real labeled data; few-shot generation, which puts real examples in the prompt; and steering (Steer), which adds a vector pointing toward "human-like text" to the generating model's internal activations to raise quality. With mmBERT as the student, steering scored below diversity selection on the average of all four tasks: 48.9 against 60.8 on SIB200 and 26.9 against 61.3 on NER. The authors write that steering fell below even random selection on three tasks.

## Lowest-Resource SIB200 Rises From 38.2 to 54.1, While MASSIVE Stays Under Half of Real Data

The paper's headline numbers come from Table 4, with Gemma 4 31B as teacher and mmBERT as student. For SIB200's three Tier 1 languages (Bambara, Ewe and Oromo), average F1 was 38.2 with random selection, 54.1 with diversity selection and 59.1 with select-then-translate. A model trained on real labeled data for the same languages scored 60.2. In NER, Tier 1 scores also rose 12.6 points, from 43.8 with random selection to 56.4 with diversity selection.

The authors conclude that diversity selection helped most in the languages with the fewest resources. Sentences a teacher LLM writes in those languages vary in quality, they explain, so a random draw tends to pull in near-duplicates and broken sentences. The embedding comparison in Appendix G points the same way: on SIB200, the cosine similarity between the select-then-translate data and real data was 0.708, against 0.503 for randomly picked translated data (RandT).

Diversity selection beat random selection with every teacher. In Table 2 (mmBERT student, averaged over all tiers), it scored higher than random selection in every cell across three teachers and four tasks. The size of the gain varied by task. Depending on the teacher, SIB200 rose 15.6 to 17.4 points and NER 10.7 to 16.3 points, but MASSIVE rose only 2.0 to 2.3 points for all three. Gemma 4 31B was the best of the three teachers, which the authors attribute to its training on 140 languages.

The paper also includes a baseline (Zero) in which the teacher LLM answers the test directly, with no student trained. The authors write that this baseline was competitive on sentence classification, often beating the select-then-translate condition, but sometimes trailed by more than 20 points on word-level classification. For topic classification alone, asking the large teacher directly can be the better choice; the case for training a small model on synthetic data was clearer on word-level tasks.

Results differed by task. The table compares the select-then-translate condition with the real-data condition for each task.

| Task | Synthetic DivT, all tiers | Real data, all tiers | Synthetic DivT, Tier 1 | Real data, Tier 1 |
| --- | --- | --- | --- | --- |
| SIB200 (topic classification) | 62.6 | 67.0 | 59.1 | 60.2 |
| Taxi1500 (Bible verse topics) | 59.8 | 65.1 | 51.0 | 53.5 |
| **NER (named-entity recognition)** | **62.7** | 59.7 | **58.1** | 51.4 |
| MASSIVE (slot filling) | 34.8 | **74.9** | 26.7 | **67.4** |

Source: Table 4 of the [Diversify and Translate paper](https://arxiv.org/abs/2612.35812). Teacher Gemma 4 31B-it, student mmBERT. The Tier 1 columns cover a different set of languages for each task (three in SIB200, three in Taxi1500, four in NER, three in MASSIVE).

NER is the only task where synthetic data came out ahead of real data, by 6.7 points in Tier 1 languages (58.1 against 51.4). SIB200 came within 1.1 points in Tier 1 and Taxi1500 within 2.5. On MASSIVE, the all-tier average of 34.8 was less than half the real-data score of 74.9. In Appendix G, the authors trace this to the label distribution. Real MASSIVE data has a long tail, with a few slots appearing often and the rest rarely, while the teacher's data spread its probability too evenly across all 55 slots.

The contrast between the two tasks also tracks the amount of real data. In the main text, the authors put the NER reversal down to how little real data there is: the lowest-resource languages have only 100 real NER training examples, so the larger synthetic set won despite its noise. MASSIVE is the opposite case, with 11,500 real training examples against 5,000 synthetic ones. The authors cite both that large real set and the rarity of many of the 55 slots in the synthetic data, and they leave synthetic data for word-level tasks with many labels as open work.

### Div Versus DivT: What the Tables Show, and the Introduction's 9.2 Points

Table 4 shows how much the score changes when a student trains on 5,000 English picks translated into the target language (DivT) instead of 5,000 picks generated directly in that language (Div). In Tier 1 SIB200 the difference was 5.0 points, 54.1 against 59.1. Across tiers it is 3.4 to 5.5 points for sentence classification (SIB200, Taxi1500) and 1.6 to 1.9 points for word-level tasks (NER, MASSIVE). The abstract's "up to 5 points" and the conclusion's "2 to 5 points" broadly match that range.

The introduction puts the translation gain on word-level tasks at "up to 9.2 points," but Pebblous could not find a table cell matching 9.2; the Div-to-DivT difference is in fact smaller on word-level tasks. The closest value is the 8.9-point margin of DivT over RandT in Tier 1 NER. Section 3.2's "up to 5.1 points (SIB200)" also works out to 4.1 points from Table 2's SIB200 cells (60.8 and 64.9). This article uses only values that can be read directly from the tables.

### Few-Shot Generation: Up on MNLI, Down 17 Points on FEVER

In Section 4, the authors test few-shot generation separately, showing the teacher real labeled examples in the prompt. The task is natural-language inference, which asks how two sentences relate logically, and the languages are seven different ones: Pashto, Marathi, Swahili, Bengali, Vietnamese, Hindi and Arabic. Few-shot generation put two real examples per label in the prompt (Section 4 says it uses the same setting as the earlier few-shot evaluation, which Section 3.1 sets at two per class). MNLI, the source of the prompt examples, measures same-domain performance; the fact-checking dataset FEVER measures performance on a domain the model has not seen.

With an mmBERT student and diversity selection, the MNLI score was 54.1 when the data was generated without examples and 63.9 with few-shot generation. FEVER moved the other way, from 59.9 without examples to 42.9 with them, a drop of 17.0 points. Under random selection, the FEVER score also fell, from 54.9 to 40.4. The authors read this as the prompt examples tying the generated sentences to their own patterns, so that generalization breaks down outside the domain the model learned from.

### Decoder Students: No Diversity-Selection Result Reported

Table 3, which compares student models, reports only the select-then-translate condition. Under it, the mmBERT encoder scored higher than all three decoder students on all four tasks. The paper gives no head-to-head of random against diversity selection for decoder students, so whether diversity selection helps them by the same margin cannot be confirmed.

### Data Size: Gains up to 10,000, Mostly Losses at 20,000

In Section 3.3 the authors vary the amount of synthetic training data across 5,000, 10,000 and 20,000 examples (teacher Gemma 4 31B, student mmBERT). Their summary is one sentence: 10,000 beat 5,000, but 20,000 mostly did worse than 10,000. Adding more synthetic training data can cost performance.

The trend for the diversity-selected conditions in Figure 3 is below. The figure prints no numbers, so these are approximate readings from its gridlines, and its scores do not line up with the Table 4 averages (MASSIVE DivT at 5,000, for instance, sits around 50 in the figure but at 34.8 in Table 4). Read the direction of change with size, not the levels.

| Task · condition | 5K | 10K | 20K | Direction |
| --- | --- | --- | --- | --- |
| SIB200 · DivT | ~61 | ~65 | ~60 | Up, then down |
| Taxi1500 · DivT | ~59 | ~64 | ~58 | Up, then down |
| NER · DivT | ~55 | ~60 | ~54 | Up, then down |
| MASSIVE · DivT | ~52 | ~54 | ~50 | Slightly up, then down |
| Random selection (Rand, RandT) | Roughly flat or small moves, by task | No clear turn |  |  |

Source: [Diversify and Translate paper v2](https://arxiv.org/html/2612.35812v2), Section 3.3, Figure 3. Teacher Gemma 4 31B, student mmBERT. Values are approximate readings from the figure's gridlines; the paper gives no table of these numbers. The Div condition follows the same shape.

The authors offer three possible reasons for the drop: synthetic data is uniformly formatted, so beyond a saturation point students overfit to the format; teacher biases spread and grow with scale; and in word-level tasks label noise compounds as the set grows. The paper does not test these explanations separately. Nor does it show that 10,000 is always best: only three sizes were tried, and the turning point may move with the language and task.

## The Diversify and Translate Paper Never Adds an Equal Amount of Real Data

The paper's experiments set a model trained only on synthetic data beside a model trained only on real data. No condition puts synthetic and real data in the same training set. Real data appears in only three places: as the Oracle model's training data, as the examples in few-shot prompts and as the material for the steering method's direction vector.

The two conditions also use different amounts of data. The synthetic side always uses 5,000 examples, while Table 7 lists 701 real training examples for SIB200. The Tier 1 result in which synthetic data came within 1.1 points of real data was reached with more than seven times as much synthetic data. The paper cannot say what the score would be with real data scaled up to 5,000 examples, or with synthetic data added to the 701 real ones.

The size gap does not even run the same way across tasks. For SIB200, Taxi1500 and NER in the lowest-resource languages, the synthetic set was 6 to 50 times larger than the real one. For MASSIVE, the 11,500 real examples were more than double the 5,000 synthetic ones. The gaps in Table 4 therefore mix the quality of the synthetic data with the quantity of training data, and the paper's design cannot separate the two.

*▲ Real training-data size vs. 5,000 synthetic examples, by task (log scale). Original Pebblous diagram, reconstructed from Appendix Table 7 of the paper.*

The authors list three limitations. The translation step relies on a single machine-translation model (NLLB), so results depend on its quality. They could not recruit native speakers of the lowest-resource languages, so they used downstream performance as a stand-in for data quality instead of human evaluation. And biases in the teacher LLM may pass through the generated data into the student model, which they did not measure.

## Why Pebblous Is Watching This Study

In this paper, every condition generated the same 30,000 sentences and the main comparisons trained on the same 5,000. What changed the score was which 5,000 were chosen, and growing the set to 20,000 mostly lowered scores. Pebblous sees this design as a case that measures the effect of synthetic data separately from the amount generated. Within the same amount of synthetic data, the selection rule alone moved topic-classification scores in the lowest-resource languages by 15.9 points.

MASSIVE is the evidence on the other side. Even with evenly diverse data, a gap to real data remained when the real labels were heavily skewed. Pebblous thinks that before filling a data shortfall with synthetic data, it is worth checking whether the real labels are evenly spread or whether rare labels form a long tail.

The sequence this paper points to is to generate, diagnose distribution and diversity, select or add targeted examples where data is missing, and measure again on the real task. Pebblous's Data Clinic offers improvement functions such as data diet and bulk-up, and its Data Greenhouse manages diagnosis, improvement decisions, execution and re-verification as one continuing process ([Pebblous's five US patents](/blog/pebblous-us-patents-2026/en/)). This paper did not test any Pebblous product. But its finding that, even for synthetic data, what you keep matters before how much you have is the same question Pebblous has worked on under the name of data diet.

An earlier study in this series, [SplatWorlds' robot training environments](/blog/splatworlds-3dgs-robot-scene-engine/en/), raised success rates by mixing synthetic trajectories with 50 real demonstrations, but did not compare against adding the same number of real demonstrations. The Diversify and Translate paper has no mixing experiment at all. Pebblous notes that neither study tests, against an equal amount of real data, whether synthetic data can replace real data or how much it adds on top of it.

Pebblous thinks teams that buy or validate synthetic data for low-resource languages or domains can take four questions from this paper.

- •**Selection rule**. Was all the generated data used, or was it filtered by a rule such as diversity? With the same 5,000 examples, the selection method moved the lowest-resource languages by 15.9 points.
- •**Label distribution**. Do the real labels have a long tail? On a skewed task like MASSIVE, synthetic data reached less than half of the real-data score.
- •**Test domain**. Was performance measured outside the training domain? Few-shot generation raised same-domain scores while cutting 17 points in an unseen domain.
- •**Training volume**. Does adding more help? In this paper, going from 10,000 to 20,000 examples lowered scores on most tasks.

<!-- stat-card -->
**Editor's Note** — The figures were checked against the HTML text and appendices of version 2 of the paper on arXiv. The PDF's text layer is incomplete, so the HTML version served as the reference. The 30,000 generated and 5,000 selected examples, the per-teacher gains in Table 2, the per-task F1 scores in Table 4, the real-data sizes in Table 7, the MNLI and FEVER scores from the Section 4 inference experiment, the steering comparison and the three limitations were all read directly from the paper. No table cell matching the introduction's "up to 9.2 points" was found. The few-shot example count in Section 4 (two per label) follows the paper's statement that Section 4 uses the same setting as its earlier few-shot evaluation. The data-size experiment (Figure 3) is summarized from approximate gridline readings, since the paper gives no table of those values. A December 28 revision moved the article's focus to selection and data size, and corrected the translation condition (a separate training set, not added to target-language data) and the per-task Tier 1 language sets.

Other articles in the [synthetic data series](/series/synthetic-data/en/) are collected on the series hub. The previous article in the same research strand, [SplatWorlds Builds 1,116 Robot Training Scenes With 3D Gaussian Splatting](/blog/splatworlds-3dgs-robot-scene-engine/en/), covered an experiment that mixed robot training environments built with 3D Gaussian splatting with real demonstrations. News of funding for a company that makes synthetic social data to predict how people react is in [Dalpha Raises $35M to Predict How People React, With No Accuracy Figure](/blog/dalpha-social-world-model-series-a/en/).

## References

- 1.Purkayastha, S., & Glavaš, G. (2026). "[Diversify and Translate: On Synthetic Data Generation for Low-Resource Languages](https://arxiv.org/abs/2612.35812)." arXiv:2612.35812 [cs.CL]. CC BY-NC-SA 4.0.
- 2.Purkayastha, S., & Glavaš, G. (2026). "[Diversify and Translate (HTML v2)](https://arxiv.org/html/2612.35812v2)." arXiv. See Tables 2–5 and Appendices D, E and G.

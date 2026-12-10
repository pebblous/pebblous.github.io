---
title: [Weekly Data Insight] Anthropic Links AI Misbehavior to Pretraining Data Quality, and Filtering Only Partly Helps (Week 50) (2026 Week 50)
subtitle: Anthropic
date: 2026-12-11
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] Anthropic Links AI Misbehavior to Pretraining Data Quality, and Filtering Only Partly Helps (Week 50) (2026 Week 50)

_Anthropic_

## Executive Summary

> [!callout]
> Seventeen Anthropic researchers reported on December 9 that some misaligned behavior in AI models comes from pretraining data. Among Anthropic's production base models, about 25% of responses from the strongest unfiltered models were flagged as misaligned, and about 16% from a recent strong model trained with improved data filtering. The researchers recommend filtering high-risk categories of data out of pretraining corpora, but call filtering a partial mitigation.

> Two audits of public data also came out. Genesis Molecular AI checked 1,238,917 public potency records against the original papers and patents and released GenesisPotency-2026 with 486,600 of them removed, and Columbia University researchers found that label errors inflated a diversity index for Kenyan biodiversity credits by 65%. This issue also covers a comparison of Jev-style decision models and LLM judges for data selection, EHLE, a test for hand labels in first-person video, the EDPB's draft web scraping guidelines, a paper on how distillation and selection pass on label errors, and the Korean National Assembly health committee's review of a digital healthcare bill.

## Anthropic Report: Even a Recent Model With Filtered Pretraining Data Gives Misaligned Responses About 16% of the Time

Seventeen researchers from Anthropic's Alignment Science team, including Jacob Goldman-Wetzler, published the report "[Pretraining Data Can Play a Large Role in Misalignment](https://alignment.anthropic.com/2026/pretraining-misalignment/)" on December 9. According to the report, models can learn some misaligned behaviors from their pretraining data, and standard post-training does not reliably remove them. The researchers named three kinds of behavior that pretraining data affects: unprompted harmful outputs (spontaneous misalignment), backdoors and false beliefs, and strategic reasoning about their own training.

The spontaneous misalignment evaluation sampled each of roughly 1,600 prompts four times and measured the share of responses flagged as misaligned. Across Anthropic's production base models, that share rose from under 1% in the weakest models to about 25% in the strongest unfiltered models. A recent strong model with improved data filtering still came in at about 16%. In research models pretrained from scratch, a broad filter that removed 3% of tokens cut the flag rate from 1–2% in unfiltered runs to 0.3–0.9%. A narrow filter removed 0.15% of tokens.

Post-training brought the rate down only partly. With response openings chosen to elicit the behavior, the average across three evaluations for the production models went from 12% to 9%. Malicious Commands is an evaluation of whether a model, when forced to finish a tool call, writes commands that exfiltrate credentials; the entire drop came from three models post-trained on tasks similar to it, and the average for the other ten models did not fall. The report also cites a result from Souly et al. (2025) that 250 poisoned documents in pretraining were enough to plant a backdoor at every model size tested. The researchers recommend filtering high-risk categories of data out of pretraining corpora, and state that filtering alone does not make the behavior go away.

The researchers built the evaluation prompts mostly from cases of spontaneous misalignment in an early version of Opus 5.5 and in Model 2, so the rates for those two models may be overstated relative to others. With filtering, the tendency for the behavior to grow with model scale was reduced but did not disappear.

## Genesis Releases GenesisPotency-2026, Removing 486,600 Public Potency Records

Genesis Molecular AI, a US AI drug discovery company, announced the potency prediction model Ruby on November 20 and released its training data, GenesisPotency-2026, on Hugging Face under CC BY-SA 4.0. According to the paper ([arXiv 2611.27015](https://arxiv.org/abs/2611.27015), v2 on November 30), the company checked potency records from the public databases ChEMBL and BindingDB against the text of the original papers and patents. Of the 1,238,917 records whose source could be read, 699,742 (56.5%) were kept as they were, 486,600 (39.3%) were removed, and 52,575 (4.2%) were flagged for correction.

Of the corrections, 31,585 reassigned the target because a measurement had been attached to the wrong protein. The [company's announcement](https://www.genesis.ml/news/introducing-ruby-state-of-the-art-potency-prediction-across-discovery-regimes) describes 885 measurements of FLAP inhibitors from a single patent that had been attributed to a different protein, flap endonuclease 1, in both databases. The company said that agreement between the two databases is hard to treat as independent confirmation, and that more often the same transcription error had been carried into both.

Of the 2,509,382 records in scope, about 1.27 million whose source documents could not be obtained were not audited. Because only up to 15 compounds per document were sampled for checking, the authors say errors may remain among the records that were kept. The final dataset size differs by source: 5.41 million rows on the Hugging Face card and 5.6 million rows on the company blog.

For details, see [GenesisPotency-2026 공개… 효능 기록 48만 건 제거](https://blog.pebblous.ai/blog/genesispotency-2026-drug-potency-data-audit/ko/) (in Korean).

## Columbia's ATLAS Label Audit Finds a Kenyan Biodiversity Credit Score Inflated by 65%

In the arXiv paper "[Not All Mislabels Are Equal: Efficient Task-Aware Auditing with Confidence Sequences](https://arxiv.org/abs/2610.33262)" (v2 on November 17), Columbia University's Fangyuan Lin, Noah Krever, Jakub Černý and Lily Xu recomputed a diversity score from the species labels on 33,403 camera trap records from Kenya. The Hill–Shannon diversity index was 8.16 with the labels submitted from the field and 4.94 with expert-verified labels. The authors describe this as a 65% inflation of the downstream score.

Biodiversity credits score the biodiversity observed on a piece of land and pay out according to that score. The authors note that a single label recording a cow as a lion creates a rare species that was never on the land and pushes the diversity score up. Their audit method, ATLAS, sends the label groups with the most uncertainty about the final score to experts first, and stops reviewing once a target precision is reached. To certify the error rate of the 33,403 labels within ±2 percentage points, prioritized sampling needed 603 reviews (median) and random sampling needed 814, about 26% fewer.

The Kenya analysis is a retrospective replay of past data, and the authors state that it does not independently verify any credit or payment. An appendix experiment shows that when the model predicting each label group's error risk is overconfident, prioritized sampling becomes slower than random sampling.

For details, see [ATLAS Label Audit Finds a Biodiversity Credit Score Inflated 65%](https://blog.pebblous.ai/blog/atlas-label-audit-biodiversity-credit/en/).

## Vanguard Researchers Find All 19 Jev-Style Models and LLM Judges Overrate the Data They Pick

Five researchers at the US asset manager The Vanguard Group, including Lovedeep Gondara, posted the paper "[Evaluating Jev-Style Decision Models Against LLM Judges for Data Selection](https://arxiv.org/abs/2612.01182)" to arXiv on December 1. They had 19 judges pick the top quarter of the public datasets HelpSteer2 and MultiPref, then compared the confidence each judge attached to its picks against the judgments of human raters. All 19 rated the quality of the data they picked higher than the human standard. Jev is a decision-only model from TypeSafe that does not generate text; it returns probabilities over multiple-choice answers or grades.

When judge scores were calibrated with Platt scaling on 100 items scored several times by humans, the mean selection calibration error fell below 0.05 for every judge. When the full calibration set was used, only 3 of 54 pairwise comparisons between judges remained statistically significant, all three on MultiPref. The authors report that TypeSafe's hosted Jev selected data at about one fifth the cost of the large LLM judge MiMo-V2.6-Flash.

The paper did not measure how performance changes when a model is retrained on the selected data, and the authors list this as a limitation. The architecture, training data and calibration procedure of the hosted Jev are not public.

For details, see [Jev and LLM Judges Tie at Data Selection, and All Overrate Their Picks](https://blog.pebblous.ai/blog/jev-llm-judge-data-selection-calibration/en/).

## Ropedia Releases EHLE, a Hand Labeling Test for First-Person Video; Seven Outside Tools Miss Up to 35.8% of the Wearer's Hands

A research team at Ropedia, a Singapore company working on first-person (egocentric) data, posted the technical report "[Ego Hands' Last Exam](https://arxiv.org/abs/2612.05796)" to arXiv on December 3 and released the test dataset EHLE. EHLE holds 3,600 five-second stereo clips sorted into 13 hard conditions, such as crossed hands, gloved hands and other people's hands entering the frame. The team tested 8 hand detector configurations and 9 automatic annotation pipelines that produce labels end to end on these clips.

The seven outside pipelines, excluding Ropedia's own products, missed 11.8–35.8% of the wearer's hands present in the ground-truth labels. Even after finding a hand, the tools made separate errors on whether it belonged to the camera wearer or someone nearby, and whether it was a left or right hand. The left/right error of the public tool EgoHand was 15.5% across whole clips with crossing hands, but 31.0% when only the 0.4-second stretches where the hands actually cross were measured.

The company that built the test also makes the top-ranked product. The ground-truth labels started from the output of Ropedia's stereo pipeline and were then corrected by people, and the paper notes that this shared starting point could affect the comparison. The dataset is licensed CC BY-NC 4.0, so it cannot be used for commercial training.

For details, see [EHLE Exam Finds Auto-Labeling Tools Still Miss Hands in First-Person Video](https://blog.pebblous.ai/blog/ehle-egocentric-hand-annotation-benchmark/en/).

## EDPB Draft Web Scraping Guidelines Recommend Random Sample Fact Checks Before Training; Final Version Not Yet Out

As of December 5, the European Data Protection Board (EDPB) had not issued a final version of its Guidelines 03/2026 on web scraping in the context of generative AI (version 1.0), which set out how the GDPR applies to scraping the web for generative AI training. The EDPB adopted the guidelines for public consultation at its July 7 plenary, and the consultation closed on October 30. The guidelines name legitimate interest under Article 6(1)(f) of the GDPR as the realistic legal basis for private companies scraping training data, and treat consent as practically unusable.

In paragraph 42, on the accuracy principle, the EDPB recommends scraping from reliable sources, recording when data was scraped, and, before training, fixing formats and fact-checking random samples. The guidelines state that the absence of a robots.txt file on a website cannot be read as consent under the GDPR. Deliberately scraping sensitive data such as health information or political views requires an exception under Article 9(2) in addition to a legal basis under Article 6.

The recommendations in paragraph 42 are worded as steps to take as far as possible, and the whole document is a non-binding draft. The GDPR Articles 5, 6 and 9 that the guidelines interpret have been in force since 2018.

For details, see [EDPB Web Scraping Guidelines Urge Data Checks Before AI Training](https://blog.pebblous.ai/blog/edpb-web-scraping-guidelines-generative-ai/en/).

## GSM8K and MATH Study: Distillation Imports a Teacher's Wrong Labels, Selection Entrenches the Student's Own

Liang Yue, Lekai Chen, Alvaro Velasquez, Eric A. Vance and Ashutosh Trivedi posted the paper "[Imitation Imports a Teacher's Mistakes; Selection Entrenches the Student's Own](https://arxiv.org/abs/2612.11691)" to arXiv on December 7. The researchers tracked what passes from one model to another during training, using the teacher model's mistakes as markers. They compared three routes: distillation, where the student learns the teacher's solutions directly; fine-tuning only on the student's own answers that match the teacher's; and reinforcement learning with the teacher's answer as the reward.

Distillation carried over wrong labels the student had never produced, and the effect was larger the more rarely the student produced that label. The two selection-based methods could not import new errors, but they hardened errors the student already shared with the teacher. Overall accuracy held steady or rose while this happened. The experiments used GSM8K, MATH and the coding task set KodCode; on GSM8K, the two small models used as teachers got 28.4% and 34.4% of the 7,473 training problems wrong.

The authors report that checking first the labels the student partly agrees with removes 79% of the additional wrong labels left in the training problems, while checking first the labels the student disagrees with removes only 21%. After 450 steps of reinforcement learning, the first checking order reduced error transfer on new problems by 5.0 points more than the second.

## Korean Assembly Health Committee Holds Off on Digital Healthcare Bill Amid Questions on Pseudonymized Medical Data and Opt-Out

The Health and Welfare Committee of Korea's National Assembly put off a vote at its December 7 plenary meeting on a bill to support digital healthcare and the safe use of health and medical information, the Korean medical newspaper [Uihak Sinmun (in Korean)](https://www.bosa.co.kr/news/articleView.html?idxno=3018297) reported. The bill is a committee alternative that merges and adjusts four bills from lawmakers Ahn Sang-hoon, Kwon Chil-seung, Jeon Jin-sook and Seo Young-seok, and it passed the bill review subcommittee on December 1. At the meeting, members objected that a new law handling sensitive health information had not gone through a legislative public hearing.

The bill provides a legal basis for collecting and linking pseudonymized personal health information for secondary use such as research and development, and requires review by an institution's health information review committee when data is pseudonymized. It also gives data subjects the right to request transfer of their own health information and bans its use for discriminatory purposes. According to [Money Today Broadcasting (in Korean)](https://news.mtn.co.kr/article/2026120914583152227), the bill does not spell out an opt-out that would let patients refuse the use of their medical information. Instead, the committee adopted a supplementary opinion asking a separate social deliberation body to discuss how to guarantee that right of refusal and report to the committee within one year.

The committee had planned to hold a legislative public hearing on December 10 and then seek a vote. In an early-morning article on the 10th, the pharmacy trade paper [KPA News (in Korean)](https://www.kpanews.co.kr/news/articleView.html?idxno=551080) reported that, because of the impeachment situation, it was unclear whether the hearing and plenary meeting would take place. Even if the committee passes the bill, it still needs review by the Legislation and Judiciary Committee and a vote in the full Assembly.

More stories from the data quality series are in the [Data Quality series](https://blog.pebblous.ai/series/data-quality/en/).

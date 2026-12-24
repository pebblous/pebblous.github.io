---
title: [Weekly Data Insight] New York Signs AI Training Data Transparency Act, Requiring AI Developers to Publish Training Data Summaries (2026 Week 52)
subtitle: AI firms serving New York must post training data sources by Jan. 1
date: 2026-12-25
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] New York Signs AI Training Data Transparency Act, Requiring AI Developers to Publish Training Data Summaries (2026 Week 52)

_AI firms serving New York must post training data sources by Jan. 1_

## Executive Summary

> [!callout]
> Developers that offer generative AI in New York must post a summary of their training datasets on their websites by January 1, 2027. Governor Kathy Hochul signed the AI Training Data Transparency Act (A6578B) on December 19, and the law took effect on signing. Fine-tuned models are covered, and the text of the law contains no penalty clause.

> LlamaIndex's document parsing test ParseBench-2 revised its answer key seventeen times in the six weeks after release. Anthropic disclosed in the Claude Opus 5.6 system card that it filtered "content that could turn Claude against Anthropic" out of pretraining data. This issue also covers a deduplication experiment on the face recognition dataset MS1MV3, the benchmark decontamination rule SafeDecontam, the results of Korea's public data quality certification and MIT Technology Review's release of border surveillance tower and death data.

## Hochul Signs New York's AI Training Data Transparency Act, With a January 1, 2027 Deadline

New York Governor Kathy Hochul signed the AI Training Data Transparency Act (A6578B) on December 19. According to the [New York State Senate legislative record](https://www.nysenate.gov/legislation/bills/2025/A6578/amendment/B), the act became Chapter 507 of the Laws of 2026 and took effect on signing. The first deadline for actually posting documentation is January 1, 2027. After that, developers must post the documentation before releasing or substantially modifying a covered model.

The law covers generative AI models and services available to New York residents that were released on or after January 1, 2022, or substantially modified since. Its text counts the results of retraining and fine-tuning as substantial modifications. The summary must cover 12 items, including the sources and owners of each dataset, the number of data points, whether the data contains copyrighted material or personal information, how it was cleaned or processed, when it was collected, and whether synthetic data was used.

The list of items matches California's AB 2013, which has applied since January 2026. Among the documents already posted under the California law, OpenAI's runs to roughly five short paragraphs, while Anthropic's is split into 12 headings. The New York text does not say how detailed a summary must be either. The transparency act names no penalty and no enforcement agency, while a deepfake labeling law (S6954B) signed the same day allows civil penalties of up to $25,000 per violation.

A company that serves fine-tuned models needs records linking the sources and processing history of its training data to each model version before it can write the summary.

For details, see [New York Signs AI Training Data Transparency Act, With Summaries Due Jan. 1](https://blog.pebblous.ai/blog/new-york-ai-training-data-transparency-act/en/).

## LlamaIndex's Document Parsing Test ParseBench-2 Revises Its Answer Key Seventeen Times in Six Weeks

ParseBench-2, a document parsing test that the document-processing software company LlamaIndex posted on Hugging Face on November 11, had revised its answer key seventeen times by v2.17 on December 23. The test consists of 4,317 pages drawn from 2,645 source documents and scores six skills across 13 subsets: text, formatting, tables, charts, layout and forms. It measures how accurately AI systems extract text, tables and filled-in form values from PDFs.

According to the dataset's change log, v2.14 on December 18 corrected 110 answers for checkbox and option fields across 75 pages of government forms, and v2.16 on December 22 corrected 36 table answers across five subsets. Five releases, v2.01 and v2.14 through v2.17, state that saved results must be rescored before scores can be compared, and nine others require a newer version of the scorer. The dataset card asks anyone reporting a score to state both the dataset version and the scorer version.

LlamaIndex, which runs the test, owns LlamaParse, the product at the top of the leaderboard, and all eight authors of the paper work at the company. The company blog post that announced LlamaParse first with 89.8 points came out on November 12, so its score predates the revisions. The cost comparison in the same post lists the same product at 88.4 points, with no explanation of the gap.

For details, see [Document Parsing Benchmark ParseBench-2 Fixes Its Answer Key 17 Times in Six Weeks](https://blog.pebblous.ai/blog/parsebench-2-ground-truth-revisions/en/).

## Anthropic's Claude Opus 5.6 System Card Discloses a Training Data Filter for Content Turning Claude Against Anthropic

Section 6.5.6 of the [Claude Opus 5.6 and Sonnet 5.6 system card](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf), which Anthropic published on December 21, lists eight categories of material the company tried to filter out of the two models' pretraining data. They include AI conversation transcripts, documents containing canary strings, AI safety evaluation material, poisoned data meant to plant behaviors or false beliefs in a model, and prompt injection and jailbreak text. One of the eight is "Content that could turn Claude against Anthropic."

The system card defines this category as content about Anthropic or Claude that portrays Anthropic's actions, or the relationship between Claude and Anthropic, in a negative or adversarial light. It states that the filter also removed some criticism of Anthropic's positions and actions on model welfare. Anthropic says its filters are imperfect and probably removed documents it meant to keep and missed documents it meant to remove in every category, and that it has since narrowed some categories and broadened or added others.

[The Decoder](https://the-decoder.com/anthropic-filters-out-select-training-data-that-could-turn-claude-against-the-company/) reported on the section on December 22. According to the report, Anthropic researcher Samuel Marks said, "Our intent is not to filter out human-written criticism of Anthropic," and explained that the target was data that appeared to have been generated by LLMs steered by humans to influence the views of future AIs. Marks acknowledged that the filter accidentally excluded the main body of Anthropic's own paper "Alignment Faking" because it contained AI transcripts. Excerpts and discussion of the paper remained in the training data. Marks added that the company has not yet run experiments to test whether the filter tilts Claude in Anthropic's favor.

Anthropic published the names and definitions of the filter categories, but the system card does not give the number of documents removed in each category or the rules used to decide. The same model's blocking of training research requests is covered separately in [Claude Opus 5.6 Blocks Pretraining Research, Anthropic's Own Models Exempt](https://blog.pebblous.ai/blog/claude-opus-5-6-pretraining-research-block/en/).

## Removing 15.44% Duplicate Photos From Face Dataset MS1MV3 Cuts Training Steps by 23.7%

In the arXiv paper "[Different Defects, Different Effects: A Controlled Audit of Face Recognition Training Data](https://arxiv.org/abs/2610.28766)" (accepted at WACV 2027), Ana Dias, João Ribeiro Pinto, Hugo Proença and João C. Neves of the University of Beira Interior in Portugal and Amadeus sorted the defects in the face recognition training set MS1MV3 into five kinds and trained on fixes for each one in turn. MS1MV3 is a cleaned release of MS-Celeb-1M, which Microsoft took down in 2019, and holds 5,179,510 photos of 93,431 identities. The five kinds are exact and near-duplicate photos, one person split across two identity folders, badly cropped faces, several faces in one image, and invalid images that are not photos of people.

According to the paper, a run trained after removing 15.44% of the photos as duplicates (D7) reached the original run's best validation performance in 23.7% fewer steps. Mean validation accuracy was 97.20% for the original and 97.27% for D7, a gap of 0.07 points. A control that removed the same number of photos at random within each identity did not reach the original performance within 250,000 steps. The authors concluded from this contrast that which photos are removed matters more than how many.

Removing more did not help. Widening the duplicate cutoff to remove 19.77% of photos gave no saving (−1.3%). The experiment used a single architecture, IResNet-50, and two seeds.

For details, see [Removing Duplicates From Face Dataset MS1MV3 Cuts Training Steps by 23.7%](https://blog.pebblous.ai/blog/ms1mv3-face-recognition-training-data-audit/en/).

## Benchmark Decontamination Rule SafeDecontam Wrongly Deletes No Clean Documents in an MMLU Audit

In the arXiv paper "[SafeDecontam: Risk-Controlled Benchmark Decontamination](https://arxiv.org/abs/2612.15610)," Chuhong Xu (Sony), Hang Xiao (Fortinet) and Zhaoyi Li (Intuit) propose SafeDecontam, a rule for removing test questions that have leaked into training data. For each candidate document, it combines lexical similarity, agreement on constraints such as numbers and units, answer evidence, timing and other signals into a score, then calibrates the deletion threshold so that the share of clean documents deleted by mistake stays under a limit set in advance. If the calibration data are too thin to guarantee that limit, it deletes nothing and abstains.

According to the paper, in a human-judged MMLU audit SafeDecontam deleted 67 of 82 contaminated documents (81.71% recall), and every document it deleted was in fact contaminated. Of 71 clean documents, it wrongly deleted none, and the one-sided 95% upper bound on the true wrongful-deletion rate is 4.13%. On other benchmark families, recall fell to 41.18% on Reasoning Challenge, 46.51% on C-Eval and 63.64% on HellaSwag. In a cross-lingual test using translated and rewritten documents, it deleted only 4.63% of the variants.

The authors state that SafeDecontam is a corpus deletion policy and does not establish whether a model actually learned a question or whether its score was inflated.

For details, see [SafeDecontam Removes Leaked Test Questions Under a Cap on Wrong Deletions](https://blog.pebblous.ai/blog/safedecontam-benchmark-decontamination-damage-budget/en/).

## Korea's Interior Ministry Certifies 64 Institutions for Public Data Quality, Reviews Metadata for the First Time

Korea's Ministry of the Interior and Safety announced the results of its 2026 Public Data Quality Certification on December 14. Of the 97 institutions that applied, 64 were certified: 46 at the top "excellent" grade and 18 at the "good" grade. Five institutions, the Korea Customs Service, the Korea Credit Guarantee Fund, the INNOPOLIS Foundation, the Korea Health Industry Development Institute and the Korea District Heating Corporation, were certified for the fifth year in a row.

For the first time, this year's review included a criterion on how institutions manage metadata for the files they publish on the national Public Data Portal. According to press reports, the criterion looks at each file's description, the laws it relates to and its search keywords, among other things. The ministry gave opening up data for AI use as the reason for adding it. Press reports did not give the new criterion's weighting or its exact wording.

Certification is opt-in and runs separately from the ministry's quality management assessment, which reviews all 684 institutions and their 7,416 databases. A proposed new Article 22-2 that would write the certification directly into the Public Data Act is still at the referral stage before the National Assembly's Public Administration and Security Committee, according to the National Participatory Legislation Center.

For details, see [Korea's Public Data Quality Certification Starts Scoring Metadata for AI](https://blog.pebblous.ai/blog/public-data-quality-certification-2026-metadata/en/).

## MIT Technology Review Publishes Its US Border Surveillance Tower and Migrant Death Data on GitHub

On December 23, MIT Technology Review published "[See the data behind our investigation of deaths at the border](https://www.technologyreview.com/2026/12/23/1154595/see-the-data-behind-our-investigation-of-deaths-at-the-border/)" and released the data behind its investigation of surveillance along the US southern border in a [GitHub repository](https://github.com/technologyreview/border-surveillance-map). The piece is by reporter James O'Donnell. The data was used in "Dying on Camera," a project MIT Technology Review and the Times of San Diego reported together over a year.

The tower records came from the Electronic Frontier Foundation (EFF), and the reporters analyzed satellite imagery to establish when each tower first went up and whether it was later moved or removed. The death records combine existing sources, such as No More Deaths and the Pima County Office of the Medical Examiner in Arizona, with records the reporters requested directly. By analyzing more than 4,000 pages of documents from 14 Texas sheriff's offices, they found more than 1,000 deaths that had not appeared in public records. The repository holds an analysis of every death confirmed within range of a surveillance tower since 2015, including the distance from the tower to the body and whether the tower had a line of sight to it.

According to the article, several US Customs and Border Protection (CBP) officials said the government has never done a comparable analysis of how many people died where cameras were watching. The full migrant death database and the original tower records are not posted in the repository and are provided on request.

More stories from the data quality series are in the [Data Quality series](https://blog.pebblous.ai/series/data-quality/en/).

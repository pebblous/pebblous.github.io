---
title: [Weekly Data Insight] Synthetic Data Firm MOSTLY AI Shuts Down as Syntho Buys Its Brand (2026 Week 51)
subtitle: MOSTLY AI raised about $31M and closed; Syntho bought its brand
date: 2026-12-18
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] Synthetic Data Firm MOSTLY AI Shuts Down as Syntho Buys Its Brand (2026 Week 51)

_MOSTLY AI raised about $31M and closed; Syntho bought its brand_

## Executive Summary

> [!callout]
> MOSTLY AI, an Austrian company that made synthetic tabular data, stopped operating in March 2026, and the Dutch startup Syntho acquired its trademark and product assets in June. MOSTLY AI was founded in Vienna in 2017 and raised about $31 million. Neither company's announcement gives the purchase price, says whether existing customer contracts carry over, or explains plans for supporting the open-source SDK. After SAS bought Hazy's assets in 2024 and NVIDIA was reported to have bought Gretel in 2025, this is the third time a dedicated synthetic data company has been absorbed by another firm.

> NVIDIA released about 18.89 million synthetic charts, tables and multilingual document pages used to train its document parsing model Nemotron 3.5 Parse. Nature Methods published TomoSegNet, a cell membrane segmentation model trained only on synthetic data. On the research side, StruggleTab tested synthesis models on messy real tables, Judge Before You Train used a VLM to keep only generated images with correct labels, and a hardness study found that synthetic images skew toward what classifiers find difficult. Results from the NeurIPS 2026 robotics competition RoboSynChallenge and a six-month update from the EU synthetic data project SYNTACTIC also came out.

> All of NVIDIA's figures were measured on its own evaluation sets, and no experiment adding or removing the synthetic data has been published. None of this week's three research papers included a comparison that adds the same amount of real data.

## Vienna Synthetic Data Firm MOSTLY AI Shuts Down; Dutch Company Syntho Buys Its Trademark and Products

The Austrian outlet Trending Topics reported on March 4, 2026, that MOSTLY AI chief executive Tobias Hann had decided to cease operations. Hann said in German that the company had made the decision after almost nine years of building, and he cited a changed macroeconomic environment and the fading global interest in data protection as reasons. Founded in Vienna in 2017, MOSTLY AI sold software that learns from a customer's real tables and produces synthetic data containing no real individuals. Citing Crunchbase, Trending Topics put its total funding at about $31 million, the largest round being a $25 million Series B in 2022. In early 2025 the company released its core generation technology as an open-source SDK under the Apache-2.0 license.

Amsterdam-based Syntho said in a June 9 press release that it had acquired the MOSTLY AI trademark and related assets and would continue the brand as "MOSTLY AI, powered by Syntho." Syntho was founded in 2020, and several investment databases put its total funding at about $1.2 million to $1.3 million, less than one twenty-fifth of MOSTLY AI's. Syntho sells three methods on one platform: AI generation, masking that swaps out sensitive values, and rule-based generation.

Syntho's press release does not give a price. The announcements also do not say whether Syntho takes over existing MOSTLY AI customer contracts or who will maintain the open-source SDK released in early 2025. Companies that used MOSTLY AI products need to confirm contract transfer and support scope with Syntho directly.

For details, see [Synthetic Data Maker MOSTLY AI Closes, and Syntho Buys the Brand](https://blog.pebblous.ai/blog/mostly-ai-shutdown-syntho-acquisition/en/).

## NVIDIA Releases About 18.89 Million Synthetic Charts, Tables and Pages Used to Train Nemotron 3.5 Parse

On November 26, NVIDIA's Ryan Chesler, Marek Wawrzos and Steve Han published the training data and fine-tuning method for the document parsing model Nemotron 3.5 Parse in a Hugging Face blog post. The release covers 9.98 million charts, 1 million tables and about 7.91 million multilingual document pages, about 18.89 million items in total. The fine-tuning recipe and scoring code went into the NVIDIA-NeMo/Nemotron repository on GitHub. Nemotron 3.5 Parse is a model with about 631 million parameters that turns document page images into structured data, including reading order and the positions of titles, paragraphs, tables and charts.

The chart and table data was built starting from the answers. Values and labels were fixed first, charts and tables were drawn from them, and the model was asked to recover the original values from the image. NVIDIA reported that adding GRPO reinforcement learning after supervised fine-tuning raised the overall score on its development evaluation from 66.24 to 71.38, and cut the number of pages where the model looped on repeated text without finishing from 126 to 29.

All of these figures come from NVIDIA's own evaluation sets, and there is no outside reproduction yet. The rise from 66.24 to 71.38 is the effect of adding the reinforcement learning stage; no experiment adding or removing the synthetic data has been published. The release list does not separately include the generator code that produced the charts and tables.

For details, see [NVIDIA Opens the Synthetic Chart and Table Data Behind Nemotron 3.5 Parse](https://blog.pebblous.ai/blog/nemotron-3-5-parse-synthetic-chart-table-data/en/).

## Thermo Fisher and University of Murcia's TomoSegNet, a Cryo-ET Membrane Segmentation Model Trained Only on Synthetic Data, Appears in Nature Methods

Researchers from Thermo Fisher Scientific (Bordeaux, France), the University of Murcia in Spain and the Zuse Institute Berlin in Germany published the cell membrane segmentation model TomoSegNet as an open-access paper in [Nature Methods](https://www.nature.com/articles/s41592-026-03409-y) on December 17. Cryo-electron tomography (cryo-ET) images frozen cells from many angles to build 3D tomograms. TomoSegNet finds cell membranes in these tomograms, and it was trained only on synthetic data, with no experimental data. The researchers generated the training tomograms by adding a biophysical membrane model to the existing simulator PolNet.

According to the [bioRxiv preprint](https://www.biorxiv.org/content/10.64898/2026.01.15.699326v1.full) released in January, the researchers revised the synthetic training set four times. They started with 10 tomograms containing only basic shapes (V1) and grew to 54 (V4) that mix realistic membrane tomograms with tomograms containing no membranes. On the experimental validation dataset EMPIAR-11830, membrane recall was 0.83 for TomoSegNet (V4), 0.77 for TARDIS and 0.98 for MemBrain-Seg. The authors note that MemBrain-Seg was trained on part of this dataset and was also used to produce the ground-truth annotations, which limits the fairness of a direct comparison.

The gap was large for membranes in the so-called missing wedge, regions that blur because some tilt angles cannot be imaged. On synthetic test data, Dice scores in these regions were 0.88 for TomoSegNet, 0.30 for MemBrain-Seg and 0.10 for TARDIS. These figures were measured on synthetic test data, not experimental data, and they come from the preprint. We were not able to check the final figures in the Nature Methods version separately.

## Wisconsin's StruggleTab Tests Synthetic Tables on Seven Real Datasets, and Most Are Told Apart From the Real Thing

Four researchers from the University of Wisconsin–Madison and GE HealthCare posted StruggleTab, a benchmark for tabular synthetic data, to arXiv on November 30. They chose seven real tables, each containing at least one of the following: free-text columns, columns heavily skewed toward one value, or mathematical or physical rules that must hold. The five models tested were the diffusion models TabDiff and TabDLM, the language-model approaches Tabby and ICL, and the GAN-based CTAB-GAN+.

A discriminator that tries to tell real rows from synthetic ones (C2ST, where 0.5 means indistinguishable and 1 means fully separated) averaged 0.87 across 33 cells, and 11 of the 33 cells hit a perfect 1.00. On cryptocurrency exchange limit order book (LOB) data, prediction models trained only on synthetic data from all five generators had R² of −0.04 to −0.05, worse than simply predicting the mean. The baseline trained on real data, however, reached only 0.09. On particle collision (CERN) data, TabDiff matched the baseline's predictive performance at 0.75, yet the discriminator fully separated its synthetic rows and 65% of them violated the mass formula.

The paper has no comparison that mixes in measured data or adds the same amount of it. Each model's synthetic set was usually 2,000 rows while the baseline was trained on the full real training split, and the paper does not say the row counts were matched.

For details, see [StruggleTab: All Five Tabular Synthesis Models Fail on Crypto Order Books](https://blog.pebblous.ai/blog/struggletab-tabular-synthesis-benchmark/en/).

## Amazon and Israeli University Researchers' Judge Before You Train Uses a VLM to Keep Only Correctly Labeled Synthetic Images

Seven researchers from Amazon Prime Video, Tel Aviv University and the Hebrew University of Jerusalem posted the paper "Judge Before You Train" to arXiv on December 6. The method asks a vision-language model (VLM) to pick out, from training images made by an image generator, only those that actually show the intended class. It generates 500 images per class, then weighs the label-correctness score assigned by the VLM together with diversity among the images to choose a training budget of 100. The target is fine-grained classification where only a few real photos exist per class.

When the authors checked images from the generator BOB in the five-real-photo setting, the share with wrong labels was 29% for the aircraft dataset FGVC-Aircraft and 19% for the bird dataset CUB-200. Classifiers trained on the selected images beat classifiers trained on randomly chosen images in every setting. With five real photos, average accuracy across three backbones rose 0.4 to 2.0 points; with two, ResNet-50 rose 3.1 points. A VLM fine-tuned as the classifier gained up to 4.7 points with a single real photo.

The comparison baseline is synthetic images drawn at random from the same pool of 500. The paper has no comparison with collecting the same number of additional real photos. The authors state that in medical imaging or industrial defect detection, where a VLM's fine-grained knowledge is thin, the judge itself may weaken.

For details, see [Judge Before You Train Uses a VLM to Catch Mislabeled Synthetic Images](https://blog.pebblous.ai/blog/judge-before-you-train-vlm-synthetic-labels/en/).

## Poznań, Bruno Kessler and Queen Mary Researchers Report That EDM and StyleGAN2-ADA Synthetic Images Skew Toward Hard

Three researchers from Poznań University of Life Sciences in Poland, Fondazione Bruno Kessler in Italy and Queen Mary University of London posted the paper "Rethinking Synthetic Data Hardness" to arXiv on December 16. The authors trained the diffusion model EDM and the GAN-based StyleGAN2-ADA on CIFAR-100 and Tiny ImageNet, and compared the hardness distribution of the generated images with that of real images. Hardness was measured by how difficult a classifier finds it to separate the correct class from the strongest wrong class.

On CIFAR-100, the hardness distributions of both generators moved closer to the real distribution as training went on, but even after convergence they did not fill the easiest range of the real data. In an experiment that grouped generated images by hardness and trained classifiers on each group, the classifier trained on the easiest 200 images reached nearly twice the test accuracy of the one trained on the hardest 200. The authors interpret this to mean that classifier-based hardness scores lump together informative examples near the decision boundary and unrealistic generation artifacts.

The exact accuracy gap is not given in the text and appears only in Figure 3. The classifier training experiment was run only on CIFAR-100, and the paper has no comparison with classifiers trained on real images. EDM training on Tiny ImageNet collapsed partway through, sending FID as high as 324.8. The paper is a non-archival submission to a WACV 2027 workshop.

For details, see [Synthetic Data Hardness Scores Can't Tell Hard Samples From Generator Flaws](https://blog.pebblous.ai/blog/synthetic-data-hardness-generative-artifacts/en/).

## FMC³ Robotics Wins Both the Simulation and Real-Robot Stages of NeurIPS 2026 RoboSynChallenge

FMC³ Robotics took first place in both the simulation evaluation and the real-robot final of [RoboSynChallenge](https://robosyn-bench.net/), an event in the NeurIPS 2026 competition track, [Robotics and Automation News](https://roboticsandautomationnews.com/2026/12/12/fmc%C2%B3-robotics-wins-both-robosynchallenge-stages/108603/) reported on December 12. The official site describes the competition as an open benchmark for studying how much synthesized manipulation data improves generalization in real environments. It has 10 tasks, including handing over objects, opening a drawer to put something in, and assembling parts.

According to the report, FMC³ Robotics started from 60 real demonstrations per task and generated about 16,000 synthetic trajectories for the real-robot stage. The team completed 808 of 1,000 simulation attempts and 156 of 200 attempts in the real-robot final.

These figures come from press coverage. The front page of the official site shows no rankings or scores, and the report does not give the success rate when training on real demonstrations alone, without synthetic trajectories.

## EU Project SYNTACTIC Details Its Synthetic Data Platform Design for Six Sectors

SYNTACTIC, a synthetic data project funded by the EU research program Horizon Europe, has released a six-month progress update, [TechPlugged](https://techplugged.com/syntactic-eu-synthetic-data-platform-six-pilots/) reported on December 15. NTT DATA Spain coordinates the project, and 25 organizations from research, technology, business and law take part. It runs from July 2026 to June 2029.

The project is building a platform to help organizations in sensitive or data-scarce fields create, validate and share synthetic data. The goal is to let them use synthetic data while complying with the GDPR, the EU AI Act and the Data Act. The six pilot sectors are telecommunications (Open RAN networks), shipping, climate and the Green Deal, finance, aerospace and health. According to the report, the platform design is finished and the project is preparing for the technical development phase.

The [project homepage](https://syntactic-project.eu) lists grant agreement number 101296884 and the six pilot sectors. The article gives no funding amount, and we could not find the original December progress report on the homepage.

More articles from the synthetic data series are collected on the [Synthetic Data series](https://blog.pebblous.ai/series/synthetic-data/en/) hub.

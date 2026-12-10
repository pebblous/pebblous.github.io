---
title: [Weekly Data Insight] Rare-Disease AI RaDaR Trained With Synthetic Data Lifts Doctors
subtitle: A Tsinghua-led team tested the AI with doctors at 28 hospitals
date: 2026-12-11
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] Rare-Disease AI RaDaR Trained With Synthetic Data Lifts Doctors

_A Tsinghua-led team tested the AI with doctors at 28 hospitals_

## Executive Summary

> [!callout]
> Doctors who used RaDaR, a rare-disease diagnosis AI trained with 104,666 synthetic cases, reached the correct diagnosis 21.44 percentage points more often than doctors limited to internet search, according to a randomized trial that researchers led by Tsinghua University and Peking Union Medical College Hospital published in Nature Medicine on December 9. The trial used prepared cases, so it did not measure outcomes in real care, and press coverage reports that confidently wrong answers also became more common.

> Xiaomi Robotics reported that a robot policy trained on a mix of scenes with altered backgrounds, lighting and distractor objects raised its success rate on unseen layouts from 11.1% to 82.2%. On the funding side, DatologyAI, which selects and rewrites AI training data, raised a $100 million Series B at a $1 billion valuation, and Physicl, which builds training scenes for robots, raised a $10 million seed. Research releases included MIRA NSCLC synthetic lung cancer tissue, ReAgent, which starts from 50 real images, the SDGym relational synthetic data benchmark, a replication study of synthetic pre-training on tiny chips, and a synthetic data specification from CISPA.

## Rare-Disease AI RaDaR, Trained With 100,000 Synthetic Cases, Lifts Doctors' Accuracy by 21.44 Points in 28-Hospital Trial

Researchers led by Tsinghua University and Peking Union Medical College Hospital (北京协和医院) published the results of a randomized physician-assistance trial of RaDaR (Rare Disease Navigator), a reasoning language model for rare-disease diagnosis, in [Nature Medicine](https://www.nature.com/articles/s41591-026-04765-0) on December 9. Partner institutions in Singapore, Australia and the United Kingdom took part. According to the abstract of the [preprint](https://arxiv.org/abs/2606.24510) released in June, RaDaR is a 32-billion-parameter model trained on 49,170 public real-world cases and 104,666 synthetic cases. The synthetic cases were written as clinical narratives anchored on patient phenotypes (symptoms and test findings), filling in training data for diseases with few recorded cases. i10x reported that RaDaR started from DeepSeek-R1-Distill-Qwen-32B and was tuned on 14,000 preference pairs.

Doctors in internal medicine, pediatrics and neurology from 28 hospitals took part in the trial. Each doctor received five real cases from Peking Union Medical College Hospital, cut off just before the final diagnosis or the decisive genetic test, and gave a diagnosis. The paper's abstract states that RaDaR assistance raised rare-disease diagnostic accuracy by 21.44 percentage points over internet search alone. According to [i10x](https://i10x.ai/news/radar-rare-disease-ai-diagnosis-trial-doctors-accuracy-confident-errors) and other coverage, the 36 doctors who used RaDaR with search answered 49.4% of cases correctly, against 28.0% for the 40 doctors who used search only.

In a retrospective analysis of past medical records, RaDaR ranked the final diagnosis near the top before clinicians recorded first suspecting it in 61.06% of cases. The researchers calculated that this could potentially move diagnosis 1.87 months earlier. The abstract also reports that in experiments adding and removing synthetic cases, performance rose steadily as synthetic cases increased, within the range of data tested.

Because the trial used prepared cases, it did not measure test orders, referrals or treatment outcomes for real patients. i10x reported that doctors using RaDaR were also more often highly confident in wrong answers. According to [ScienceBlog](https://scienceblog.com/in-a-randomized-trial-in-nature-medicine-physicians-using-a-new-reasoning-language-model-for-rare-disease-diagnosis-were-markedly-more-accurate-than-physicians-using-internet-search-alone/), 84 doctors enrolled and the 76 who completed the trial were included in the results. The abstract gives no figures comparing a model trained only on synthetic cases with one trained only on real cases.

## MIRA Vision and FAU Train Tumor Segmentation on 15,000 Synthetic Lung Cancer Tissue Images Alone

Thirteen researchers from MIRA Vision Microscopy and Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU) in Germany, including Leonid Mill and Andreas Maier, posted the MIRA NSCLC paper on [arXiv](https://arxiv.org/abs/2612.05295) on December 3. Instead of a trained generative model, they used a simulator that follows pathology rules to draw 15,000 synthetic non-small cell lung cancer tissue images at 40x magnification and 4096×4096 pixels. Generation cost $7.70 in cloud compute, at an average of 3.61 seconds per image.

A segmentation model trained only on these synthetic images scored Dice 0.68 (IGNITE) and 0.73 (NextGen) on two real datasets, 0.09 to 0.10 behind models trained on real data (0.77 and 0.83). Its lung cancer subtype classification AUROC was 0.93±0.03, close to the 0.95±0.01 of a model trained on IGNITE. Its estimates of the share of tumor remaining after surgery showed a Pearson correlation of 0.85 with the median of 30 pathologists. However, its mean absolute error of 15.06 percentage points was larger than the 8.54-point error between pathologists, and it estimated 9.93 points lower than the pathologists on average.

The simulator does not draw lymph node tissue, and the correlation on lymph node specimens was 0.70, lower than 0.94 on lung resection specimens. There is no comparison condition using the same amount of real images, and the synthetic dataset has not been released.

For details, see [MIRA NSCLC Trains Lung Tumor Segmentation Without Patient Images](https://blog.pebblous.ai/blog/mira-nsclc-synthetic-pathology-segmentation/en/).

## Physicl, Founded by nfinite's Founder, Raises $10M Seed Led by Inovia Capital

Physicl, a startup that builds 3D scenes for robot training, raised a $10 million seed round led by Inovia Capital, [TechCrunch](https://techcrunch.com/2026/11/06/physicl-raises-10m-to-make-the-digital-world-real-enough-for-robots/) reported on November 6. Founder Alex de Vigan previously founded nfinite, a 3D product imagery company, and ran it for ten years. The article does not name other participating investors or the valuation.

Its first product, Studio, combines 10,000 3D environments and 100,000 assets to build scenes for robot training. Each frame comes with depth, surface orientation, object segmentation and camera pose data. For now it is available only to researchers and design partners. Physicl has not disclosed how much robots or world models trained on these scenes improved.

For details, see [Physicl Raises $10M Seed to Build the Scenes Robots Get Wrong](https://blog.pebblous.ai/blog/physicl-seed-synthetic-robot-data/en/).

## ReAgent Generates Self-Correcting Synthetic Training Data Starting From 50 Labeled Real Images

Seven authors, including Andrew Y. Guo, Gordon Wetzstein, Kirakos N. Kutulakos and David B. Lindell, posted the paper "Self-Improving Agentic Data Generation" on [arXiv](https://arxiv.org/abs/2612.09394) on December 6. The paper introduces ReAgent, an agent system that synthesizes training data for vision tasks. A vision-language model agent analyzes the cases a student model gets wrong, finds what the synthetic data is missing and revises the image generation prompts. It repeats this loop to grow the dataset.

The starting point is 50 labeled images from the target domain. The same framework handles object detection, semantic segmentation and classification. The authors report that a student model trained on synthetic data guided by 50 real images matched a model trained on 2,000 real images and outperformed previous dataset generation techniques.

The abstract does not name the benchmarks used or give per-task accuracy. All figures are the authors' own measurements.

## Xiaomi Robotics Releases U1; Robot Policy Trained With Edited Scenes Reaches 82.2% on Unseen Layouts

Xiaomi Robotics (小米机器人) released Xiaomi-Robotics-U1, a 34-billion-parameter autoregressive model for editing robot camera views, on [arXiv](https://arxiv.org/abs/2612.01730) on December 1 and revised it to version 2 the next day. U1 produces edited scenes in which the background, lighting and distractor objects of a robot's camera view are changed. The researchers mixed this edited data half and half with the original demonstration data to train the robot policy XR-1.

Across five real-world tasks, the success rate on unseen layouts rose from 11.1% (5 of 45 trials) to 82.2% (37 of 45). On 12 tasks in the RoboDojo simulation benchmark it rose from 4.4% to 16.3%, while success on seen layouts stayed nearly flat at 24.6% and 24.4%.

Low-quality edits are filtered out only when the edited data is generated, not during policy training. There is also no comparison condition that adds the same amount of real demonstration data.

For details, see [Xiaomi-Robotics-U1 Edits Robot Camera Views, Lifting Unseen-Layout Success to 82%](https://blog.pebblous.ai/blog/xiaomi-robotics-u1-embodied-editing/en/).

## RMIT Replication Finds Synthetic Pre-Training Helps ESP32-S3 and RP2040 Classifiers Only With 10% of Real Photos

Achintya Yadav of RMIT University in Australia posted a single-author preprint on [arXiv](https://arxiv.org/abs/2611.19931) on November 15. The paper has not been peer reviewed. Replicating a 2018 study by Bird et al., it took five small image classifiers first trained on rendered images, converted them to INT8 and deployed them on the ESP32-S3 and RP2040 microcontrollers.

For the main model trained with all real photos, the effect of synthetic pre-training was +0.312 percentage points, with a 95% confidence interval (−0.849 to +1.472) that includes zero. The +1.6 points reported by the original study falls outside this interval. The smallest CNN, with 61,000 parameters, lost accuracy at −0.445 points. With only 10% of the real photos, the same CNN gained +2.715 points averaged over three seeds, the only one of 16 exploratory comparisons to survive multiple-comparison correction.

On-chip inference latency and energy use were the same whether or not a model had gone through synthetic pre-training.

For details, see [Synthetic Pre-Training for Tiny-Chip AI Pays Off Only When Real Photos Run Short](https://blog.pebblous.ai/blog/synthetic-pretraining-esp32-microcontroller/en/).

## SDGym Paper Compares Relational Synthetic Data Generators Across Linked Tables on Quality and Speed

Nine authors, including Sarah Alnegheimish, Neha Patki and Kalyan Veeramachaneni, posted "SDGym: Benchmarking generative relational models for synthetic data generation" on [arXiv](https://arxiv.org/abs/2612.13814) on December 8. SDGym is a benchmark that compares generative relational models (GRMs), which synthesize several tables linked by keys at once, on two criteria: synthetic data quality and run time. It also looks at how much synthetic data quality improves when more compute is spent. The code is available on [GitHub](https://github.com/sdv-dev/SDGym).

To count as a win on a dataset, a method must beat the GaussianCopula baseline on quality and be either faster or higher in quality than competing methods. The authors report that GRM methods built on GaussianCopula stayed competitive on both quality and run time across several datasets.

The abstract does not give the number of datasets evaluated, the list of methods compared or per-method scores.

## DatologyAI Raises $100M Series B at $1B Valuation

DatologyAI, a U.S. startup that selects and rewrites AI training data, raised a $100 million Series B. Unite.AI, citing Reuters, reported that the round valued the company at $1 billion and was co-led by Bain Capital Ventures and NEA. Researchers formerly at Meta and DeepMind founded the company in 2023, and it had raised about $57.7 million before this round. Ari Morcos is CEO.

[BeyondWeb](https://www.datologyai.com/blog/beyondweb), the synthesis stage of the company's Curation Studio product, does not write new documents from scratch. It rewrites existing web documents into formats such as question-and-answer and textbook style. CTO Bogdan Gaza said the method has produced about 12 trillion synthetic tokens in customer work.

The company said its annual recurring revenue grew from under $3 million early this year to over $30 million, and that it cut training compute by 10x to 150x depending on the case. The savings figures have not been reproduced externally, and the Thomson Reuters Thomson-1 case is also summarized by DatologyAI's own blog.

For details, see [DatologyAI Raises $100M to Pick and Rewrite AI Training Data](https://blog.pebblous.ai/blog/datologyai-series-b-synthetic-pretraining-data/en/).

## Germany's CISPA Generates Synthetic Data From Sensitive Tables Through a Specification People Can Read and Edit

Laura Plein and Alexi Turcotte of the CISPA Helmholtz Center for Information Security in Germany released a method on [arXiv](https://arxiv.org/abs/2611.38252) on November 27 for producing synthetic data from sensitive tabular data. From the split paths of a random forest discriminator, they extract generation rules made of per-column distributions and conditions, which they call a specification. People can read and edit the specification, and the synthetic data is regenerated from it.

On seven public datasets, models trained on the synthetic data matched or beat the predictive performance of the differentially private synthesizers AIM, MST and DP-CTGAN. On the diabetes dataset it scored 0.72, the same as a model trained on the original data. On three small datasets the competing synthesizers scored 0.00, which the authors attribute to protective noise drowning out the signal in small data.

The re-identification attack experiment (Anonymeter) was run only on the authors' own method, and there is no mathematical privacy guarantee. Because rules backed by fewer than five samples are deleted, the released data has 27% to 46% as many rows as the original. There is also no comparison condition using the same amount of real data.

For details, see [Private Tabular Synthetic Data Gets a Spec Reviewers Can Read and Edit](https://blog.pebblous.ai/blog/tabular-synthetic-data-specification/en/).

More articles from the synthetic data series are collected on the [Synthetic Data series](https://blog.pebblous.ai/series/synthetic-data/en/) hub.

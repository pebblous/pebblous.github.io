---
title: [Weekly Data Insight] Hidden Timestamps in CIC-IDS2017 Intrusion Detection Data Swing Detection Rates Both Ways (2027 Week 53)
subtitle: Four BCCC datasets keep packet capture times in 38 to 75% of flow records, skewing scores on unseen attacks
date: 2027-01-01
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] Hidden Timestamps in CIC-IDS2017 Intrusion Detection Data Swing Detection Rates Both Ways (2027 Week 53)

_Four BCCC datasets keep packet capture times in 38 to 75% of flow records, skewing scores on unseen attacks_

## Executive Summary

> [!callout]
> An audit of the CIC-IDS2017 family of public intrusion detection datasets, which are widely used in research, found that packet capture times survive in other feature columns even after the timestamp column is deleted. Kamrul Hasan of Grand Valley State University in the US reports that a bug in the flow meter NTLFlowLyzer left those times in 38–75% of flow records in four datasets released by Canada's BCCC lab. With only the bug fixed, detection of attacks missing from training fell from 58.6% to 13.7% on BCCC-CIC-IDS2017 and rose from 23.6% to 93.7% on cPacket-IDS-2026.

> The US National Institute of Standards and Technology (NIST) draft dataset documentation standard, NIST AI 300-1, makes only identification information mandatory among its seven items and leaves quality evaluation optional. The China Academy of Information and Communications Technology (CAICT) issued a guide that checks AI training datasets against 47 indicators and sorts them into five grades. Research results also came out this week on the Indian-language detection tests IndicDetX, PCL, a method that learns from label review records, and the image quality benchmark UIB.

> Korea's Ministry of Science and ICT and the National Information Society Agency (NIA) published an AI Data Construction and Utilization Guide. The day before the first disclosure deadline of New York's AI Training Data Transparency Act, CASRAI counted 34 of 89 model cards from New York university labs that left the training data field blank. A medical imaging audit paper also found that a tuberculosis X-ray classifier had learned where images came from instead of the disease.

## 1. NTLFlowLyzer Bug Leaks Packet Times Into CIC-IDS2017-Family Intrusion Detection Data

Kamrul Hasan of Grand Valley State University audited six public intrusion detection datasets in "[Timestamp Leakage in Flow-Based Intrusion Detection Datasets: Root Cause, Prevalence, and Impact](https://arxiv.org/abs/2612.39747)," posted to arXiv on December 23. Researchers usually delete the timestamp column before training a detection model. Attacks are captured in set time windows, so a model that can see the time may memorize when traffic was captured instead of what an attack looks like.

According to the paper, the flow meter NTLFlowLyzer writes a packet's absolute time into the inter-arrival time (IAT) fields whenever a direction holds only one packet. Because the columns carry names such as "IAT mean" and "IAT max," cleaning that filters columns by name does not catch them. In the four datasets Canada's BCCC lab built with the tool and released (BCCC-CIC-IDS2017, Cloud-DDoS-2024, cPacket-IDS-2026 and IoT-Bot-2024), 38–75% of flow records were affected.

With the same data split and the same model, fixing only the bug changed the rate at which attacks missing from training were caught (at a 1% false-alarm rate): it fell from 58.6% to 13.7% on BCCC-CIC-IDS2017 and rose from 23.6% to 93.7% on cPacket-IDS-2026. The author writes that hidden time information can inflate scores or depress them, so published results can be corrected only by rerunning the experiments, not by adjustment. Even after the fix, benign traffic in attack windows remained distinguishable from benign traffic in other windows in four of the six datasets.

Of 25 papers that ran detection experiments on NTLFlowLyzer-based data, none said it had dropped the IAT columns. Pekka Pietikäinen of the University of Oulu in Finland had independently reported the bug first, in an arXiv paper on December 8, and the two researchers notified the tool's maintainers together on December 23. Experiments on data from this family need to be checked first for whether they used the IAT columns.

For details, see [Deleted Timestamps Still Leak Into CIC-IDS2017 Intrusion Detection Data](https://blog.pebblous.ai/blog/cic-ids2017-ntlflowlyzer-timestamp-leakage/en/).

## 2. NIST AI 300-1 Dataset Documentation Draft Requires Only Identification; Quality Evaluation Optional

[NIST AI 300-1 ipd](https://doi.org/10.6028/NIST.AI.300-1.ipd) (initial public draft), released by the US National Institute of Standards and Technology (NIST) on July 29, sets out a template for documenting public AI datasets with seven root items. Only one, "identification," is mandatory. "Evaluation," which holds evidence of quality and fitness, is optional, while "composition and provenance" and "dataset governance" are recommended.

The "baseline profile" in Appendix A.2 of the same document grades the items differently. It raises composition and provenance to mandatory and evaluation to conditionally mandatory: a dataset with at least one defined intended use must report its quality verification methods and results. Whether to follow the base template or the profile is up to whoever writes the documentation.

In its foreword, NIST says the document is a voluntary standard and that "mandatory" carries no regulatory intent. The comment period closed on September 16. The final version is expected to go through INCITS/AI to ISO/IEC JTC 1/SC 42, and no obligation has been fixed yet.

For details, see [NIST AI 300-1 Draft Leaves Data Quality Evidence Optional](https://blog.pebblous.ai/blog/nist-ai-300-1-dataset-documentation-draft/en/).

## 3. CobuildX AI Releases IndicDetX Indian-Language Detection Tests; Keyword Rule Beats Public Detectors in 15 of 22 Runs

Sudalai Rajkumar and Sairaam Varadarajan of CobuildX AI released IndicDetX, six Indian-language detection tests, on Hugging Face on December 23, alongside an arXiv paper (2612.38423). The tests cover detectors for personal information, secrets, prompt injection, phishing, toxic text and sentiment. They span 12 Indian languages, including Hindi, Bengali and Tamil, plus Indian English, and 23,628 of the 29,535 released examples are for testing.

The authors ran 25 public detectors on the tests. A simple keyword rule, tuned on 780 development examples per test, won 15 of the 22 tool runs across the five tests other than the personal information test, and 7 of 18 tools blocked more than half of benign inputs as risky at default settings. Fifteen of 18 tools scored higher in the languages their model cards list as supported. The open-weight model Gemma 4 31B beat the best public tool on all six tests.

Every sentence was written by a single model, Claude Haiku 5.5, and the labels were applied by language models without human review. The dataset card notes that synthetic sentences carry clearer signals than real traffic, so scores may run high. When the paper retested on 3,000 examples from MACD, a real abusive comment dataset, the ranking of safety classifiers did not hold up.

For details, see [IndicDetX Indian-Language Safety Tests Find Most Public Detectors Lose to a Keyword Rule](https://blog.pebblous.ai/blog/indicdetx-indian-language-detection-benchmarks/en/).

## 4. University of Tokyo and SB Intuitions' PCL Recovers CIFAR-10N Accuracy From a 1% Label Review

Researchers from the University of Tokyo and the Japanese AI company SB Intuitions (Ren Yin, Katsuhiko Ishiguro, Masaharu Hirose and Keita Higuchi) introduced the training method PCL in "[Learning from Partially Corrected Labels](https://arxiv.org/abs/2612.37605)," posted to arXiv on December 22. When a reviewer fixes a label, the result is a pair of the original and corrected labels, but usually only the corrected label is kept and the original is thrown away. PCL uses these before-and-after records as a training signal.

According to the paper, with before-and-after records for just 1% of the training data, classification accuracy on CIFAR-10N Worst, the version of the image dataset with the most human labeling errors, rose from 66.72% to 86.27%. On the clothing photo dataset Clothing1M, it went from 57.13% to 67.24%. In a trial on SB Intuitions' review of Japanese multiple-choice questions, reviewers guided by the model missed none of the faulty questions (0 of 80), while the existing process missed 9 of 82.

On AlleNoise, a product classification text dataset with many label classes, PCL's accuracy with a 1% review (41.64%) was lower than standard training that did not use the review records (61.46%). The authors say the results carry a mathematical guarantee only when the items to review are chosen by a rule unrelated to the true labels. The common practice of reviewing only items that look suspicious breaks that assumption.

For details, see [PCL Learns From Label Fixes, Recovering Accuracy With a 1% Review](https://blog.pebblous.ai/blog/pcl-partially-corrected-labels-human-review/en/).

## 5. CAICT Publishes L0–L4 Readiness Guide for AI Training Datasets, With No Body Named to Assign Grades

The Artificial Intelligence Research Institute of the China Academy of Information and Communications Technology (中国信息通信研究院, CAICT), together with a Tsinghua University lab and the data committee of the Artificial Intelligence Industry Alliance of China, released the 69-page "[Guide to Building High-Quality AI Datasets (2026)](https://www.caict.ac.cn/kxyj/qwfb/ztbg/202612/P020261208387426129978.pdf)" (人工智能高质量数据集建设指南, in Chinese) on December 8. The guide checks AI training datasets against 47 evaluation indicators and sorts them into five grades, from L0 (raw) to L4 (excellent).

Citing the National Data Administration (国家数据局), the guide states that as of August 2026, China had built more than 126,000 high-quality datasets totaling more than 1,815 PB. It asks data producers for collection logs, cleaning logs, de-identification logs, version-by-version change histories and a data dictionary covering every field.

The guide itself is not binding. It does not set rules for converting indicator scores into grades, nor does it name a body to certify grades. Binding force lies higher up, in the National Data Administration's implementation plan and the Ministry of Industry and Information Technology's industry standard YD/T 6486-2025.

For details, see [CAICT Proposes Five Readiness Grades for AI Training Data](https://blog.pebblous.ai/blog/caict-ai-ready-dataset-guide-2026/en/).

## 6. Valencia and Bristol Researchers Release UIB Image Quality Benchmark; Best Metric Falls Short of the Human Ceiling

Seven researchers from the University of Valencia in Spain and the University of Bristol in the UK released the image quality benchmark Unified IQA Benchmark (UIB) on December 16, alongside an arXiv paper (2612.26873). They gathered 14 datasets of human image quality scores and put 8 of them (17,446 distorted images) on a single scale called JOD. The labels and evaluation code are on GitHub under the MIT license.

Across 21 automatic image quality metrics, the best correlated with human scores at 0.83–0.84 over all test images, below 0.92, the ceiling expected when a different experiment reproduces the same scores. Within groups that share the same distortion type and strength and differ only in the source photo (cells), even the top metric, TOPIQ-FR, dropped to 0.57 (ceiling 0.89). PSNR, which measures only the size of the distortion, reached an overall correlation of 0.57 on its own.

The authors say the ceiling is a conservative lower bound. The same metric's correlation ranged from 0.73 to 0.85 depending on the implementation library and input size. The results apply only to 8-bit natural images and to metrics that compare against the original image.

For details, see [Unified IQA Benchmark Merges 14 Image Quality Datasets; No Metric Reaches Human Agreement](https://blog.pebblous.ai/blog/unified-iqa-benchmark-uib/en/).

## 7. Korea's Science Ministry and NIA Publish AI Data Guide Covering Training, RAG and Agentic Data

Korea's Ministry of Science and ICT and the National Information Society Agency (NIA) published the AI Data Construction and Utilization Guide on December 29, [ZDNet Korea](https://zdnet.co.kr/view/?no=20261229101540) (in Korean) reported. The guide has seven chapters and appendices and divides AI data into three types: training data, retrieval-augmented generation (RAG) data and agentic data.

According to the report, the guide also explains how to use the Integrated Training Data Provision System, a revamp of the existing AI Hub in line with Article 15-2 of Korea's AI Basic Act, which takes effect on April 21, 2027. It covers how to check new data for similarity to and duplication of existing data before building it, quality management, and procedures for system integration and provision. According to [News1](https://www.news1.kr/it-science/general-science/6401252) (in Korean), it also includes collection, cleaning, processing and verification steps for each data type, step-by-step self-check lists and construction case studies, and it is available on the AI Hub and NIA websites.

"To secure AI competitiveness, securing and using high-quality AI data matters as much as developing excellent AI models," said Choi Dong-won, director general for AI infrastructure policy at the ministry.

## 8. CASRAI Checks 89 Model Cards From New York University Labs; 34 Leave the Training Data Field Blank

On December 31, a day before January 1, 2027, the first disclosure deadline under New York's AI Training Data Transparency Act (A6578-B), [CASRAI](https://casrai.org/news/new-york-ai-training-data-law-university-labs-model-cards-blank-2027) published a check of model cards from university labs based in New York. Using Hugging Face's public listings, CASRAI found 135 generative models created since 2022 under 10 accounts that appear to belong to New York university labs. Of the 89 model cards readable without logging in, 34 left the "Training Data" section at "More Information Needed." None of the 89 said whether the data contained personal information, an item the law requires to be disclosed.

The [text of the bill](https://legislation.nysenate.gov/pdf/bills/2025/A6578B) has no exemption for university or research models. Its two exemptions cover models used solely to operate aircraft and defense or national security models provided only to federal agencies. Fine-tuning that materially changes how a model works also counts as a substantial modification. No court has yet ruled on whether model releases by university labs fall under the law.

CASRAI says the tally counts what the cards say, does not indicate a violation of the law, and that labs may have disclosed the information elsewhere. The signing of the law was covered in [New York Signs AI Training Data Transparency Act, With Summaries Due Jan. 1](https://blog.pebblous.ai/blog/new-york-ai-training-data-transparency-act/en/).

## 9. Medical Classifier Confound Audit Finds Tuberculosis Model Learned Image Source Instead of Disease

In "[Auditing Confounds in Medical Classifiers with Calibrated Iterative Falsification Tests](https://arxiv.org/abs/2612.45103)," posted to arXiv on December 28, Rez Samantha Z. Floresca and Edric Castel C. Hao proposed a procedure for auditing whether medical imaging classifiers rely on shortcuts such as image source or patient identity instead of the disease. It targets classifiers built on frozen encoders and works by iterative falsification, with each test's result deciding the next test.

On tuberculosis chest X-rays, a classifier trained on Belarusian tuberculosis cases and RSNA normal cases dropped to an AUC of 0.455–0.542 when tested on Shenzhen and Montgomery data, where image source was matched. Even after source information was removed linearly, a probe model still identified the image source at an AUC of 0.942–0.998. On malaria cell images, patient-level AUC stayed at 0.952–0.977 even after the pixels estimated to show parasites were swapped out, and uninfected cells alone revealed whether a patient was infected at an AUC of 0.948–0.953.

The authors also measured the audit tool's false alarms. In tests with planted markers unrelated to the labels, it flagged none of the 20 splits for any encoder, and from a marker rate of 0.8 upward it found the planted marker in all 50 repetitions. Confounds turned up in all three cases: tuberculosis, glioma grading and malaria.

More stories from the data quality series are in the [Data Quality series](https://blog.pebblous.ai/series/data-quality/en/).

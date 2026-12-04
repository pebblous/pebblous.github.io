---
title: [Weekly Data Insight] Korea and LG Electronics Open a Robot Data Factory, Plan a Data Quality Evaluation Standard (Week 49) (2026 Week 49)
subtitle: LG to share 60,000 hours of robot data, quality standard due by March
date: 2026-12-04
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] Korea and LG Electronics Open a Robot Data Factory, Plan a Data Quality Evaluation Standard (Week 49) (2026 Week 49)

_LG to share 60,000 hours of robot data, quality standard due by March_

## Executive Summary

> [!callout]
> Korea's Ministry of Trade and Industry and LG Electronics opened a shared robot data factory where robot training data will be produced jointly. By 2030, LG Electronics will produce 60,000 hours of general-purpose robot motion data across 30 standard processes in nine industries and give it free of charge to members of the robotics division of the M.AX Alliance. At the same event, the ministry announced a robot data strategy that will set a dataset standard and a quality evaluation standard for robot training data by March next year.

> Two benchmark audits also came out. University of Michigan researchers reported that 10.51% of the labels in RVL-CDIP, a document classification dataset of 400,000 images, are wrong, and another team found defects in 35.5% of 3,000 questions from six video question answering (VideoQA) benchmarks. This issue also covers a method for finding wrong labels from a single trained model, four Korean AI datasets from KETI, the EU training data standard prEN 18284 that is still a draft, the forecasting test ACU-Bench, and a University of Cambridge report calling for mandatory disclosure of AI training data.

## Korea and LG Electronics Open a Robot Data Factory, With 60,000 Hours of Motion Data to Be Shared Free

Korea's Ministry of Trade and Industry and LG Electronics held an opening ceremony for a shared robot data factory at the LG Data Factory in Seocho-gu, Seoul, on December 3, [ETNews](https://www.etnews.com/20261203000205) and [Financial News](https://www.fnnews.com/news/202612031348046416) reported. LG Electronics will open part of the space to robot startups and universities and, by 2030, jointly produce 60,000 hours of general-purpose robot motion data across 30 standard processes in nine industries, including logistics, electronics and machinery. The data will be provided free of charge to members of the robotics division of the Manufacturing AI Transformation (M.AX) Alliance.

The ministry released a robot data strategy the same day. By March next year it will set a dataset standard and a quality evaluation standard for robot training data, and it will develop technology for automatic data preprocessing and for converting and transferring data between different robots. From next year it will build ten more industry-specific data factories to produce data for 300 core processes, and attach data collection to a cross-ministry public robot deployment program of about 1,700 robots. The collected data will be consolidated into a "National Manufacturing Data Library," to be built from next year, where it will be assigned security grades and managed to clean-room standards.

The ministry and LG Electronics also signed a memorandum of understanding covering four areas: building and expanding data factories, standardizing robot data and technology, fostering cooperation between large companies and SMEs, and training specialists. Minister of Trade and Industry Kim Jung-kwan said that "the real battleground of physical AI is how much data, and how precise, AI robots can secure to learn from."

Neither report said what the quality evaluation standard will measure, or whether it will be issued as a Korean Industrial Standard (KS) or a group standard. Companies that produce or buy robot motion data may need to reorganize the collection records of their existing data to match those items once the standard is out in March.

## University of Michigan Audit of RVL-CDIP Finds 10.51% of Labels Wrong Across 400,000 Documents

Stefan Larson and Kevin Leach of the University of Michigan published the results of a page-by-page review of all 400,000 images in RVL-CDIP, a document image classification benchmark, in the paper "[Data Quality in RVL-CDIP: A Systematic Audit](https://arxiv.org/abs/2610.32126)," posted to arXiv on October 23. They found that 10.51% of the labels are wrong and that 35.2% of the test set consists of documents identical or nearly identical to documents in the training set. About 16,000 documents still contain personal information such as dates of birth and addresses.

Error rates varied widely by category. The letter category was highest at 31.26%, while the resume category was 1.48%. According to the paper, the best accuracy reported on this benchmark is LayoutLLM's 98.8%, and a classifier that looks only at the identification codes in page corners got 69% right across 16 categories.

The authors retrained 13 models on a version with corrected labels, identification codes removed and duplicate test documents dropped, and accuracy rose by 0.9 to 2.9 points depending on the model. LayoutLMv3 went from 94.8% to 96.5%. LayoutLLM, which posted 98.8%, was not among the retrained models, and the paper does not report a label error rate for the test set alone.

For details, see [RVL-CDIP Audit Finds One in Ten Document Labels Wrong](https://blog.pebblous.ai/blog/rvl-cdip-document-classification-audit/en/).

## Audit of Six VideoQA Benchmarks Finds Defects in 35.5% of Questions, and the Top Model Changes on Four

A team of ten researchers including Hao-Tang Tsui and Deva Ramanan posted the paper "[Auditing VideoQA Benchmarks](https://arxiv.org/abs/2612.02628)" to arXiv on December 1. They audited 500 questions each, 3,000 in total, from six video question answering (VideoQA) benchmarks, in which a model watches a video and answers questions about it: EgoSchema, NExT-QA, Video-MME, TempCompass, Perception Test and MVBench. Six annotators judged each question independently in pairs, an adjudicator reconciled the results, and a final review followed.

The checks were modeled on the four conversational maxims of the linguist Paul Grice: questions whose answer label is wrong, questions with more than one correct answer, questions where no option is correct, and questions that can be solved without watching the video. 1,064 questions, or 35.5% of the total, failed at least one check. By benchmark, Perception Test was lowest at 20.2%, while EgoSchema at 53.4% and NExT-QA at 51.4% were above half.

When the leading models were rescored on versions with the defective questions removed, the top model changed on four of the six benchmarks: NExT-QA, Video-MME, TempCompass and MVBench. The score gap between the best and worst models widened by 3.8 to 8.6 percentage points depending on the benchmark, while a control that removed the same number of questions at random changed it by only 0.0 to 0.8 points. The team also released VidCheck, a checking model fine-tuned from Qwen3.5-9B. According to the abstract, VidCheck flags problem questions with an AUROC of 0.77 to 0.91 depending on the check.

## Gradient Allocation Finds Wrong Labels From a Trained Model, Reaching an AUC of 0.94–0.96 on CIFAR-10N

In the paper "[Find, Count and Fix Wrong Labels from a Trained Model, without Clean Labels or Shared Data](https://arxiv.org/abs/2611.22449)," submitted to arXiv on November 17, Yuchen Li and four co-authors present a method that uses a single trained classifier to find wrong labels in its training data and estimate their share. For each example, it compares which parameters the model's gradient leans toward against the average for examples with the same label. The authors say it needs no clean answer set, no held-out validation set and no retraining.

With the model having memorized 99–100% of the wrong labels, metrics that separate wrong labels by loss or gradient size dropped to an AUC of 0.73–0.76 on CIFAR-10N's human-annotated labels. Under the same conditions, gradient allocation held at 0.94–0.96. Retraining without the flagged examples raised test accuracy in all 22 image noise settings, and a ViT-S under 60% symmetric noise on CIFAR-10 went from 48.1% to 94.7%.

In 11 settings compared against the existing method of confident learning, the difference in AUC for detecting wrong labels was not statistically significant, and confident learning came closer to the true value when estimating the share of wrong labels. The computation ends with reading one final model and requires no additional training.

For details, see [Label Noise Audit Counts Wrong Labels a Model Already Memorized](https://blog.pebblous.ai/blog/label-noise-gradient-allocation-audit/en/).

## KETI Releases Four Korean AI Datasets, Led by the Hallucination Test K-Prism

The Korea Electronics Technology Institute (KETI) released four datasets for training and evaluating Korean-language AI on AI Hub and Hugging Face, [ZDNet Korea](https://zdnet.co.kr/view/?no=20261103103216) reported on November 3. They are K-Prism, which checks whether multimodal AI makes up answers that contradict the facts; KoEVD, which evaluates whether a model recognizes harmful requests; K-MIND, empathetic dialogue that includes facial expressions and tone of voice; and KoMMERCE, which evaluates fashion shopping consultation dialogue.

K-Prism has 1,002 Korean questions, split into 504 text questions and 498 image questions. The image questions record separate answers for the original image and a modified image, to tell whether a model notices that the picture has changed. KoEVD pairs 13,552 harmful or sensitive utterances with 71,395 candidate responses, each marked as accept or refuse.

The K-Prism card on Hugging Face does not state how the questions were made or reviewed, the license or the release date. The KoEVD card lists the construction process, an agreement audit of 800 items, a research-use license and limitations. Repositories for K-MIND and KoMMERCE could not be found in the KETI-NLP organization on Hugging Face.

For details, see [K-Prism Hallucination Test Leads Four New Korean AI Datasets](https://blog.pebblous.ai/blog/keti-k-prism-korean-ai-evaluation-datasets/en/).

## EU AI Act Training Data Standard prEN 18284 Remains a Draft a Year Before High-Risk Obligations

prEN 18284, the European standard meant to spell out the training data requirements of Article 10 of the EU AI Act, is still at the draft stage. According to a November 27 record on the standards tracking site [Standards Drift](https://standardsdrift.com/standards/pren-18284/), Working Group 3 (WG3) of the CEN-CENELEC Joint Technical Committee JTC 21 has been drafting the document since September 5, 2024; it has not been cited in the Official Journal of the EU, and no public enquiry date has been announced.

Obligations for Annex III high-risk AI systems apply from December 2, 2027 under amending Regulation (EU) 2026/1744. EN 18286, a quality management system standard from the same committee, was published in the Official Journal on October 14, 2026, becoming the first harmonised standard under the AI Act. Article 10 requires training, validation and testing data to be "sufficiently representative and, to the best extent possible, free of errors and complete," but there is no recognized standard for measuring this.

Until a standard is out, providers must decide for themselves how they measured data quality and justify it. Breaching Article 10 can bring a fine of up to 15 million euros or 3% of worldwide annual turnover, whichever is higher. The stage and timeline of prEN 18284 come from a private tracking site and could not be checked directly against CEN's official portal.

For details, see [EU AI Act Training Data Standard prEN 18284 Is Still a Draft](https://blog.pebblous.ai/blog/pren-18284-eu-ai-act-article10-data-standard/en/).

## Forecasting Test ACU-Bench Released, With Errors Rising for Six of Ten Models Given Text That Contradicts the Record

Researchers from Kanazawa University in Japan and Virginia Tech in the US (Xintong Wang, Haihan Nan and Ruidong Li) posted [ACU-Bench](https://arxiv.org/abs/2611.17680), a diagnostic dataset for time series forecasting, to arXiv on November 13. It collects 1,762 pairs of numerical records and text from three domains, weather station temperatures, financial prices and Wikipedia page views, and labels whether the direction the text describes matches the recent record (Aligned), runs against it (Conflicting) or is not stated (Unspecified).

The researchers ran ten pretrained forecasting models on the test without additional training. When the text pointed in the same direction as the record, errors fell for nine models, but when it pointed the opposite way, errors for six models grew beyond what they were before the text was added. A rule the researchers proposed to limit the size of corrections cut mean absolute scaled error (MASE) by 4.49–21.98% relative to text-informed forecasts for the four models whose errors had grown. Compared with forecasts made without text, the improvement for the same four models is 0.13–2.66%.

The label distribution is skewed in each domain. All 476 Wikipedia pairs are Unspecified, and finance has no Unspecified pairs at all.

For details, see [ACU-Bench Flags Forecast Text That Contradicts the Data](https://blog.pebblous.ai/blog/acu-bench-multimodal-forecasting-text-conflict/en/).

## Cambridge Report Says UK Creative Industries Want AI Training Data Disclosure Made Mandatory

Dr Clementine Collett of the Minderoo Centre for Technology and Democracy at the University of Cambridge has published the report "Mapping the Licensing of Creative Content for GenAI in the UK," the [University of Cambridge](https://www.cam.ac.uk/research/news/force-ai-firms-to-reveal-training-data-creative-industries-tell-uk-government-report) announced on December 3. It draws on interviews with 19 representatives of creative industry bodies and a workshop with 35 creative practitioners, policy experts and government officials.

First among the industry demands in the report is that AI companies be required to disclose which copyrighted works they used for training and how. The list also includes consent and fair payment for creators, retroactive compensation for works scraped without permission, and transparency about scraping bots that pose as human readers. In March the UK government retreated from its proposal to allow AI training unless rightsholders opt out, but it has not formally ruled out a commercial text and data mining exception.

Licensing examples in the report include a HarperCollins arrangement that offers some non-fiction titles for training, with author permission, at around $5,000 each split 50/50 between author and publisher, and a Bloomsbury scheme that pays a 20% royalty to authors who opt in. "If artificial intelligence feeds on synthetic data, it risks slopification and model collapse," Collett said, adding that generative models "need a constant supply of quality, human-created content to improve."

More articles from the data quality series are collected on the [Data Quality series](https://blog.pebblous.ai/series/data-quality/en/) hub.

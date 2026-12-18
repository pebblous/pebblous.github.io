---
title: [Weekly Data Insight] ESA Releases Gaia DR4 Star Map With a List of 35 Data Quality Issues (2026 Week 51)
subtitle: ESA
date: 2026-12-18
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] ESA Releases Gaia DR4 Star Map With a List of 35 Data Quality Issues (2026 Week 51)

_ESA_

## Executive Summary

> [!callout]
> The European Space Agency (ESA) released Gaia DR4, a star map covering 2.8 billion sources, and on the same day posted a "known issues" list of 35 flaws left in the release. The list includes 118,920 pairs of duplicate sources and about 3.54 million binary stars with missing parallaxes, and for most items ESA described a way to work around the affected rows. Blacklight, a company that looks for errors in the scientific literature, scanned the source data of more than a million papers and published a list of 500 papers that present numbers from random number generators as measured data.

> Ireland's Data Protection Commission (DPC) said it had secured commitments from several global companies not to train models on private emails and messages read by AI agents, but it did not name the companies or say whether the commitments are binding. This issue also covers support from Google and three other companies for a robots.txt signal to opt out of AI training, GC-LLM, a web data curation method from Stanford researchers, VulDQAudit, an audit of 24 vulnerability datasets, a paper on the hardness of synthetic data from generative models, and a data quality survey from MinIO.

## ESA Releases Gaia DR4 With 2.8 Billion Sources and Posts 35 Known Issues the Same Day

On December 2 the European Space Agency released [Gaia DR4](https://www.cosmos.esa.int/web/gaia/data-release-4), the fourth data release from its Gaia space telescope. DR4 holds positions, brightnesses, motions and per-observation time series for 2.8 billion sources observed over 66 months, from July 2014 to January 2020, and comes to about 400 TB. According to the overview paper ([arXiv 2612.06191](https://arxiv.org/abs/2612.06191)), 2 billion of those sources are grouped into a separate high-quality subset. Germany's Max Planck Institute for Astronomy (MPIA) put the number of individual position measurements alone at about 130 billion.

On release day ESA opened a page titled "[Known issues with the Gaia DR4 data](https://www.cosmos.esa.int/web/gaia/dr4-known-issues)" on the official Gaia site and posted 35 items in 13 groups. The main catalog table still contains 118,920 pairs of duplicate sources that sit within 0.12 arcseconds of each other. About 3.54 million sources with binary-star solutions have empty parallax and proper motion values because of a bug in table generation. The flag saying a radial-velocity time series exists is set for 296.46 million sources, but only about 40 million actually have one. For most items ESA supplied a query to filter out the affected rows or a table to use instead.

ESA did not announce a count of flaws, and 35 is the number of items on the page. The title of the missing-parallax item says "nearly 3 million", but the three groups in its body add up to 3,536,522. Gaia data is licensed under CC BY-NC 3.0 IGO, so non-commercial use is the default condition.

For details, see [ESA Releases Gaia DR4 Star Catalog With 35 Known Issues Listed](https://blog.pebblous.ai/blog/gaia-dr4-known-issues-dataset/en/).

## Blacklight Lists 500 Papers That Report Random Number Generator Output as Measured Data

On December 10 Blacklight, a company that looks for errors in the scientific literature, published "[Hundreds of papers report randomly generated numbers as data](https://blacklight.science/posts/papers-report-rng-data/)". Blacklight scanned the source data of more than a million papers for values that match the sequences common random number generators produce from common seeds. It then published a list of 500 papers that put such values into tables and figures as if they were measurements, with no statement in the paper or its supplement that they were simulated. "None have editorial notices or retractions listed on Crossref," the post says.

One of Blacklight's examples is oxygen uptake for 15 athletes in a 2026 PLOS One paper. The values deposited in the repository match 3.58 + 0.25 × np.random.randn(15), run with NumPy's random number generator at seed 42, to 14 decimal places. Seventy-eight orientation angles in a 2021 Nature paper also match the output of MATLAB's default random number generator to four decimal places. Blacklight says most values its scan caught were legitimate, such as simulations described in the paper or jitter added by plotting tools. "After setting those aside, we found thousands of examples of randomly generated numbers presented as real data," it writes.

Journals that appear often on the list, such as Nature Communications, require figure source data to be published in a form that can be downloaded in bulk. Because the scan catches only common generators and a few fixed seeds, Blacklight estimates that "the true percentage of empirical papers with random numbers presented as data is over 1%". It adds that the share of such papers "has doubled in the last year, likely the result of AI tools making data fabrication easier".

"We don't know how these numbers came to be in each paper, and we make no claims about intent," Blacklight writes. Some may be placeholders that were never replaced, or simulations whose description was left out. Blacklight added author responses to the list on December 16 and further checks and corrections on December 17.

## Irish DPC Secures Commitments to Stop Training on Messages Read by AI Agents, Names No Companies

In a [statement](https://www.dataprotection.ie/en/news-media/latest-news/dpc-statement-ai-agents-other-personalised-intelligence-tools-and-ai-model-training) on December 4, Ireland's Data Protection Commission said that training AI models on private emails and messages read by AI agents is "not compliant with the GDPR". The DPC said it had secured commitments from several global technology companies that had planned such training that it "will not now happen". It described training on private communications as "a serious intrusion into the private space of users and non-users". Non-users are the third parties who exchange emails and messages with the people using an agent.

The DPC said several companies had also committed not to use special category data, such as health information, for training. It added that engagement on this issue is continuing. The DPC is the lead supervisory authority in the EU and EEA for these companies, which have their European headquarters in Ireland.

The statement contains no fine or formal decision. It does not name the companies that made commitments, say whether the commitments are written or binding, or give their geographic scope or start date. According to the advertising trade outlet [PPC Land](https://ppc.land/tech-firms-drop-plans-to-train-ai-on-private-messages-irelands-dpc-says/), a DPC report published on September 25 said the regulator had engaged with 11 companies on AI issues, including Airbnb, Apple, Google, Meta, Microsoft and OpenAI, but it is not known which of them made the December commitments.

For details, see [Irish Data Protection Commission Blocks AI Training on Messages Read by AI Agents](https://blog.pebblous.ai/blog/irish-dpc-ai-agent-private-messages-training/en/).

## Google, Microsoft, OpenAI and Anthropic Back a robots.txt AI Training Opt-Out, but Only Anthropic Honors It Today

Google, Microsoft, OpenAI and Anthropic said they will support a signal in which a `User-Agent: __usage_ai-training` group in a website's robots.txt file is read as an opt-out from generative AI training. The four companies announced their plans on October 30 in separate blog posts and help pages, and no jointly signed statement has been found. The specification is an [individual draft](https://datatracker.ietf.org/doc/draft-kelley-aipref-training-preference-signal/) submitted to the IETF by Anthropic's Kevin Kelley. Version -01, published November 16, states that it is "not endorsed by the IETF and has no formal standing" in the IETF standards process.

Timing differs by company. Anthropic began reading the signal on October 30. Microsoft gave a date of February 1, 2027, Google says it aims to support it "in 2027", and OpenAI says only "in the coming months". The signal does not block crawler access, and there is no mechanism to enforce it against companies that ignore it.

None of the four companies' announcements say what will happen to data already used for training. The draft says the robots.txt in effect when an asset was fetched determines the preference for that asset. Datasets that did not keep the robots.txt from collection time will find it hard to prove later that they respected the signal.

For details, see [robots.txt AI Training Opt-Out Backed by Google and Three Others](https://blog.pebblous.ai/blog/robots-txt-ai-training-opt-out-signal/en/).

## Stanford's GC-LLM Keeps 13.5 Times as Many Training Tokens as DCLM From the Same Common Crawl

On December 1, Michael J. Ryan, William Held, Suhas Kotha, Yejin Choi, Diyi Yang and Percy Liang of Stanford University and Open Athena posted the paper "[Generative Curation Yields Bigger and Better Data for Pretraining LLMs](https://arxiv.org/abs/2612.02061)" to arXiv. Instead of rules and classifiers, the researchers hand both the extractor that pulls main text out of HTML and the filter that decides whether to keep a document to a single LLM that follows two human-readable written specifications. They call the method GC-LLM.

According to the paper, GC-LLM kept 128.3 billion training tokens from the same Common Crawl pool, 13.5 times the DCLM reproduction (9.5 billion) and about 1.3 times Nemotron-CC (95.2 billion). The abstract says models pretrained on this data reached a bpb (bits per byte, lower is better) up to 12.9% lower than both baselines. The researchers also filtered all of Common Crawl with GC-Cascade, a lightweight version that chains FastText and a small model, and released Atlantic-CC, a 17.1T (17.1 trillion) token dataset.

The paper does not settle on a single size for the improvement. The abstract says up to 12.9%, the results section gives 7.6 to 14.6% for the 2.9B model, and the introduction and conclusion give 7.6 to 36.3%. Downstream evaluation centers on bpb, and accuracy on standard benchmarks does not appear as figures in the main text.

For details, see [GC-LLM Curation Keeps 13.5x More Training Data From the Same Web Crawl](https://blog.pebblous.ai/blog/gc-llm-generative-curation-pretraining-data/en/).

## VulDQAudit Scores 24 Security Vulnerability Datasets, With 15 at the Bottom for Reproducibility

In the arXiv paper "[VulDQAudit: An Evidence-Based Quality Assessment of Vulnerability Datasets](https://arxiv.org/abs/2612.17490)", Jaydeep Chakraborty (UEM Kolkata) and Amit Kumar Das (IEM Kolkata) of Kolkata, India scored 24 datasets used to train and evaluate AI models that detect security vulnerabilities. The seven criteria are label validity, evidence strength, context completeness, source quality, dataset independence, vulnerability diversity, and reproducibility and executability. The researchers gave each criterion a score from 1 to 5 and combined them into a weighted index, W-DQI.

W-DQI ranged from 1.60 for Draper VDISC to 4.40 for ARVO. Reproducibility and executability had the lowest average, 1.8, and 15 of the 24 datasets scored 1 because none of the vulnerabilities they contain can be rebuilt and reproduced. Dataset independence averaged 1.9, and 12 datasets scored 1 because they do not describe any safeguard against overlap and leakage between training and evaluation data. The 15 datasets released in 2023 or later had an average W-DQI of 3.14, higher than the 2.06 of the nine earlier ones.

Most scores rest on documentation published by each dataset's creators. The first author did all the scoring alone, and inter-rater agreement was not measured. The paper does not test directly how much model performance changes when data quality is fixed.

For details, see [VulDQAudit Finds Most Vulnerability Datasets Can't Reproduce Their Bugs](https://blog.pebblous.ai/blog/vuldqaudit-vulnerability-dataset-quality-audit/en/).

## EDM and StyleGAN2-ADA Synthetic Images Skew Harder Than Real Data, WACV Workshop Paper Finds

On December 16, Pawel Pukowski, Raffaele Marchesi and Venet Osmani posted the paper "[Rethinking Synthetic Data Hardness: Generative Models Favour Hard Samples](https://arxiv.org/abs/2612.26309)" to arXiv. It has been accepted to the WACV 2027 Workshop on Data4VFM as a non-archival paper. The researchers trained EDM, a class-conditional diffusion model, and StyleGAN2-ADA, a GAN, on CIFAR-100 and Tiny ImageNet, and tracked the hardness distribution of the generated data at each stage of training.

Recent hardness-aware generation methods rest on the assumption that ordinary generative models mostly produce easy samples. According to the researchers, the synthetic data skewed harder than the real data throughout training. As the generators converged and the image quality metrics FID and IS improved, the distribution shifted toward easier samples, but a bias toward hard samples remained at convergence.

When classifiers were trained on synthetic data split by hardness, performance fell steadily as hardness rose. A classifier trained on the easiest synthetic samples reached almost twice the test accuracy of one trained on the hardest. The researchers say this is likely because classifier-based hardness metrics "conflate informative boundary examples with unrealistic generative artifacts". They conclude that sample hardness "cannot serve as a direct proxy for synthetic data utility without accounting for sample plausibility".

## MinIO-Commissioned Survey: 76% Say Data Quality Matters More Than Model Selection for AI Success

On December 16 MinIO, a data storage company, released the results of a survey it commissioned in a [press release](https://www.min.io/press/ai-survey-data-quality-matters-more-than-model-selection). Of the respondents, 76% said data quality matters more than model selection for their organization's AI success. And 91% agreed that AI success in 2027 will depend on how well companies use their own proprietary data.

Answers about infrastructure pointed the other way. Forty-two percent said their data and storage infrastructure was designed for AI workloads, and 63% said existing data architectures limit AI performance. Sixty percent said they are not making full use of their proprietary data for AI. "Everything in enterprise AI starts with data," said Ugur Tigli, MinIO's chief technology officer.

Atomik Research conducted the survey. It polled 500 full-time employed adults in the United States (200 AI and infrastructure leaders, 150 business leaders and executives, and 150 application developers) online from October 22 to 27, with a margin of error of ±4.4 percentage points at a 95% confidence level. The survey was commissioned by a company that sells data storage infrastructure.

More stories from the data quality series are in the [Data Quality series](https://blog.pebblous.ai/series/data-quality/en/).

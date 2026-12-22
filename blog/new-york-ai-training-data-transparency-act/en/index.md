---
title: New York Signs AI Training Data Transparency Act, With Summaries Due Jan. 1
subtitle: Developers must list 12 training data facts for AI released since 2022
date: 2026-12-23
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# New York Signs AI Training Data Transparency Act, With Summaries Due Jan. 1

_Developers must list 12 training data facts for AI released since 2022_

## Executive Summary

> [!callout]
> Developers that offer generative AI to the public in New York must post a summary of their training datasets on their websites by January 1, 2027. Governor Kathy Hochul signed the Artificial Intelligence Training Data Transparency Act (A6578B/S6955A) on December 19, and it became Chapter 507 of the Laws of 2026. The law took effect on signing. It covers models and services released on or after January 1, 2022, or substantially modified since, and its text counts the results of retraining and fine-tuning as substantial modifications.

> The summary has 12 items, among them the sources and owners of each dataset, the number of data points, whether the data includes copyrighted material or personal information, how it was cleaned or processed, when it was collected, and whether synthetic data was used. The list matches California's AB 2013, which has applied since January 2026. The bill text has no penalty or enforcement clause. A deepfake labeling law (S6954B) signed the same day allows civil penalties of up to $25,000 per violation.

> The law does not say how detailed a summary must be. Under California's law, OpenAI posted roughly five short paragraphs and Anthropic posted a document split into 12 headings. Pebblous reads the 12 items as largely the same data records that ISO/IEC 5259 and Article 10 of the EU AI Act ask for. A company that has kept those records for each model version, fine-tuning data included, can draw the summary from records it already holds.

## Hochul Signs New York's AI Training Data Transparency Act as Chapter 507

According to the [New York State Senate's legislative record](https://www.nysenate.gov/legislation/bills/2025/A6578/amendment/B), Governor Hochul signed A6578B on December 19, and it was recorded as Chapter 507 of the Laws of 2026. The governor's office announced the signing the next day, December 20. The bill had been delivered to the governor on December 8. Its Assembly sponsor is Assemblymember Alex Bores and its Senate sponsor is Senator Andrew Gounardes.

[New York Focus's bill tracker](https://nysfocus.com/interactives/2026-veto-watch/bills/A6578/) records that the Assembly passed the bill 138 to 1 on May 5 and the Senate passed it 54 to 6 on June 4. The bill was first introduced in March 2025 and amended twice, in January and February 2026, to reach its B version. The original and A versions contained a Section 1433 requiring employers to tell employees when their data was used in training. That section was dropped from the B version.

The law adds Section 1431 (definitions) and Section 1432 (disclosure duty) to New York's General Business Law. Its effective-date clause says it takes effect immediately. The first deadline for actually posting documents, however, is January 1, 2027, which Section 1432 sets separately. That is less than two weeks after the signing. After that date, developers must post documentation before each new release or substantial modification of a covered model.

*▲ New York's AI Training Data Transparency Act (A6578B) — from introduction to disclosure deadline, per Pebblous*

## Generative AI Available to New Yorkers, Reaching Back to 2022 Releases

Section 1431 defines generative AI as an AI model that emulates the structure and characteristics of input data to produce synthetic content such as images, video, audio and text. A developer is a person, partnership, corporation or state or local government agency that designs, codes, produces or substantially modifies an AI model or service for use by members of the public. Government agencies count as developers.

The duty applies to models and services released or substantially modified on or after January 1, 2022, that New York residents can use. The text says it applies regardless of whether users pay. Free models are covered. The January 1, 2022, cutoff is the same as in California's AB 2013.

Read together, the cutoff and the deadline show how much preparation is involved. In Pebblous's reading of the text, a company that has shipped several versions since 2022 needs a document by January 1, 2027, for each model or service New Yorkers can use today. Companies that already posted documents for California can start from those. A company preparing for the first time has less than two weeks from the signing to trace back nearly four years of training data history.

There are two exemptions: models whose sole purpose is operating aircraft in U.S. airspace, and models developed for national security, military or defense purposes and made available only to federal agencies. The text sets no threshold for company size, revenue or compute.

## Section 1431 Counts Fine-Tuning as a Substantial Modification

Section 1431 defines a substantial modification as "a new version, new release, or other update" that materially changes a model's or service's functionality or performance, and includes the results of retraining or fine-tuning. The same section's definition of training also covers testing, validation and fine-tuning done by the developer. The structure mirrors California Civil Code Section 3110.

The definition works in two directions. First, a company that builds a foundation model must post new documentation each time it releases a fine-tuned version. Second, because the developer definition includes anyone who substantially modifies a model, a company that fine-tunes someone else's released model and offers it to the public can itself become a developer. In that second case, the text does not say whether the summary must cover the foundation model's training data or only the fine-tuning data the company added. The governor's announcement did not address it either.

Pebblous sees this gap as a data problem. Fine-tuning data is smaller than foundation model data, but it is more likely to mix in personal information and rights issues, as with customer support logs or internal documents. A workable approach is likely to cite the foundation model's published document and add a section on the company's own data.

## The 12 Training Data Summary Items Required by Section 1432

Section 1432 requires developers to post documentation about the data used in training on their websites, including a "high-level summary" of the datasets. The summary must cover the 12 items below. There is no duty to release the data itself. The number of data points may be given as a general range, and an estimate is allowed for datasets that change over time.

In the table below, the middle column lists what a data team needs on record to answer each item. The right column is Pebblous's mapping to the points of EU AI Act Article 10(2) and the ISO/IEC 5259-2 quality characteristics that call for the same records. The statutory items paraphrase (A) through (L) of Section 1432.

| Statutory item | Record the data team needs | Overlapping requirement |
| --- | --- | --- |
| (A) Sources or owners of the datasets | Source, provider and acquisition route per dataset | EU Art. 10(2)(b) collection processes and origin · 5259-2 traceability |
| (B) How the datasets further the model's intended purpose | Why each dataset was included and for which task | EU Art. 10(2)(a) design choices |
| (C) Number of data points (ranges allowed) | Record or token counts per model version | EU Art. 10(2)(e) assessment of quantity and suitability |
| (D) Types of data points | Label types; general characteristics of unlabeled data | EU Art. 10(2)(e) |
| (E) Whether the data includes copyrighted, trademarked or patented material, or is entirely public domain | Rights status and license per dataset | Not in Art. 10 (the EU requires a separate copyright policy from general-purpose AI model providers) |
| (F) Whether the datasets were purchased or licensed | Data contract register | No counterpart |
| (G) Whether personal information is included · (H) Whether aggregate consumer information is included | Personal data detection results and de-identification records | EU Art. 10(2)(b) original purpose of personal data collection · 5259-2 confidentiality |
| (I) Cleaning, processing or other modification by the developer, and its purpose | Cleaning rules, filtered counts, deduplication criteria | EU Art. 10(2)(c) annotation, labeling, cleaning, updating, enrichment, aggregation |
| (J) Collection period and whether collection is ongoing | Collection start and end dates; snapshot dates of web crawls | 5259-2 currentness |
| (K) Dates the datasets were first used in development | Date each dataset entered each model version | 5259-2 traceability |
| (L) Whether synthetic data generation was used | Generating model, share and purpose of synthetic data | No counterpart |

Of the 12 items, (A), (C), (D) and (I) overlap directly with the data governance records that Article 10 of the EU AI Act requires for high-risk AI systems. Items about rights and contracts, such as (E) and (F), sit closer to legal records than to data quality standards. Item (K) is hard to answer without records linking model versions to dataset versions. Some companies will have to work out, four years on, which datasets went into a 2022 model and when.

## No Penalty in the Transparency Act; $25,000 per Violation in the Same-Day Deepfake Law

The text of A6578B names neither a penalty nor an enforcing agency. The law itself does not say what happens to a developer that fails to disclose or discloses only in form. Whether the New York Attorney General could act under general consumer protection law did not appear in the sources reviewed for this article.

[S6954B](https://www.nysenate.gov/legislation/bills/2025/S6954/amendment/B), which Hochul signed the same day, is different. Some coverage calls it the Digital Content Provenance Act. It requires AI providers to embed metadata marking content as AI-generated and bars large online platforms from stripping that metadata. According to the Senate record, it was signed as Chapter 573, takes effect 180 days after signing, and lets the Attorney General seek civil penalties of up to $25,000 per violation and injunctions in court.

Bores called the training data law one that requires "a nutrition label for AI models," [explainx.ai reported, citing The Decoder](https://explainx.ai/blog/new-york-ai-training-data-summaries-law-digital-content-provenance-act-hochul-december-2026). In a January 2026 arXiv paper, "[The Limits of AI Data Transparency Policy: Three Disclosure Fallacies](https://arxiv.org/abs/2601.18127)," Judy Hanwen Shen and co-authors name three weaknesses of such disclosure duties: a specification gap, where the required items do not match what the policy goal needs; an enforcement gap, where nothing checks whether developers complied; and an impact gap, where disclosed information fails to change development practice or user understanding. New York's law starts out with the second gap written into its text.

## California AB 2013 After One Year: OpenAI and Anthropic Disclosures Differ in Depth

California's AB 2013 was signed in September 2024 and has required disclosure of the same 12 items since January 1, 2026. The law has no penalty clause of its own; legal commentators expect the state Attorney General could enforce it through the Unfair Competition Law. Because it took effect a year before New York's, the documents developers actually posted there are the best guide to what New York's law will produce.

According to [an analysis by the law firm Goodwin](https://www.goodwinlaw.com/en/insights/publications/2026/01/alerts-otherindustries-californias-ab-2013-takes-effect), OpenAI posted a relatively short document titled "Training Data Summary Pursuant to California Civil Code Section 3111," and Anthropic posted a "Training Data Documentation" with numbered sections and explanations for each item. An amicus brief filed with the U.S. Court of Appeals for the Ninth Circuit described Anthropic's document as divided into 12 headings and OpenAI's as roughly five short paragraphs. Both documents describe their data in broad categories such as public web data, third-party partner data, user data and synthetic data. Anthropic wrote that it uses privacy-preserving analysis tools to mask sensitive information and post-training techniques to reduce personal information in outputs.

The Goodwin analysis notes that neither company named specific datasets. On copyright, OpenAI said only that its data includes "data that may be protected by copyright" and "data in the public domain," and did not say how it collected public data. Anthropic wrote that it gathers public internet content with a broad-purpose crawler and called its approach "standard industry practice" in training large language models. A summary that fills in all 12 items by category rather than by dataset can stay at roughly this level of detail.

The authors of the arXiv paper cited above rated Anthropic's document as covering the statutory items in the most detail. [One newsletter](https://modelrepublic.substack.com/p/why-is-anthropics-training-data-disclosure), by contrast, argued that the same document falls short of the legal minimum. Split verdicts on a single document show that there is no agreed standard for a "high-level summary."

AB 2013 is also being litigated. On December 29, 2025, xAI sued California's Attorney General, arguing that the law violates trade secret protections and restricts free speech. According to [the IAPP](https://iapp.org/news/a/xai-v-bonta-a-constitutional-clash-for-training-data-transparency) and law firm commentary, a federal district court denied a preliminary injunction in March 2026, and the Ninth Circuit heard oral argument on November 18. The appeals court has not yet ruled. Because New York's law uses the same items, the ruling could affect it too.

## ISO/IEC 5259, EU AI Act Article 10 and New York Ask for the Same Records at Different Depths

Article 10 of the EU AI Act requires data governance practices for the training, validation and testing data of high-risk AI systems. They cover design choices, collection processes and data origin, preparation such as annotation, labeling and cleaning, assessment of data quantity and suitability, examination and mitigation of bias, and identification of data gaps. Its scope is narrower, limited to high-risk systems, but it asks about bias and gaps, which New York's law does not. prEN 18284, the European standard meant to put Article 10 into practice, is still a draft.

The EU separately requires providers of general-purpose AI models to publish a training data summary (EU AI Act Article 53). Unlike New York and California, it must follow a common template the European Commission released in July 2025. Cases where developers left fields of that template blank are covered in [our analysis of the training data summaries filed in the EU](/blog/eu-training-data-summary-gap/en/).

The ISO/IEC 5259 series is the international standard for the quality of data used in AI. Part 2 sets out quality characteristics such as traceability, currentness, completeness and representativeness, along with how to measure them; Part 3 sets out data quality management and documentation requirements. New York's 12 items in effect ask for public disclosure of only the provenance and history portion of that. Whether the data is evenly distributed, or has missing ranges, is not subject to disclosure.

Side by side, the three regimes largely agree on what to record and differ on how much detail to give. New York requires disclosure but sets no depth. EU Article 53 tries to set the depth through a template. Article 10 and ISO/IEC 5259 call for internal management records rather than public disclosure, but they ask for measurement results too.

## Why Pebblous Is Watching

New York's law has no penalty and does not set how deep a summary must go. Even so, after January 1, 2027, generative AI used by New Yorkers must state in some form where its training data came from, what rights attach to it, whether it includes personal information and how it was processed. With California and New York adopting the same items, these 12 items have become a de facto common template in the United States.

Practitioners who handle data should check two things first. Could they write a one-page, 12-item summary of their model's training data from the records they have now? And is fine-tuning data traced and linked to model versions? Without the second, the summary has to be rewritten by hand for every new version.

Pebblous sees a public summary as part of a data quality record turned outward. A dataset with documented sources and processing history is easy to summarize, and a dataset whose distribution and gaps have been measured can also answer the deeper questions that EU Article 10 and ISO/IEC 5259 ask. That is why Pebblous DataClinic diagnoses distributions, duplicates and empty ranges in datasets and maps them to [ISO/IEC 5259-2 quality metrics](/project/ISO5259/5259-2-cheetsheet-01/en/).

The regulation and standards strand (DQ-3) of our data quality series has followed what rules ask organizations to record about training data. "[EU AI Act Training Data Standard prEN 18284 Is Still a Draft](/blog/pren-18284-eu-ai-act-article10-data-standard/en/)" tracks the European standard for Article 10; "[robots.txt AI Training Opt-Out Backed by Google and Three Others](/blog/robots-txt-ai-training-opt-out-signal/en/)" covers opt-out signals at the collection stage; and the previous post, "[Korea's Public Data Quality Certification Starts Scoring Metadata for AI](/blog/public-data-quality-certification-2026-metadata/en/)," covers metadata reviews of Korean public data. Other posts in the series are on the [data quality series hub](/series/data-quality/en/).

<!-- stat-card -->
**Editor's Note** — The signing date, chapter number, votes, definitions, 12 disclosure items, exemptions and deadline were checked against the A6578B text in the New York State Senate's legislative record and New York Focus's bill tracker. The deepfake law's penalty and effective date come from the Senate's S6954B record. We could not access the MLex article among the original reports. The length and structure of the OpenAI and Anthropic disclosures rely on the Goodwin analysis and an amicus brief filed with the Ninth Circuit; we did not compare them against the companies' original documents. Quoted wording from the disclosures is as given in the Goodwin analysis, and the statutory definitions are quoted from the bill text.

## References

### Primary Legislation

- 1.New York State Senate. (2026). [Assembly Bill A6578B — Artificial Intelligence Training Data Transparency Act](https://www.nysenate.gov/legislation/bills/2025/A6578/amendment/B). Chapter 507 of the Laws of 2026.
- 2.New York State Senate. (2026). [Senate Bill S6954B — Digital Content Provenance Act](https://www.nysenate.gov/legislation/bills/2025/S6954/amendment/B). Chapter 573 of the Laws of 2026.
- 3.California State Legislature. (2024). [Assembly Bill No. 2013 — Generative Artificial Intelligence: Training Data Transparency](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202320240AB2013). California Civil Code §3110–3111.

### Academic Paper

- 4.Shen, J. H. et al. (2026). "[The Limits of AI Data Transparency Policy: Three Disclosure Fallacies](https://arxiv.org/abs/2601.18127)." arXiv:2601.18127.

### Industry & Press

- 5.New York Focus. (2026). [Veto Watch: A6578](https://nysfocus.com/interactives/2026-veto-watch/bills/A6578/).
- 6.ExplainX.ai. (2026). [New York AI Training Data Summaries Law & Digital Content Provenance Act](https://explainx.ai/blog/new-york-ai-training-data-summaries-law-digital-content-provenance-act-hochul-december-2026).
- 7.Goodwin Procter LLP. (2026). [California's AB 2013 Takes Effect](https://www.goodwinlaw.com/en/insights/publications/2026/01/alerts-otherindustries-californias-ab-2013-takes-effect).
- 8.Model Republic. (2026). [Why Is Anthropic's Training Data Disclosure So Thin?](https://modelrepublic.substack.com/p/why-is-anthropics-training-data-disclosure).
- 9.IAPP. (2026). [xAI v. Bonta: A Constitutional Clash for Training Data Transparency](https://iapp.org/news/a/xai-v-bonta-a-constitutional-clash-for-training-data-transparency).

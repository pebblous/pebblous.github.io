---
title: Document Parsing Benchmark ParseBench-2 Fixes Its Answer Key 17 Times in Six Weeks
subtitle: LlamaIndex fixes form and table answers, with five rescoring requests
date: 2026-12-24
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Document Parsing Benchmark ParseBench-2 Fixes Its Answer Key 17 Times in Six Weeks

_LlamaIndex fixes form and table answers, with five rescoring requests_

## Executive Summary

> [!callout]
> ParseBench-2, a test of how accurately AI systems read PDF documents, has revised its answer key seventeen times in the six weeks since release. LlamaIndex, a document-processing software company, posted v2.0 on Hugging Face on 11 November, and v2.17 followed on 23 December. The test consists of 4,317 pages drawn from 2,645 source documents, split into 13 subsets, and scores six skills: text, formatting, tables, charts, layout and forms. The dataset is licensed under Apache 2.0.

> Each revision is recorded in the dataset's change log (CHANGELOG.md). On 18 December, v2.14 corrected 110 answers for checkbox and option fields across 75 pages of government forms; on 22 December, v2.16 corrected 36 table answers across five subsets. Five releases, v2.01 and v2.14 through v2.17, state that saved results must be rescored before scores can be compared, and nine others require a newer version of the scorer. The accompanying paper (arXiv 2611.17400) proposes a scoring method that caps the score for each error type, and reports that in no test suite did it penalize more than 3.4% of harmless formatting differences.

> Some points need checking. LlamaIndex, which runs the test, also owns LlamaParse, the product at the top of the leaderboard, and all eight authors of the paper work at the company. The company blog post that announced LlamaParse first with 89.8 points was published on 12 November, so its scores predate all seventeen revisions. The cost comparison in the same post lists the same product at 88.4 points, with no explanation of the gap. The dataset card says only that the documents were collected from public online sources.

## LlamaIndex Releases ParseBench-2, a Document Parsing Test

LlamaIndex uploaded the test data to the Hugging Face repository `llamaindex/ParseBench-2` on 11 November 2026, and published an introductory blog post and a paper on arXiv the next day. Document parsing is the step that pulls text, tables, chart values and form entries out of PDFs or scanned images and turns them into something a machine can work with. Retrieval-augmented generation (RAG) and document automation systems take this output as given, so if a table cell shifts by one row or a single number is misread, the answers downstream are wrong too.

According to the dataset card, ParseBench-2 keeps most of the pages from its predecessor ParseBench-1 with more complete rewritten answers, and adds 2,293 new pages aimed at hard cases. The new groups cover complex table headers, financial tables, insurance filing tables, dense tables, heading hierarchy, strikethrough, underline and government forms. Forms are a scoring dimension introduced in this version: 500 pages of government forms plus 100 fillable PDF forms, 600 pages in all. The LlamaIndex blog says ParseBench-1 was downloaded more than 50,000 times a month.

### 1.1. A Page Scores the Lower of Its Parsing Score and Its Severity Cap

The core of the paper, "ParseBench-2: Severity-Aware Evaluation of Document Parsing," is its scoring method. A page's score is the lower of two values: a parsing score for how much of the content was recovered, and a severity cap equal to 1 minus the sum of penalties for the errors found. The dataset card explains that if a negation is flipped or one number is misread, the page's score is held to the cap even when the rest of the text is fine. Swapped table headers count as a critical error; a few extra HTML tags count as a harmless variation and are not penalized. The cap applies to text, formatting, tables, charts and forms, but not to layout.

![ParseBench-2 severity-based scoring comparison chart for a Walmart 10-K page, showing points lost under the old V1 metric versus the new severity-aware V2 metric for each edit](https://www.llamaindex.ai/blog-assets/introducing-parsebench-v2/figure-02.avif)
*▲ Points lost for critical, major, minor and harmless edits applied one at a time to page 12 of a Walmart 10-K, comparing the old V1 metric against the severity-aware V2 metric | Source: [LlamaIndex, Introducing ParseBench-2](https://www.llamaindex.ai/blog/introducing-parsebench-v2)*

The authors say they calibrated the metric on six severity test suites with 330 controlled scenarios (240 errors and 90 harmless variations). Section 4.1 of the paper states: "The metrics penalize at most 3.4% of tested benign-variation scenarios in any suite." In other words, in every suite, no more than 3.4% of the variations that people had labeled harmless lost points. In the table suite, the paper reports, the new metric penalized none of the harmless variations, while GTRM, the table metric from ParseBench-1, penalized 80% of them.

The paper also sets out the limits of the standard itself. The authors write that "A severity policy is expert judgment, not a measurement," and say users can set severities differently for their own application. Twenty-four error types on which judgments split were left out of scoring. The paper has eight authors, led by Pierre-Loïc Doulcet, all at LlamaIndex.

## ParseBench-2 Ships Seventeen Releases in Six Weeks

The dataset card spells out its versioning rule. Small answer corrections and changes to page-level scoring options get decimal releases such as v2.01 and v2.02, and each release adds one line per changed file to the change log. A release is a Git snapshot with the same folder structure, and the scorer package `parse-bench` is versioned separately. The card asks anyone reporting a score to state both the dataset version and the scorer version.

The table below lists the releases from v2.0 to v2.17 over 42 days and the scoring conditions each one set. Two releases came out on the same day on 16 November, 18 November and 22 December. The v2.17 entry states that the source documents and the set of test pages are unchanged.

| Release | Date | What changed | Scoring note |
| --- | --- | --- | --- |
| v2.0 | Nov 11 | Initial release, 13 subsets, 4,317 pages | Base commit a12c978 |
| v2.01 | Nov 13 | Answers on 8 pages (table headers, years, 2 form pages) | Rescore |
| v2.02 | Nov 16 | Answers on 44 pages, 65 text rule sets regenerated, 592 header/footer rules | Scorer 2.0.3 or later |
| v2.03 | Nov 16 | Form question groups reviewed, 4 table answers | 2.0.4 or later |
| v2.04 | Nov 17 | 4 layout answers, box tolerance added on 535 pages | 2.1.0 or later |
| v2.05 | Nov 18 | 1 form page (printed minus sign) | 2.1.1 or later |
| v2.06 | Nov 18 | 18 fixes in 11 text documents | — |
| v2.07 | Nov 19 | 96 printed labels on 8 form pages | 2.1.3 or later |
| v2.08 | Nov 23 | Chart answers, tolerance for estimated values | 2.2.1 or later |
| v2.09 | Nov 24 | 23 text and table pages | 2.2.2 or later |
| v2.10 | Nov 26 | 5 text pages (redaction marker spelling, etc.) | Release after 2.2.2 |
| v2.11 | Nov 27 | Printed-text information added to 600 form pages | 2.2.4 or later |
| v2.12 | Dec 9 | Text boxes on 528 layout pages fitted to the text, 3,094 widened | No scorer change; scores move both ways |
| v2.13 | Dec 13 | 2 table answers and options | — |
| v2.14 | Dec 18 | 110 option answers on 75 form pages, 12 grids, 44 text fields restored | Rescore with 2.3.0 |
| v2.15 | Dec 22 | 18 table answers in 5 subsets | Rescore |
| v2.16 | Dec 22 | 36 table answers in 5 subsets, 15 diagnostic checks updated, 4 retired | Rescore |
| v2.17 | Dec 23 | 10 field labels on 12 pages of Form I-130 | Rescore with scorer after #403 |

Source: [ParseBench-2 CHANGELOG.md](https://huggingface.co/datasets/llamaindex/ParseBench-2/blob/main/CHANGELOG.md) and the release table on the [dataset card](https://huggingface.co/datasets/llamaindex/ParseBench-2) (accessed 23 December 2026). Numbers in the scoring note column are `parse-bench` scorer versions. A dash marks releases that set no separate scoring condition.

Each release also records why it changed something. Every line of the change log pairs one changed answer file with what was changed and why. v2.01 corrected the year headers on one financial table page, which had been entered as the body amounts 299 and 251, to 2023 and 2022. v2.10 unified redaction markers that had varied between `[censored]` and `[redacted]` into a single `[REDACTED]`. Several releases cite reviewer feedback or checks against the source document as the basis for a fix.

The version number is likely to keep climbing. In its blog post, LlamaIndex says it will keep adding challenging documents and failure cases. If test pages are added on top of answer fixes, scores on v2.17 will not be directly comparable with the next release either.

## ParseBench-2 Fixes 110 Form and 36 Table Answers and Asks for Rescoring

The December releases made larger corrections, and requests to rescore came one after another. v2.14 worked through 75 pages of government forms from several countries, including a Japanese final tax return, the UK's P87 and Canada's T2125 (one of the 75 is a fillable PDF form). It corrected 110 option-field answers and 12 grid answers, and restored 44 text fields that had been missing. On 63 of the 75 pages, the fix restored option selections that had been left out of the answer key. The change log tells users to rescore their saved results with scorer 2.3.0.

On 22 December, two releases fixed table answers. v2.15 corrected 18 table answers in five subsets, and v2.16 corrected 36 more in five subsets the same day. The v2.16 fixes mainly restore missing table blocks, adjust the span of headers that run across several rows, and preserve printed bold text and shading. On one insurance filing table page, it restored three section bands, shaded cells and bold labels. Both releases leave the source documents and the scorer code unchanged, and both say results must be rescored to be compared on that release. The next day, v2.17 corrected 10 field labels on 12 pages of the US immigration form I-130. The answer values are unchanged, but the release says comparable scores require rescoring with a scorer that includes change #403 in the ParseBench repository.

Rescoring requests began right after release. On 13 November, v2.01 noted that changes to answers and scoring rules could affect scores and told users to rescore and compare within the same release. The v2.03 entry shows how much LlamaIndex rescored on its own: 32,993 form results from 55 parsers were rescored against the new answers, with zero final evaluation errors.

### 3.1. The v2.12 Layout Fix Moves Scores in Opposite Directions by Pipeline

Some releases can shift rankings without any scorer change. On 9 December, v2.12 reworked the text boxes on 528 layout pages (12,201 boxes). It trimmed empty margins so boxes hug the ink of the text, and widened 3,094 boxes that had been cutting off their own text. According to the change log, the changed boxes were checked by eye in two passes, and 210 of the widened boxes were reverted in the process. The dataset card says that with this release, scores rise for pipelines that draw tight boxes around text and fall for pipelines that leave generous margins. The same parser gets a different score on v2.11 than on v2.12.

## ParseBench-2 Scale, Collection, Labels, License and Defects

The specifications confirmed in the dataset card and the paper fall under five headings. The overall score is a plain average of the six dimension scores; within a dimension, each focused subset gets a weight of one-eighth and the broad subset takes the rest. The text and formatting dimensions score the same 508 pages with different metrics.

| Item | ParseBench-2 |
| --- | --- |
| Scale | 2,645 source documents, 4,317 page-level test cases, 13 subsets, 6 dimensions. By subset: text 508, headings 100, strikethrough 128, underline 125, tables 500, complex table headers 149, financial tables 319, insurance filing tables 412, dense tables 373, charts 568, layout 535, forms 500, fillable forms 100 pages |
| Collection | Most ParseBench-1 pages kept with corrected answers, plus 2,293 hard-case pages. Documents collected from public online sources. The 500 government form pages are real forms filled in with values; 10% are blank |
| Labeling | A `.test.json` per page holding answers and test rules, plus a separate reference Markdown for text pages. Chart answers written as full data tables, not a few sample points. According to the paper, frontier large models helped refine chart and form answers, which the authors reviewed and approved; the lowest-scoring pages had at least three rounds of manual review. More than 140 error types checked |
| License | Dataset Apache 2.0, paper CC BY 4.0. Scorer is the open-source `parse-bench` package. The card asks anyone with copyright concerns to get in touch through the GitHub repository |
| Known defects | No separate known-issues list. 17 answer-fixing releases in six weeks after release, of which 5 request rescoring and 9 require a newer scorer. A break in layout scores at v2.12. 24 error types on which judgments split are excluded from scoring. Not comparable with ParseBench-1 scores |

Source: [ParseBench-2 dataset card](https://huggingface.co/datasets/llamaindex/ParseBench-2) and [arXiv 2611.17400](https://arxiv.org/abs/2611.17400) (accessed 23 December 2026).

The card's metadata lists a single language, English (en), yet the change log mentions several non-English government form files, such as the Japanese final tax return. The card gives no page counts by language. The paper leaves for future work the question of how well these scores reflect errors in real-world use.

## ParseBench-2: Good Uses and Risky Uses

ParseBench-2 is a scoring dataset. It was not built to train models; it is an exam that compares an existing parser's output with the answer key and produces a score. It is most useful in three places.

- **Evaluating parsers before choosing one**. A single scorer command runs all 13 subsets and returns page-level diagnostics. You can also run only the subsets closest to your own documents, such as financial tables, insurance filing tables or government forms.
- **Diagnosing by error type**. Along with the overall score, the scorer reports which error set the cap on each page. Errors that are fatal downstream, such as misread numbers, swapped headers or invented values, can be counted separately.
- **A model for designing your own scoring rules**. The procedure of assigning a severity to each error and testing with harmless-variation scenarios whether the metric penalizes the wrong things is published in the paper and the code. The authors say severities can be adjusted to suit the application.

The risky uses follow directly from the change log and the card. The first is comparing scores without a version number. The same parser has different layout scores on v2.11 and v2.12, and form and table scores may differ after v2.14. To set a score saved last month next to one run this month, both have to be rescored on the same release.

The second is mixing the data into training. A model that has seen the test pages during training will score higher on this test than its real ability warrants. The third is treating the form answers as real-world filled forms. The 500 government form pages were made by entering values into real forms, so the distribution of entries may differ from actual applications. The fourth is reading the license as covering the source documents. The dataset is distributed under Apache 2.0, but the card says only that the documents were collected from public online sources and provides a separate contact for copyright questions. Check the provenance of each document before putting it into a product.

## ParseBench-2 Leaderboard Leader LlamaParse Belongs to the Test's Operator

In its 12 November blog post "Introducing ParseBench-2," LlamaIndex ranked 41 default configurations across all six dimensions. First place went to the Agentic Plus mode of its own document parsing service, LlamaParse, with 89.8 points. The top score for a vision-language model called directly was Claude Opus 5.5's 85.7, and the top score among other companies' document parsers was Reducto's agent mode at 83.9. In the same post, the company announced its own document parsing model, OCRia-1.5, and said it powers several LlamaParse modes.

The 41 configurations break down into 18 document parsers, 14 vision models called directly and 9 open-weight models. According to the blog post, charts showed the widest spread of any dimension, with scores ranging from 1.2 to 92.6. Because the overall score is a plain average of the six dimensions, a change to the answers in one dimension can also shake up the overall ranking.

![ParseBench-2 accuracy versus cost-per-page chart ranking document parsers, showing LlamaParse Agentic Plus at 89.8 points](https://www.llamaindex.ai/blog-assets/introducing-parsebench-v2/figure-04.avif)
*▲ LlamaIndex's published cost-per-page versus score chart — the 89.8 for LlamaParse Agentic Plus, 86.0 for Agentic and 85.7 for Claude Opus 5.5 discussed in this section come from this chart | Source: [LlamaIndex, Introducing ParseBench-2](https://www.llamaindex.ai/blog/introducing-parsebench-v2)*

The company that built the test, the authors of the paper and the owner of the top product are all LlamaIndex. Because the data and scoring code are public, others can rerun the test under the same conditions. Anyone citing the leaderboard should check three things. The blog post's scores were announced the day before v2.01 came out, so none of the seventeen later revisions are reflected in them. The cost comparison in the same post lists Agentic Plus at 88.4 and Agentic at 83.4, different from the leaderboard's 89.8 and 86.0, and the post does not say why. We could not find a leaderboard re-ranked on a later release.

## Why Pebblous Watches the ParseBench-2 Revision Log

The ParseBench-2 change log records, file by file, which answer on which page was changed and why, along with the conditions each fix places on score comparison (rescoring, scorer version). Pebblous sees this log as a rare case in which quality control of an evaluation dataset's answer key is left on record, release by release, in numbers. An evaluation dataset is still a dataset, so its answer key has defects, and fixing the answers changes the scores. Seventeen releases in six weeks are also a record that the answer key at release was not a finished one.

The ISO/IEC 5259 series, the international standard for the quality of data used in AI training, requires that quality measurement results and processing history be recorded. Pebblous takes the view that this requirement applies equally to in-house evaluation sets. Evaluation sets that serve as the basis for choosing a model deserve the same scrutiny as the training data diagnosed by [DataClinic](https://dataclinic.ai). Set against ParseBench-2, three questions follow for any in-house evaluation set: which version it is on now, who changed which answer when and why, and whether score records note both the evaluation set version and the scoring code version.

<!-- stat-card -->
**Editor's Note** — Verified: the date, changes and scoring note for each release from v2.0 to v2.17, along with the scale, page counts by subset, weighting, license and copyright notice, were checked against the original CHANGELOG.md and dataset card on Hugging Face on 23 December 2026. The v2.01 entry is in the original change log. The eight authors and their affiliation, the submission date, the 3.4% and 80% statements, the 330 scenarios and the 24 excluded error types were checked in arXiv 2611.17400; the leaderboard scores, cost-section scores, 41 configurations and 50,000 monthly downloads in the LlamaIndex blog post. — Authors' claims: the assessment that the new metric agrees better with expert judgment, the calibration result that harmless variations are penalized at most 3.4% of the time, and the statement that answer fixes were checked against source documents belong to LlamaIndex and the paper's authors. — Our interpretation: reading the change log as a case of answer-key quality control, the three questions for in-house evaluation sets, and mapping the ISO/IEC 5259 record-keeping requirement onto evaluation sets are Pebblous's interpretation. We did not run the scorer ourselves to measure how scores change between releases.

Other posts in the [Data Quality series](/series/data-quality/en/) are collected on the series hub. The previous post in the same strand, [ESA Releases Gaia DR4 Star Catalog With 35 Known Issues Listed](/blog/gaia-dr4-known-issues-dataset/en/), covered a dataset released with its defect list on day one, and [RVL-CDIP Audit Finds One in Ten Document Labels Wrong](/blog/rvl-cdip-document-classification-audit/en/) covered label errors in an older document test.

## References

### Academic Papers

- 1.Doulcet, P.-L., Zhang, B., Acosta, S. G., Bron, S., Ospina, D. B., Jimeno Yepes, A., Dendumrongsup, N., & Suo, S. (2026). ParseBench-2: Severity-Aware Evaluation of Document Parsing. [arXiv:2611.17400](https://arxiv.org/abs/2611.17400) (v1, 2026-11-12).

### Datasets and Official Documents

- 2.LlamaIndex. (2026). ParseBench-2 [Dataset card]. [huggingface.co](https://huggingface.co/datasets/llamaindex/ParseBench-2) (accessed 2026-12-23).
- 3.LlamaIndex. (2026). ParseBench-2 Dataset changelog (v2.0–v2.17). [huggingface.co](https://huggingface.co/datasets/llamaindex/ParseBench-2/blob/main/CHANGELOG.md) (accessed 2026-12-23).

### Industry Announcements

- 4.Polasani, G., & Doulcet, P.-L. (2026-11-12). Introducing ParseBench-2. [llamaindex.ai](https://www.llamaindex.ai/blog/introducing-parsebench-v2) (accessed 2026-12-23).

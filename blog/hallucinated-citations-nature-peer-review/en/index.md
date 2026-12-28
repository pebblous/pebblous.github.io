---
title: Hallucinated Citations Reach 128,000 in One Year as Peer Review Misses Nearly Half
subtitle: Nature study finds 78% of fake arXiv citations got past screening
date: 2026-12-29
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Hallucinated Citations Reach 128,000 in One Year as Peer Review Misses Nearly Half

_Nature study finds 78% of fake arXiv citations got past screening_

## Executive Summary

> [!callout]
> Researchers increasingly use large language models (LLMs) to survey the literature and draft papers, and some now hand over the reference list as well. An LLM can produce a plausible title for a paper that does not exist, and these hallucinated citations can pass through submission and review into the published record. On December 23, researchers at Cornell University and UC Berkeley's Haas School of Business published a paper in Nature measuring how many such citations have entered paper repositories and how much the review stages filter out.

> The team checked the reference lists of papers posted to arXiv, bioRxiv, SSRN and PubMed Central between 2020 and 2025 against scholarly databases. Citations whose titles cannot be found anywhere have always existed at a low rate, because of typos and obscure sources. So the researchers took each repository's mismatch rate before ChatGPT as a baseline and counted only the excess above it as hallucinated. Their estimate for 2025 alone is about 128,000, which the authors describe as conservative. The fakes were not concentrated in a handful of bad papers. Depending on the repository, the share of papers containing at least one fake citation rose by 2 to 12 percentage points.

> The review stages caught only part of the problem. About 78% of arXiv's fake citations were in papers that passed pre-posting moderation. When the team traced bioRxiv preprints into journals by hand, about 46% of 134 confirmed fake citations were still in the published versions. These figures cover only citations to titles that do not exist, so citations of real papers for claims they do not support are left out. A preprint the same team posted in May put the 2025 figure at 146,932; the peer-reviewed Nature version lowered it to 128,193. We could not open the Nature paper itself, so the figures here were checked against the Berkeley Haas press release and the preprint.

> Scientific papers are data that search services and research assistant AIs learn from and cite. Contamination spread thinly over a normal error rate does not show up in checks for obvious outliers. Pebblous reads this study as an example of measuring contamination as excess over a baseline, and as an argument for moving verification forward to the submission stage.

### Key Figures

The four figures below have different denominators. 128,193 is an estimated count of fake citations across the four repositories, and 78% is the share of arXiv's fake citations found in papers that were posted. 46% comes from a hand-checked bioRxiv sample of 134 citations, and 2–12 points is a rise counted in papers, not citations.

Source: [Berkeley Haas press release (2026-12-23)](https://newsroom.haas.berkeley.edu/fake-citations-are-spreading-through-academic-research-and-peer-review-misses-nearly-half-of-them/)

<!-- stat-card -->
**128,193** — Estimated fake citations, 2025 — Four repositories combined; the authors call it conservative

<!-- stat-card -->
**78%** — Passed arXiv moderation — Share of arXiv's fake citations in papers that were posted

<!-- stat-card -->
**46%** — Survived into journals — Of 134 fake citations hand-checked in bioRxiv preprints

<!-- stat-card -->
**2–12 pts** — Rise in papers with a fake citation — By late 2025, varying by repository

## 1. LLM-Invented References Reach Google Scholar's Index

Yian Yin of Cornell, the paper's corresponding author, told phys.org that about two years ago concerns began to surface that researchers were leaning too heavily on LLMs, not only to write papers but to find references. Ask an LLM for prior work on a topic and it returns titles attached to real author names and plausible journal names. Some of those papers do not exist. Citations like these are called hallucinated citations.

According to the Berkeley Haas press release, the team found that some invented titles already appear as entries in Google Scholar, and that later papers have cited those titles again. Once one paper's fake reference enters a search index, the next researcher can take it for a real paper and cite it.

The six authors are Zhenyue Zhao, Yihe Wang, Paul Ginsparg and Yian Yin of Cornell, and Toby Stuart and Mathijs de Vaan of Berkeley Haas. Ginsparg is the physicist who founded arXiv. The paper is titled "[Large language model use distorts the scientific record with hallucinated citations](https://www.nature.com/articles/s41586-026-11457-9)."

## 2. The Cornell–Berkeley Method Uses Pre-ChatGPT Mismatch Rates as a Baseline

The researchers collected the references of papers from 2020 to 2025 on the preprint servers arXiv and bioRxiv, the social science repository SSRN, and a random sample of the life science repository PubMed Central. The press release describes the scale as "tens of millions of references from millions of papers." The May preprint says it audited 111 million references from 2.5 million papers. The Korean daily Kyunghyang Shinmun reported 5.5 million papers and about 240 million citations for the published paper. Because we could not open the Nature paper, we could not confirm the published sample size.

Each reference title was matched against major scholarly databases. Not every citation without a match is fake. Typos, formatting errors and obscure sources missing from the databases always produce some mismatches. The researchers noticed that this mismatch rate stayed stable until around late 2022, when ChatGPT was released. For each repository they took the earlier level as a baseline and estimated the excess above it as hallucinated citations.

This approach does not label individual citations as fake. It measures scale by how far the overall mismatch rate has risen above the baseline. Because each repository has its own baseline, the authors caution against reading differences between repositories as a quality ranking. What is measured is citations to titles that do not exist. Citations of real papers that do not support the claim, or that misstate their content, are not counted.

An excess estimate gives the size of the problem but cannot say which citations are fake. To see how many fakes the review stages removed, individual citations have to be confirmed. That is why the researchers checked citations one by one by hand when following bioRxiv papers into journals, as described in section 4.

## 3. 128,000 Hallucinated Citations in 2025, a Few in Each of Many Papers

The researchers estimate that 128,193 fake citations entered the four repositories in 2025. Mismatch rates began rising in late 2022 and climbed most steeply from mid-2024. The authors suggest this may reflect AI tools getting better at search around that time. "We're not yet seeing a slowdown in our data," de Vaan said in the press release. Excess mismatch rates by repository for the second half of 2025 are below.

| Repository | Field | Excess mismatch rate over baseline |
| --- | --- | --- |
| SSRN | Social science, management | 1.71% |
| arXiv | Physics, math, computer science, etc. | 0.39% |
| PubMed Central | Life sciences, medicine | 0.30% |
| bioRxiv | Biology preprints | 0.16% |

Source: Berkeley Haas press release (2026-12-23). Second half of 2025. Each repository has its own baseline, and the authors say the figures should not be read as a quality ranking.

The rates themselves are around 1% or less. What the authors emphasize is the distribution. By the end of 2025, the share of papers containing at least one fake citation had risen by 2 to 12 percentage points, depending on the repository. The authors read this as mostly many papers carrying one or two fakes each, rather than a few papers carrying dozens. In the press release's words, fake citations usually made up a small share of each paper's reference list. Across arXiv's 148 subfields, fields with more signs of AI-written text also had more fake citations.

The data also show who uses fake citations. The last authors of papers containing them had 24–55% fewer prior publications than comparison authors, so the fakes appeared more often in papers by early-career researchers and small teams. The real researchers named as authors of fake references skewed toward already prominent scientists and toward men. Compared with real citations from the same field and month, women were 26% less likely, in relative terms, to appear as authors. The authors frame these results as suggestive evidence. "LLMs amplify the bias that is already there," de Vaan said in the press release.

## 4. 78% Pass arXiv Moderation, 46% Survive From bioRxiv Into Journals

The researchers measured two checkpoints a paper goes through. The first is a preprint server's pre-posting check. At arXiv, moderators review submissions and decide whether to post them. Papers rejected by moderators had a fake citation rate 6.2 times higher than posted papers, so moderation did filter out some papers heavy with fakes. Even so, about 78% of arXiv's fake citations were in papers that passed.

The second is journal peer review. The team found bioRxiv preprints with fake citations that were later published in journals and compared them with the published versions. Of 134 citations that people checked one by one and confirmed as fake, about 46% (95% confidence interval 38.0–54.7%) were still in the published version. Review and editing removed only a little over half. With a sample of 134, the confidence interval is wide.

*▲ Diagram by Pebblous — arXiv moderation and journal peer review are measured on different samples*

"The machinery to identify these fake references is there, but journals and preprint repositories need to start using it," de Vaan said in the press release. "For this paper we have built a pipeline to check this. Journals and funding agencies could do the same." He added: "If this takes a long time, we'll have to organize a serious cleanup effort."

A Nature news feature published the same day reports that Grounded AI, a manuscript-checking company, has built a tool called Veracity that checks citations against scholarly databases and the web to flag references to papers that do not exist, are irrelevant or have been retracted. Publishers respond differently. According to the feature, Springer Nature withdraws submissions when fake citations are confirmed, while Sage and Taylor & Francis reject them or ask for revisions.

## 5. May Preprint's 146,932 Revised to 128,193 in the Nature Version

On May 8 the same team posted a preprint to arXiv, "[LLM hallucinations in the wild: Large-scale evidence from non-existent citations](https://arxiv.org/abs/2605.07723)." That version put the conservative estimate for 2025 at 146,932 fake citations. The December Nature figure is 128,193, a drop of a little more than 18,000.

Kyunghyang Shinmun reported that the figure came down because reviewers asked the authors to use observed values. We could not find this account of the revision in English-language primary sources. According to our research notes, the method for the journal survival rate also changed. The preprint gave an automated estimate of 85.3% from its bioRxiv tracking sample, while the Nature version reports 46.3% from 134 citations checked by hand.

The two versions answer the same question with different methods. 146,932 and 85.3% are the preprint's automated estimates; 128,193 and 46% are the peer-reviewed values. Mixing numbers from the two versions to say "peer review missed X%" would be wrong. The repository-level excess rates also cover different periods (August 2025 in the preprint, the second half of 2025 in the Nature version), so they are hard to compare directly. All figures in this article are from the Nature version.

## 6. Hallucinated Citations as a Data Quality Problem: Baselines and Submission-Stage Checks

References record where the evidence for each claim in a paper can be found. In training data terms, they correspond to the labels attached to each sample. Paper search services, literature summary tools and research assistant AIs take these records at face value, learning from them or offering them as grounds for their answers. If papers with fake references enter a corpus, a model trained on that corpus may cite nonexistent papers as if they were real. This connection is Pebblous's interpretation; the paper does not deal with AI training data directly.

The distribution the study found is a difficult shape for data quality work. If a few papers were contaminated, you could find the outliers and remove them. When contamination is spread as one or two items across many papers, as here, it is hard to filter at the paper level, and it shows up only as a small rise over the normal error rate. The researchers' method, taking the error rate before contamination as a baseline and measuring the excess, can also be used to track label error rates or missing-value rates.

Where the checkpoint sits also matters. In the study, about 78% got through pre-posting checks and about 46% remained after peer review. After publication, fakes spread through Google Scholar's index and repeat citation. The later the stage, the harder they are to remove. That is why de Vaan and Grounded AI talk about automated matching at submission. Those who use papers as training data face the same question: do they check a collected corpus's references against scholarly databases before training, or find out only after a model has cited a fake paper?

<!-- stat-card -->
**Editor's Note** — The Nature paper's page would not load, so we could not open the original. The 2025 estimate (128,193), the repository excess rates, the 2–12 point rise, the 78%, 6.2x and 46%-of-134 figures, the author experience and gender skew, the Google Scholar indexing cases and de Vaan's remarks were checked against the UC Berkeley Haas press release (2026-12-23). The confidence interval for 46% and the preprint's 85.3% come from our research notes. The preprint's sample size (2.5 million papers, 111 million references) and the 146,932 figure were checked against the arXiv abstract. The account of why the figure was revised appears only in Kyunghyang Shinmun's report. Publisher responses and Grounded AI's Veracity rely on a search summary of the Nature news feature. Reading references as labels, applying baseline measurement to data quality metrics, and the idea of a pre-training matching step are Pebblous's interpretation. Pebblous's [DataClinic](https://dataclinic.ai) works on diagnosing error rates in datasets, and Pebblous sees this study as a reference case for diagnosing contamination as excess over a baseline.

## Data Quality Series

This article belongs to the papers strand (DQ-2) of the Pebblous [Data Quality series](/series/data-quality/en/). The previous post in the same strand, "[PCL Learns From Label Fixes, Recovering Accuracy With a 1% Review](/blog/pcl-partially-corrected-labels-human-review/en/)," covered a method that reuses records of people correcting part of a dataset's labels for training. This one covers a study that measured how far AI has distorted the reference lists of scientific papers.

## References

### Academic

- 1.Zhao, Z., Wang, Y., Stuart, T., de Vaan, M., Ginsparg, P., & Yin, Y. (2026). "[Large language model use distorts the scientific record with hallucinated citations](https://www.nature.com/articles/s41586-026-11457-9)." _Nature_. doi:10.1038/s41586-026-11457-9.
- 2.Zhao, Z., Wang, Y., Stuart, T., De Vaan, M., Ginsparg, P., & Yin, Y. (2026). "[LLM hallucinations in the wild: Large-scale evidence from non-existent citations](https://arxiv.org/abs/2605.07723)." arXiv:2605.07723.

### Institutional Releases and Press

- 3.Counts, L. (2026-12-23). "[Fake citations are spreading through academic research, and peer review misses nearly half of them](https://newsroom.haas.berkeley.edu/fake-citations-are-spreading-through-academic-research-and-peer-review-misses-nearly-half-of-them/)." Berkeley Haas News.
- 4.Naddaf, M., & Quill, E. (2026). "Hallucinated citations are polluting the scientific literature. What can be done?" _Nature_ News.
- 5.phys.org (2026-12-23). "AI sometimes gives credit where it's not due in research citations."
- 6.Kyunghyang Shinmun (2026-12-24). "[논문 'AI 가짜 출처' 인용, 2025년에만 12만8000건](https://www.khan.co.kr/article/202612242130005)" (In Korean: "AI fake-source citations in papers: 128,000 in 2025 alone").
- 7.technology.org (2026-12-28). "[Hallucinated citations: 128,000 fake references in 2025, Nature study](https://www.technology.org/2026/12/28/hallucinated-citations-128000-fake-references-2025-nature-study/)."

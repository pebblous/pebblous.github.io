---
title: Blacklight Science Catches Random Numbers Passing as Measured Data
subtitle: A million papers checked against seed 42, with a Nobel lab on the list
date: 2026-12-20
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Blacklight Science Catches Random Numbers Passing as Measured Data

_A million papers checked against seed 42, with a Nobel lab on the list_

## Executive Summary

> [!callout]
> On December 10, the research-checking startup Blacklight Science published a list of 500 papers in which numbers reported as measurements are identical to the output of common random number generators. It got there by comparing the source data behind more than a million papers against what tools like NumPy and MATLAB produce under their most popular seeds. The same day, Dan Elton of the nonprofit Metascience Observatory posted his own scan of about 8 million papers in Europe PMC, using the same idea. He found 380 papers, and 147 of them were also on Blacklight's list. Combining the two efforts on December 17, Nature counted 740 flagged papers out of roughly 9 million.

> One of the flagged papers was a 2026 Nature study from the lab of David Baker, who shared the 2024 Nobel Prize in Chemistry. The lab apologized on December 12. Five days later it said an in-house AI review of more than 200 recent papers had turned up three more papers of concern. Springer Nature, PLOS, Frontiers and Taylor & Francis have opened inquiries. Neither Blacklight nor Elton treats a match as proof of misconduct: the numbers could be placeholder values someone forgot to delete, or simulations the authors never labeled as such.

> The method has clear blind spots. It only sees papers whose source data are posted in a machine-readable form, and it can't catch uncommon seeds or numbers typed in by hand. Even within Nature Communications, Blacklight, which read the raw data files closely, flagged papers at about six times the Observatory's rate. That is why journals with open-data mandates sit at the top of the list. Blacklight expects thousands more cases in other journals. No primary source has yet published an overall false-positive rate, and neither list has been peer reviewed.

_Current as of December 20, 2026. We read the Blacklight Science post, Dan Elton's blog post and the Institute for Protein Design statement directly. The Nature, STAT and Science articles are paywalled, so we relied on their public summaries. Both lists are still being updated, and the figures may change._

### Key Figures

<!-- stat-card -->
**500** — Papers on Blacklight Science's list — From 1M+ papers with open source data, across 136 journals

<!-- stat-card -->
**147** — Overlap between two independent scans — Observatory papers also on Blacklight's list (as of Dec 10)

<!-- stat-card -->
**0.45% · 0.073%** — Hit rates in Nature Communications — Blacklight vs. Observatory in the same journal, roughly 6x apart

<!-- stat-card -->
**200+** — Papers rechecked by the Baker lab — An AI agent review of recent papers found 3 more

## Blacklight Science's 500, the Metascience Observatory's 380, and 147 in Common

On December 10, Blacklight Science posted "[Hundreds of papers report randomly generated numbers as data](https://blacklight.science/posts/papers-report-rng-data)" on its website. "We scanned the source data of over a million papers," the post says, and in 500 of them the numbers presented as measured data match the output of a random number generator. The generators and seeds it checked against are the ones researchers reach for most often, such as NumPy with seed 42 or MATLAB on its default settings. The 500 papers are spread across 136 journals.

We covered Blacklight's first examples in the Pebblous [Data Quality Weekly, Week 51](/blog/weekly-data-quality-2026-12-18/en/#blacklight). In a 2026 PLOS One paper, the oxygen uptake figures for 15 athletes matched NumPy's seed-42 output to 14 decimal places. In a 2021 Nature paper, 78 orientation angles matched MATLAB's default generator. This report picks up from there: the second scan that appeared, the numbers behind both, and how the people involved responded over the following week.

On the same day, Dan Elton of the Metascience Observatory, a nonprofit research group, posted a separate study on his blog. Elton pulled tables, supplementary files and vector graphics out of roughly 8 million open-access papers in Europe PMC, ran the same kind of comparison, and found 380 papers. "147 of those overlap with Blacklight's initial set," he wrote. The two groups used different code on different sets of papers and still landed on the same 147.

Elton's setup was modest. He borrowed a single RTX 5090 graphics card from RaDVaC, a vaccine research nonprofit, and the full scan took 8 to 9 days. Claude Sonnet 5.5 did the first pass over the candidate hits, and Elton wrote that he was switching the screening model to Opus 5.5. On Blacklight's side, press reports say founder Derik Kauffman built the scanner in about seven weeks from existing code and AI tools such as Claude.

### 1.1. What Each Scan Covered and Found

The two scans looked at different slices of the literature. Blacklight picked only papers whose source data could be downloaded and read them in depth. The Observatory swept all of Europe PMC more broadly, whether or not the source data were posted. The Observatory also counted its results two ways, by paper (380) and by finding (423), since one paper can produce several findings. That difference in units is one reason the press has quoted different numbers.

They also differ in how much they disclosed about the generators and seeds they tested. The Observatory published which seeds it checked for NumPy, R and MATLAB, while Blacklight explained its approach through examples. The table below puts the two scans side by side.

| Item | Blacklight Science | Metascience Observatory |
| --- | --- | --- |
| Who | One-person startup (Derik Kauffman) | Nonprofit (Dan Elton) |
| Scope | 1M+ papers with open source data | ~8M open-access papers in Europe PMC |
| What it read | Source data files behind figures | Tables, supplementary files, vector graphics |
| Result (Dec 10) | 500 papers | 380 papers (423 findings: 77 tables, 237 supplementary files, 105 vector graphics) |
| Overlap | 147 papers |  |
| Compute | Not disclosed | One RTX 5090, 8 to 9 days |
| Generators and seeds disclosed | Examples such as NumPy seed 42 and MATLAB defaults | NumPy (seed 42), R (`set.seed` 1, 123, 1234 and others), MATLAB (default seed 5489, `randn` seeds 123 and 456) |

Sources: Blacklight Science post (2026-12-10, updated 12-18); Dan Elton's blog (2026-12-10). Blacklight's development time and headcount are as reported in the press.

### 1.2. From 380 to 415: The Observatory's Moving Count

Every outlet reports the same 500 for Blacklight. The Observatory's number depends on when you looked. It was 380 when Elton published on December 10. Science, on December 15, cited 389 with an overlap of about 150. When Pebblous checked the Observatory's site on December 20, the list stood at 415, because the Observatory keeps adding to it. Nature's combined figure of 740 on December 17 reflects the list as it stood that day.

| Date | Source | Observatory | Overlap | Combined |
| --- | --- | --- | --- | --- |
| Dec 10 | Dan Elton's blog | 380 | 147 | 733 (500 + 380 − 147, Pebblous calculation) |
| Dec 15 | Science | 389 | ~150 | ~750 |
| Dec 17 | Nature | List as of that date | List as of that date | 740 (of ~9M) |
| Dec 20 | Observatory website | 415 | Not published | - |

The Science and Nature articles are paywalled, so we checked them through public summaries. Some summaries of these articles give the Observatory count as 409 and the overlap as 169.

## David Baker's Lab Apologizes, Then Rechecks 200 Papers in Five Days

Blacklight's list included a Nature paper with David Baker, a 2024 Nobel laureate in chemistry, as senior author. Published in May 2026, Wang et al., "De novo design of quasisymmetric two-component protein cages," describes protein pieces of two kinds designed to lock together into hollow, cage-like structures. The problem was in Figure 2d, a distribution of particle sizes whose values matched NumPy's seed-42 output. Blacklight's post doesn't single the paper out in its text. It appears as one entry on the 500-paper list.

The Institute for Protein Design (IPD) at the University of Washington, which Baker directs, issued a statement on December 12. It said it was "very concerned" about irregularities in the paper's "electron microscopy particle size distributions and confocal imaging fluorescence intensity data," apologized to readers and the journal, thanked Blacklight, and promised a report on what had happened.

IPD has updated that statement twice since. On December 14 it said it was still working out how NumPy-generated values got into the paper, and it remeasured the Figure 2d particle sizes by hand from 67 electron micrographs, posting the annotated images. The fluorescence intensity data are being investigated separately by a collaborating lab. On December 17, the lab and IPD said they had started an in-house review using AI agents, analyzed more than 200 papers from recent years, and narrowed the papers of concern to four: the Wang et al. Nature paper plus three papers by Zhang et al. published in 2024 and 2025 in Cell Chemical Biology, Nature Chemical Biology and Nature Biotechnology. "As senior author I take full responsibility for these inaccuracies," Baker said in the statement.

![Particle diameter distributions hand-remeasured from electron micrographs, across five target cone angles from 8 to 40 degrees](https://www.ipd.uw.edu/wp-content/uploads/2026/12/image-1024x910.png)
*▲ IPD's hand remeasurement of particle sizes from 67 electron micrographs, replacing Figure 2d | Source: [Institute for Protein Design statement](https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/)*

Here is the sequence of events, drawn from the IPD statements and Blacklight's post.

- May 2026Wang et al. publish the protein cage design paper in Nature
- Dec 10Blacklight Science releases its 500-paper list; the paper's Figure 2d values match NumPy seed-42 output
- Dec 12IPD statement: expresses concern, apologizes to readers and the journal, promises a report
- Dec 14IPD update: Figure 2d remeasured from 67 electron micrographs with annotated images posted; fluorescence data under separate review by a collaborating lab
- Dec 17IPD update: in-house AI agent review of 200+ papers, four papers of concern disclosed (one by Wang et al., three by Zhang et al.), Baker takes "full responsibility"

Sources: Institute for Protein Design statement (2026-12-12, updated 12-14 and 12-17); Blacklight Science post.

STAT's December 14 headline referred to three Baker papers. According to several reports, only one Baker paper was on Blacklight's list, and the others were pointed out on X (formerly Twitter) by other researchers after Blacklight's announcement. Whether the papers STAT had in mind are the same three Zhang et al. papers IPD named on December 17 has not been confirmed. As of December 20, there is no retraction notice on the Wang et al. paper.

## Springer Nature, PLOS and Frontiers Open Inquiries as Two Frontiers Papers Head for Retraction

Nature reported on December 17 that Springer Nature, PLOS, Frontiers and Taylor & Francis had begun looking into the flagged papers. PLOS, Springer Nature and Frontiers said they are considering adding similar data-checking tools to peer review. According to the article, more than 250 of the papers flagged across the two scans come from Springer Nature titles. A Frontiers spokesperson said "a number of authors are highly represented," meaning some names show up on the list more than once, and that the publisher is looking into it.

Chris Graf, research integrity director at Springer Nature, told STAT that automated flags need careful human judgment but can point editors to papers worth examining. Nature also noted that both reports went online on December 10 and 11, have not been peer reviewed, and that not every flagged paper has been checked by a person.

Some papers are already on the way to retraction. Elton had contacted several journals in November, before going public, and wrote on his blog that two papers in Frontiers journals have entered the retraction process. In one case the journal decided fairly quickly to retract and a formal notice is pending. In the other, the authors agreed to retract. Blacklight's 500 are in a different position: according to its post, none of them carries a correction or retraction notice in Crossref, the registry for scholarly publications.

Blacklight is revising its list as well. On December 16 it added authors' responses, on December 17 it rechecked entries and corrected some, and on December 18 it updated entries and published the code combinations ("recipes") that reproduce the values. Blacklight says it doesn't know how the numbers got into each paper, and states, "we make no claims about intent."

For scale: according to the Retraction Watch database, worldwide retractions came to about 13,000 in 2023, a year that included one publisher's mass retraction, and ran at 5,000 to 6,000 a year in 2024 and 2025. The 740 papers from the two scans are not retractions. They are a list of papers that need investigating.

## What Dan Elton's 34 Hand Checks Say About the Reach of an RNG Match

Both scans ask the same question: can the numbers in a paper be regenerated from a known generator function and seed? When the answer is yes, dozens of values match at once, down to many decimal places. Elton explains on his blog that he set his threshold so the chance of a single coincidental match is about 5.7×10⁻¹⁴, and the chance of even one coincidental match across the entire scan is below one in 10,000. Spotting duplicated images requires a person to judge how alike two pictures look. Here, you only have to regenerate the same sequence and show it.

A matching sequence is not always a problem. Simulated values that the study design calls for and the authors disclose, jitter added so plotted points don't overlap, and random imputation of missing values are all legitimate uses. Blacklight says it removed such cases by hand. Elton wrote that at publication he had personally reviewed 34 cases and found the AI screen correct in 33, and by the time of Nature's report the number checked by hand had grown to 39. Neither group has published a false-positive rate for its full list.

### 4.1. Values the Check Can't See

The method only finds generators and seeds that are in its lookup table. The following are outside its reach from the start.

- Values produced with an uncommon seed or a generator the researcher wrote themselves
- Random values that were later rounded, converted to other units or sorted, changing the sequence
- Numbers a person simply made up
- Image manipulation or reused figures
- Papers whose source data aren't posted, or are posted only in hard-to-parse formats such as figures inside a PDF

Elton noted that the fingerprints of generator use have shifted over time. By his observation, cases pairing Python with seed 42 began rising around 2022. He mentioned a popular explanation, that coding agents tend to default to Python and seed 42, but did not test it with numbers. Science reported that papers from before 2021 more often showed traces of MATLAB's default generator.

### 4.2. Three Rates, Three Different Denominators

The rates quoted in this story have different denominators. The share of scanned papers that got flagged, Blacklight's estimate of the true rate, and Elton's scenario-based estimates can't be compared on one line. Because its check only catches common generators and seeds, Blacklight estimates that the real share of empirical papers presenting random numbers as data is above 1%. It also wrote that this share has doubled in the past year and that AI tools appear to have made fabrication easier, but it has not published the figures behind those claims.

| Metric | Value | Denominator | Source |
| --- | --- | --- | --- |
| Share of scanned papers flagged | Under 0.01% | ~9M papers across both scans | Nature (12-17) |
| Share of scanned papers flagged | ~5 per 100,000 | Observatory's ~8M papers | Elton's blog |
| Estimated true rate | Above 1% | All empirical papers (excluding legitimate use) | Blacklight's own estimate, basis not disclosed |
| Scenario estimates | 0.05% to 2% | Varies by assumption | Elton's personal estimate |

The share of scanned papers flagged is not a false-positive rate. Assuming a conservative hit rate of 0.025%, Elton calculated that there could be about 16,500 unreported papers with random-number data across the scholarly literature.

Compared with established integrity checks, the hit rate here is far lower. In a 2016 mBio study, microbiologist Elisabeth Bik and colleagues examined the figures in 20,621 biomedical papers and found inappropriate image duplication in 782 (3.8%). The share caught by RNG matching is two orders of magnitude lower, but the evidence is sharper, because anyone can regenerate the same sequence.

The resources behind each check also differ. Image screening has reached the point where publishers buy commercial tools and run them before publication. The American Society for Microbiology (ASM) reported that a 2025 pilot of Imagetwin's automated screening across 15 journals found image-related concerns in 410 of 2,627 submitted papers (15.6%). The RNG checks were run by a one-person startup and a small nonprofit: one graphics card for 8 to 9 days at the Observatory, and about seven weeks of development at Blacklight. That cost gap goes some way to explaining why PLOS, Springer Nature and Frontiers say they are considering similar data-checking tools in peer review.

## 168 Papers From Nature Communications: Journals That Opened Their Data Were Checked First

Of Blacklight's 500 papers, 168 were published in Nature Communications, about a third of the total. Next came PLOS One with 47, Nature with 20, PeerJ with 19, Communications Biology with 14 and Scientific Reports with 12. The rest are scattered across 130 other journals. The chart below shows the six journals with the most papers.

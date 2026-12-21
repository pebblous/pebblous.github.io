---
title: Removing Duplicates From Face Dataset MS1MV3 Cuts Training Steps by 23.7%
subtitle: Deleting 15% of photos as duplicates beats deleting as many at random
date: 2026-12-22
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Removing Duplicates From Face Dataset MS1MV3 Cuts Training Steps by 23.7%

_Deleting 15% of photos as duplicates beats deleting as many at random_

## Executive Summary

> [!callout]
> Removing duplicate photos from MS1MV3, a widely used face recognition training set, shortens the training needed to reach the same accuracy by about a quarter, according to a controlled experiment. In the arXiv paper "[Different Defects, Different Effects: A Controlled Audit of Face Recognition Training Data](https://arxiv.org/abs/2610.28766)" (accepted at WACV 2027), Ana Dias, João Ribeiro Pinto, Hugo Proença and João C. Neves of the University of Beira Interior in Portugal and Amadeus sort the defects left in MS1MV3 into five kinds: exact and near-duplicate photos, one person split across two identity folders, badly cropped faces, several faces in one image, and invalid images that are not photos of people. MS1MV3 is a cleaned release of MS-Celeb-1M, the dataset Microsoft took down in 2019.

> The paper reports that a run trained after removing 15.44% of the photos as duplicates, with a perceptual-hash distance of 7 or less as the cutoff (D7), reached the original run's best validation performance in 23.7% fewer steps. Adding identity merging raised the saving to 24.3%. A control that removed the same number of photos at random within each identity did not reach that performance within 250,000 steps. The authors take this contrast as evidence that which photos are removed matters more than how many. Mean validation accuracy was 97.20% for the original and 97.27% for D7, a gap of 0.07 points.

> Fixing more defects did not produce better results. Widening the duplicate cutoff to 9 and removing 19.77% of photos gave no saving (−1.3%), and removing bad crops, multi-face images and invalid images together let only one of two seeds reach the baseline. The experiment used one architecture, IResNet-50, and two seeds, and the standard deviation of the saving reaches ±14.6% in some conditions. The paper says people checked random samples to estimate detection precision, but those figures sit in the supplementary material.

## Five Defects Left in MS1MV3, the Cleaned MS-Celeb-1M With 5.18 Million Photos

MS-Celeb-1M is a face recognition training set Microsoft released in 2016. It gathered about 10 million photos of about 100,000 celebrities through web search. Microsoft stopped distributing it around June 2019, when the Financial Times reported on the collection of photos without the subjects' consent, but copies kept circulating in the research community. MS1MV3 is the cleaned version of MS-Celeb-1M distributed by InsightFace, an open-source face analysis project, and it is widely used to train ArcFace-family face recognition models.

The MS1MV3 copy the paper audited holds 5,179,510 photos of 93,431 identities, stored as already aligned face crops. The authors report that five kinds of defects remain in this once-cleaned data. The table below lists the detection rules and the scale the paper reports. Percentages are shares of all photos; identity percentages are the share of identities with at least one affected photo.

| Defect | Detection rule in the paper | Scale |
| --- | --- | --- |
| Exact and near-duplicates | Photos whose perceptual hash (PHash) Hamming distance is at or below a cutoff τh form one group; only the largest file in each group is kept | 473,525 groups at τh=7, 15.44% of photos removed (11.66% at τh=5, 19.77% at τh=9) |
| Identity splits | One person filed under different identity folders. Candidates have a cosine similarity of 0.70 or more between folder embedding centroids and pass a two-way cross-check | 1,887 groups covering 3,850 folders. Deleting the folders removes 1.03% of photos |
| Bad crops | Black padding at the image border covers 10% of the central face region, 20% of the face box, or 10% of the face box plus two or more landmarks | 0.55% of photos, 20.98% of identities |
| Several faces in one image | The SingleFacePresent measure from the face quality tool OFIQ: the second-largest face area divided by the largest exceeds 0.15 | 0.24% of photos, 8.30% of identities |
| Invalid images | The visual question answering model BLIP answers no to "is this a real photo of a person" or yes to any question about a cartoon, drawing, painting or statue | 0.98% of photos, 22.95% of identities |

Source: Dias et al. (arXiv:2610.28766), section 3 and tables 1–2.

By volume, duplicates dominate. At τh=7 about 800,000 photos are removed as duplicates, while bad crops, multi-face images and invalid images each make up less than 1% of the photos. Bad crops and invalid images, however, turn up in about one identity in five. The authors fixed identity splits in two ways: merging (ID-M), which keeps every photo and gives the split folders one label, and deletion (ID-D), which keeps only one representative folder. Merging cut the identity count from 93,431 to 91,468.

Table 1 of the paper shows that the IV variant, which removes bad crops, multi-face images and invalid images together, keeps 5,088,730 photos, 1.75% fewer than the original. IC→ID-M→D7, which removes invalid images, merges identities and removes duplicates in that order, cuts the photo count by 16.61%. The paper does not give an overall share of defective photos in MS1MV3. Pebblous reads these numbers to mean that even in a release that had already been cleaned once, three cleaning steps took out about one photo in six. The word "cleaned" in a dataset's name is no guarantee that it is free of duplicates.

## IResNet-50 and ArcFace Trained Per Defect, Measured by Steps to Baseline

The authors built variants of the training data that fix one defect, or several in sequence, and trained a model on each under identical settings. The model is IResNet-50 producing 512-dimensional embeddings, with the ArcFace loss (margin 0.5, scale 64). Inputs are 112×112, the batch size is 512, and SGD runs for 250,000 steps from a learning rate of 0.1, divided by ten at 80,000 and 140,000 steps. Each variant was trained with two seeds.

Validation ran every 1,000 steps on five benchmarks: LFW, CALFW, CPLFW, AgeDB and CFP-FP. The paper's efficiency measure is the first step at which a variant reaches the original run's best validation performance. The original hit its best performance at 208,000 steps on average (±7,100), and variants that did not reach it within 250,000 steps were recorded as not reaching it. IJB-B and IJB-C, which were not used for checkpoint selection, served as a separate evaluation of recognition rates at very low false match rates.

The control, R-D7, removed the same number of photos as D7, taking the same count from each identity at random. The design matches the amount removed and its spread across identities, and changes only what was removed. The authors say people checked random samples drawn from the identity-split and invalid-image detections, and they report the resulting precision in the supplementary material.

## Deduplicated D7 Reaches MS1MV3 Baseline Accuracy in 23.7% Fewer Steps

According to Table 3 of the paper, the largest savings came from ID-M→D7, which merges identities and then removes duplicates (24.3%), and from D7, which removes duplicates only (23.7%). ID-M alone and IC, which removes only invalid images, each saved 21.8%. In the table below, accuracy is the mean over the five validation benchmarks, and steps and savings are the mean ± standard deviation over two seeds.

| Variant | Defect fixed | Mean accuracy (%) | Steps to baseline | Saving |
| --- | --- | --- | --- | --- |
| Original | None | 97.20±0.02 | 208,000 | — |
| ID-M→D7 | Identity merge, then deduplication | 97.26±0.01 | 157,500 | 24.3±2.9% |
| D7 | Deduplication (τh=7) | 97.27±0.01 | 158,500 | 23.7±5.0% |
| ID-M | Identity merge | 97.23±0.04 | 162,500 | 21.8±5.0% |
| IC | Invalid images removed | 97.23±0.04 | 162,500 | 21.8±3.7% |
| IC→ID-M→D7 | All three in sequence | 97.25±0.02 | 168,000 | 19.0±13.6% |
| ID-D | Split identity folders deleted | 97.23±0.01 | 184,000 | 11.3±14.6% |
| D9 | Deduplication (τh=9) | 97.22±0.00 | 211,000 | −1.3±10.8% |
| D5 | Deduplication (τh=5) | 97.22±0.02 | Only one seed reached it | — |
| IV | Bad crops, multi-face and invalid images removed | 97.19±0.01 | Only one seed reached it | — |
| R-D7 | Same number as D7 removed at random | 97.18±0.01 | Neither seed reached it | — |

Source: Dias et al. (arXiv:2610.28766), tables 1 and 3. Step counts are the table's thousand-step values (e.g. 158.5k).

The accuracy differences are small. The mean gap between the original and D7 is 0.07 points; by benchmark, CPLFW moved the most, rising 0.29 points from 92.91% to 93.20%, while CFP-FP slipped 0.02 points from 98.92% to 98.90%. Most of the effect the paper reports for deduplication lies in training cost rather than accuracy. D7 needed about 50,000 fewer steps than the original to reach baseline performance.

IC→ID-M→D7, which fixes three defects, saved 19.0%, less than D7, and its standard deviation grew to ±13.6%. Within the same identity-split defect, deleting folders (ID-D, 11.3%) saved about half as much as merging them (ID-M, 21.8%).

![Paper's own figure comparing accuracy change and training-step savings across four interventions: duplicate removal (Dup), identity merge (ID-M), invalid content removal (IC), and invalid image removal (IV)](https://arxiv.org/html/2610.28766v1/teaser.png)
*▲ The paper's own summary of per-intervention effects — duplicate removal (Dup) leads on both accuracy and training-step savings, while invalid-image removal (IV) alone shows no gain | Source: Dias et al., [arXiv:2610.28766](https://arxiv.org/abs/2610.28766) Figure 1*

## Random-Removal Control R-D7 Misses Baseline Within 250,000 Steps

The control R-D7 removed as many photos as D7, yet neither seed reached the original's best performance. Its best validation point came at 230,000 steps on average (±14,100), with mean accuracy of 97.18%, below the original's 97.20%. The authors included this control because a smaller dataset training faster cannot by itself explain D7's saving. The paper does not, however, explain why removing duplicates brings convergence forward. In section 5.1 the authors only write that the improvement is "associated with targeted duplicate removal rather than image removal alone." The paper's conclusion states that "the effect of dataset cleaning is strongly defect-dependent."

Changing the duplicate cutoff did not move results in one direction. D5, which removed less (11.66%), reached baseline with only one seed, and D9, which removed more (19.77%), saved −1.3%, finishing later than the original. D5 and D9 both had a mean accuracy of 97.22%. IV, which removed bad crops, multi-face images and invalid images together, also reached baseline with only one seed. The paper reports that IC, which removed invalid images only, gained more clearly than IV, and adds the conjecture that invalid images may interfere with identity learning. The authors write that removing more photos or fixing more defect categories does not necessarily yield better training data.

The separate IJB-B and IJB-C evaluation was mixed as well. On IJB-B at a false match rate of one in a million, D7 scored 39.48% against the original's 38.27%, but at one in ten thousand the original edged ahead, 95.06% to D7's 94.90%. According to the paper, on IJB-C at one in ten thousand and one in a thousand, every variant evaluated matched or beat the original or stayed within 0.05 points, with ID-M→D7 the strongest. The comparison is not like for like: the authors say the original was evaluated at the step of its best validation performance, while the variants were evaluated at earlier steps around the point where they reached that performance.

The paper also states the conditions that limit these results. The experiment used one dataset, MS1MV3, one architecture, IResNet-50, and two seeds per variant. In some conditions, such as ID-D (±14.6%), IC→ID-M→D7 (±13.6%) and D9 (±10.8%), the standard deviation is about as large as the saving itself or larger. The paper says the identity-split detection parameters were fixed after candidate pairs were inspected by eye. It has no dedicated limitations section.

## MS1MV3's Five Defects Against ISO/IEC 5259-2 Quality Characteristics

The Dias et al. paper does not mention ISO/IEC 5259, the standard series on data quality for machine learning. The mapping below is Pebblous's interpretation, matching the paper's defect definitions against the quality measures of ISO/IEC 5259-2. Measure names follow Pebblous's [ISO 5259-2 cheat sheet](/project/ISO5259/5259-2-cheetsheet-01/en/).

| Defect in the paper | Closest ISO/IEC 5259-2 measure | Fit |
| --- | --- | --- |
| Exact and near-duplicates | Consistency · Con-ML-1 data record consistency (share of duplicate records in a dataset) | Direct |
| Identity splits | Consistency · Con-ML-2 data label consistency (whether similar items carry the same label) | Direct |
| Invalid images | Consistency · Con-ML-4 semantic consistency | Partial |
| Bad crops | Accuracy · Acc-ML-2 semantic data accuracy | Loose |
| Several faces in one image | Accuracy · Acc-ML-7 data label accuracy (one identity label per image) | Loose |

Pebblous's interpretation. The Dias et al. paper does not address ISO/IEC 5259.

Pebblous sees deduplication and identity splits as the defects that touch 5259-2 most directly. Con-ML-1 is defined as the share of duplicate records in a dataset, and Con-ML-2 asks whether similar items carry the same label. An identity split, where photos of one person carry two identity labels, is one form of the inconsistency Con-ML-2 targets. Pebblous reads invalid images as partly covered by Con-ML-4, since they depart from the dataset's semantic requirement of real photos of human faces.

In Pebblous's view, 5259-2 has no dedicated measure for bad crops or for several faces in one image. A bad crop is a photo whose content is hidden by padding, and multiple faces create ambiguity in a structure that attaches one identity label to each photo. Neither defect showed a separate effect in this paper either. Pebblous notes that the clearest gain from fixing came from duplicates, a defect for which the standard already defines a measure. That observation rests on five defects in one dataset, so it is too early to generalize.

5259-2 specifies how to count the share of duplicates, but not what that share changes in training cost or accuracy. The paper's R-D7 control measures that gap. Pebblous thinks a quality report is more useful in practice when it puts "what share is duplicated" next to "which cutoff was used to remove them, and how much shorter training became to reach the same performance." The paper's D5, D7 and D9 results show that, even on the same data, the effect depends on the cutoff used to call a photo a duplicate.

<!-- stat-card -->
**Editor's Note** — The paper's authors, affiliations and venue, the detection rules and scale of the five defects, the experimental setup, the accuracy, steps and savings in Table 3, and the IJB results with their evaluation points were confirmed on the arXiv abstract page and in the HTML full text (v1). Detection precision is in the supplementary material and is not reported here. The account of MS-Celeb-1M's withdrawal in 2019 is background that relies on press reports from the time. The ISO/IEC 5259-2 mapping and the statements about quality report formats are Pebblous's interpretation. Pebblous DataClinic is a service that diagnoses duplicates and outliers in datasets, and the paper's duplicate and invalid-image detection overlaps with its diagnostic items.

## Data Quality Series

This article belongs to the papers strand (DQ-2) of the Pebblous [Data Quality series](/series/data-quality/en/). The previous post in the same strand, "[SafeDecontam Removes Leaked Test Questions Under a Cap on Wrong Deletions](/blog/safedecontam-benchmark-decontamination-damage-budget/en/)," covered how often clean documents get deleted by mistake when documents are removed from training data. "[RVL-CDIP Audit Finds One in Ten Document Labels Wrong](/blog/rvl-cdip-document-classification-audit/en/)" is another re-audit of a widely used public dataset. The most recent post in the series is "[Korea's Public Data Quality Certification Starts Scoring Metadata for AI](/blog/public-data-quality-certification-2026-metadata/en/)."

## References

### Primary source

- 1.Dias, A., Pinto, J. R., Proença, H., & Neves, J. C. (2026). "[Different Defects, Different Effects: A Controlled Audit of Face Recognition Training Data](https://arxiv.org/abs/2610.28766)." arXiv:2610.28766. Accepted at WACV 2027.

### Related Pebblous material

- 2.Pebblous. "[15 AI Data Quality Metrics You Need to Know](/project/ISO5259/5259-2-cheetsheet-01/en/)." Pebblous Blog.

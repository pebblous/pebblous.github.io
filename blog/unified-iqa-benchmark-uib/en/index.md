---
title: Unified IQA Benchmark Merges 14 Image Quality Datasets; No Metric Reaches Human Agreement
subtitle: Top metric tracks human raters at 0.84, but 0.57 within one distortion
date: 2026-12-31
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Unified IQA Benchmark Merges 14 Image Quality Datasets; No Metric Reaches Human Agreement

_Top metric tracks human raters at 0.84, but 0.57 within one distortion_

## Executive Summary

> [!callout]
> Teams that build video codecs or image restoration and generation models cannot have people look at thousands of outputs, so they score them with automatic image quality metrics such as PSNR, SSIM and LPIPS and pick models by those scores. The Unified IQA Benchmark (UIB) is a new test bed for comparing fairly how closely those metrics follow human eyes. Researchers from the University of Valencia in Spain and the University of Bristol in the UK posted their paper to arXiv on December 16 and released, on GitHub under the MIT license, labels that put 14 human-rated image quality datasets on a single scale, together with evaluation code.

> According to the paper, every dataset uses its own score scale, so until now metrics have been compared by separate correlations per dataset. Without running any new experiments, the researchers placed 8 datasets (17,446 distorted images) on one scale called JOD and also computed a ceiling: the agreement you would expect if a different experiment collected the same scores again. Across 21 automatic metrics, the best ones correlated with human scores at 0.83 to 0.84 over all test images, below the ceiling of 0.92. Within groups of images that share the same distortion type and strength and differ only in the source photo (cells), even the top metric, TOPIQ-FR, fell to 0.57 (ceiling 0.89), and it reached the level of a single human observer in 60% of cells.

> Some points need checking. The authors state that the cross-experiment ceiling is a conservative lower bound. For datasets that share few distortions with the reference dataset TID13, the conversion factor to the common scale is uncertain, and UIB inherits the limits of its source data, such as small observer counts and uncontrolled viewing distance. The same metric produced correlations anywhere from 0.73 to 0.85 depending on the software library and input size. The results apply only to 8-bit natural images and to metrics that compare against the original.

## 1. Valencia and Bristol Researchers Release the UIB Image Quality Benchmark

Seven researchers from the University of Valencia's Image Processing Lab and the University of Bristol posted the paper "The Unified IQA Benchmark: a common scale, ceilings and evaluation by components for full-reference image quality datasets" (2612.26873) to arXiv on December 16, 2026, and revised it to version 2 the next day. The paper has been submitted to the journal Displays. Labels, splits and evaluation code are in the GitHub repository `Rietta5/uib-benchmark`.

UIB covers metrics that place an original image next to a distorted one and score how much quality was lost (full-reference IQA). The ground truth is a set of human scores collected by asking people how objectionable a distortion such as noise, blur, JPEG compression or a color shift looks compared with the original. The researchers gathered 14 public datasets of this kind. Eight of them, in which the original clearly sits at zero and each original comes with several distortion strengths, were merged onto one scale as Tier A: TID13, LIVE, KADID-10k, CSIQ, RAID, PieAPP (test split), KonFiG-IQA and CID:GD.

Tier A contains 17,446 distorted images, 79 distortion types and 430 cells. A cell is the group of images at one strength of one distortion type: the images in a cell share the distortion and its strength and differ only in the source photo. The other 6 datasets (PIPAL, BAPPS, TID08, CID:IQ, CCEID, CIFAR-30) have scales that do not line up, so they were not merged and serve as external tests (Tier B) that use only the ranking within each dataset. On top of this, the paper evaluated 21 automatic metrics, from classic ones such as PSNR and SSIM to deep-feature metrics such as LPIPS, DISTS, TOPIQ-FR and A-FINE.

*▲ A cell groups images that share a distortion type and severity and differ only in the source photo. Overall correlation mixes many cells; within-cell correlation looks at just one | Pebblous original diagram*

## 2. How UIB Puts 14 Sets of Human Scores on One JOD Scale

The paper's introduction notes that image quality datasets differ widely in both size and collection method. KADID-10k gathered 30 crowd ratings for each of its 10,125 distorted images, while TID13 collected about 500,000 paired comparisons, mostly in the lab. CID:GD and CCEID have 392 and 104 images respectively. Score formats also differ: mean opinion scores (MOS), difference scores (DMOS), paired-comparison rankings and z-scores. The authors point out that the field has reported one correlation per dataset and called the metric with higher numbers on more datasets the better one. The paper's complaint is that metrics are trained and tested across different datasets without anyone checking whether those datasets measured the same thing on the same scale.

The common scale the researchers chose, JOD (just-objectionable difference), is a unit introduced by Pérez-Ortiz and Mantiuk. When two images are shown and observers pick one, a 75% preference for one side means the two images differ by 1 JOD. The paper explains that JOD is a unit of preference, asking which image looks better, rather than a detection threshold that asks whether a difference is visible. TID13 and LIVE had already been converted to JOD in an earlier merged dataset, UPIQ.

The remaining 6 datasets were each converted with a single factor (β). For each dataset, the researchers picked the distortion types it shares with TID13 and set the factor so that both datasets give the same score where pixel error (RMSE) is equal. KADID-10k shares 14 types, so its factor is stable; PieAPP and KonFiG-IQA share only 2. RAID was shown at twice TID13's pixels per degree of visual angle, so its RMSE was corrected, and CID:GD, which shares no types, was anchored through RAID's rotation distortion. The researchers then merged each dataset's distortion levels with others of similar strength to form cells. Of the 430 cells, 68 hold images from two or more datasets, 6,794 images in all (39% of Tier A).

The paper separately measured the mismatch between experiments that survives this merging. The ranking of which distortions are more visible largely carried over between datasets (relative to TID13: KADID-10k 0.73, LIVE 0.80, CSIQ 1.00). How visible they are, though, varied by about 20% across datasets (standard deviation of log sensitivity 0.19), and neither measurement noise nor the choice of source images explained it. The authors write that this difference cannot be removed by a single per-dataset factor or by any monotonic transform.

## 3. UIB's Three Reference Points: Noise Ceiling, Cross-Experiment Ceiling, One Observer

If experiments disagree, a metric that matches one dataset's mean scores perfectly is not necessarily a good metric. It may simply be tracking that experiment's own conditions. So the paper sets three reference points against which to read metric scores. The first is the noise ceiling: the highest correlation with the published mean scores that a model knowing the true mean could achieve, counting only the measurement error that comes from a finite number of observers. The second is the cross-experiment ceiling: the agreement expected if another lab measured the same conditions again, which reflects the mismatch between experiments described in the previous section. The third is the single-observer baseline: how well one observer agrees with the mean of the rest.

According to Table 3 of the paper, across all of Tier A the noise ceiling is 0.99, the cross-experiment ceiling 0.92 and the single observer 0.79. Inside cells all three drop: noise ceiling 0.95, cross-experiment ceiling 0.86, single observer 0.50. The authors state that the cross-experiment ceiling is a lower bound that understates the true value and say they will work out its exact form in a later version. Within-cell ceilings vary a lot by dataset; the within-cell noise ceiling is 0.91 for TID13, 0.88 for KADID-10k and 0.70 for RAID.

The authors report that on single datasets some metrics exceed the cross-experiment ceiling. On LIVE and CSIQ the overall correlation does, and on KADID-10k, TOPIQ-FR, which was trained on that data, exceeds the ceiling in every grouping. The paper reads this as metrics tracking conditions seen only in that experiment. On UIB as a whole, no metric reached the ceiling.

## 4. UIB Results: 21 Metrics Correlate at 0.84 Overall and 0.57 Within Cells

The researchers split the data 80% training and 20% test by source photo. The same Kodak originals appear in TID13, TID08, RAID and LIVE, so splitting by distorted image would put the same photo in both training and test. Correlation was measured as the Spearman correlation of raw scores, without the logistic fitting that is customary in quality assessment. The authors give their reasons in recommendation 2: the logistic function is fitted separately to each test set, hides how a metric's score grows with distortion strength, and yields results that do not reproduce well across studies. Over the full test split, the best metrics (TOPIQ-FR, A-FINE and the PieAPP metric) correlated at 0.83 to 0.84.

The paper also measured why overall correlations come out high. PSNR alone, which measures only the size of the distortion, reaches a rank correlation of 0.57 over all Tier A images. Simply getting right that stronger distortion means a worse score lifts the overall correlation a long way. In their conclusion, the authors write that overall correlation mostly measures which distortion is present. Inside a cell the distortion size is nearly constant (RMSE coefficient of variation 0.27, against 0.86 overall), so what remains is how differently the same distortion looks depending on the content of the source photo.

The "evaluation by components" in the paper's title is the authors' answer to this problem. In their view, a single correlation mixes three different questions: which distortions are more visible, how scores grow with distortion strength, and which images are more sensitive to the same change. So the paper reports each metric's correlation in four groupings: overall correlation across all distorted images, between-cell correlation comparing mean scores per dataset, distortion type and strength, correlation within a single distortion type, and within-cell correlation where only the source photo changes. The authors explain that within-cell evaluation asks the same thing as error consistency for classification models: after removing the easy part, the type and strength of distortion, do the metric and the observers still make the same call on the same image?

The table below reproduces the ceilings, human baselines and metric scores for all of Tier A and within cells from Table 3 of the paper. Here the best untrained metric means the best (LPIPS) among the 11 metrics that were not trained or tuned on any Tier A dataset.

| Tier A (all datasets merged) | Overall | Within cell |
| --- | --- | --- |
| Noise ceiling | 0.99 | 0.95 |
| Cross-experiment ceiling | 0.92 | 0.86 |
| Single observer (vs. mean of the rest) | 0.79 | 0.50 |
| Two observers with each other | 0.64 | 0.29 |
| Best untrained metric (LPIPS) | 0.76 | 0.48 |
| TOPIQ-FR (trained on KADID-10k) | 0.87 | 0.68 |

Source: [arXiv 2612.26873v2](https://arxiv.org/abs/2612.26873v2), Table 3. All distorted images, median per grouping. The TOPIQ-FR values include the KADID-10k images used to train it.

TOPIQ-FR's within-cell 0.68 includes its own training data. The figures in the paper's abstract and conclusion are measured on images that exclude the data each metric was trained or tuned on. Under that condition TOPIQ-FR's within-cell correlation is 0.57 (ceiling 0.89), and it reaches the single-observer level in 60% of cells. The other metrics scored 0.25 to 0.51 within cells. Counting only the 174 cells of the test split, TOPIQ-FR reached the single-observer level in 76% of cells, DISTS in 64% and PSNR in 33%.

Cell-level results split sharply by distortion type. According to the paper, the best metrics reached the single-observer level in most noise, blur, compression and color cells, but in the 10 cells of geometric distortions, which warp the whole image, no metric reached it in more than two cells. The authors write that this cell count depends more on the distortion type than on the metric.

Splitting into groupings also exposes a trade-off that a single correlation hides. The researchers trained a linear combination of the 21 metrics with four different training objectives. A combination trained to reduce error over all images reached an overall correlation of 0.92 to 0.93, above TOPIQ-FR alone (0.87), but its within-cell correlation fell short of TOPIQ-FR. Training to reduce only within-cell error raised the within-cell correlation and pulled the overall correlation down to TOPIQ-FR's level. The authors write that no training objective leads in every grouping, and that the target grouping must be chosen first before cross-validation can pick the weights.

Implementation differences were larger than differences between metrics. According to recommendation 4 of the paper, when the full TID13 images were fed in at their published size, DISTS had a rank correlation of 0.73 in the pyiqa library and 0.83 in the piq library, and 0.85 when the images were shrunk to 256 pixels on the short side before going into pyiqa. The authors write that a gap of this size exceeds most of the differences between metrics in Table 6. In the Tier B external tests, the Tier A metric ranking held at 0.81 on PIPAL, which contains new distortions, but failed to predict the ranking at all on CIFAR-30, with its 32×32 low-resolution images, and on CCEID, which asked about preference rather than quality.

## 5. UIB Size, Collection, Labels, License and Known Flaws

The specifications below, confirmed from the paper and the GitHub repository README, are grouped into five items. The license differs between what UIB created and what it takes from the source data.

| Item | Unified IQA Benchmark (UIB) |
| --- | --- |
| Size | 14 public image quality datasets. Tier A's 8 datasets: 17,446 distorted images, 79 distortion types, 430 cells (529 sub-cells). Tier B's 6 datasets (PIPAL, BAPPS 2AFC and JND, TID08, CID:IQ at 50 cm and 100 cm, CCEID, CIFAR-30) are for ranking tests. 80% training / 20% test split by source photo; BAPPS keeps its official split |
| Collection | No new human experiments. Human scores published by each dataset are recomputed. For CIFAR-30 only, the scale is rebuilt from per-observer win counts in the source data and 300 noise images are regenerated with a fixed seed. Images are used at their published pixels and are not resized |
| Labels | Tier A on the JOD scale (1 JOD = 75% preference for one side in a paired comparison; original = 0). TID13 and LIVE use UPIQ values; the other 6 datasets are converted with a factor β fitted on distortion types shared with TID13. Each image carries a standard error; for CSIQ, PieAPP, KonFiG-IQA and CID:GD, which have none, it is imputed as a fixed fraction of score spread (κ=0.13) and flagged as imputed. Each cell comes with three reference points (noise ceiling, cross-experiment ceiling, single observer) |
| License | Code, researcher-made labels (alignment, cells, splits, CIFAR-30 responses) and precomputed metric scores are MIT. Source-data scores inside `labels.csv.gz` follow each dataset's terms (a mix of CC BY 4.0, BSD 2-Clause, research-only, non-commercial/educational and others). Images are not redistributed; `uib download` fetches them from each source (about 25 GB compressed) |
| Known flaws | Small observer counts in the source data; crowd datasets did not control viewing distance. Visual angle ranges from about 31 to 63 pixels per degree across datasets and is unknown for some. Factors are uncertain for datasets that share few distortions with TID13 (RAID shares 1 type; CID:GD carries about 30% uncertainty from type choice). The cross-experiment mismatch model is estimated mainly from 14 shared types on Kodak originals. The single-observer baseline is imputed for 3 paired-comparison datasets. High dynamic range (HDR) images are excluded |

Source: [arXiv 2612.26873v2](https://arxiv.org/abs/2612.26873v2), Table 1, Sections 3.1–4.4 and 6.3; [Rietta5/uib-benchmark](https://github.com/Rietta5/uib-benchmark) README (accessed 2026-12-30).

Leaving visual angle unharmonized was the authors' choice. According to the paper, resampling images to one visual angle changes the stimulus observers actually saw. Halving RAID's image size wipes out high-frequency noise and cuts RMSE in half, yet the human scores stay the same. Instead, the researchers recorded each experiment's visual angle and passed it to ColorVideoVDP, which takes visual angle as an input.

## 6. Where UIB Helps and Where It Misleads

What UIB releases is a set of labels that realigns existing human scores, plus an evaluation procedure; it contains no images. It is most useful in three places.

- **A comparison test for choosing or building image quality metrics**. Scores for the 21 metrics are precomputed and the split by source photo is fixed. A new metric can be compared under the same split and the same implementation conditions, broken into four groupings: overall, between cells, within type and within cell.
- **Diagnosing weak spots in the metrics used to evaluate compression, restoration and generation models**. Every cell is tagged with its distortion type and strength, so you can see in advance which distortions keep a metric below the single-observer level. In the paper, geometric distortions were such a case.
- **A template for merging different human rating datasets**. The authors list in the paper seven conditions a new dataset must meet to join Tier A: a zero for the original, several strengths per original, reference types to fit the factor, per-image standard errors (flagged if imputed), visual angle, cell merging by the same criterion, and training/test assignment by the same rule.

The risky uses come from results the paper reports itself. First, pooling Tier B data into one set and computing a correlation, as with Tier A. The authors designed Tier B to be used only as rankings within each dataset. Second, carrying a metric chosen on Tier A, or a combination model trained on it, straight over to a task of a different kind. The Tier A ranking did not hold at all for very small images such as CIFAR-30 or for preference judgments such as CCEID.

Third, naming a metric without stating its implementation and input preprocessing. The same DISTS moved from 0.73 to 0.85 depending on library and input size. Fourth, ranking metrics by overall correlation alone. Overall correlation follows distortion strength so closely that PSNR alone reaches 0.57, and within cells even the best metric reached the single-observer level in only 60% of cells on images it was not trained on. Fifth, failing to remove training datasets from evaluation. TOPIQ-FR's within-cell correlation is 0.68 with its training data KADID-10k included and 0.57 without it.

## 7. Why Pebblous Is Watching UIB

UIB is image quality research, but Pebblous reads its procedure as a label quality problem. Before comparing model scores with the ground truth, the researchers measured how well the people who produced that ground truth agree with one another, and while placing scores collected differently by each dataset onto one scale, they recorded the mismatch between experiments as a number. The finding that a single observer agrees with the mean of the rest at only 0.50 within a cell shows that the ceiling you can expect when training a model on that cell's labels is lower than one might assume.

ISO/IEC 5259-2, the international standard for AI data quality, lists label accuracy among its quality characteristics. Pebblous's view is that assessing label accuracy should also record the agreement of the ground truth itself, that is, the ceiling set by human raters. Without the ceiling, there is no way to tell whether a model correlation of 0.84 is nearly there or still far off. Just as [DataClinic](https://dataclinic.ai) diagnoses a dataset's distribution and outliers subgroup by subgroup, UIB's cell-level results show in numbers that label evaluation should also look at per-condition subgroups alongside the overall average.

Teams that run in-house evaluation data can take two questions from UIB. If our labels were assigned again by different annotators or at a different time, how well would they agree? Does a model with a high average score hold that level inside each condition subgroup? Pebblous considers putting these two values in the same table as the model performance report to be the starting point for managing evaluation data quality.

<!-- stat-card -->
**Editor's Note** — Verified: the makeup of the 14 datasets and the size of Tier A (17,446 images, 79 types, 430 cells), the JOD definition, the factor conversion procedure, the cross-experiment mismatch (about 20%), the ceiling and baseline values in Table 3, the overall 0.83–0.84 and within-cell 0.57 and 60%, the 76%, 64% and 33% on the 174 test-split cells, PSNR's 0.57, the definitions of the four groupings and the combination model's overall 0.92–0.93, DISTS's 0.73, 0.83 and 0.85 by implementation, the Tier B external test results, and the limitations section were checked against the body of arXiv 2612.26873v2 on December 30, 2026. The license structure, the absence of redistributed images and the per-dataset terms of use were checked against the GitHub repository README. — Authors' claims: the judgment that overall correlation mostly measures distortion type, the judgment that the cross-experiment ceiling is a lower bound, the assessment that implementation differences exceed differences between metrics, the judgment that the training objective sets the trade-off between groupings, and the eight recommendations belong to the paper's authors. — Our interpretation: reading UIB's procedure as a label quality problem, the view that ISO/IEC 5259-2 label accuracy checks should also record the ceiling set by human raters, and the two questions posed for in-house evaluation data are Pebblous's interpretation. We did not cross-check every table and figure in the supplementary material, nor did we run the repository code to reproduce the results.

Other posts in the [Data Quality series](/series/data-quality/en/) are collected on the series hub. Earlier posts in the same strand include [IndicDetX Indian-Language Safety Tests Find Most Public Detectors Lose to a Keyword Rule](/blog/indicdetx-indian-language-detection-benchmarks/en/), which covered evaluation datasets labeled by language models, and [Document Parsing Benchmark ParseBench-2 Fixes Its Answer Key 17 Times in Six Weeks](/blog/parsebench-2-ground-truth-revisions/en/), which covered an evaluation dataset whose answer key kept changing after release.

## References

- 1.Alabau-Bosque, N. et al. (2026). "[The Unified IQA Benchmark: a common scale, ceilings and evaluation by components for full-reference image quality datasets](https://arxiv.org/abs/2612.26873v2)." arXiv:2612.26873v2.
- 2.UIB Benchmark Authors. (2026). "[uib-benchmark](https://github.com/Rietta5/uib-benchmark)." GitHub (MIT license, code and converted labels).

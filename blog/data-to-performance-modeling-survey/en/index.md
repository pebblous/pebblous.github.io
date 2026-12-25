---
title: Can We Predict How Data Quality Improvements Affect AI Performance?
subtitle: A Citation Map of 259 Studies on Data Quality and Model Performance
date: 2026-12-23
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Can We Predict How Data Quality Improvements Affect AI Performance?

_A Citation Map of 259 Studies on Data Quality and Model Performance_

## Executive Summary

> [!callout]
> How much does better data improve an AI model? Research can now compute part of the answer before training. Small experiments predict how a change in data composition will move a large model's scores, and learning curves plan how much data a target needs within a budget. But a better average does not mean the parts you care about improve with it. On ImageNet, adding random-crop augmentation to ResNet-50 training dropped test accuracy on the "barn spider" class from 68% to 46% (Balestriero et al., 2022).

> Pebblous mapped 259 papers on this question by their citation links. They fall into six research groups, and each group covers part of the problem: improving the data, the spread of results across repeated training runs, task-specific metrics, or cost. Between six core papers on how results vary when the same data is trained again and the 29 papers of the scaling and collection group, we found no direct citation at all. A missing citation does not mean the topics are unrelated. It does suggest the two lines of work are not drawing on each other's results.

> Recent work is closing in on this gap. MOSAIC, a data-selection method for autonomous driving, chooses which data to add while watching several driving metrics, and DataDecide measured whether data rankings from small runs hold for larger models. Even so, in an additional search of 2024 to 2026 papers we did not find work that predicts, before training, whether one data change will satisfy several field metrics at once and carries that through to a cost decision. Section 11 sets out the research Pebblous plans to pursue in the Data Greenhouse.

## 1. The Factory Question: What Should You Fix?

Suppose an inspection model that looks for porosity in cast aluminium parts keeps missing defects. The factory has three options. It can take more photos, correct mislabelled ones, or synthesise the defect types that are underrepresented. Each costs different money and time. What the factory wants to know, before any training run, is which option raises defect recall (the share of real defects caught) by how much and at what cost, while holding the false-positive rate on good parts in check. This factory is a hypothetical to make the question concrete; it is not an experiment from any paper discussed below.

Research on this question goes by the name Data-to-Performance Modeling: how a model's behaviour and task performance change when its training data changes. Data can be changed in many ways. Samples are added or removed, sources are reweighted, errors are cleaned, labels are corrected, and data is augmented or synthesised.

There is real evidence that watching only the average can lead to the wrong prescription. Balestriero, Bottou and LeCun (2022) showed that augmentation and weight decay tuned for average accuracy can sharply cut accuracy on some classes. When ResNet-50 was trained on ImageNet with random-crop augmentation, test accuracy on the "barn spider" class fell from 68% to 46%. In factory terms, overall defect detection can improve while the most expensive defect type gets caught less often.

So this article splits the question into four elements and compares the literature against them. The first is the data improvement itself: whether to collect, select, clean, relabel, augment or synthesise. The second is the distribution of results from repeated training. Even on the same data, a different seed (the number that fixes the random initial weights and data order) gives a different model, so one has to look at a spread of models rather than one. The third is task-specific metrics: for defect inspection, recall and false-positive rate together. The fourth is cost-effectiveness and the decision: the probability of reaching the target within a fixed budget.

*Figure 1. The four elements of the question and the research groups that mainly address each. Placing groups is an editorial judgment based on each group's core question (table in Section 3); a group can span more than one element.*

One more distinction matters when comparing the literature: observed correlation versus controlled intervention. Many studies observe that some data-quality score rises and falls with performance. What a prescription needs is different: how much performance changes when the training method is held fixed and only the data changes. This article keeps the two kinds of evidence apart.

## 2. A Map of 259 Papers

The map can be explored directly in PebbloScope Scholar. Each point is a paper; click one to see what it cites and who cites it.

[https://joohaeng-pbls.github.io/PebbloScope-Scholar/?t=data-to-performance](https://joohaeng-pbls.github.io/PebbloScope-Scholar/?t=data-to-performance)

![The Data-to-Performance Modeling map in PebbloScope Scholar. 259 papers are scattered like stars on a black background, the six research groups are drawn in different colours, and a legend at the bottom lists each group's name and paper count.](../image/scholar-map.jpg)
*Figure 2. [The Data-to-Performance Modeling map in PebbloScope Scholar](https://joohaeng-pbls.github.io/PebbloScope-Scholar/?t=data-to-performance). Colours are research groups. Click the image to open the live map.*

The starting point is 58 representative papers chosen by hand from strands such as data scaling laws, data mixing laws, data valuation, training variance, empirical data quality, and data collection optimisation. From there we walked back through the Semantic Scholar citation graph, gathering frequently cited prior work, and expanded the set to 259 papers.

Links between papers combine three signals: whether one paper cites another directly, whether two papers share references, and whether two papers are cited together by others. Louvain clustering on this network produced six clusters. Modularity, which measures how cleanly the clusters separate, is 0.425: links inside clusters are clearly denser than links between them. This article calls the six clusters research groups. They are not schools that researchers formed themselves, only clusters drawn from citation patterns.

The map holds 982 direct citations, of which 328 (33.4%) cross group boundaries. The groups do talk to each other. The question is where that conversation runs, which Section 6 takes up.

The map's commentary was written by AI. All 165 citations in it were checked one by one against papers on the map, and none were wrong. The map's build record lists 260 papers, because one corrupted Semantic Scholar record had pulled in a 1969 medical journal item, which we removed by hand. The public map and the 259 papers in this article are the count after that removal, and the removal is noted in the map's paper-selection table.

## 3. Six Research Groups

| Research group | Papers | Median year | Core question |
| --- | --- | --- | --- |
| LLM pretraining data: mixing, selection, data-constrained scaling | 69 | 2020 | Which data should go in, and in what proportions? |
| Large-scale filtering and "same data, different models" | 49 | 2019 | Does choosing the data determine the model? |
| Data valuation, attribution, label errors | 43 | 2018 | Which training samples produced this prediction? |
| Augmentation policy search and ImageNet-era data effects | 39 | 2018 | How should the data be transformed? |
| Data quality engineering and data-centric practice | 30 | 2016 | How is data managed in production pipelines? |
| Scaling laws, learning curves, data collection under budget | 29 | 2018 | How much more data do we need to collect? |

### 3.1. LLM Pretraining Data: Mixing, Selection, Data-Constrained Scaling

This is the largest and most recent group. It turned data composition into a variable that can be predicted and optimized.

The starting point is compute-optimal training. Hoffmann et al. (2022) trained more than 400 language models from 70M to 16B parameters and showed that, for a fixed compute budget, model size and the number of training tokens should be scaled in equal proportion. Tokens thereby became a resource bought with budget. Muennighoff et al. (2023) showed that when new data runs short, repeating the same data up to about four times yields almost no difference in loss (a measure of how far the model's predictions are from the right answers) from using new data, and they then described the diminishing value of repetition as a data-constrained scaling law.

Tools for setting mixture proportions follow. DoReMi (Xie et al., 2023) sets domain weights with a small 280M-parameter proxy model and trains an 8B model with those weights. On The Pile it raised average few-shot task accuracy by 6.5 percentage points over the default weights and reached baseline accuracy in 2.6 times fewer steps. DSIR (Xie et al., 2023) selects data by importance resampling toward a target distribution. The KL reduction measured on hashed n-gram features showed a correlation of 0.82 with average downstream task accuracy.

Data Mixing Laws (Ye et al., 2024) and RegMix (Liu et al., 2024) fit regressions from many small experiments to predict the performance of large models in advance. The mixing-laws paper reported that, for a 1B model trained on 100B tokens of RedPajama, the optimized mixture matched the performance of the default mixture trained 48% longer. RegMix trained 512 models of 1M parameters, each on 1B tokens under a different mixture, to build its regression.

DsDm (Engstrom et al., 2024) changed direction. It showed that picking data resembling sources people regard as "high quality" can do worse than random selection, and instead uses datamodels to estimate target-task loss and selects the data that minimizes it. Example-level prioritization and pruning (RHO-LOSS, the EL2N and GraNd scores of Data Diet, coresets) also belong to this group.

Much of this group is shared infrastructure rather than method. The benchmarks on which mixing papers report results (TriviaQA, PIQA, WinoGrande, BIG-bench) and the corpora used for training (The Pile, RefinedWeb) are bundled in with it. Its limits show as well. What this group predicts is mostly validation loss or benchmark averages; how much results vary when the same setup is run over several seeds is not treated separately.

### 3.2. Large-Scale Filtering and "Same Data, Different Models"

Two strands became one group because they share the same robustness benchmarks.

The first strand fixes the training method and changes only the data to measure curation. DataComp (Gadre et al., 2023) released a candidate pool of 12.8 billion image-text pairs collected from Common Crawl and, with training code held fixed, had participants choose only the data. A CLIP ViT-L/14 trained on DataComp-1B, built purely by choosing data well, reached 79.2% ImageNet zero-shot accuracy, 3.7 percentage points above OpenAI's CLIP of the same architecture. Semantic deduplication with SemDeDup (Abbas et al., 2023), scaling laws for data filtering (Goyal et al., 2024), and the analysis showing that CLIP's robustness comes from the diversity of its training distribution (Fang et al., 2022) followed. Goyal et al.'s conclusion is stated outright in their subtitle: curation cannot be indifferent to the compute budget, because even good data loses utility when repeated many times.

The second strand is the finding that fixing the data does not fix the model. D'Amour et al. (2020) confirmed, across computer vision, medical imaging, natural language processing and other fields, the phenomenon of "underspecification": several models with identical test performance behave very differently in deployment. Marx et al. (2019) measured, as "predictive multiplicity," the degree to which models of nearly equal accuracy give different predictions on the same input. Jordan (2023) re-examined run-to-run variation in test-set accuracy. This group also includes Domino (Eyuboglu et al., 2022), which finds and names weak subsets, and Data-Juicer Sandbox (Chen et al., 2024), which develops data and models together.

### 3.3. Data Valuation, Attribution, Label Errors

On the map, tools that predict counterfactuals at the level of a single sample exist only in this group. They ask: had this training sample been removed and the model retrained, how would the prediction have changed? Deciding which training samples a prediction should be credited to is called attribution.

The lineage begins with regression diagnostics. Influence diagnostics in the line of Cook (1980) measured how much a single observation sways the fit. Koh and Liang (2017) carried this over to influence functions for deep networks. Data Shapley (Ghorbani and Zou, 2019) divided credit among samples using the Shapley value from cooperative game theory. Datamodels (Ilyas et al., 2022) directly fit a function that takes which training subset was used as input and predicts the model's output on a given test example. Even a simple linear function predicted well, and the authors released the predictions of roughly four million models trained for the purpose. TRAK (Park et al., 2023) achieves similar attribution performance with only a few trained models and is 100 to 1,000 times faster than datamodels.

The label-quality strand is here too. Confident learning (Northcutt et al., 2019) estimates label errors, and Northcutt et al. (2021) estimated that ten widely used test sets carry label errors averaging at least 3.3%, with the ImageNet validation set above 6%. On ImageNet with corrected labels, raising the share of originally mislabeled test examples by just 6% is enough for ResNet-18 to overtake ResNet-50. CleanML (Li et al., 2021) measured the effect of data cleaning on classification performance across many models and datasets, using hypothesis testing with false-discovery-rate control. Some work shows the limits. Basu et al. (2020) reported that influence-function estimates are fairly accurate for shallow networks but often wrong for deep ones.

### 3.4. Augmentation Policy Search and ImageNet-Era Data Effects

This group searches for how to transform data, tuned to validation accuracy. AutoAugment (Cubuk et al., 2018) searched augmentation policies with reinforcement learning, and Population Based Augmentation (Ho et al., 2019) and RandAugment (Cubuk et al., 2019) cut the search cost sharply. RandAugment reduces the search space to two knobs and sweeps it on a grid. Because the search machinery was borrowed from neural architecture search, architecture-search papers came into this group as well.

Studies that measured how much the quantity, source and condition of data move accuracy are here too: the effect of large-scale data (Sun et al., 2017), the effect of image-quality distortions such as blur and noise (Dodge and Karam, 2016), and the drop in accuracy when ImageNet's test set was rebuilt by the same procedure (Recht et al., 2019). On the newly built test sets, accuracy fell by 3–15% on CIFAR-10 and 11–14% on ImageNet. Bouthillier et al. (2021), who examine benchmark variance, were grouped here as well.

### 3.5. Data Quality Engineering and Data-Centric Practice

This is the smallest and loosest group. Its within-group link weight is 201.5, the lowest on the map. It mixes database, systems and human-computer interaction research.

Here are a survey of data cleaning and ActiveClean, automated data quality validation, data version control, the hidden technical debt of machine learning, continuous integration for machine learning with statistical guarantees (ease.ml/ci), and a data-quality-driven view of MLOps (Renggli et al., 2021). Also here are an empirical study that deliberately corrupted six quality dimensions of tabular data to measure performance changes in 19 algorithms (Mohammed et al., 2022), a study that interviewed 53 AI practitioners and documented "data cascades," in which data problems spread downstream (Sambasivan et al., 2021; 92% of interviewees had experienced at least one), and a survey of data-centric AI (Zha et al., 2025).

This group holds the clearest class-level evidence on the map. Balestriero et al. (2022) showed that augmentation and weight decay tuned for average accuracy can sharply cut the accuracy of some classes. When training ResNet-50 on ImageNet, adding random-crop augmentation alone dropped test accuracy for the "barn spider" class from 68% to 46%.

### 3.6. Scaling Laws, Learning Curves, Data Collection Under Budget

This group links learning curves from statistical mechanics (Seung et al., 1992; Amari, 1992) and clinical sample-size planning (Figueroa et al., 2012) to modern scaling laws (Hestness et al., 2017; Rosenfeld et al., 2019; Kaplan et al., 2020). Hestness et al. showed that generalization error follows a power law in training-data size across machine translation, language modeling, image classification and speech recognition. Viering and Loog's (2021) survey set out that learning curves are not always smooth. Sorscher et al. (2022) showed that with a good pruning metric, improvement faster than a power law is possible, bringing data quality inside the curve.

The practical end of this group comes closest on the map to a budget-based decision model. Mahmood et al.'s (2022) "How Much More Data Do I Need?" estimates the amount of data needed for a target performance and points out that directly extrapolating regressions such as power laws mostly leans optimistic, underestimating the requirement. The same authors' Learn-Optimize-Collect (LOC, Mahmood et al., 2022) minimizes expected collection cost when data is gathered over several rounds, under a penalty for missing the performance target. In the single-round setting it reduced the risk of collecting too little data by 40–90% relative to baseline methods.

## 4. Forty Years of Questions

Dividing the map's papers by era reveals five periods. Each period mainly asked a different question.

| Period | Main question | Representative work |
| --- | --- | --- |
| 1980–2012 | How does error fall as data grows, and which observations drive the fit? | Cook 1980, Seung 1992, Amari 1992, Cohn 1996, Figueroa 2012 |
| 2011–2018 | Does deep learning keep improving as data grows and is transformed? | Torralba 2011, Dodge 2016, Sun 2017, Hestness 2017, AutoAugment |
| 2017–2021 | Which samples and labels shape model behavior, and is cleaning worth it? | Koh 2017, Data Shapley, confident learning, CleanML, data cascades |
| 2019–2023 | If the data is fixed, is the model fixed? Is a single run a measurement? | Predictive multiplicity, Dodge 2020, underspecification, Bouthillier 2021, Jordan 2023 |
| 2020–2024 | Can we predict which data is best before training a large model? | Kaplan 2020, Hoffmann 2022, Sorscher 2022, DataComp, mixing laws, RegMix, DsDm, LOC |

The flow began with the quantity of data, moved to the share of each individual sample, then to the variation in training outcomes, and finally to prediction before large-scale training. Each period raised a new question, but it did not move on because the previous period's question had been solved.

## 5. What Already Works, Step by Step

Taking the four elements from Section 1 one at a time, the research groups each cover a different element.

**From data improvement to expected performance.** The effect of data composition can be predicted. Mixing laws and regressions fitted on small proxy experiments predict the loss or benchmark average of large models. These predictions rest on controlled experiments that fix the training method and change only the data. DsDm turned selection into direct optimization against the target task. At the level of a single prediction, datamodels and TRAK predict how outputs change when training subsets are added or removed.

**From fixed data to a distribution of models.** Changing only the seed can change BERT fine-tuning results substantially, and weight initialization and data order contribute about equally (Dodge et al., 2020). Choosing among the same model with only the seed varied produced results 7 percentage points higher than previously reported on RTE and CoLA. Variation from data sampling, initialization and hyperparameters can overturn a benchmark's conclusions (Bouthillier et al., 2021). Comparing single runs only, one wrongly sees a nonexistent improvement about 10% of the time and misses a real improvement about 75% of the time. Underspecification research showed that this variation is largest outside the test distribution. Jordan (2023) sharpened the picture. In standard training on CIFAR-10 and ImageNet, run-to-run variation in test-set accuracy is mostly sampling noise from the finite test set, and the difference in performance on the test distribution itself is small. He left exceptions, however, for unstable training and for shifted test distributions. This result eases the worry but does not remove it, because field metrics, too, are ultimately measured on finite samples.

**From quantity to cost.** Learning curves made the relationship between data quantity and error regular enough to use for planning. Naive extrapolation, however, tends to underestimate the requirement (Mahmood et al., 2022a). LOC (Mahmood et al., 2022b) turned the curve into a collection policy with explicit costs and penalties. Its targets are not limited to classification accuracy: the experiments also set targets in mAP for object detection and mean IoU for segmentation. Each task, though, has one metric and one target value; meeting several metrics at once is not the problem it solves. Compute-aware filtering laws made curation itself something that depends on the budget.

**Beyond the average.** Class- and subset-level effects are documented. Augmentation can sharply cut the accuracy of particular classes (Balestriero et al., 2022); subset discovery finds systematic errors hidden by average accuracy (Eyuboglu et al., 2022, which correctly identified the weak subset in 36% of 1,235 test settings); and fixing labels changes model rankings (Northcutt et al., 2021). Pretraining filters trade something off between benchmark scores and toxic generation (Longpre et al., 2023). The effects of data selection on multiple metrics have been measured in this way, after the fact. On this map we did not find a study that predicts them before training.

## 6. Where the Work Has Not Yet Connected

The gaps between elements show up first in the citation network. Every count below, however, is of direct citations among these 259 papers. A missing direct citation does not mean the topics or methods are unconnected. There may be indirect links through papers outside the map, some papers were published too far apart in time to cite each other, and citation databases miss some citations.

There are six core papers on how much results vary on the same data: Dietterich (1998), Marx et al. (2019), D'Amour et al. (2020), Dodge et al. (2020), Bouthillier et al. (2021), and Jordan (2023). Between these six and the 29 papers of the scaling and collection group we found no direct citation. We found none with the ten mixing and selection methods either (data-constrained scaling, DoReMi, DSIR, Data Mixing Laws, RegMix, DsDm, RHO-LOSS, Data Diet, online data mixing, Skill-it). Their only contact with attribution research is three citations going to datamodels and TRAK.

The two papers on collection under budget (both Mahmood et al., 2022) connect by direct citation neither to the mixing and selection methods nor to the variation studies. The 11 studies on data quality and cleaning (CleanML, confident learning, test-set label errors, DataPerf, the empirical study of data quality dimensions, data cascades, the cleaning survey, ActiveClean, ease.ml/ci, quality-driven MLOps, data acquisition) likewise have no direct citations with the mixing and selection methods, the variation studies, or the scaling group.

Measured by link weight between groups, the picture is the same. Link weight is the sum of direct citations, shared references and co-citations. Of the 15 group pairs, the weakest link is between data quality engineering and the scaling group, at 36.5. The strongest pair, between the filtering and underspecification group and the augmentation group, is 721. The LLM data group connects to the augmentation group and the data quality group only at 59 and 58 respectively.

The metrics side is thin too. Searching the 215 abstracts for recall, false positive, sensitivity, specificity and the abbreviations TPR and FPR returned no abstracts; one abstract mentions F1. This is a keyword search of abstracts. It may miss other phrasings, and the papers may use such metrics in their full text. The fair reading is not that these papers never use these metrics, only that the metrics do not appear where results are headlined. The 11 abstracts that mention a budget all set a compute or labeling budget against loss or accuracy.

In short, the map holds three partial models. Intervention models predict the average, variation research holds the data fixed, and budget planning varies only data quantity and aims at a single score. Within the scope we examined, we did not find work that joins the three to predict, before training, whether a data change will satisfy several field metrics at once and carries that through to a cost decision.

## 7. Counterevidence: Are They Really Apart?

Evidence against this conclusion is also on the map. We point to four pieces.

First, partial couplings already exist. Datamodels are fitted to results from many retrainings, so they absorb run-to-run randomness by averaging. DsDm optimizes selection for the target task. Scaling laws for data filtering tie curation to the compute budget. CleanML tests cleaning effects against training randomness with hypothesis tests.

Second, variation may matter less than expected. According to Jordan (2023), run-to-run differences in distribution-level performance are small.

Third, each step is already uncertain. Power-law extrapolation misjudges the requirement, and influence-function estimates for deep networks are unstable. Chaining the steps could multiply the errors.

Fourth, multiple metrics are not predicted but are being measured. Filter choices have been reported to trade benchmark scores against toxicity, and cleaning studies control training randomness with formal tests.

This evidence shrinks the gap. Even so, on this map we did not find a study that carries distribution-level, multi-metric prediction through to a cost-aware decision.

## 8. Six Debates

| Debate | One side | Other side | Status |
| --- | --- | --- | --- |
| Quantity or composition of data? | Performance is a smooth function of data quantity and compute | Pruning, filtering and mixture proportions change the curve itself | Converging on composition-aware laws |
| Heuristic filters or model-based selection? | Filter by human-defined quality criteria | Select by effect on the target model | Open |
| Is a single run a measurement? | The trained model's accuracy is the effect | The model is a distribution, so multiple seeds are needed | Partly reconciled |
| Shapley, influence functions, or datamodels? | Fair, axiomatic shares | Counterfactual prediction that better matches retraining results | Open |
| Average or class/subset? | Progress is measured by mean loss and mean accuracy | The average hides opposing per-class effects | Open, with few bridges |
| Budget-independent or budget-dependent? | Choose the best data first | What counts as good data depends on compute and collection budget | Converging on budget dependence; multi-metric budgets remain empty |

The fifth debate is the least connected. Evidence of effects the average hides is scattered across the filtering and underspecification, valuation, and data quality groups, while the predictive laws sit in the LLM data group and the scaling group.

## 9. Recent Work at the Map's Edge and Beyond

Because the map grew backward from representative papers through their citations, it cannot see work newer than those papers, and even the newest representative papers have few links. Data-Juicer Sandbox and DataEnvGym, both from 2024, are on the map but have only two direct citations each, both pointing to prior work within their own group. So we looked again at these two papers at the map's edge and searched separately for 2024–2026 work off the map. Studies marked "off the map" in the table below are not among the 259 papers.

| Study | Where | What it changes and measures | What remains for this article's question |
| --- | --- | --- | --- |
| [Data-Juicer Sandbox](https://arxiv.org/abs/2407.11784) (Chen et al., 2024) | Map's edge | Splits a data pool by quality statistics and uses small experiments to measure each pool's effect on model metrics. A recipe chosen at 1B kept its advantage up to 26B | Does not address the seed distribution or several metrics as joint targets |
| [DataEnvGym](https://arxiv.org/abs/2410.06215) (Khan et al., 2024) | Map's edge | A teacher agent reads a student model's weaknesses, generates data, and takes the retrained student's results into the next round. Students improved on math, code, visual question answering and tool use | Cost budgets and field metrics are not targets |
| [LOC, extended version](https://jmlr.org/papers/v26/23-0292.html) (Mahmood et al., JMLR 2025) | Off the map | Shows that in the one-round problem, optimizing cost and penalty is equivalent to setting a tolerance on the probability of collecting too little and collecting up to that quantile; extends to several data sources with different costs | Uncertainty comes from learning-curve extrapolation error, the intervention is data quantity per source, and the target is a single metric |
| [Multi-fidelity Bayesian optimization](https://arxiv.org/abs/2503.21023) (Yen et al., 2025) | Off the map | Chooses experiments with high expected improvement per unit of training cost to set mixture ratios, model size and training steps together. Treats prediction uncertainty with a probabilistic model; evaluated on a simulator built from 472 pretraining runs | Prediction uncertainty and the seed variance of retraining under the same conditions are different concepts. Within what we checked, we found no separate model of seed variance |
| [DataDecide](https://proceedings.mlr.press/v267/magnusson25a.html) (Magnusson et al., ICML 2025) | Off the map | With 25 data recipes, 3 seeds and models up to 1B, tests whether small experiments rank data the way large models do. Rankings from a single small model such as 150M matched the 1B results in about 80% of pairwise comparisons | This is ranking prediction on language-model pretraining benchmarks. We do not read it as covering specific field tasks or cost prediction |
| [MOSAIC](https://arxiv.org/abs/2604.08366) (Dimlioglu et al., CVPR 2026) | Off the map | Splits driving data into domains, fits a scaling law from each domain to the evaluation metrics, then adds data from the domains that move the metrics most. It beat a range of baselines on an aggregate of driving-rule compliance metrics with up to 80% less data | Targets a single aggregate of several metrics. Variation across retraining runs is not part of the selection rule |
| [CTX-LC-PFN learning-curve extrapolator](https://arxiv.org/abs/2612.07730) (Yan et al., accepted at AAAI 2027) | Off the map | An extrapolator trained on real learning curves predicts how much data is needed, with uncertainty. On the LOC data-collection task it wasted less labeling budget | Learning curves for tabular classification, with a single target metric |
| [Active learning for industrial defect detection](https://doi.org/10.1007/s00170-025-17378-7) (Garcia Gonzalez et al., IJAMT 2026) | Off the map | Compares strategies for choosing which images to train on, for porosity detection in machined aluminium parts. With 2,400 images (66.67% of the pool), after ten iterations it reached recall of 82.99% and F1 of 86.70%; the fully supervised model reached F1 of 88.84% and recall of 86.30% | Results measured after the experiment, not predicted before training. The 2,400 images do not mean 2,400 newly labelled images or a cost saving rate |

The last row is the real study closest to this article's factory question: it compares recall and F1 against data quantity on an actual industrial problem. One caution applies. We could not open the paper's full text, so we did not confirm how the test data was built, in particular whether test images came from the same originals as the training pool. When images derived from the same originals end up in both training and test, performance can be inflated. We therefore do not read this result as validation on independent new field data.

Each study in the table covers two or three of the four elements. MOSAIC watches several metrics but optimizes one aggregate score; the LOC extension and Yan et al. link prediction to a budget decision but target a single metric. The additional search covered 2024 to 2026 papers citing nine core papers on the map, plus keyword searches on Semantic Scholar and arXiv. Six of the eight Semantic Scholar keyword searches hit the rate limit and returned nothing, and known studies such as DataDecide and Garcia Gonzalez et al. did not surface in this search. Relevant work outside this scope may have been missed.

## 10. What to Know When Using This Map

The map grew from representative papers chosen by hand. What is chosen as representative sets the map's boundary. It is an edited map, not one that covers the whole field without omission.

It leans toward heavily cited and older work, because it was expanded by walking back through citations. Work from 2024 onward is barely visible, and the separate search in Section 9 fills in part of it.

Wherever this article says "we found no" or "we did not find", it means within these 259 papers and the additional search scope in Section 9. It does not mean the field has none. Direct citation is only one signal of connection, and an abstract search does not stand in for the full text.

Citation-graph data contains errors. This time, too, we removed one corrupted record by hand and corrected several author and bibliographic entries.

## 11. Pebblous's Next Research: The Data Greenhouse

Answering the factory question in Section 1 means actually joining the four elements. Pebblous sets that sequence as a research agenda in the [Data Greenhouse](https://blog.pebblous.ai/project/DataGreenhouse/data-greenhouse-strategy/en/): diagnose the data; select, clean and synthesise based on the diagnosis; retrain and evaluate on independent test data; and use those results to predict the effect and cost of data improvements.

What we have now and what we will research are different. The front end, diagnosis and synthesis, is handled by DataClinic. It lays data out in a high-dimensional space to find density and empty regions, and generates synthetic data aimed at those empty regions. Pebblous holds one US patent on the diagnosis and one on synthetic data generation that fills empty regions. What remains to be researched is the back end: repeating retraining under the same conditions to measure the spread of results, looking at task metrics together, and a model that predicts, before training, how much a given data improvement changes the probability of reaching the target within a fixed budget. That prediction model has not yet been validated.

**Editor's note.** Pebblous built this map while treating the relationship between data quality and AI performance as a mathematical model, to find out how far similar research has come. What the map showed is not a single answer but several answers standing apart from one another.

Revision note: on 25 December 2026 we changed the title and opening, added the concept diagram, the map image and the table of recent work, and narrowed statements of absence drawn from the citation graph and abstract search to the scope we examined.

## References

- Abbas, A. et al. (2023). SemDeDup: Data-efficient learning at web-scale through semantic deduplication. arXiv:2303.09540.
- Balestriero, R., Bottou, L., LeCun, Y. (2022). The Effects of Regularization and Data Augmentation are Class Dependent. arXiv:2204.03632.
- Basu, S., Pope, P., Feizi, S. (2020). Influence Functions in Deep Learning Are Fragile. arXiv:2006.14651.
- Bouthillier, X. et al. (2021). Accounting for Variance in Machine Learning Benchmarks. arXiv:2103.03098.
- Chen, D. et al. (2024). Data-Juicer Sandbox: A Feedback-Driven Suite for Multimodal Data-Model Co-development. arXiv:2407.11784.
- Cubuk, E. D. et al. (2018). AutoAugment: Learning Augmentation Policies from Data. arXiv:1805.09501.
- Cubuk, E. D. et al. (2019). RandAugment: Practical automated data augmentation with a reduced search space. arXiv:1909.13719.
- D'Amour, A. et al. (2020). Underspecification Presents Challenges for Credibility in Modern Machine Learning. arXiv:2011.03395.
- Dimlioglu, T., Chang, N., Shen, M., Mahmood, R., & Alvarez, J. M. (2026). Scaling-Aware Data Selection for End-to-End Autonomous Driving Systems. CVPR 2026. arXiv:2604.08366.
- Dodge, J. et al. (2020). Fine-Tuning Pretrained Language Models: Weight Initializations, Data Orders, and Early Stopping. arXiv:2002.06305.
- Dodge, S., Karam, L. (2016). Understanding How Image Quality Affects Deep Neural Networks. arXiv:1604.04004.
- Engstrom, L., Feldmann, A., Madry, A. (2024). DsDm: Model-Aware Dataset Selection with Datamodels. arXiv:2401.12926.
- Eyuboglu, S. et al. (2022). Domino: Discovering Systematic Errors with Cross-Modal Embeddings. arXiv:2203.14960.
- Fang, A. et al. (2022). Data Determines Distributional Robustness in Contrastive Language Image Pre-training (CLIP). arXiv:2205.01397.
- Gadre, S. Y. et al. (2023). DataComp: In search of the next generation of multimodal datasets. arXiv:2304.14108.
- Garcia Gonzalez, J. et al. (2026). Active learning for industrial defect detection: a study on hybrid sampling strategies. The International Journal of Advanced Manufacturing Technology. doi:10.1007/s00170-025-17378-7.
- Ghorbani, A., Zou, J. (2019). Data Shapley: Equitable Valuation of Data for Machine Learning. arXiv:1904.02868.
- Goyal, S. et al. (2024). Scaling Laws for Data Filtering: Data Curation cannot be Compute Agnostic. arXiv:2404.07177.
- Hestness, J. et al. (2017). Deep Learning Scaling is Predictable, Empirically. arXiv:1712.00409.
- Ho, D. et al. (2019). Population Based Augmentation. arXiv:1905.05393.
- Hoffmann, J. et al. (2022). Training Compute-Optimal Large Language Models. arXiv:2203.15556.
- Ilyas, A. et al. (2022). Datamodels: Predicting Predictions from Training Data. arXiv:2202.00622.
- Jordan, K. (2023). On the Variance of Neural Network Training with respect to Test Sets and Distributions. arXiv:2304.01910.
- Kaplan, J. et al. (2020). Scaling Laws for Neural Language Models. arXiv:2001.08361.
- Khan, Z. et al. (2024). DataEnvGym: Data Generation Agents in Teacher Environments with Student Feedback. arXiv:2410.06215.
- Koh, P. W., Liang, P. (2017). Understanding Black-box Predictions via Influence Functions. arXiv:1703.04730.
- Li, P. et al. (2021). CleanML: A Study for Evaluating the Impact of Data Cleaning on ML Classification Tasks. arXiv:1904.09483.
- Liu, Q. et al. (2024). RegMix: Data Mixture as Regression for Language Model Pre-training. arXiv:2407.01492.
- Longpre, S. et al. (2023). A Pretrainer's Guide to Training Data. arXiv:2305.13169.
- Magnusson, I. et al. (2025). DataDecide: How to Predict Best Pretraining Data with Small Experiments. ICML 2025. arXiv:2504.11393.
- Mahmood, R. et al. (2022). How Much More Data Do I Need? Estimating Requirements for Downstream Tasks. arXiv:2207.01725.
- Mahmood, R. et al. (2022). Optimizing Data Collection for Machine Learning. NeurIPS 2022; extended version JMLR 26 (2025). arXiv:2210.01234.
- Marx, C., Calmon, F., Ustun, B. (2019). Predictive Multiplicity in Classification. arXiv:1909.06677.
- Mohammed, S. et al. (2022). The Effects of Data Quality on Machine Learning Performance on Tabular Data. Information Systems 132 (2025). arXiv:2207.14529.
- Muennighoff, N. et al. (2023). Scaling Data-Constrained Language Models. arXiv:2305.16264.
- Northcutt, C., Athalye, A., Mueller, J. (2021). Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks. arXiv:2103.14749.
- Park, S. M. et al. (2023). TRAK: Attributing Model Behavior at Scale. arXiv:2303.14186.
- Recht, B. et al. (2019). Do ImageNet Classifiers Generalize to ImageNet? arXiv:1902.10811.
- Renggli, C. et al. (2019). Continuous Integration of Machine Learning Models with ease.ml/ci. arXiv:1903.00278.
- Renggli, C. et al. (2021). A Data Quality-Driven View of MLOps. arXiv:2102.07750.
- Rosenfeld, J. S. et al. (2019). A Constructive Prediction of the Generalization Error Across Scales. arXiv:1909.12673.
- Sambasivan, N. et al. (2021). "Everyone wants to do the model work, not the data work": Data Cascades in High-Stakes AI. CHI 2021. doi:10.1145/3411764.3445518.
- Sorscher, B. et al. (2022). Beyond neural scaling laws: beating power law scaling via data pruning. arXiv:2206.14486.
- Viering, T., Loog, M. (2021). The Shape of Learning Curves: a Review. IEEE TPAMI 45(6) (2023). arXiv:2103.10948.
- Xie, S. M. et al. (2023). Data Selection for Language Models via Importance Resampling. arXiv:2302.03169.
- Xie, S. M. et al. (2023). DoReMi: Optimizing Data Mixtures Speeds Up Language Model Pretraining. arXiv:2305.10429.
- Yan, C., Adriaensen, S., Hog, J., Rakotoarison, H., & Viering, T. (2026). Beyond Synthetic Priors: Context-Aware Learning Curve Extrapolation for Data Collection. Accepted at AAAI 2027. arXiv:2612.07730.
- Ye, J. et al. (2024). Data Mixing Laws: Optimizing Data Mixtures by Predicting Language Modeling Performance. arXiv:2403.16952.
- Yen, T. et al. (2025). Data Mixture Optimization: A Multi-fidelity Multi-scale Bayesian Framework. arXiv:2503.21023.
- Zha, D. et al. (2025). Data-centric Artificial Intelligence: A Survey. ACM Computing Surveys 57(5). arXiv:2303.10158.

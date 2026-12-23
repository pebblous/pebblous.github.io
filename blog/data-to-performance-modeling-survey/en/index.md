---
title: Data Quality and AI Performance: How Far Can Research Predict?
subtitle: A citation map of 259 papers finds no study that carries the effect of fixing data through to field metrics and budget
date: 2026-12-23
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Data Quality and AI Performance: How Far Can Research Predict?

_A citation map of 259 papers finds no study that carries the effect of fixing data through to field metrics and budget_

## Executive Summary

> [!callout]
> Pebblous drew a map of 259 papers on how much a model improves when its data is fixed, linking them by citation. The network splits into six schools, and the schools separately cover four links: the data intervention, the distribution of trained models, multiple task-level metrics, and the cost budget. Between six core papers on how much results vary on the same data and the 29 papers of the scaling and collection school there is not a single direct citation, and none of the 215 papers with abstracts reports results in terms of recall or false-positive rate. No study among these 259 starts from a data intervention and carries it all the way to field metrics and budget, and among recent work outside the map, within the scope we checked, we found none that targets a model's seed distribution or several metrics at once.

Can we calculate in advance how much a model will improve if we fix its data? We took 259 papers that address this question and drew a map of them, linked by citation. Research has solved each individual link fairly well. It predicts from small experiments how loss changes when the data mixture changes, it measures the fact that models trained on the same data diverge in several directions, and it plans the amount of data needed to hit a performance target within cost. Yet these links barely cite one another. No study among these 259 starts from a data intervention and runs through the distribution of trained models all the way to field metrics and budget.

You can open the map directly in [the Data-to-Performance Modeling constellation in PebbloScope Scholar](https://joohaeng-pbls.github.io/PebbloScope-Scholar/?t=data-to-performance). Each dot is one paper; click a dot to see what that paper cited and who cited it.

## 1. The Question: From Data Intervention to Field Performance

Data-to-Performance Modeling deals with how a model's behavior and task performance change when its training data changes. There are many ways to change data: adding or removing samples, reweighting sources, cleaning errors, correcting labels, and augmenting.

This article sets up the question in its hardest form and measures the literature against it. Once a single data intervention is fixed, training on that data yields many models depending on seed and run. We need to see whether those models jointly clear several metrics of the field task. In defect inspection, for example, you must simultaneously achieve recall high enough to catch defects and a false-positive rate low enough that good parts are not wrongly flagged as defective. And all of this has to be done within a fixed cost.

In short, there are four links: the data intervention, the distribution of trained models, multiple task-level metrics, and the cost budget. A real data decision has to pass through all four at once. A tool that predicts only mean loss can prescribe the wrong thing in three ways. The effect of an intervention can be smaller than run-to-run variation; it can move errors from one class to another; and it may not reproduce under a different seed.

## 2. How the Map Was Built

The starting point was 58 representative papers chosen by hand, drawn from strands such as data scaling laws, data mixing laws, data valuation, training variance, empirical data quality, and data collection optimization. From there we traced back through the Semantic Scholar citation network, gathering frequently cited prior work, and expanded the set to 259 papers.

Connections between papers were counted by combining three signals: whether one paper directly cites another, whether two papers share references, and whether two papers are cited together by other papers. Running Louvain clustering on the resulting network produced six groups. Modularity, which measures how cleanly the groups separate, is 0.425. That means links within groups are markedly denser than links between them.

The map contains 982 direct citations, of which 328 (33.4%) cross school boundaries. So the schools are not silent toward one another. The issue is where that conversation passes through. Section 6 takes this up.

The map's commentary was written by AI. All 165 citations in the commentary were checked one by one against the papers in the map, and none were off. In one case a broken Semantic Scholar record had mixed in an unrelated paper; we removed it by hand and noted the fact in the map's paper-selection table.

## 3. Six Schools

| School | Papers | Median year | Core question |
| --- | --- | --- | --- |
| LLM pretraining data: mixing, selection, data-constrained scaling | 69 | 2020 | Which data should go in, and in what proportions? |
| Large-scale filtering and "same data, different models" | 49 | 2019 | Does choosing the data determine the model? |
| Data valuation, attribution, label errors | 43 | 2018 | Which training samples produced this prediction? |
| Augmentation policy search and ImageNet-era data effects | 39 | 2018 | How should the data be transformed? |
| Data quality engineering and data-centric practice | 30 | 2016 | How is data managed in production pipelines? |
| Scaling laws, learning curves, data collection under budget | 29 | 2018 | How much more data do we need to collect? |

### 3.1 LLM Pretraining Data: Mixing, Selection, Data-Constrained Scaling

This is the largest and most recent group. It turned data composition into a variable that can be predicted and optimized.

The starting point is compute-optimal training. Hoffmann et al. (2022) trained more than 400 language models from 70M to 16B parameters and showed that, for a fixed compute budget, model size and the number of training tokens should be scaled in equal proportion. Tokens thereby became a resource bought with budget. Muennighoff et al. (2023) showed that when new data runs short, repeating the same data up to about four times yields almost no loss difference from using new data, and they then described the diminishing value of repetition as a data-constrained scaling law.

Tools for setting mixture proportions follow. DoReMi (Xie et al., 2023) sets domain weights with a small 280M-parameter proxy model and trains an 8B model with those weights. On The Pile it raised average few-shot task accuracy by 6.5 percentage points over the default weights and reached baseline accuracy in 2.6 times fewer steps. DSIR (Xie et al., 2023) selects data by importance resampling toward a target distribution. The KL reduction measured on hashed n-gram features showed a correlation of 0.82 with average downstream task accuracy.

Data Mixing Laws (Ye et al., 2024) and RegMix (Liu et al., 2024) fit regressions from many small experiments to predict the performance of large models in advance. The mixing-laws paper reported that, for a 1B model trained on 100B tokens of RedPajama, the optimized mixture matched the performance of the default mixture trained 48% longer. RegMix trained 512 models of 1M parameters, each on 1B tokens under a different mixture, to build its regression.

DsDm (Engstrom et al., 2024) changed direction. It showed that picking data resembling sources people regard as "high quality" can do worse than random selection, and instead uses datamodels to estimate target-task loss and selects the data that minimizes it. Example-level prioritization and pruning (RHO-LOSS, the EL2N and GraNd scores of Data Diet, coresets) also belong to this group.

Much of this group is shared infrastructure rather than method. The benchmarks on which mixing papers report results (TriviaQA, PIQA, WinoGrande, BIG-bench) and the corpora used for training (The Pile, RefinedWeb) are bundled in with it. Its limits show as well. What this group predicts is mostly validation loss or benchmark averages; how much results vary when the same setup is run over several seeds is not treated separately.

### 3.2 Large-Scale Filtering and "Same Data, Different Models"

Two strands became one group because they share the same robustness benchmarks.

The first strand fixes the training method and changes only the data to measure curation. DataComp (Gadre et al., 2023) released a candidate pool of 12.8 billion image-text pairs collected from Common Crawl and, with training code held fixed, had participants choose only the data. A CLIP ViT-L/14 trained on DataComp-1B, built purely by choosing data well, reached 79.2% ImageNet zero-shot accuracy, 3.7 percentage points above OpenAI's CLIP of the same architecture. Semantic deduplication with SemDeDup (Abbas et al., 2023), scaling laws for data filtering (Goyal et al., 2024), and the analysis showing that CLIP's robustness comes from the diversity of its training distribution (Fang et al., 2022) followed. Goyal et al.'s conclusion is stated outright in their subtitle: curation cannot be indifferent to the compute budget, because even good data loses utility when repeated many times.

The second strand is the finding that fixing the data does not fix the model. D'Amour et al. (2020) confirmed, across computer vision, medical imaging, natural language processing and other fields, the phenomenon of "underspecification": several models with identical test performance behave very differently in deployment. Marx et al. (2019) measured, as "predictive multiplicity," the degree to which models of nearly equal accuracy give different predictions on the same input. Jordan (2023) re-examined run-to-run variation in test-set accuracy. This group also includes Domino (Eyuboglu et al., 2022), which finds and names weak subsets, and Data-Juicer Sandbox (Chen et al., 2024), which develops data and models together.

### 3.3 Data Valuation, Attribution, Label Errors

On the map, tools that predict counterfactuals at the level of a single sample exist only in this group. They ask: had this training sample been removed and the model retrained, how would the prediction have changed?

The lineage begins with regression diagnostics. Influence diagnostics in the line of Cook (1980) measured how much a single observation sways the fit. Koh and Liang (2017) carried this over to influence functions for deep networks. Data Shapley (Ghorbani and Zou, 2019) divided credit among samples using the Shapley value from cooperative game theory. Datamodels (Ilyas et al., 2022) directly fit a function that takes which training subset was used as input and predicts the model's output on a given test example. Even a simple linear function predicted well, and the authors released the predictions of roughly four million models trained for the purpose. TRAK (Park et al., 2023) achieves similar attribution performance with only a few trained models and is 100 to 1,000 times faster than datamodels.

The label-quality strand is here too. Confident learning (Northcutt et al., 2019) estimates label errors, and Northcutt et al. (2021) estimated that ten widely used test sets carry label errors averaging at least 3.3%, with the ImageNet validation set above 6%. On ImageNet with corrected labels, raising the share of originally mislabeled test examples by just 6% is enough for ResNet-18 to overtake ResNet-50. CleanML (Li et al., 2021) measured the effect of data cleaning on classification performance across many models and datasets, using hypothesis testing with false-discovery-rate control. Some work shows the limits. Basu et al. (2020) reported that influence-function estimates are fairly accurate for shallow networks but often wrong for deep ones.

### 3.4 Augmentation Policy Search and ImageNet-Era Data Effects

This group searches for how to transform data, tuned to validation accuracy. AutoAugment (Cubuk et al., 2018) searched augmentation policies with reinforcement learning, and Population Based Augmentation (Ho et al., 2019) and RandAugment (Cubuk et al., 2019) cut the search cost sharply. RandAugment reduces the search space to two knobs and sweeps it on a grid. Because the search machinery was borrowed from neural architecture search, architecture-search papers came into this group as well.

Studies that measured how much the quantity, source and condition of data move accuracy are here too: the effect of large-scale data (Sun et al., 2017), the effect of image-quality distortions such as blur and noise (Dodge and Karam, 2016), and the drop in accuracy when ImageNet's test set was rebuilt by the same procedure (Recht et al., 2019). On the newly built test sets, accuracy fell by 3–15% on CIFAR-10 and 11–14% on ImageNet. Bouthillier et al. (2021), who examine benchmark variance, were grouped here as well.

### 3.5 Data Quality Engineering and Data-Centric Practice

This is the smallest and loosest group. Its within-group link weight is 201.5, the lowest on the map. It mixes database, systems and human-computer interaction research.

Here are a survey of data cleaning and ActiveClean, automated data quality validation, data version control, the hidden technical debt of machine learning, continuous integration for machine learning with statistical guarantees (ease.ml/ci), and a data-quality-driven view of MLOps (Renggli et al., 2021). Also here are an empirical study that deliberately corrupted six quality dimensions of tabular data to measure performance changes in 19 algorithms (Mohammed et al., 2022), a study that interviewed 53 AI practitioners and documented "data cascades," in which data problems spread downstream (Sambasivan et al., 2021; 92% of interviewees had experienced at least one), and a survey of data-centric AI (Zha et al., 2025).

This group holds the clearest class-level evidence on the map. Balestriero et al. (2022) showed that augmentation and weight decay tuned for average accuracy can sharply cut the accuracy of some classes. When training ResNet-50 on ImageNet, adding random-crop augmentation alone dropped test accuracy for the "barn spider" class from 68% to 46%.

### 3.6 Scaling Laws, Learning Curves, Data Collection Under Budget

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

## 5. What Already Works, Link by Link

Taking the four links one at a time, the schools cover each link separately.

**From intervention to expected performance.** Data composition can be predicted. Mixing laws and regressions fitted on small proxy experiments predict the loss or benchmark average of large models. DsDm turned selection into direct optimization against the target task. At the level of a single prediction, datamodels and TRAK predict how outputs change when training subsets are added or removed.

**From fixed data to a distribution of models.** Changing only the seed can change BERT fine-tuning results substantially, and weight initialization and data order contribute about equally (Dodge et al., 2020). Choosing among the same model with only the seed varied produced results 7 percentage points higher than previously reported on RTE and CoLA. Variation from data sampling, initialization and hyperparameters can overturn a benchmark's conclusions (Bouthillier et al., 2021). Comparing single runs only, one wrongly sees a nonexistent improvement about 10% of the time and misses a real improvement about 75% of the time. Underspecification research showed that this variation is largest outside the test distribution. Jordan (2023) sharpened the picture. In standard training on CIFAR-10 and ImageNet, run-to-run variation in test-set accuracy is mostly sampling noise from the finite test set, and the difference in performance on the test distribution itself is small. He left exceptions, however, for unstable training and for shifted test distributions. This result eases the worry but does not remove it, because field metrics, too, are ultimately measured on finite samples.

**From quantity to cost.** Learning curves made the relationship between data quantity and error regular enough to use for planning. Naive extrapolation, however, misjudges the requirement (Mahmood et al., 2022). LOC turned the curve into a collection policy with explicit costs and penalties. Compute-aware filtering laws made curation itself something that depends on the budget.

**Beyond the average.** Class- and subset-level effects are documented. Augmentation can sharply cut the accuracy of particular classes (Balestriero et al., 2022); subset discovery finds systematic errors hidden by average accuracy (Eyuboglu et al., 2022, which correctly identified the weak subset in 36% of 1,235 test settings); and fixing labels changes model rankings (Northcutt et al., 2021). Pretraining filters trade something off between benchmark scores and toxic generation (Longpre et al., 2023). The effects of data selection on multiple metrics have been measured in this way. No study on this map predicts them.

## 6. Where the Chain Breaks

The break is visible directly in the citation network.

There are six core papers on how much results vary on the same data: Dietterich (1998), Marx et al. (2019), D'Amour et al. (2020), Dodge et al. (2020), Bouthillier et al. (2021), and Jordan (2023). Between these six and the 29 papers of the scaling and collection school there is not a single direct citation. There are no direct citations with the ten mixing and selection methods either (data-constrained scaling, DoReMi, DSIR, Data Mixing Laws, RegMix, DsDm, RHO-LOSS, Data Diet, online data mixing, Skill-it). Their only contact with attribution research is three citations going to datamodels and TRAK.

The two papers on collection under budget (both Mahmood et al., 2022) connect by direct citation neither to the mixing and selection methods nor to the variation studies. The 11 studies on data quality and cleaning (CleanML, confident learning, test-set label errors, DataPerf, the empirical study of data quality dimensions, data cascades, the cleaning survey, ActiveClean, ease.ml/ci, quality-driven MLOps, data acquisition) have no direct citations with the mixing and selection methods, the variation studies, or the scaling school.

Measured by link weight between schools, the picture is the same. Link weight is the sum of direct citations, shared references and co-citations. Of the 15 school pairs, the weakest link is between data quality engineering and the scaling school, at 36.5. The strongest pair, between the filtering and underspecification school and the augmentation school, is 721. The LLM data school connects to the augmentation school and the data quality school only at 59 and 58 respectively.

There is also a gap on the metrics side. Of the 215 papers with abstracts, not one reports results in terms of recall, false-positive rate, sensitivity or specificity. The 11 abstracts that mention a budget all set a compute or labeling budget against loss or accuracy.

The upshot is that the map holds three partial models. Intervention models predict the average, variation research holds the data fixed, and budget planning varies only data quantity and aims at a single score.

## 7. Counterevidence: Is It Really Broken?

Evidence against this conclusion is also on the map. We point to four pieces.

First, partial couplings already exist. Datamodels are fitted to results from many retrainings, so they absorb run-to-run randomness by averaging. DsDm optimizes selection for the target task. Scaling laws for data filtering tie curation to the compute budget. CleanML tests cleaning effects against training randomness with hypothesis tests.

Second, variation may matter less than expected. According to Jordan (2023), run-to-run differences in distribution-level performance are small.

Third, each individual link is already uncertain. Power-law extrapolation misjudges the requirement, and influence-function estimates for deep networks are unstable. Chaining the links could multiply the errors.

Fourth, multiple metrics are not predicted but are being measured. Filter choices have been reported to trade benchmark scores against toxicity, and cleaning studies control training randomness with formal tests.

This evidence shrinks the size of the break. Even so, no study on this map carries distribution-level, multi-metric prediction through to a cost-aware decision.

## 8. Six Debates

| Debate | One side | Other side | Status |
| --- | --- | --- | --- |
| Quantity or composition of data? | Performance is a smooth function of data quantity and compute | Pruning, filtering and mixture proportions change the curve itself | Converging on composition-aware laws |
| Heuristic filters or model-based selection? | Filter by human-defined quality criteria | Select by effect on the target model | Open |
| Is a single run a measurement? | The trained model's accuracy is the effect | The model is a distribution, so multiple seeds are needed | Partly reconciled |
| Shapley, influence functions, or datamodels? | Fair, axiomatic shares | Counterfactual prediction that better matches retraining results | Open |
| Average or class/subset? | Progress is measured by mean loss and mean accuracy | The average hides opposing per-class effects | Open, with few bridges |
| Budget-independent or budget-dependent? | Choose the best data first | What counts as good data depends on compute and collection budget | Converging on budget dependence; multi-metric budgets remain empty |

The fifth debate is the least connected. Evidence of effects the average hides is scattered across the filtering and underspecification, valuation, and data quality schools, while the predictive laws sit in the LLM data school and the scaling school.

## 9. The Map's Edge and Beyond: 2024 and Later

Because this map is a network built by starting from representative papers and tracing citations backward, it cannot see work newer than the representative papers, and even the newest representative papers have few links. Data-Juicer Sandbox and DataEnvGym, both from 2024, are in the map, but each has only two direct citations, and both point only to earlier work in their own school. So we looked at these two again against the break, and separately searched for recent work outside the map.

Outside the map, an extended version of LOC appeared in JMLR in 2025. It proved that, for a single round, optimizing with costs and penalties is equivalent to setting a tolerance on the probability of collecting too little and collecting up to the matching quantile, and it extended the method to multiple data sources with different costs, such as long-tail classes that are expensive to collect. In choosing a data plan at minimum cost under a probabilistic constraint, it comes closest to the break. Its source of uncertainty, however, is learning-curve extrapolation error, its intervention is per-source data quantity, and its target is a single score.

At the map's edge, Data-Juicer Sandbox (Chen et al., 2024) ran at real scale a loop that splits data pools by data-quality statistics, measures each pool's effect on model metrics with small cost-controlled experiments, and then refines the recipe. It found that different tasks prefer different data properties, and a recipe chosen on a 1B model kept its advantage up to 26B. DataEnvGym (Khan et al., 2024) built an environment in which a teacher agent looks at a student model's weaknesses, plans and generates data, retrains the student, and receives the evaluation results for the next round. Student models improved on math, code, visual question answering and tool-use tasks, and teachers that saw the student's state did better than those that did not. Outside the map, multi-fidelity Bayesian optimization (Yen et al., 2025) jointly sets mixture proportions, model size and training steps by choosing experiments with high expected improvement relative to training cost. It was evaluated on a simulator built from 472 pretraining runs, but it does not separately model the distribution obtained when the same mixture is retrained over several seeds.

This work is moving toward binding intervention, retraining, evaluation and budget into a single loop. Within the scope we checked, we found no study that puts a model's seed distribution into the selection criterion or that targets several metrics at once, such as recall and false-positive rate. That scope covers part of the public literature, and there may be recent work we did not find.

## 10. What to Know When Using This Map

The map grew from representative papers chosen by people. What is chosen as representative sets the map's boundary. It is an edited map, not one that covers the whole field without omission.

It leans toward highly cited and older work, because it was expanded by tracing citations backward. Work from 2024 onward is barely visible.

Every "there is none" in this article means there is none within these 259 papers, not that there is none in the field as a whole. Confirming the break would require searching forward, targeting work from 2024–2026.

Citation-network data contains errors. This time too, we removed one broken record by hand and corrected several author and bibliographic entries.

**Editor's note.** Pebblous built this map while treating the relationship between data quality and AI performance as a mathematical model, to find out how far similar research has come. What the map showed is not a single answer but several answers standing apart from one another.

## References

- Abbas, A. et al. (2023). SemDeDup: Data-efficient learning at web-scale through semantic deduplication. arXiv:2303.09540.
- Balestriero, R., Bottou, L., LeCun, Y. (2022). The Effects of Regularization and Data Augmentation are Class Dependent. arXiv:2204.03632.
- Basu, S., Pope, P., Feizi, S. (2020). Influence Functions in Deep Learning Are Fragile. arXiv:2006.14651.
- Bouthillier, X. et al. (2021). Accounting for Variance in Machine Learning Benchmarks. arXiv:2103.03098.
- Chen, D. et al. (2024). Data-Juicer Sandbox: A Feedback-Driven Suite for Multimodal Data-Model Co-development. arXiv:2407.11784.
- Cubuk, E. D. et al. (2018). AutoAugment: Learning Augmentation Policies from Data. arXiv:1805.09501.
- Cubuk, E. D. et al. (2019). RandAugment: Practical automated data augmentation with a reduced search space. arXiv:1909.13719.
- D'Amour, A. et al. (2020). Underspecification Presents Challenges for Credibility in Modern Machine Learning. arXiv:2011.03395.
- Dodge, J. et al. (2020). Fine-Tuning Pretrained Language Models: Weight Initializations, Data Orders, and Early Stopping. arXiv:2002.06305.
- Dodge, S., Karam, L. (2016). Understanding How Image Quality Affects Deep Neural Networks. arXiv:1604.04004.
- Engstrom, L., Feldmann, A., Madry, A. (2024). DsDm: Model-Aware Dataset Selection with Datamodels. arXiv:2401.12926.
- Eyuboglu, S. et al. (2022). Domino: Discovering Systematic Errors with Cross-Modal Embeddings. arXiv:2203.14960.
- Fang, A. et al. (2022). Data Determines Distributional Robustness in Contrastive Language Image Pre-training (CLIP). arXiv:2205.01397.
- Gadre, S. Y. et al. (2023). DataComp: In search of the next generation of multimodal datasets. arXiv:2304.14108.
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
- Xie, S. M. et al. (2023). DoReMi: Optimizing Data Mixtures Speeds Up Language Model Pretraining. arXiv:2305.10429.
- Xie, S. M. et al. (2023). Data Selection for Language Models via Importance Resampling. arXiv:2302.03169.
- Ye, J. et al. (2024). Data Mixing Laws: Optimizing Data Mixtures by Predicting Language Modeling Performance. arXiv:2403.16952.
- Yen, T. et al. (2025). Data Mixture Optimization: A Multi-fidelity Multi-scale Bayesian Framework. arXiv:2503.21023.
- Zha, D. et al. (2025). Data-centric Artificial Intelligence: A Survey. ACM Computing Surveys 57(5). arXiv:2303.10158.

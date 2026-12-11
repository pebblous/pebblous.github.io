---
title: Meta
subtitle: Trained on 526 public studies, it tops NeuralBench on all five devices
date: 2026-12-12
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Meta

_Trained on 526 public studies, it tops NeuralBench on all five devices_

## Executive Summary

> [!callout]
> Meta FAIR has released Universal Brain Model, a single model that reads recordings from five kinds of brain-measurement devices: scalp electroencephalography (EEG), magnetoencephalography (MEG), intracranial EEG (iEEG), functional magnetic resonance imaging (fMRI) and functional near-infrared spectroscopy (fNIRS). It was trained on 113,000 hours of recordings gathered from 526 public studies. The code and the weights of four smaller models are on [GitHub](https://github.com/facebookresearch/universal-brain) and Hugging Face.

> On NeuralBench, an evaluation suite of 74 tasks that the researchers extended to all five devices, the model ranked first on every device against 60 comparison models. It staged sleep from overnight EEG with 79% balanced accuracy and identified typed characters from MEG with 71% accuracy. The paper reports that training loss fell along a power law as the model grew, with no sign of saturation at the largest size, 308 million parameters.

> Some points need checking. Intracranial and scalp EEG make up 91% of the training hours, while MEG and fNIRS have 1,600 and 1,500 hours. The researchers changed sampling rates to reduce that skew. The first-place scores come from a Large model that was not released, and the model card says the four released models were trained with a different setup from the paper's experiments. On patient-level diagnosis tasks, every model struggled once cues about which hospital ran the scan were removed.

## Meta FAIR Releases Universal Brain Model, From EEG to fMRI

The GitHub repository for Universal Brain Model was created on December 9, 2026. The paper, "Universal Brain Model: a unified architecture to scale with human brain activity," was led by the Brain & AI team at Meta FAIR, with Jean-Rémi King as corresponding author. Meta's [official overview page](https://aidemos.atmeta.com/universal-brain/blog/) lists 11 partners, including CNRS, Inria, Université Paris Cité, UC San Diego, the Donders Institute at Radboud University and the EEG headset maker Emotiv. The paper is posted as a PDF in the repository and has not gone through peer review.

The five devices measure different things at different speeds. EEG and MEG record electrical and magnetic signals at millisecond resolution, while fMRI tracks changes in blood flow over seconds. Intracranial EEG comes from electrodes placed inside the skull, usually in patients with epilepsy. The paper notes that earlier brain models mostly handled one device, and that MEG and fNIRS, with little public data, had fallen behind.

Each device has its own input layer, which cuts the signal into short windows and passes them to one shared transformer encoder. EEG, MEG and intracranial EEG use 0.5-second windows; fMRI and fNIRS use 2-second windows. During pretraining, 75% of the windows are masked and the model reconstructs them from the rest. When a recording comes with experimental stimuli, the model also predicts features of the images participants saw, the sounds they heard and the text they read. The paper puts the compute for its largest model at 73 hours on eight H100 GPUs, about 590 GPU-hours.

*▲ Original Pebblous diagram (reinterpreted from the paper's architecture) — each device's input layer slices signals into windows before passing them to one shared transformer encoder. Source: [Universal Brain Model paper](https://github.com/facebookresearch/universal-brain/blob/main/paper/universal_brain_model.pdf)*

## Intracranial and Scalp EEG Supply 91% of Universal Brain Model's Training Hours

According to the model card in the paper, the pretraining data is 113,100 hours of recordings from 526 public studies. By device, that is 61,100 hours of intracranial EEG, 42,300 of scalp EEG, 6,500 of fMRI, 1,600 of MEG and 1,500 of fNIRS. The first two account for 91% of all hours. The abstract gives the participant count as "over 35,000," and the model card as 38,100. The model card counts per study, so a person who took part in several studies is counted more than once.

The researchers reduced this skew during training. For each device, they split the studies into those with stimuli and those without, then sampled training windows from each group in proportion to the fourth root of its hours. That brought the sampling shares to 30% intracranial EEG, 29% scalp EEG, 17% fMRI, 15% MEG and 9% fNIRS. Each device's loss was weighted by the same shares. Hours and sampling shares are listed together below.

| Device | Hours | Studies | Share of hours | Sampling share |
| --- | --- | --- | --- | --- |
| Intracranial EEG (iEEG) | 61,100 | 207 | 54% | ~30% |
| Scalp EEG | 42,300 | 108 | 37% | ~29% |
| fMRI | 6,500 | 63 | 5.7% | ~17% |
| MEG | 1,600 | 68 | 1.4% | ~15% |
| fNIRS | 1,500 | 80 | 1.3% | ~9% |

Source: Universal Brain Model paper, Section 2 and model card (Table A.5). Shares of hours were calculated by Pebblous by dividing each device's hours by the 113,100-hour total.

Rebalancing the sampling does not add any MEG or fNIRS recordings. The model simply sees the same 1,500 hours more often. Only 3% of the training recordings came with experimental stimuli, and the researchers raised the sampling share of those recordings to about 25%. They also report steps against leakage into the evaluation. Of the 132 task-device pairs in the benchmark, 95 had their whole dataset excluded from pretraining. For the other 37, where data was scarce, only the test and validation recordings were held out.

## First on All Five NeuralBench Devices, by 1.8 to 11.2 Points

NeuralBench began as an EEG evaluation suite built by the same researchers, and this release extends it to five devices. It covers 99 public datasets, 15,200 participants, 74 tasks and 132 task-device pairs. Each task is scored from 0 (a baseline that learns nothing) to 100 (a perfect prediction). Scores are averaged within each task category, and the category averages are averaged equally to give one score per device. The comparison set includes device-specific models, linear models on hand-designed features, and other foundation models with public weights.

In the per-device rankings in Figure 3 of the paper, Universal Brain Model is first on all five devices. Its lead over second place is 2.4 points for fMRI, 1.8 for MEG and 2.7 for scalp EEG, against 11.2 for intracranial EEG and 5.8 for fNIRS. Measured against the best model on each task and then averaged, it reaches 81% to 93% of the top score. The number of models compared also varies by device, from 12 to 25.

| Device | Rank (models compared) | Universal Brain Model | Second place | Mean vs. best |
| --- | --- | --- | --- | --- |
| Scalp EEG | 1st (25) | 46.9 | NeuroRVQ 44.2 | 92% |
| MEG | 1st (17) | 38.5 | REVE 36.7 | 93% |
| Intracranial EEG | 1st (18) | 43.5 | PopT 32.3 | 89% |
| fMRI | 1st (21) | 52.9 | CortexMAE-F 50.5 | 82% |
| fNIRS | 1st (12) | 36.1 | GeoNIRS 30.3 | 81% |

Source: Universal Brain Model paper, Figures 1 and 3a. Scores run from 0 (baseline) to 100 (perfect prediction) and are not meant to be compared across devices.

At the level of individual tasks, first place is less common. The model finished in the top three on 73% of the 132 pairs. It was first on 52 of 86 pairs (60%) in visual, auditory, motor and executive-function tasks, but on only 6 of 28 pairs (21%) in individual-trait and clinical tasks. In the clinical category it was first only on fNIRS, and ranked between third and ninth on the other devices.

For the fMRI clinical tasks, the researchers tested for a shortcut themselves. When the same hospitals appear in both training and test data, a classifier that knows only the scanning site, with no brain data at all, scores 55.4% on ADHD diagnosis (chance 50%) and 46.1% on dementia diagnosis (chance 33.3%). That is close to the best models. NeuralBench removes this cue by balancing patient groups within each site or by testing on sites the model has never seen. Under those splits, Universal Brain Model scored 54.0% for ADHD, 42.3% for dementia and 54.8% for autism. The paper says that once site information can no longer predict the diagnosis, the clinical tasks are hard for every model.

## 79% on Sleep Staging, 71% on Brain2Qwerty Typing: Task Results

Section 3.3 of the paper sets out five head-to-head comparisons with specialized models. For sleep staging, the model was frozen and a single linear classifier was added on top. Against expert scoring of 31 test nights, its balanced accuracy was 79%; the same classifier on EEG frequency-band power reached 69%. Universal Brain Model did better on all 31 nights.

The typing task asks which key a healthy participant pressed, based on MEG recorded while they typed Spanish sentences. The fine-tuned model's median character accuracy was 71%, above the 63% of Brain2Qwerty v1, the dedicated decoder released with the dataset. It was higher for all 23 test participants. Brain2Qwerty was also built by Meta researchers.

Seizure detection was measured on hospital scalp EEG at one false alarm per hour. The model found 75% of seizures on average across 34 test patients. SeizureTransformer, winner of the 2025 seizure detection challenge, reached 60% after training on the same data. For the 9 patients not in the pretraining data, the figures are 82% and 46%, though the paper notes that with so few patients this difference is not statistically significant. Estimating grip force from cortical electrode recordings, the model reached a correlation of 0.65, compared with 0.39 for regression on frequency-band power. Asked to pick the image a participant was viewing out of 100, it ranked the right one first 6.6% of the time from scalp EEG, 5.4% from MEG and 15.9% from fMRI, against a chance level of 1%.

## Training Five Devices Together Lifts MEG the Most

The researchers tested whether training on all five devices at once dilutes what the model learns for each one. They compared it with models of the same size, trained for the same number of steps on a single device each. The jointly trained model was significantly worse on no device, and significantly better on two: MEG and intracranial EEG. MEG improved in 6 of 7 task categories and 18 of 24 tasks. fMRI scored lower in 5 of 7 categories, but the difference was not significant.

Comparing against models trained from scratch for each task, with no pretraining, gave a similar picture. The pretrained model did better on 112 of 132 pairs (85%), and the highest rate was for MEG (96%). The paper points out that MEG and scalp EEG largely measure the same neural sources, and suggests MEG may borrow what the model learned from the far larger pool of EEG data. Of the two devices with the least data, MEG gained the most from joint training. The other, fNIRS, showed no significant effect of the same kind.

The scaling experiment covered five sizes, from 1.6 million to 308 million encoder parameters. For each device, validation loss fell along a power law in training compute (R² 0.95 to 0.996), with no sign of saturation at 308 million. Lower validation loss went with higher NeuralBench scores. The paper's discussion says brain models could keep improving as more public brain imaging data becomes available, and adds that collecting datasets with detailed stimulus information would be especially valuable. Recordings with stimuli made up just 3% of all hours, yet training the model to predict those stimuli raised scores on all five devices.

## Four Universal Brain Model Checkpoints Released, the Top Large Model Withheld

Of the five sizes, the researchers put the four smallest on Hugging Face. Counting encoder parameters, they are XTiny (1.6 million), Tiny (5.3 million), Small (21 million) and Base (85 million). The model that took first place on the benchmark is Large, with 308 million encoder parameters (354 million including input layers), trained for longer at 396,000 steps.

The model card says the four released models were trained with the 90,000-step setup from the scaling experiment, using only the pretraining studies cleared for release. As it puts it, "they are not the runs of this work." The models you can download today will not reproduce the numbers in the paper's tables. The code and NeuralBench are under the MIT license; the weights are under CC BY-NC 4.0, which rules out commercial use.

The model card also lists uses to avoid: clinical diagnosis and patient monitoring, decisions about individuals, inferring a person's traits, mental state or health, and any use in populations, devices or tasks where the model has not been validated. Its stated limitations are that the populations, devices and study designs in the training data do not represent every use, that some pretraining datasets are also benchmark datasets (with the test data excluded), and that each configuration was pretrained only once.

## Thin MEG and fNIRS Evaluation Data, the Gap the Paper Names Next

The paper spells out the benchmark's own limits. On many tasks the models stay near chance, and the test sets are small enough that the rankings are hard to trust. MEG and fNIRS have few public datasets, so their evaluation tasks are thin, and the authors call for private test sets to keep models from overfitting to the benchmark. The two devices with the least training data also have the least evaluation data.

What the scaling experiment changed was model size and compute. Section 3.2 of the paper says the five sizes were pretrained "on the same number of windows," 90,000 steps each, so the amount of data stayed fixed. The discussion's line that "brain models could keep improving as the amount of publicly available brain imaging data continues to increase" is not a result of this experiment. It is a forecast that rests on a trend seen repeatedly across machine learning. How well validation loss predicts the NeuralBench score also differs by device, with R² ranging "from 0.79 on NeuralBench-fNIRS to 0.99 on NeuralBench-EEG." The paper does not measure how much scores would rise with more MEG or fNIRS recordings.

Pebblous reads Universal Brain Model's results alongside its data composition tables. The paper records hours per device, study counts, sampling rates and the evaluation data held out of pretraining. Those tables are what make it possible to weigh "first on all five devices" device by device. A first place earned on 1,500 hours of fNIRS and one earned on 60,000 hours of intracranial EEG rest on very different amounts of evidence. When Pebblous [DataClinic](https://dataclinic.ai) diagnoses a dataset, it likewise looks first at how much data each group has and how well each group is evaluated, before the overall total.

[Open-fMIND](/blog/open-fmind-fmri-pretraining-corpus/en/), covered earlier on this blog, reprocessed public studies for a single device, fMRI. [Neuralink](/blog/neuralink-unlabeled-pretraining-50000-hours/en/) pretrained on 50,000 hours of unlabeled recordings from its own implant. Universal Brain Model brings five devices together. A research group planning to use a brain foundation model like this should check the following.

- How many pretraining hours and studies exist for the device you plan to use, and how far sampling rates boosted them
- Whether the weights you download are the model behind the paper's numbers, and if not, whether the released model has its own scores
- Whether your task's dataset overlaps the pretraining data, and whether shortcut cues such as hospital or scan schedule have been removed
- Whether the weight license is non-commercial, and whether a product would require retraining on your own data

<!-- stat-card -->
**Editor's Note** — Figures were checked against the body, appendix and model card of the Universal Brain Model paper PDF in the GitHub repository, and against Meta's official overview page. Shares of hours by device were calculated by Pebblous from the paper's hour counts. We did not download the released weights to reproduce the NeuralBench scores. The paper is the version posted in the repository, and it has not been peer reviewed.

## References

### Academic Paper

- 1.Banville, H., d'Ascoli, S., Dahan, S., Gadonneix, A., Aristimunha, B. et al. (2026). "[Universal Brain Model: a unified architecture to scale with human brain activity](https://github.com/facebookresearch/universal-brain/blob/main/paper/universal_brain_model.pdf)." Meta FAIR. (Preprint, not peer-reviewed)

### Official Sources

- 2.Meta FAIR. (2026). "[Universal Brain Model](https://aidemos.atmeta.com/universal-brain/blog/)." Meta AI Demos.
- 3.Meta FAIR. "[facebookresearch/universal-brain](https://github.com/facebookresearch/universal-brain)." GitHub.
- 4.Meta FAIR. "[facebook/universal-brain-base](https://huggingface.co/facebook/universal-brain-base)." Hugging Face.
- 5.Meta FAIR. "[NeuralBench](https://facebookresearch.github.io/neuroai/stable/neuralbench)." NeuroAI Docs.

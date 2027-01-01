---
title: Brain Tumor MRI Dataset Audit Finds 28.8% of Test Images Repeat Training Scans
subtitle: Removing duplicates leaves accuracy flat; metadata alone spots tumors
date: 2027-01-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Brain Tumor MRI Dataset Audit Finds 28.8% of Test Images Repeat Training Scans

_Removing duplicates leaves accuracy flat; metadata alone spots tumors_

## Executive Summary

> [!callout]
> Classifying brain tumors from MRI scans with deep learning is one of the most heavily published tasks in medical imaging. Reports of accuracy above 98% on public benchmarks are common, and most of those studies train and score their models on the official train/test splits of a few brain tumor MRI datasets posted on Kaggle. If test images overlap with training images, those scores are not evidence that a model has learned to recognize tumors.

> Four researchers led from the University of Missouri posted a paper to arXiv on September 30, 2026, auditing the three most widely used brain tumor MRI datasets on three layers: duplicate images, shared patients, and entanglement between image source and label. According to the paper, 460 of the 1,600 test images (28.8%) in the main dataset, Nickparvar, have a near-identical copy in the training split. In the SARTAJ dataset, 22.3% of test images are byte-for-byte identical to training files. Among the 201 Nickparvar test images whose patient IDs could be recovered, 95.5% had another slice from the same patient in training.

> A model that reads only file size, resolution and compression settings, with no anatomical information at all, separated tumor from no tumor at a balanced accuracy of 0.959. Yet when all 460 duplicate images were removed and the nine models rescored, their balanced accuracy rose by 0.009 on average. The authors conclude that deduplication can fix a score but not a benchmark. The patient-leakage figure is a conditional estimate covering only the 12.6% of test images that could be traced to a source, and the authors do not claim that existing models fail to work. Pebblous reads the result as a case where a stable score does not certify a healthy dataset.

## 1. Nickparvar, SARTAJ and Navoneel: Three Brain Tumor MRI Datasets, Three Layers of Contamination

The paper is titled "[Scores That Hold, Benchmarks That Leak: Measuring Dataset Contamination in Public Brain-Tumor MRI Classification](https://arxiv.org/abs/2610.00421)." Corresponding authors Bhanu Prakash Vangala and Sowmya Guda are with the Department of Electrical Engineering and Computer Science at the University of Missouri; Latha Peddi and Navya Vangala are affiliated with a university and a biotech company in India. Version 1 was posted to arXiv on September 30, 2026, and the paper gives no conference or journal venue.

The audit covers three datasets. Nickparvar (labeled C1 in the paper) holds 7,023 T1-weighted MRI images in four classes: glioma, meningioma, pituitary tumor and no tumor. Its official split is 5,600 training and 1,600 test images. According to its dataset description, it was assembled from three sources: the original release by Cheng et al. on figshare, SARTAJ, and Br35H. SARTAJ (C2) has 3,264 images in the same four classes, split into 2,870 for training and 394 for testing. Navoneel (C3) has 253 images in two classes, tumor and no tumor.

The paper points out that SARTAJ is one of Nickparvar's ingredients, so the two are not independent. It adds that papers using them as "two datasets" do not appear to check this. The Nickparvar data card also records that SARTAJ's glioma images were mislabeled, so Nickparvar's glioma test images were taken from figshare instead. The small Navoneel set is often used as a second dataset for external validation. As a control, the authors also audited another grayscale medical imaging set, the pediatric chest X-ray data of Kermany et al. (5,216 training and 624 test images).

The authors split contamination into three layers. The first is image duplication: the same scan, resized or recompressed, appears in both training and test, or in two datasets under different names. The second is patient duplication: different slices from one patient end up on both sides of the split. The files differ, so a duplicate detector misses them, but the tumor looks almost the same. The third is entanglement between source and label. When a dataset is built from sources with different class makeups, knowing which source an image came from predicts the diagnosis to some degree.

The paper explains that the three layers differ in how visible they are. Deduplication clears only the first. The second passes through deduplication untouched because the files are different, and the third passes through both steps because it is a property of how the dataset was built rather than of any single image.

*▲ Pebblous original diagram, reconstructed from the paper's Section 2 definitions of the three layers and how visible each one is*

## 2. The Missouri Team's Instruments: Pixel Correlation, figshare Patient IDs and File Headers

For each layer, the authors chose one measuring tool that does not depend on any trained classifier. They dropped perceptual hashing, the usual method for finding duplicate images. With a 64-bit difference hash at the common default Hamming distance of 5, the method flagged 93% of test images in the chest X-ray control as duplicates, even though that set has none, and flagged 63% of Nickparvar's test images. The paper reasons that because the control result is clearly wrong, the Nickparvar result cannot be trusted either. Brain MRIs all show the same organ in nearly the same pose, the paper explains, so coarse features cannot tell them apart.

Instead, the authors shrank each image to 64×64 grayscale, subtracted the mean and scaled it to unit norm, then computed the normalized cross-correlation ρ between pairs. This value barely changes under global shifts in brightness or contrast or under JPEG recompression, and it drops when the anatomy actually differs. The duplicate threshold is ρ≥0.98, and results are reported at five thresholds from 0.90 to 0.995. On Nickparvar the count was 460 at 0.98 and 432 at 0.995, so raising the threshold hardly shrank it. The authors cite this as evidence that the matches are real duplicates rather than an artifact of the threshold. Byte-identical files (matching MD5) were counted separately as a firm lower bound.

Patient duplication is usually skipped because the Kaggle copies carry no patient information. The authors used the fact that the figshare original, one of Nickparvar's sources, stores an anonymized patient ID (cjdata.PID) for every slice. They matched Kaggle images to the figshare originals with the same correlation criterion so that each image inherited a patient ID, then counted how many test images had the same patient in training. The paper warns that the figshare arrays are stored in column-major order. Read them without transposing and not a single image matches, which silently produces the false conclusion that there is no patient leakage.

*▲ Pebblous original diagram, reconstructed from the paper's Section 2 patient-ID recovery and patient-level leakage procedure*

Source entanglement was measured with a "header-only" model that deliberately leaves out anatomy. For each file the authors extracted only resolution, aspect ratio, file size, bytes per pixel, image mode and the JPEG quantization tables, trained a gradient-boosted tree on the official training split and scored it on the official test split. The paper makes clear that the neural networks evaluated later never see this information; they receive only pixels resized to a fixed size. The authors explain that the header-only score is an upper bound on how tightly source and label are entangled, and that neural networks reach the same information through acquisition traces such as interpolation artifacts, intensity statistics and framing.

How much contamination affects scores was checked by rescoring. The authors trained nine architectures on the Nickparvar training split under identical settings (12 epochs), with three seeds each: a custom CNN, ResNet-18, ResNet-50, VGG-16, EfficientNet-B0, DenseNet-121, ConvNeXt-T, ViT-B/16 and Swin-T. They were scored under three conditions: the official test split, the test split minus the 460 duplicates, and SARTAJ with every image also found in Nickparvar removed. The metric is balanced accuracy, the average of per-class accuracies, so a class with many images cannot inflate the score. For the two-class tumor/no-tumor task, 0.5 is chance. The paper reports 52 training runs in total.

## 3. Nickparvar at 28.8%, SARTAJ at 22.3%: Duplicates and Patient Leakage Inside the Official Splits

Tables I and III of the paper report duplicates and patient leakage measured inside each dataset's official split. Nickparvar has no byte-identical files, but 460 test images (28.8%) have a training image at ρ≥0.98. In SARTAJ, 88 test images (22.3%) are identical files to training images, and counting near-identical images raises that to 259 (65.7%). The chest X-ray control scored zero on both criteria, which confirms that the correlation criterion does not find duplicates everywhere.

| Dataset | Test images | Identical file in train (MD5) | Near-identical (ρ≥0.98) | Patient traceable | Same patient in train |
| --- | --- | --- | --- | --- | --- |
| Nickparvar | 1,600 | 0 (0.0%) | 460 (28.8%) | 201 (12.6%) | 192 (95.5%) |
| SARTAJ | 394 | 88 (22.3%) | 259 (65.7%) | 28 (7.1%) | 28 (100%) |
| Kermany chest X-ray (control) | 624 | 0 (0.0%) | 0 (0.0%) | n/a | n/a |

Source: Vangala et al. (arXiv:2610.00421 v1), Tables I and III. The denominator for patient leakage is the images matched to the figshare original, not the full test set.

Overlap between datasets is larger still. According to Table II, 82.9% of SARTAJ's 3,264 images have a near-identical copy in Nickparvar, and 81.8% are identical files. Of Navoneel's 253 images, 48.6% appear in Nickparvar and 38.7% in SARTAJ. The paper writes that a study reporting training on Nickparvar and "external validation" on SARTAJ is rescoring training images for roughly four of every five test images. Remove every overlapping image and only 559 SARTAJ images and 130 Navoneel images remain for genuine external validation.

Recovering the patient IDs showed that the 3,064 slices in the figshare original came from 233 patients, an average of 13.2 per patient. At that ratio, the paper notes, an image-level random split is practically certain to put the same patients on both sides, and every split drawn from this benchmark is image-level. Of the 201 Nickparvar test images (12.6%) matched to the figshare original, 192 (95.5%) had another slice from the same patient in the training split. In SARTAJ, all 28 traceable images did. The no-tumor class came from Br35H rather than figshare, so it had zero matches, and the authors used that as a check that the matcher does not pair up arbitrary images.

## 4. A File-Header Model Reaches 0.959 Balanced Accuracy on Brain Tumor Detection

According to Table V, a gradient-boosted tree trained on file information with no anatomy separated tumor from no tumor on Nickparvar's official test split at a balanced accuracy of 0.959. On the four-class task it reached 0.652, against a chance level of 0.25. Adding whole-image intensity summaries raised the two scores to 0.966 and 0.830. The paper explains that because the no-tumor class came from one source and the tumor classes from others, which source a file came from is itself a diagnostic clue.

The chest X-ray control behaved differently. The same header-only model scored 0.992 in five-fold cross-validation within the training data but only 0.496, chance level, on the official test split. The authors interpret this to mean that both datasets contain a shortcut, but on Nickparvar the shortcut carries over to the test split and on the control it does not.

Table VIII collapses the four-class models' outputs to tumor/no tumor and compares them on the same test split. ConvNeXt-T and Swin-T lead at 0.989, VGG-16 follows at 0.986, ResNet-50 scores 0.967 and ResNet-18 0.965. The metadata-only model's 0.959, and 0.966 with intensity summaries added, fall within a few points of every network and nearly match both ResNets. The authors call this "informational parity." The networks never read the headers. The paper writes that on this data, test scores cannot distinguish a model that learned what tumors look like from one that learned which folder a file came from, since a two-class accuracy in the high 0.90s is consistent with either.

*▲ Pebblous original diagram, reconstructed as a bar chart from the paper's Table VIII balanced accuracy; orange marks the models that read only file information, no anatomy*

This result pairs with the rescoring in the next section. The authors say they weigh the header-only baseline most heavily because the duplicate check alone did not expose the problem. In the paper's judgment, a benchmark on which a baseline that reads no anatomy matches fine-tuned networks is not measuring what it claims to measure. In their conclusion the authors write that deduplicating a test split and seeing the score stay the same is not evidence that the benchmark is sound.

## 5. Nickparvar Rescored Without Its 460 Duplicates: Nine Models Shift by −0.009 on Average

The result the authors report most prominently is that removing duplicates had no effect. In the four-class balanced accuracies of Table VI, no model scored lower after the 460 duplicates were taken out of the official test split. The difference Δ (official − deduplicated) averages −0.009 across the nine models, meaning the deduplicated split scored slightly higher. The best model, ConvNeXt-T, scored 0.950 under both conditions.

| Model | Official test split | 460 duplicates removed | Δ (official − removed) | External: cleaned SARTAJ |
| --- | --- | --- | --- | --- |
| Custom CNN | 0.589 | 0.622 | −0.033 | 0.491 |
| ResNet-18 | 0.862 | 0.882 | −0.020 | 0.924 |
| VGG-16 | 0.945 | 0.946 | −0.001 | 0.933 |
| ResNet-50 | 0.874 | 0.894 | −0.020 | 0.830 |
| EfficientNet-B0 | 0.929 | 0.932 | −0.003 | 0.912 |
| DenseNet-121 | 0.942 | 0.944 | −0.002 | 0.893 |
| ConvNeXt-T | 0.950 | 0.950 | 0.000 | 0.891 |
| ViT-B/16 | 0.948 | 0.949 | −0.001 | 0.903 |
| Swin-T | 0.948 | 0.948 | 0.000 | 0.935 |

Source: Vangala et al. (arXiv:2610.00421 v1), Table VI. Four-class balanced accuracy, mean of three seeds (standard deviations omitted). The external value higher than the official split is highlighted.

Weaker models gained more once the duplicates were gone. The custom CNN went from 0.589 to 0.622. The paper lists three explanations consistent with this: the duplicated images may not be easier than the rest; 12 epochs of training with heavy augmentation may be too short to memorize individual images; and the shortcut from the previous section may make the task easy enough that memorizing images adds nothing.

Moving to the external condition cost 0.030 on average, while expected calibration error (the gap between a model's confidence and its actual accuracy) barely moved, from 0.044 to 0.048. The paper's text says three architectures scored higher on the external condition. When Pebblous checked Table VI, only one architecture, ResNet-18 (0.862→0.924), scored higher externally than on the official split. The comparison with the deduplicated split gives the same answer. The paper also notes that SARTAJ itself contains label errors, which makes the external figures more uncertain.

The authors offer two more pieces of evidence that memorization did not produce the scores. Using Grad-CAM and SHAP to compute where the models looked, they found that duplicated test images drew 29.1% of their attribution from outside the brain and non-duplicated ones 28.1%. The two groups were nearly the same, and in both, about 28% of the attribution lay outside the brain. The authors also tried using two zero-shot models that never saw the training data as a control, but BiomedCLIP rated the duplicates 0.035 easier while general-purpose CLIP rated them 0.101 harder, so they dropped the analysis from their conclusions. The authors say they reported the failed analysis rather than hiding it.

There is also external validation in the opposite direction. Six tumor/no-tumor models trained on Navoneel's 253 images and applied to the two larger datasets fell from a mean balanced accuracy of 0.745 on their own data to 0.673 on Nickparvar and 0.565 on cleaned SARTAJ. The custom CNN scored 0.294, below chance. The paper concludes that a 253-image dataset cannot support a claim of external validation in either direction.

The paper also states its limits. The duplicate criterion is conservative: it catches recompressed copies of the same scan but not different slices from the same patient. Patient leakage is a conditional estimate over the 12.6% of test images matched to figshare; images from SARTAJ and Br35H have no patient IDs and cannot be measured. For these reasons the authors describe every figure as a lower bound on contamination. Training settings were fixed once rather than tuned per architecture. The authors state firmly that the results apply to this family of datasets and should not be read as a rate for public medical imaging data in general. The paper gives Nickparvar's total as 7,023 images and its official split as 5,600 and 1,600, but those two add up to 7,200.

## 6. The Brain Tumor MRI Dataset Audit Against ISO/IEC 5259-2: Duplication, Traceability, Representativeness

The authors propose five practices that cost almost nothing. Check for duplicates before reporting numbers on redistributed public data, and report the criterion and the results at each threshold. Verify rather than assume that datasets are independent. Report a header-only baseline. Report balanced accuracy, calibration and confidence intervals alongside accuracy. Publish exact file lists so splits can be rebuilt. Of these, the authors rank the header-only baseline as most important: it runs in minutes without a GPU and would have exposed the problem on this data immediately. They also propose adding it as an item in the CLAIM and TRIPOD+AI reporting guidelines.

Appendix B lists four released artifacts: per-dataset lists of the exact file paths flagged at the 0.98 correlation threshold; a mapping from Kaggle image paths to figshare patient IDs (cjdata.PID); the deduplicated Nickparvar test split along with cleaned SARTAJ and Navoneel evaluation sets; and the header feature extractor with the trained header-only model. The paper says these artifacts are released but does not give a repository address in the text. The authors add that they do not claim the deduplicated split is a repaired benchmark, because patient leakage and source entanglement remain in it.

The paper does not mention the ISO/IEC 5259 series of data quality standards for machine learning. The mapping below is Pebblous's interpretation, lining up the paper's defects and measurements against the quality characteristics of ISO/IEC 5259-2. Characteristic names and codes follow Pebblous's [ISO 5259-2 cheat sheet](/project/ISO5259/5259-2-cheetsheet-01/en/).

| What the paper measures | Closest ISO/IEC 5259-2 characteristic | Fit |
| --- | --- | --- |
| Image duplication (identical and near-identical) | Consistency · Con-ML-1 Data record consistency (ratio of duplicate records in the dataset) | Direct |
| Patient ID recovery and patient-level leakage | Traceability · Tra-ML-1 Traceability of data values (how far the origin of values can be traced) | Partial |
| Source–label entanglement (header-only 0.959) | Representativeness · Rep-ML-1 Representativeness ratio (how well target-population attributes are reflected) | Needs interpretation |
| Release of contaminated-file lists and patient mapping | Auditability · Aud-ML-1 Audited records (ratio of records that have been audited) | Partial |
| Independence of the train/test split itself | No dedicated characteristic (an evaluation-design issue) | None |

Pebblous interpretation. The paper does not address ISO/IEC 5259.

Image duplication lines up directly with the duplicate-record ratio that the standard's data record consistency measures. Con-ML-1, however, asks about duplicates within one dataset, while the paper's concern is duplicates between training and test. The standard has no measure named for patient leakage. Pebblous links it to traceability because it could be measured only after patient IDs were recovered: the Kaggle copies discarding the figshare patient IDs was what blocked the check. Source–label entanglement arises because acquisition sources are not evenly mixed across classes, which puts it close to representativeness, but Rep-ML-1 can only be computed once a target population is defined, so the mapping remains an interpretation.

Teams building medical imaging models are left with three questions. Is the test split divided by patient rather than by image? If several public datasets were combined, is each class evenly mixed across sources? And is an unchanged score after deduplication being used as evidence that the data is clean? The paper's results suggest the third question is the easiest to miss. The score did not move, yet patient leakage and source entanglement were still there.

<!-- stat-card -->
**Editor's Note** — The paper's authors, affiliations and posting date (arXiv v1, September 30, 2026), the size of the three datasets and the control, the measurement methods, the figures in Tables I–IX, the recommendations and limits, and the Appendix B list of released artifacts were checked against the arXiv abstract page and HTML full text (v1). Pebblous recomputed the nine-model averages in Table VI (Δ −0.009, external drop 0.030, calibration error 0.044 and 0.048) and the Navoneel reverse-direction averages (0.745, 0.673, 0.565) from the table values and confirmed they match the paper's text. The text's statement that three architectures scored higher externally does not match the table, so the article follows the table. Pebblous could not find a repository address for the released artifacts in the paper. The ISO/IEC 5259-2 mapping and the practical questions are Pebblous's interpretation. Pebblous [DataClinic](https://dataclinic.ai) is a service that diagnoses duplication and distribution in datasets, and Pebblous sees this paper as grounds for checking the patient-level independence of train/test splits and their source composition as diagnostic items.

## Data Quality Series

This article belongs to the paper track (DQ-2) of the Pebblous [Data Quality Series](/series/data-quality/en/). The previous article in the track, "[PCL Learns From Label Fixes, Recovering Accuracy With a 1% Review](/blog/pcl-partially-corrected-labels-human-review/en/)," covered a method that trains on before-and-after records of human label corrections. "[RVL-CDIP Audit Finds One in Ten Document Labels Wrong](/blog/rvl-cdip-document-classification-audit/en/)" covered a paper auditing a document classification benchmark in which 35.2% of test documents overlap with the training set, and "[SafeDecontam Removes Leaked Test Questions Under a Cap on Wrong Deletions](/blog/safedecontam-benchmark-decontamination-damage-budget/en/)" covered a method for removing contaminated questions from benchmarks.

## References

### Primary Source

- 1.Vangala, B. P., Guda, S., Peddi, L., & Vangala, N. (2026). "[Scores That Hold, Benchmarks That Leak: Measuring Dataset Contamination in Public Brain-Tumor MRI Classification](https://arxiv.org/abs/2610.00421)." arXiv:2610.00421.

### Audited Datasets

- 2.Nickparvar, M. (2021). "[Brain Tumor MRI Dataset](https://doi.org/10.34740/kaggle/dsv/2645886)." Kaggle.
- 3.Bhuvaji, S., Kadam, A., Bhumkar, P., Dedge, S., & Kanchan, S. (2020). "[Brain Tumor Classification (MRI)](https://doi.org/10.34740/KAGGLE/DSV/1183165)." Kaggle.
- 4.Cheng, J. (2017). "[Brain tumor dataset](https://doi.org/10.6084/m9.figshare.1512427)." figshare.
- 5.Chakrabarty, N. (2019). "Brain MRI Images for Brain Tumor Detection." Kaggle.

### Related Pebblous Resources

- 6.Pebblous. "[ISO/IEC 5259-2 Quality Characteristics and Measures: Data Quality Measures Cheat Sheet](/project/ISO5259/5259-2-cheetsheet-01/en/)." Pebblous Blog.

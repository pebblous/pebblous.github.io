---
title: When Diagnostic Data Meets ISO 5259
subtitle: QM definitions and conditions for mapping DataClinic observations
date: 2026-04-04
category: project
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# When Diagnostic Data Meets ISO 5259

_QM definitions and conditions for mapping DataClinic observations_

> [!callout]
> Correction, 22 December 2026: quality characteristics (DQCs) and individual quality measures (QMs) are distinguished below. DataClinic observations are separated from ISO/IEC 5259-2:2024 measurement results. Earlier pass/fail judgements based only on charts are withdrawn. This article is an explanatory guide, not an accredited test report or a certificate.

## Reading the three cases

Historical ImageNet, WikiArt and SpectralWaste diagnoses provide evidence for investigating quality. Earlier direct chart-to-QM mappings and pass/fail totals are withdrawn. The comparison below distinguishes observations from the evidence needed for tests.

## Mapping conditions

| DataClinic evidence | Investigation supported | Needed for an ISO result |
| --- | --- | --- |
| File, label and category manifests | Completeness, class balance and label richness | Define items, denominator and measurement function, then compute |
| Neighbour images and density charts | Similar samples and candidate label conflicts | Verify duplicates or compute the required pairs/clusters separately |
| PCA, dimensions and lens-specific distributions | Feature structure and lens sensitivity | Check normalization, function and dimension conditions for Sim-ML-2/3 |
| Low- and high-density examples | Investigate label accuracy and population gaps | Verified labels and target-population evidence are needed for the corresponding results |

| QM code | Measure | Computation and interpretation |
| --- | --- | --- |
| Con-ML-2 | Data label consistency | Label agreement for similar item pairs; record the similarity rule and compared pairs. |
| Div-ML-1 | Label richness | Distinct labels / data items; distinct from feature-space dimension or density. |
| Div-ML-2 | Relative label abundance | Individual data with target labels / all individual data; specify target labels first. |
| Div-ML-3 | Category size diversity | Categories below a required size threshold / all categories. There is no universal minimum of 300 images. |
| Eft-ML-1 | Feature effectiveness | Samples with acceptable features / all samples; specify the features and acceptance criteria. |
| Eft-ML-2 | Category size effectiveness | Proportion of categories below the required size threshold; not class separability or annotation presence. |
| Rep-ML-1 | Representativeness ratio | Relevant target-population attributes represented in the dataset / relevant target attributes; requires population evidence. |

## ImageNet

DataClinic report #123 describes ImageNet (ILSVRC) as 1,431,167 images and 1,000 classes. This page interprets that report; it is not a new ISO test of every image. Its existing DataClinic score of 60 is a tool-specific diagnostic result, not an ISO total.

The presence of 120 dog-breed classes among 1,000 categories is a taxonomy question, separate from balance in category image counts. It does not establish a Bal-ML-3 failure. First determine whether that taxonomy fits the deployment task.

The historical report records a 1,280-dimensional Wolfram ImageIdentify lens at L2 and a 122-dimensional BLIP-based lens at L3. Among 12 displayed high-density examples, ten are peacocks at L2 and ten are tarantulas at L3. This shows lens-dependent neighbourhoods. Those 12 examples are not a random sample for estimating population or class proportions.

Northcutt, Athalye and Mueller (2021) reported 2,916 human-validated label issues in the 50,000-image ImageNet ILSVRC 2012 validation set: 5.83%, approximately 6%. The earlier claim of 85,870 empirically established errors came from incorrectly extrapolating that rate to 1,431,167 images and is withdrawn. Validation-set issues can affect benchmark interpretation; this count does not measure training-set errors or prove that every pretrained model inherited them.

[Read the corrected case and historical charts](/project/ISO5259/imagenet-iso5259-eval/en/)

![peacock — density 0.3437](https://cdn.dataclinic.ai/datasets/imagenet/train/peacock/n01806143_15511.JPEG)
*Historical DataClinic evidence: peacock — density 0.3437*

![titi — density 0.3377](https://cdn.dataclinic.ai/datasets/imagenet/train/titi/n02493509_10159.JPEG)
*Historical DataClinic evidence: titi — density 0.3377*

![patas — density 0.3372](https://cdn.dataclinic.ai/datasets/imagenet/train/patas/n02486261_12583.JPEG)
*Historical DataClinic evidence: patas — density 0.3372*

![guenon — density 0.3369](https://cdn.dataclinic.ai/datasets/imagenet/train/guenon/n02484975_5973.JPEG)
*Historical DataClinic evidence: guenon — density 0.3369*

![flute — density 0.0227](https://cdn.dataclinic.ai/datasets/imagenet/train/flute/n03372029_51047.JPEG)
*Historical DataClinic evidence: flute — density 0.0227*

![lens cap — density 0.0257](https://cdn.dataclinic.ai/datasets/imagenet/train/lens%20cap/n03657121_8188.JPEG)
*Historical DataClinic evidence: lens cap — density 0.0257*

![espresso maker — density 0.0261](https://cdn.dataclinic.ai/datasets/imagenet/train/espresso%20maker/n03297495_14555.JPEG)
*Historical DataClinic evidence: espresso maker — density 0.0261*

![coffeepot — density 0.0320](https://cdn.dataclinic.ai/datasets/imagenet/train/coffeepot/n03063689_8765.JPEG)
*Historical DataClinic evidence: coffeepot — density 0.0320*

![ImageNet L2 PCA overall distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/imagenet/level-2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: ImageNet L2 PCA overall distribution*

![ImageNet L3 PCA overall distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/imagenet/level-3.2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: ImageNet L3 PCA overall distribution*

![ImageNet L2 distance-density distribution](image/imagenet-l2-distance-density.png)
*Historical DataClinic evidence: ImageNet L2 distance-density distribution*

## WikiArt

The input analyzed in historical DataClinic report #115 is WikiArt with 81,444 images and 27 style classes. Do not substitute the size of a different public release. The existing DataClinic score of 53 is tool-specific, not an ISO score or acceptance decision.

An approximately 133-fold count difference between Impressionism and Analytical Cubism warrants review of minority-style training and evaluation coverage. This largest/smallest count ratio is not the Bal-ML-3 measurement function. Define the required style coverage and category sizes before computing that measure.

The historical L2 lens is recorded as Wolfram ImageIdentify Net V2 with 1,280 dimensions and L3 as BLIP-based with 56 dimensions. Seven of 12 displayed L3 high-density examples are Paris scenes by Antoine Blanchard. This suggests concentration of the lens-selected examples around an artist and subject, not an estimate of that artist’s prevalence or art-historical representativeness in the full dataset.

Photographic or printed media in Pop Art and multiple style labels for one artist raise review questions. Medium differences or an artist’s familiar association with one movement do not by themselves establish mislabelling. Work-level classification rules and verified references are needed to compute Acc-ML-7.

[Read the corrected case and historical charts](/project/ISO5259/wikiart-iso5259-eval/en/)

![Minimalism density 0.3194](https://cdn.dataclinic.ai/datasets/wikiart/train/Minimalism/28222_Unknown_Artist_abstract_painting_Minimalism.jpg)
*Historical DataClinic evidence: Minimalism density 0.3194*

![Color Field Painting density 0.3181](https://cdn.dataclinic.ai/datasets/wikiart/train/Color_Field_Painting/75241_Unknown_Artist_Unknown_Genre_Color_Field_Painting.jpg)
*Historical DataClinic evidence: Color Field Painting density 0.3181*

![Color Field Painting density 0.2833](https://cdn.dataclinic.ai/datasets/wikiart/train/Color_Field_Painting/79976_Unknown_Artist_Unknown_Genre_Color_Field_Painting.jpg)
*Historical DataClinic evidence: Color Field Painting density 0.2833*

![Minimalism density 0.2829](https://cdn.dataclinic.ai/datasets/wikiart/train/Minimalism/67594_Unknown_Artist_abstract_painting_Minimalism.jpg)
*Historical DataClinic evidence: Minimalism density 0.2829*

![Abstract Expressionism density 0.0469](https://cdn.dataclinic.ai/datasets/wikiart/train/Abstract_Expressionism/51102_Unknown_Artist_abstract_painting_Abstract_Expressionism.jpg)
*Historical DataClinic evidence: Abstract Expressionism density 0.0469*

![Naive Art Primitivism density 0.0480](https://cdn.dataclinic.ai/datasets/wikiart/train/Naive_Art_Primitivism/75341_Unknown_Artist_Unknown_Genre_Naive_Art_Primitivism.jpg)
*Historical DataClinic evidence: Naive Art Primitivism density 0.0480*

![Realism density 0.0495](https://cdn.dataclinic.ai/datasets/wikiart/train/Realism/61400_Unknown_Artist_still_life_Realism.jpg)
*Historical DataClinic evidence: Realism density 0.0495*

![Color Field Painting density 0.0504](https://cdn.dataclinic.ai/datasets/wikiart/train/Color_Field_Painting/41770_sam-francis_abstract_painting_Color_Field_Painting.jpg)
*Historical DataClinic evidence: Color Field Painting density 0.0504*

![WikiArt L1 pixel histogram](image/wikiart-l1-pixel-histogram.png)
*Historical DataClinic evidence: WikiArt L1 pixel histogram*

![WikiArt L2 PCA overall distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/wikiart/level-2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: WikiArt L2 PCA overall distribution*

![WikiArt L3 PCA overall distribution](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/wikiart/level-3.2/Lens-1.10/english/MeanFeatureMeanImagePCA.png)
*Historical DataClinic evidence: WikiArt L3 PCA overall distribution*

![WikiArt L2 distance-density distribution](image/wikiart-l2-distance-density.png)
*Historical DataClinic evidence: WikiArt L2 distance-density distribution*

## SpectralWaste

The public SpectralWaste description lists 2,794 images. The Level I observations quoted here from DataClinic report #223 describe an input of 1,709 images and six classes. They must not be presented as measurements of all 2,794 images. The images and charts are historical report materials; no new census test was run for this article.

The reported largest/smallest category count ratio of 19.6:1 is an auxiliary statistic showing unequal category sizes, not an ISO acceptance decision. Required category sizes depend on use and requirements; a minimum of 300 images per class is not a universal rule.

The historical report compares a general 1,280-dimensional L2 lens with a domain-specific 32-dimensional L3 lens. Density boxes, contours and PCA plots help investigate concentration in capture patterns and features. A single cloud or apparent cluster does not establish a failure of environmental diversity, original-space separability or a standard clustering measure.

Low-density filament and cardboard examples help prioritize review. Low density alone is not an error; similar video_tape photos are not counted as duplicate files before fingerprint checks. Without actual label-review records, label accuracy is not reported as measured.

[Read the corrected case and historical charts](/project/ISO5259/spectralwaste-iso5259-eval/en/)

![SpectralWaste L1 collage](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/collage.png)
*Historical DataClinic evidence: SpectralWaste L1 collage*

![bag class mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/bag.png)
*Historical DataClinic evidence: bag class mean*

![basket class mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/basket.png)
*Historical DataClinic evidence: basket class mean*

![cardboard class mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/cardboard.png)
*Historical DataClinic evidence: cardboard class mean*

![filament class mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/filament.png)
*Historical DataClinic evidence: filament class mean*

![paper class mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/paper.png)
*Historical DataClinic evidence: paper class mean*

![styrofoam class mean](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/styrofoam.png)
*Historical DataClinic evidence: styrofoam class mean*

## Common and distinct questions

Category count differences concern sampling, while lens-specific density concerns feature structure. Do not merge them into one score. Representativeness requires a deployment-population comparison; label accuracy requires verified references. In all three cases charts help prioritize investigation.

## Responsibilities for measurement and improvement

Greenhouse drafts supplementary evidence from intended use and observations for customer review. Test the effects of synthesis, diet and label correction. The laboratory reviews, authorizes and issues test reports under its procedures. Automated measurement must not be confused with automated certification.

## Sources and correction scope

[ISO/IEC 5259-2:2024](https://www.iso.org/standard/81860.html) Clauses 5.2 and 6 and Annex A were checked. Definitions here are paraphrases; an actual test must use the applicable measurement function and context.

Evidence preparation, measurement, logging and report drafting can be automated. Customers review supplementary data; the laboratory reviews and authorizes results and issues reports under its applicable scope and procedures. This does not mean automatic report issuance or product/dataset certification.

[Northcutt et al. (2021)](https://arxiv.org/abs/2103.14749)

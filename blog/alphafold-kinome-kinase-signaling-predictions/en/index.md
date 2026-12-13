---
title: AlphaFold Kinome Opens 150 Million Cell-Signaling Predictions to Researchers
subtitle: DeepMind predicts which enzymes switch proteins on, for six species
date: 2026-12-14
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# AlphaFold Kinome Opens 150 Million Cell-Signaling Predictions to Researchers

_DeepMind predicts which enzymes switch proteins on, for six species_

## Executive Summary

> [!callout]
> Google DeepMind has released AlphaFold Kinome, a model that predicts how signals pass through a cell. It predicts which kinase, the class of enzyme that adds phosphate tags to proteins, acts on which site of which protein, and it is built on AlphaFold 3. DeepMind has put more than 150 million predictions covering six species, humans plus five model organisms, into the AlphaFold Database run by the European Bioinformatics Institute (EMBL-EBI), free for non-commercial research.

> According to DeepMind, when all 372 active human serine/threonine kinases are treated as candidates, the kinase that actually acts on a site typically ranks within the model's top 12. Lab peptide screens place it within the top 33. DeepMind says this cuts the list of candidates researchers must test in the lab by nearly two-thirds. Every prediction carries one of five confidence tiers, and the lowest tier is flagged so that users withhold judgment.

> All of the accuracy figures come from DeepMind's own evaluation, and the paper is a preprint that has not been peer-reviewed. Paul Nurse's lab at the Francis Crick Institute in the UK, which confirmed predictions in yeast experiments, is a collaborator on the study. The released data covers serine and threonine sites only; tyrosine sites are left out. There is no agreed way yet to keep these predictions distinguishable from measured data once they are used to train other models.

## Google DeepMind Releases AlphaFold Kinome and Six-Species Predictions

Google DeepMind announced AlphaFold Kinome on its official blog on December 10, 2026. Proteins inside a cell switch on and off as phosphate groups are attached and removed. The enzymes that attach them are kinases, and the full set of kinases in an organism is called its kinome. AlphaFold Kinome predicts which kinase attaches a phosphate group to which site on which protein.

The predictions are hosted in the AlphaFold Database operated by EMBL-EBI. They cover six species: human, mouse, fruit fly, the roundworm C. elegans, budding yeast, and fission yeast. DeepMind puts the number of predictions at more than 150 million. According to EMBL-EBI, the data is free for academic research only and is released under a CC BY-NC license. Existing AlphaFold structure data is licensed CC BY 4.0 and can be used commercially; the new kinase data cannot.

On the same day, a Nature news story by Ewen Callaway described the tool as predicting kinase activity and said it could become a building block for future virtual cells. Alongside the data, DeepMind also released an AlphaFold Kinome science skill for Google Antigravity, its in-house development tool.

## Over 95% of Phosphorylation Sites Have No Known Kinase

According to EMBL-EBI, mass spectrometry experiments have identified hundreds of thousands of phosphorylation sites in living cells. Yet for more than 95% of the serine and threonine phosphorylation sites observed in humans and model organisms, the kinase responsible is unknown. There are measurements showing that a site gets phosphorylated, but the record of which enzyme does it is empty.

AlphaFold Kinome models the kinase, the entire target protein, and the cofactors the reaction needs (a magnesium ion and ADP) together in three-dimensional space. EMBL-EBI says this lets a researcher start from a phosphorylation site on a protein structure and get back a confidence-ranked list of the kinases most likely to act on it.

### 2.1. Two Scores Attached to Every Prediction

According to DeepMind's blog, each prediction comes with two kinds of score. The first is a pairwise interaction probability, which indicates how well one kinase matches one target site. The second is a site confidence score, which estimates how many true kinases are likely to be among that site's top 10 candidates. The site confidence score is split into five tiers: very high, high, medium, low, and very low.

The lowest tier, very low, carries an abstain flag telling users not to rely on the prediction. DeepMind says the top four tiers cover about 80% of known human phosphorylation sites. Put the other way, the remaining 20% or so sit in the abstain tier. DeepMind also notes that in human mass spectrometry data, sites with low confidence scores tended to overlap with sites whose experimental measurement was itself uncertain.

## AlphaFold Kinome Against 372 Human Kinases, Plus a Fission Yeast Test

DeepMind evaluated the model with all 372 active human serine/threonine kinases as candidates. On the sites tested, the true kinase typically appeared within the model's top 12, against the top 33 for lab peptide screens. A peptide screen is an experiment that exposes kinases to short protein fragments to measure which sequences each one prefers. DeepMind says the gap shrinks the candidate list researchers need to review by nearly two-thirds, and that the model also outperforms existing sequence-based predictors.

The announcement does not describe the "top 12" figure the same way throughout. The blog text says "typically," while a figure caption in the same post says "on average." The very-high tier and the fission yeast results are reported separately as "median rank." The table below collects the published figures in the wording each source used.

| Evaluation setting | Candidates | Rank of the true kinase |
| --- | --- | --- |
| Human, AlphaFold Kinome | 372 | Typically within top 12 (figure caption: "on average") |
| Human, lab peptide screen | 372 | Within top 33 |
| Human, very-high-tier sites | 372 | Median rank 5 |
| Fission yeast, no yeast training data | 109 | Median rank 4 |

Source: Google DeepMind blog (2026-12-10). All figures are DeepMind's own evaluation.

The top two rows compare AlphaFold Kinome and peptide screens on the same 372 candidates. Narrowing the candidates to test from 33 to 12 leaves about 36% of the list and removes a little over 64%, which matches DeepMind's "nearly two-thirds." The bottom two rows use different conditions. The very-high tier is a subset limited to sites with high confidence scores, and the fission yeast test has 109 candidates, less than a third of the human set. So ranks 5 and 4 cannot be read on the same scale as rank 12.

### 3.1. Predicting 109 Fission Yeast Kinases Without Yeast Training

DeepMind trained the model only on human and mouse data, then applied it to fission yeast (Schizosaccharomyces pombe), which split from the mammalian lineage more than a billion years ago. With no yeast training examples and 109 active kinases as candidates, the true kinase had a median rank of 4, better than peptide-screen predictions, according to DeepMind. The company adds that the model recovered known major signaling pathways in yeast and found missing links in the cell-division pathway.

### 3.2. The Ark1 Experiment at the Francis Crick Institute

The release also included an experimental check of the predictions. Working with Sir Paul Nurse's lab at the Francis Crick Institute in the UK, DeepMind engineered fission yeast so that Ark1, a kinase essential for cell division, could be switched off on demand. According to DeepMind, within minutes of Ark1 being switched off, target proteins newly predicted by the model lost their phosphate groups. These targets are proteins involved in chromosome segregation and RNA processing in the nucleus.

![Six fission yeast kinase-signaling networks grouped by process — stress response, nutrient sensing, mitotic entry, and DNA damage. Dashed arrows mark previously unannotated links, including new targets of the Ark1 kinase.](https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/original_images/8OMimMmfNd7QYbTl/af-kinome__figure-03__light.svg)
*▲ Fission yeast signaling pathways recovered by AlphaFold Kinome. Dashed arrows mark newly found links, including new targets of the Ark1 kinase | Source: [Google DeepMind Blog](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)*

## AlphaFold Kinome Paper: Self-Reported, Not Yet Peer-Reviewed, Limited Scope

The AlphaFold Kinome study was posted to bioRxiv on December 10, 2026 as a preprint titled "Structure-based prediction of kinase signalling across evolution." No peer-reviewed paper exists yet. The rank figures in Section 3, the calibration of the confidence tiers, and the comparisons with peptide screens and sequence-based models were all run by DeepMind itself. As of the announcement, no outside group had re-measured the model's performance on the same data.

The fission yeast Ark1 experiment matters because it is experimental evidence from outside the model. However, Paul Nurse's lab, which ran it, is a collaborator on the study, and Nurse is named in the acknowledgments of DeepMind's blog post. That sets it apart from validation by a third party unconnected to the research team.

The scope of the release is also limited. The predictions cover serine and threonine sites only and leave out tyrosine sites. EMBL-EBI says serine and threonine account for 98–99% of phosphorylation in human cells, while DeepMind writes that serine/threonine kinases attach more than 90% of the cell's phosphate groups. The two institutions measure on different bases, so their figures do not match. Because the license is non-commercial, a drug-discovery company that wants to use the data commercially would need a separate agreement.

## Why Pebblous Is Watching AlphaFold Kinome

AlphaFold Kinome's 150 million entries are AI predictions filling places where experimental measurements were missing. In its announcement, EMBL-EBI describes the resource as "predicted" information that expands what is known about understudied kinases. Inside the database, each entry is marked as a prediction and carries its confidence tier.

The trouble starts when these predictions are downloaded and merged with other data. If kinase–substrate relationships measured by mass spectrometry and AlphaFold Kinome predictions land in the same table and the same column, the next model trains on both without telling them apart. Once the outputs of a model trained on predictions flow back into databases, it becomes hard to trace which values came from experiments. Right now the device that marks that boundary is the confidence tier, and the tier calibration also comes from DeepMind's own evaluation.

Pebblous believes teams importing data like this should record at least three things: a provenance field on every value saying whether it was measured or predicted; for predictions, the model name and version; and the original confidence tier. The abstain flag on very-low-tier predictions is especially easy to lose during a merge. Until outside validation arrives, how far to trust these tiers when building training data is a call each organization has to make for itself.

The full bioRxiv preprint and the full Nature article were not accessible, so we could not open them directly. The figures and descriptions here were checked against DeepMind's official blog and EMBL-EBI's announcement.

## References

### Official announcements

- 1.AlphaFold Kinome team, Google DeepMind. (2026). "[AlphaFold Kinome: Mapping the internal wiring of the cell](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)." Google DeepMind Blog, Dec. 10, 2026.
- 2.EMBL. (2026). "[AlphaFold Database to integrate kinase data](https://www.embl.org/news/science-technology/alphafold-database-to-integrate-kinase-data/)." EMBL News, Dec. 10, 2026.

### Paper

- 3.Basu, S., Zielinski, M., Assael, Y., et al. (2026). "[Structure-based prediction of kinase signalling across evolution](https://www.biorxiv.org/content/10.64898/2026.12.10.772706v1)." bioRxiv preprint (not peer-reviewed; full text not accessed).

### News coverage

- 4.Callaway, E. (2026). "[New AlphaFold model maps hidden chemical signals in cells](https://www.nature.com/articles/d41586-026-04042-7)." Nature, Dec. 10, 2026. doi:10.1038/d41586-026-04042-7 (checked via summary).
- 5.The Morning Science. (2026). "[New AlphaFold model maps hidden chemical signals in cells](https://themorning.science/story/new-alphafold-model-maps-hidden-chemical-signals-in-cells-b4361f16ec2dabb3)." The Morning Science.

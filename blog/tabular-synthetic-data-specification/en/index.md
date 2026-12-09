---
title: Private Tabular Synthetic Data Gets a Spec Reviewers Can Read and Edit
subtitle: CISPA researchers turn sensitive tables into human-editable generation rules; on 7 datasets, utility matched or beat AIM, MST and DP-CTGAN
date: 2026-12-10
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Private Tabular Synthetic Data Gets a Spec Reviewers Can Read and Edit

_CISPA researchers turn sensitive tables into human-editable generation rules; on 7 datasets, utility matched or beat AIM, MST and DP-CTGAN_

## Executive Summary

> [!callout]
> A new method for making synthetic data from personal tabular data writes out what the generator learned from the original as rules a person can read. The paper comes from Laura Plein and Alexi Turcotte of the CISPA Helmholtz Center for Information Security in Germany, posted to arXiv on November 27. The authors call the rule set a specification. It is a grammar that records, column by column, how values are drawn and under which conditions. A reviewer can edit the spec and regenerate the synthetic data without opening the original data again.

> The authors tested the method on seven public datasets. Utility, measured by training a model on synthetic data and scoring it on real data, matched or beat the differentially private generators AIM, MST and DP-CTGAN on all seven. On the diabetes data it reached 0.72, the same as a model trained on the original. On three small datasets, however, the comparison generators scored 0.00, and the authors attribute that to protective noise drowning out the signal when there is little data.

> The paper also contains points that need checking. The re-identification attacks (Anonymeter) were run only on the authors' own synthetic data; the risk of the comparison generators is covered by citing earlier work. The method has no mathematical privacy guarantee. Because rules backed by fewer than five samples are dropped, the released synthetic table holds only 27–46% of the original row count. There is no comparison against adding the same amount of real data instead of synthetic data.

## The CISPA Synthetic Data Spec

The paper is titled "Learning Tunable and Auditable Specifications for Private Tabular Data." In the abstract, the authors describe it as the first approach to release both synthetic data and the specification that produced it. Existing generators hand over only data once training ends; what they took from the original stays inside the model weights. This method publishes the full set of generation rules, in text, alongside the data.

Building a spec takes four steps. First comes a base grammar that fixes only each column's format: categorical columns as a list of allowed values, numeric columns as a sequence of digits. The grammar follows the `.fan` format of Fandango, a test-data generation tool. The base grammar produces as many rows as the original has, and a random forest classifier is then trained to tell real rows from fake ones. The authors report that this discriminator is usually 97–99% accurate. Rows that only match the format are easy to catch.

The next step reads three kinds of information from the original and attaches them to the grammar. The first is each column's minimum and maximum. The second is the value distribution: numeric columns get a fitted distribution chosen from candidates such as normal, log-normal, gamma and beta, and categorical columns get their category proportions. The third is rules taken from the discriminator's trees. Among the end nodes (leaves) that predict "real" and hold at least five real samples, the conditions along the path to each leaf become a rule. Four-fifths of the original data runs through this process; the remaining fifth is held out for privacy evaluation.

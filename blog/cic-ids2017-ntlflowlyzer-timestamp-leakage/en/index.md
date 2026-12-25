---
title: Deleted Timestamps Still Leak Into CIC-IDS2017 Intrusion Detection Data
subtitle: An NTLFlowLyzer bug hides packet times in 38 to 75% of flows, skewing detection scores both ways
date: 2026-12-26
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Deleted Timestamps Still Leak Into CIC-IDS2017 Intrusion Detection Data

_An NTLFlowLyzer bug hides packet times in 38 to 75% of flows, skewing detection scores both ways_

## Executive Summary

> [!callout]
> Public intrusion detection data in the CIC-IDS2017 family still carries each packet's capture time in its feature values after researchers delete the timestamp column, according to a new audit. Kamrul Hasan of Grand Valley State University in the US checked six public datasets in a paper posted to arXiv on December 23, "[Timestamp Leakage in Flow-Based Intrusion Detection Datasets: Root Cause, Prevalence, and Impact](https://arxiv.org/abs/2612.39747)." The cause is NTLFlowLyzer, a flow meter that turns traffic captures into tables of features. When a direction holds only one packet, the tool writes that packet's absolute time into the inter-arrival time (IAT) fields, which are meant to hold the gap between packets.

> The paper finds that four datasets built with this tool and released by Canada's BCCC lab have the bug in 38–75% of their flows. With the same data splits and the same models, fixing only the bug changed how often attacks missing from training were caught at a 1% false-alarm rate. On BCCC-CIC-IDS2017 the rate fell from 58.6% to 13.7%. On cPacket-IDS-2026 it rose from 23.6% to 93.7%. Because the hidden time signal can push scores either up or down, the author writes that published results can only be corrected by rerunning the experiments, not by adjusting the numbers.

> The fix does not settle everything. Each attack was captured in its own time window, so even after the fix, benign traffic inside attack windows could still be told apart from benign traffic outside them in four of the six datasets. Of 25 detection papers that used NTLFlowLyzer-based data, none said it had dropped the IAT columns. A researcher at the University of Oulu in Finland reported the bug first and independently, and the two researchers notified the tool's maintainers together on December 23.

## 1. In CIC-IDS2017-Family Data, Dropping the Timestamp Column Blocks One Path of Five

Flow-based intrusion detection datasets group a packet capture into flows and record one row per flow. Each row holds source and destination addresses, a start time, and dozens of statistics such as packet counts, byte counts and the time between packets. Researchers usually delete identifiers like addresses and ports along with the timestamp columns, then train detection models on the remaining features. Attacks tend to be captured on particular days and hours, so a model that can see the time may memorize when an attack was recorded instead of what it looks like.

Hasan's paper sorts the ways time information reaches the features into five channels, T1 to T5. The table below follows the taxonomy in the paper's Table 2. The usual cleaning step, deleting identifier and timestamp columns, removes only T1.

| Channel | Paper's name | Example | Removed by dropping columns? | How to check |
| --- | --- | --- | --- | --- |
| T1 | Explicit time | Timestamp column, flow start and end times | Yes | Column-name filter |
| T2 | Sentinel leakage | Absolute time written into the IAT fields of a one-packet direction | No | Scan every numeric column for Unix-time-range values |
| T3 | Monotone proxies | Values that grow over time, such as row index, IP ID or the TCP timestamp option | No | Correlation with capture time |
| T4 | Schedule confounding | Each attack captured in its own window, so benign traffic in that window looks different | No column to drop | Compare benign traffic inside and outside attack windows |
| T5 | Split-induced | A random split puts neighboring flows from one attack session into both training and test sets | A split problem | Compare against time-block splits |

Source: Hasan (arXiv:2612.39747), Table 2.

The defect the paper brings to light is T2. It occurs when a flow meter fills a slot where no gap can be computed with an absolute time instead. The affected columns are named things like "IAT mean" and "IAT max," so checks that filter by column name miss them.

## 2. NTLFlowLyzer Writes Absolute Time Into the Gap Fields of One-Packet Directions

NTLFlowLyzer is a flow meter released by BCCC. It computes inter-arrival time (IAT) as the difference between the timestamps of two consecutive packets. According to the paper, the helper function that does this returns the packet list itself, rather than a list of differences, when it receives only one packet. The IAT statistics then hold the packet's UTC Unix time: a ten-digit count of seconds since January 1, 1970. Normal IAT values are usually under one second.

*▲ Pebblous original diagram — how NTLFlowLyzer writes a packet's absolute time into the IAT field of a one-packet direction (reinterpreted from the paper's Section 2 description)*

The affected columns are the mean, minimum, maximum, median, mode and total of forward, backward and overall packet IAT. Section 3 of the paper counts these as 18 columns, but other sections, which describe the repair for each dataset, give counts such as 15 and 26 that vary by dataset. The author states that the code was still unchanged in the latest commit as of May 2026.

One-packet directions are not rare. Port scan probes, SYN packets that get no reply, and the final ACK of a TCP teardown that ends up split off as its own flow all qualify. The last case is a separate flow-splitting problem in NTLFlowLyzer, reported by flowlint, the tool built by the Oulu researcher discussed in Section 5.

Time zones make the check harder. The leaked values are in UTC, while the timestamp column in the same file is written in the local time of the machine that ran the extraction (Toronto), so the two are off by a whole number of hours. The paper reports a five-hour gap in IoT-Bot-2024's benign and Mirai files and a four-hour gap in its Gafgyt files. A check that looks for columns differing from the timestamp by a single constant misses the part where daylight saving time shifts that gap. The author's audit tool allows an extra hour of tolerance to catch it.

## 3. All Four BCCC Releases Carry the Bug, Touching 38–75% of Flows

The author audited six public releases built with different flow meters: four made by BCCC with NTLFlowLyzer, CSE-CIC-IDS2018 made with the original meter CICFlowMeter, and NF-UNSW-NB15-v3 made with the commercial tool nProbe. The leak rate in the table below is the share of flows containing the T2 defect.

| Release | Flow meter | Flows | Capture period | Share of flows with T2 leak |
| --- | --- | --- | --- | --- |
| BCCC-CIC-IDS2017 | NTLFlowLyzer | 2.44M | 2017-07-03 to 07 | 38.5% |
| Cloud-DDoS-2024 | NTLFlowLyzer | 0.70M | 2023-12-14 to 19 | 69% |
| cPacket-IDS-2026 | Variant following the NTLFlowLyzer rule | 161M | 2025-09-15 to 10-02 | 67.8% (attack flows 95%) |
| IoT-Bot-2024 | NTLFlowLyzer | 106M | 2018-07 to 2019-09 | 74.5% |
| CSE-CIC-IDS2018 | CICFlowMeter | 16.2M | 2018-02-14 to 03-02 | 0% |
| NF-UNSW-NB15-v3 | nProbe | 2.37M | 2015-01-22, 02-17 to 18 | 0% (T1 applies) |

Source: Hasan (arXiv:2612.39747), Table 1 and Section 5. The Cloud-DDoS-2024 figure is from Section 5 (suspect flows excluded); Table 5, which includes suspect flows, gives 65.4%.

The leak rate is uneven even within a single dataset. Section 5 of the paper reports that in IoT-Bot-2024, 89% of flows in the benign files leaked, along with 100% of Gafgyt flows and 69% of Mirai flows. In cPacket-IDS-2026, 95% of attack flows leaked, far above the overall rate of 67.8%. That dataset lists its flow meter as "NetFlowLyzer," but the author identifies it as an NTLFlowLyzer variant from its column layout and its rule for one-packet directions.

BCCC-CIC-IDS2017 is BCCC's re-extraction, with NTLFlowLyzer, of the raw packets of CIC-IDS2017, the dataset Canada's Canadian Institute for Cybersecurity (CIC) released in 2017. According to the paper, a model trained on only the 12 defective IAT columns of this dataset catches 97% of attacks at a 1% false-alarm rate. Setting just the Unix-time values in those same columns to zero drops the rate to 76%. The 21-point difference comes from the time values.

The two datasets without the bug had other channels. NF-UNSW-NB15-v3 has FLOW_START_MILLISECONDS and FLOW_END_MILLISECONDS columns that record flow start and end times in milliseconds, and the paper points out that commonly used column-name filters miss both. CSE-CIC-IDS2018 has no T2 defect but comes back in the capture-schedule problem in Section 6.

The paper's Table 1 also records when the attacks were captured. Cloud-DDoS-2024 ran 17 scenarios of 30 minutes each across two days. BCCC-CIC-IDS2017 captured each attack over four days, mostly within 1.5 hours per attack (seven hours for the botnet). The 23 attack labels in cPacket-IDS-2026 ran between September 22 and 30 for 0.3 to 5 hours each, and IoT-Bot-2024 collected Mirai from December to March and Gafgyt on a single day in September. In CSE-CIC-IDS2018, too, most attacks sit in one time window on one of ten days. NF-UNSW-NB15-v3 was the exception. A traffic generator mixed all nine attack classes through both capture sessions, and the paper writes that in this dataset time says little about the attack class. Sections 4 and 6 draw on this schedule.

## 4. Bug-Only Rerun Lowers BCCC-CIC-IDS2017 Scores and Raises cPacket-IDS-2026

The paper's central experiment compares, on the same splits and the same models, the IAT features as published against the same features with only the bug fixed (Unix-time values set to zero). The evaluation holds out one attack family or attack tool entirely from training and measures how much of that attack the model catches at test time. This setup measures generalization to attacks the model has never seen. The metric is the detection rate with false alarms on benign traffic fixed at 1%.

The table below gives results for the four leaking releases. In three, the leak inflated scores. In one, cPacket-IDS-2026, it deflated them.

| Release | Model | As published (leaky) | Bug fixed | Effect of the leak |
| --- | --- | --- | --- | --- |
| BCCC-CIC-IDS2017 | XGBoost | 58.6% | 13.7% | +44.9 pts inflated |
| Cloud-DDoS-2024 | XGBoost | 85.2% | 61.3% | +23.9 pts inflated |
| cPacket-IDS-2026 | XGBoost | 23.6% | 93.7% | −70.1 pts deflated |
| IoT-Bot-2024 (Mirai held out) | Random forest | 30.3% | 11.6% | +18.7 pts inflated |

Source: Hasan (arXiv:2612.39747), Section 6, Tables 4 and 8. Detection rate at 1% false alarms. The first three rows average over held-out attack families or tools. On IoT-Bot-2024, XGBoost barely moved, from 22.2% to 22.0%.

The author traces the opposite directions to the capture schedule. If the held-out attack falls inside the capture period of the other attacks, a tree model learns "this time window means attack" and its score rises. If the held-out attack was captured in a separate window, the model learns "outside the training attacks' windows means benign" and its score falls. According to the paper, the held-out families in BCCC-CIC-IDS2017 were scattered across other days of the training attacks' capture period, while in cPacket-IDS-2026 nearly every attack tool ran in its own window.

Holding out the Bypass attack family in Cloud-DDoS-2024 produced the largest swing. On the data as published, XGBoost caught 99.0% of this attack. On the fixed data it caught 4.3%. The paper explains that Bypass is fairly easy to separate from benign traffic (ten features each reach an AUROC of 0.95 or higher on their own), but because it differs from the training attacks, the model learned when attacks happened instead of what they look like.

Model rankings change too. In unseen-attack detection on Cloud-DDoS-2024, XGBoost led logistic regression by 33 points with the leak, and the gap shrank to 9 points once the bug was fixed. The neural models (MLP and FT-Transformer) learned the leak only when their inputs were quantile-transformed, gaining 22.6 and 28.3 points respectively. A raw ten-digit Unix time is hard for a neural network to use, but converted to ranks it becomes a usable signal. The author writes that even the judgment "tree models are vulnerable and neural networks are safe" depends on preprocessing choices.

Because the direction and size of the leak depend on which attacks were captured when, there is no way to recover the true value from a single published number. In the author's words: "rerun, not adjust."

## 5. Re-extracting CIC-IDS2017's Friday Packets, a Five-Line Patch Removes the Leak

To confirm the cause, the author wrote a five-line patch that changes NTLFlowLyzer's helper function to return an empty list when it gets fewer than two packets. The author then extracted the full Friday packet capture of CIC-IDS2017 (8.8 GB) twice, once with the original build and once with the patched build. The paper reports that each build took two to three hours and 18 GB of memory. The original build reproduced the published BCCC-CIC-IDS2017 flows, and the patched build produced the same flows and packet counts with no Unix-time values left anywhere in the IAT columns.

In the re-extraction, the leak rate followed the way traffic communicates more than its label. Port scans leaked in 99.9% of flows, the Ares botnet in 84.0% and benign traffic in 35.4%, while DDoS with the LOIC tool leaked in only 0.1%. Scan probes and connection setup produce many one-packet directions, whereas LOIC's flood of HTTP requests puts several packets in each direction. The author explains that the bug leaks not because traffic is an attack but because of how that traffic communicates, and because the capture schedule is tied to communication patterns, time becomes a proxy for the label.

Another researcher found the same bug first. In a paper posted to arXiv on December 8 (arXiv:2612.12931), Pekka Pietikäinen of the University of Oulu in Finland used the dataset-checking tool flowlint to find the bug from the feature tables alone and traced it to its place in the source code. Hasan's paper presents flowlint as concurrent work and places its own contribution in measuring the effect on detectors and in auditing cPacket-IDS-2026, IoT-Bot-2024 and Cloud-DDoS-2024. flowlint did not measure the effect on detection scores. The two researchers reported the bug to NTLFlowLyzer's maintainers together on December 23.

## 6. After the Fix, Benign Traffic in Attack Windows Stays Distinguishable in Four of Six Datasets

Fixing the T2 bug does not change the fact that each attack was captured in its own window. The author measured whether a model could tell benign traffic inside attack windows from benign traffic outside them. Even after the fix, the two kinds of benign traffic could be told apart in four datasets: Cloud-DDoS-2024, IoT-Bot-2024, CSE-CIC-IDS2018 and NF-UNSW-NB15-v3.

In two of them, detection models actually exploited the difference. According to the paper, on Cloud-DDoS-2024 a gradient-boosting model wrongly flagged 1.65% of benign flows inside attack windows as attacks, against 0.26% outside. Under IoT-Bot-2024's time-block split, it flagged 31% of benign flows inside attack windows and 3.6% outside. A single overall false-alarm rate hides this difference.

BCCC-CIC-IDS2017 was the exception. With the bug present, the score for separating benign traffic inside and outside attack windows was 0.81, the same as a control (0.81) that ran the measurement on random windows with no attacks. The author reads this separation not as something specific to attack windows but as the T2 bug spreading time information across the whole dataset. Once the bug was fixed, the ratio of false alarms inside to outside the windows on this dataset stayed at 1.

On CSE-CIC-IDS2018, only the supervised detectors responded, and the unsupervised Isolation Forest did not. The author takes this to mean that benign traffic in attack windows gets flagged because it resembles attacks, not because it is anomalous, and writes that this fits the finding of Engelen et al. (2021), who reported label errors in the predecessor CICIDS2017 where attack flows were marked as benign. The paper concludes that the T2 fix cost nothing in the range tested, but that the capture-schedule problem has to be measured and reported for each dataset separately.

The author released on [GitHub](https://github.com/mdkamrulhasan/timestamp-leakage-ids) an audit tool that runs the five T1–T5 checks on a flow CSV and outputs a one-page report, along with a reporting checklist and a leak-free unseen-attack baseline for Cloud-DDoS-2024. The checklist asks authors to scan every numeric feature, not just timestamp columns, for Unix-time-range values and report the share of affected flows; to report false-alarm rates on benign traffic inside and outside attack windows alongside the overall rate; and to report random-split and time-block-split results side by side.

The author read 25 papers that ran detection experiments on NTLFlowLyzer-based releases, and not one stated that it had dropped the IAT columns. Six said explicitly that they kept them, and one reported IAT statistics as its model's top feature. Seven papers combined a leaking release, retained IAT columns and a random split, and their headline accuracies ranged from 87% to 99.99%. The author is careful to say that no particular paper's results can be attributed to this bug.

## 7. The NTLFlowLyzer Bug Against ISO/IEC 5259-2 Quality Characteristics

Hasan's paper does not mention ISO/IEC 5259, the standard series on data quality for machine learning. The mapping below is Pebblous's interpretation, matching the paper's defect definitions against the quality characteristics of ISO/IEC 5259-2. Characteristic names follow Pebblous's [ISO 5259-2 cheat sheet](/project/ISO5259/5259-2-cheetsheet-01/en/).

| Paper's channel | Closest ISO/IEC 5259-2 characteristic | Fit |
| --- | --- | --- |
| T2 sentinel leakage | Accuracy · semantic data accuracy (does the value match the column's definition?) | Direct |
| T2 sentinel leakage | Consistency · sub-second gaps and ten-digit times mixed in one column | Partial |
| T1 explicit time | No dedicated characteristic (a matter of choosing columns that fit the training goal) | None |
| T4 schedule confounding | Closest to representativeness (no formal characteristic fits exactly) | Loose |
| T5 split-induced | An evaluation-design problem more than a data quality characteristic | None |

Pebblous interpretation. Hasan's paper does not address ISO/IEC 5259.

Pebblous sees T2 as a textbook violation of semantic data accuracy. A column whose name and definition say "IAT" holds an entirely different quantity, an absolute time, in rows where a direction has only one packet. A check that trusts the column name and documented definition will not see the defect; it shows up only when someone opens the distribution of values. Pebblous judges that the capture-schedule problem (T4) has no matching entry in the standard's list of characteristics. The paper, too, treats it as a confound from collection design rather than an error in data values.

Pebblous DataClinic does not take "the columns were dropped, so cleaning is done" at face value, and this paper puts numbers on the reason. The timestamp column was deleted, yet the same information stayed in the data through a derived feature, the IAT statistics, and which way it moved detection scores differed from dataset to dataset. Pebblous's view is that diagnosing data with many derived features calls for scanning value ranges and distributions rather than column names, and for measuring whether deleted columns (times, identifiers) can be regressed back out of the other features. The author's checklist item for T3 likewise asks for regressing benign flows' capture time on the features and reporting the explained variance (R²).

<!-- stat-card -->
**Editor's Note** — The paper's author, affiliation and submission date, the five-channel taxonomy, per-release leak rates, unseen-attack detection rates, the Bypass experiment, the gaps between models, the re-extraction results, per-label leak rates, false-alarm rates inside and outside attack windows, and the 25-paper review were checked against the arXiv abstract page and HTML full text (v1). Flow counts and capture periods per release are taken from the paper's Table 1. The paper gives the inside-versus-outside false-alarm multiples as 6.8× for Cloud-DDoS-2024 and 22.8× for IoT-Bot-2024, but recomputing them from the rates in the same sentence (1.65% and 0.26%, 31% and 3.6%) gives about 6.3× and 8.6×, so this article reports the rates only. The number of affected IAT columns is also given differently from section to section, as 18, 15 and 26. The paper is an extended version whose condensed version is under separate review, and it has not been peer-reviewed. Statements about the ISO/IEC 5259-2 mapping and diagnostic checks are Pebblous's interpretation.

## Data Quality Series

This article belongs to the papers strand (DQ-2) of the Pebblous [Data Quality series](/series/data-quality/en/). The previous post in the same strand, "[Removing Duplicates From Face Dataset MS1MV3 Cuts Training Steps by 23.7%](/blog/ms1mv3-face-recognition-training-data-audit/en/)," covered a paper that measured how much training changes when defects left in an already-cleaned public dataset are fixed. An earlier audit of security data is "[VulDQAudit Finds Most Vulnerability Datasets Can't Reproduce Their Bugs](/blog/vuldqaudit-vulnerability-dataset-quality-audit/en/)."

## References

### Primary Sources

- 1.Hasan, K. (2026). "[Timestamp Leakage in Flow-Based Intrusion Detection Datasets: Root Cause, Prevalence, and Impact](https://arxiv.org/abs/2612.39747)." arXiv:2612.39747.
- 2.Hasan, K. (2026). "[timestamp-leakage-ids](https://github.com/mdkamrulhasan/timestamp-leakage-ids)." GitHub repository (audit tool, patch, experiment scripts).

### Related Work

- 3.Pietikäinen, P. (2026). "[flowlint](https://arxiv.org/abs/2612.12931)." arXiv:2612.12931.
- 4.Engelen, G., Rimmer, V., & Joosen, W. (2021). "Troubleshooting an Intrusion Detection Dataset: the CICIDS2017 Case Study." IEEE Security and Privacy Workshops.

### Pebblous Resources

- 5.Pebblous. "[ISO 5259-2 Cheat Sheet: 15 AI Data Quality Metrics](/project/ISO5259/5259-2-cheetsheet-01/en/)." Pebblous Blog.

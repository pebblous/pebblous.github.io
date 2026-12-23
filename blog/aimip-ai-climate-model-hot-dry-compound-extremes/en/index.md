---
title: AIMIP AI Climate Models Match Hot-and-Dry Month Counts, Miss Some Seasons
subtitle: Colorado State compared five AI climate models with 45 years of observations, and their count of hot-and-dry months beat physics models
date: 2026-12-24
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# AIMIP AI Climate Models Match Hot-and-Dry Month Counts, Miss Some Seasons

_Colorado State compared five AI climate models with 45 years of observations, and their count of hot-and-dry months beat physics models_

## Executive Summary

> [!callout]
> AI climate models produce months that are both unusually hot and unusually dry, in the same place, at roughly the frequency seen in observations, according to a new evaluation. Ashley E. Dwyer and Elizabeth A. Barnes of Colorado State University (CSU) compared five AI climate models submitted to AIMIP, the first intercomparison project for AI models, with about 45 years of observations since 1979. They posted the paper to arXiv on December 18. Five conventional physics-based climate models from AMIP runs served as the comparison group.

> In the raw output, before any correction, the AI models' count of hot-and-dry months was closer to observations. The authors attribute this to the AI models' small mean biases. After a simple correction that sets thresholds separately for each model run, both groups broadly matched observations, with spatial correlations against the observed pattern of 0.53 for the AI models and 0.50 for the physics models. The AI models also reproduced a realistic relationship between temperature and rainfall, even though that relationship was never part of their training objective.

> The paper also lists what needs caution. Before correction, the spatial correlation of the AI models' pattern was 0.25, below the physics models' 0.40. In some regions, the models did not follow seasonal changes in the rainfall threshold. Because the AI models take no carbon dioxide input, some of them underestimated the rise in hot-and-dry months since 2015. The ERA5 reanalysis the AI models trained on also served as the observational reference for temperature, so the authors note that the agreement is not a fully independent test.

### Key Figures

The four figures below cover how closely each model group drew the geographic pattern of hot-and-dry months, along with the scale of the test and its main gap.

Source: [Dwyer & Barnes, arXiv:2612.31133 (2026-12-18)](https://arxiv.org/abs/2612.31133)

<!-- stat-card -->
**0.53** — Spatial correlation after correction (AI) — Physics models about 0.50, roughly level

<!-- stat-card -->
**0.25** — Spatial correlation before correction (AI) — Physics models about 0.40, ahead on the map

<!-- stat-card -->
**5×5** — AI models × runs — Five AI models, five runs each

<!-- stat-card -->
**0** — Greenhouse gas inputs — No CO2 input, so the recent trend is missed

## Colorado State Counts Hot-and-Dry Months in Five AIMIP Models

AIMIP (the AI weather and climate Model Intercomparison Project) is the first intercomparison project that runs AI climate models under the same conditions and compares them. According to the Phase 1 results compiled by the Allen Institute for AI (Ai2), six research groups submitted eight models. The participating models take observed monthly sea surface temperatures and sea ice extent as input and simulate the atmosphere. We covered the Phase 1 comparison of mean biases and warming trends in an [earlier report](/report/aimip-climate-benchmark-warming-trend/en/).

Dwyer and Barnes asked these models a different question: how often does a hotter-than-normal month coincide with a drier-than-normal month in the same place? In March, the two published a paper in Frontiers in Climate that studied the same question with a large ensemble of the physics-based climate model CESM2. This time they turned to AI models. When heat and drought arrive together, wildfire, crop damage and water shortages all grow at once, which is why climate research analyzes the two events as a pair.

The five AI models evaluated are ACE2.1-ERA5, cBottle-1.3, DLESyM, MD1.5 and NeuralGCM-HRD. The ArchesWeather family from AIMIP Phase 1 was left out because it does not output precipitation. The comparison group is CESM2, GISS-E2-1-G, IPSL-CM6-LR, MIROC6 and NORCPM1 from AMIP, the established experiment for physics models. Both AI and physics models contributed five runs each.

The definition of an event is simple. In one grid cell, 1 degree on a side, if that month's temperature is above the 90th percentile and the same month's precipitation is below the 10th percentile, it counts as one event. Thresholds were computed separately for each calendar month from 1979–2014 data. The observational reference is ERA5 reanalysis for temperature and GPCP, a merged satellite and gauge product, for precipitation. The analysis separates 1979–2014, the period the AI models trained on, from the period after 2015, which they never saw in training.

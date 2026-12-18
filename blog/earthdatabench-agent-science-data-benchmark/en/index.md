---
title: EarthDataBench Finds 15% of AI Agents
subtitle: On 40 data tasks from published papers, 59% of outputs from 11 AI models passed physical consistency checks, but only 0.7% beat the experts
date: 2026-12-19
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# EarthDataBench Finds 15% of AI Agents

_On 40 data tasks from published papers, 59% of outputs from 11 AI models passed physical consistency checks, but only 0.7% beat the experts_

## Executive Summary

> [!callout]
> EarthDataBench, a benchmark that tests whether AI agents can produce Earth science data fit for research, has been released on arXiv (2612.29183). Researchers from Shanghai AI Laboratory and other institutions drew 40 data-production tasks from published Earth science papers. Instead of checking the agents' data against an answer key, the benchmark compares it with the expert product from the original paper and then validates it against independent observations that are kept private.

> The researchers tested 17 setups that pair 11 AI models with execution harnesses such as Codex and Claude Code. Of 1,000 outputs, 59.2% passed the scientific consistency checks and 15.0% reached the quality of the expert product. Only 0.7% had a smaller error than the expert product on independent observations. When the agents were told the method in advance, the science-check pass rate rose by 8.1 percentage points while the expert-level rate fell by 2.5 points. The authors conclude that reliable execution, even when the method is given, is the bottleneck in scientific data production.

> Some points need checking. The 40 tasks are not spread evenly across fields or processing types, and the authors themselves cannot rule out that the models saw the source papers during pretraining. Open-Science, a harness built for scientific research, came last with 15.0 points while running the same model as other setups, and the paper does not explain why.

## EarthDataBench Draws 40 Data-Production Tasks from Earth Science Papers

The EarthDataBench paper appeared on arXiv on December 17, 2026. Its nine authors include Hao Chen and Lei Bai. The 40 tasks span seven fields: atmosphere, biosphere, land surface, cryosphere, hydrosphere, ocean and solid Earth. Each task is based on one published paper, and the data product that paper created serves as the expert reference.

Example tasks in the paper include a global daily methane concentration grid for 2019, a global monthly cloud cover product for July 2010, surface soil moisture at 1 km resolution for 2016, daily Antarctic sea-ice albedo and a gravity gradient tensor for the Tonga region. The agent has to gather source data in different formats, apply field-specific corrections and processing over several steps, and deliver a reusable data file. Unlike a test where the model picks an answer, the output itself is what gets graded.

The authors point out that existing Earth science LLM benchmarks such as EarthSE and GeoBenchLLM focus on question answering and spatial understanding, so they do not measure the ability to turn raw data into a trustworthy scientific product. On answer-key grading, the paper writes that "reference-matching scores measure agreement with expert answers or products, but cannot establish improvements beyond them." That is why EarthDataBench keeps a separate set of independent observations private and validates both the agents and the expert products against the same yardstick.

The eleven models tested were GPT-6-Astra, GPT-6-Luna, GPT-5.6-Sol, GLM-5.3, GLM-5.3-Flash, GLM-5-Turbo, DeepSeek-V4.1-Flash, DeepSeek-V4-Flash, Qwen3.8-27B, Kimi K3.1 Pro and Kimi K2.6. All eleven ran on Codex, OpenAI's coding agent, and four of them also ran on Claude Code. GLM-5.3 was additionally tested on two harnesses built for scientific research, Open-Science and EvoScientist. That makes 17 model-harness setups.

Appendix E of the paper sets out the run conditions. Agents work in a sandbox with no network access and cannot search for or download data online. The sandbox holds only the public input data and space for the outputs; the independent observations, the expert products and the grader stay outside it. Resource limits were set per task: 1 to 48 CPU cores, 4 to 160 GiB of memory and 1 to 13.5 hours. The authors estimate that most tasks would take an expert hours to weeks (Table 1 of the paper). The page header of the paper's PDF states that it was accepted at ICLR 2027.

## Five Grading Stages, from a Complete Submission to Beating the Expert

EarthDataBench grades in cumulative stages. An output has to pass a lower stage before the next one is checked, and its score is the value of the highest stage it passes. An output that fails the first stage scores zero. Table 2 of the paper defines the stages as follows.

| Stage | Score | Pass condition |
| --- | --- | --- |
| None | 0.0 | No usable submission |
| S1 Minimum usability | 0.2 | All required files and supporting material are present |
| S2 Scientific consistency | 0.4 | Task-specific checks confirm the scientific meaning and physical relationships hold |
| S3 Expert level | 0.6 | Difference from the expert product and performance against independent observations fall within set tolerances |
| S4 Beyond expert | 0.8 | Error against independent observations is smaller than the expert product's by at least a set margin |
| S5 Larger improvement | 1.0 | Improves one more validation axis or clears a larger margin |

▲ Adapted from Table 2 of the EarthDataBench paper. The benchmark score is the mean output score rescaled to 0–100.

In this structure, the step from 0.4 to 0.6 is the large one. S2 only asks whether the output makes physical sense. From S3 on, the output is compared with data from researchers who solved the same problem, and its error is measured against observations the research team holds back. The three headline figures, 59.2%, 15.0% and 0.7%, are the shares of outputs at S2 or above, at S3 or above, and above S3.

## Across 1,000 Outputs, 59.2% Pass the Science Checks and 15.0% Reach Expert Level

The main results come from the Base condition, in which the agents were told the method. Four of the 17 setups were run three times under the same condition, giving 25 result sets in total; multiplied by 40 tasks, that is 1,000 outputs. The paper pools these 1,000 outputs with equal weight to produce the rates below.

| Metric | All Base outputs |
| --- | --- |
| Delivery | 86.0% |
| Scientific consistency (S2 or above) | 59.2% |
| Expert level (S3 or above) | 15.0% |
| Beyond expert (S4 or above) | 0.7% |
| Benchmark score (0–100) | 31.4 |

▲ Pooled rows from the text and Table 3 of the EarthDataBench paper. Every denominator is the 1,000 Base outputs.

The agents delivered something more than eight times in ten. But roughly three in ten of those submissions failed the science checks, and three in four outputs that passed the science checks fell short of expert level. Of the 1,000 outputs, 7 were better than the expert product.

The paper also defines what Delivery counts. An output counts as delivered once it enters scientific grading, including outputs that then score zero there. That is why Delivery is 86.0% while the share of non-zero outputs is 81.9%. The paper computes every rate with all 40 tasks of each setup as the denominator.

### 3.1. 181 Zero Scores, Nearly Half of Them Unfinished Submissions

The paper breaks down the 181 outputs (18.1%) that scored zero. 140 failed at the submission stage: 87 incomplete submissions, 33 format or structure errors and 20 interrupted reasoning or execution runs. The other 41 had the required files but failed on minimum scientific validity. The 87 incomplete submissions make up 48% of all zero scores.

The 20 interrupted runs include code execution errors as well as runs that exceeded the time or memory limit. The 41 outputs that failed on scientific validity split into 27 that were physically or numerically invalid, 11 whose scientific structure or meaning was wrong and 3 that lacked scientific information or evidence. Examples the paper gives include a product with the wrong spatial extent, values that break a mass balance, a product missing its uncertainty estimate and a time series whose temporal variation had disappeared.

## Across 17 Model-Harness Setups, GPT-6-Astra and Two Others Tie at 35.5 on Codex

Table 3 of the paper gives the results by setup. On the Codex harness, GPT-6-Astra, Kimi K3.1 Pro and DeepSeek-V4.1-Flash tied for first at 35.5 points, while Qwen3.8-27B and Kimi K2.6 were lowest on Codex at 24.5. The lowest score overall was GLM-5.3 on Open-Science at 15.0. Expert-level rates ranged from 2.5% to 25.0% across setups.

| Harness | Model | Score | Science check | Expert level | Tokens (M) |
| --- | --- | --- | --- | --- | --- |
| Codex | GPT-6-Astra* | 35.5 | 69.2% | 15.8% | 79.6 |
| Codex | Kimi K3.1 Pro* | 35.5 | 70.0% | 15.8% | 124.6 |
| Codex | DeepSeek-V4.1-Flash | 35.5 | 65.0% | 25.0% | 603.1 |
| Codex | GLM-5.3* | 34.2 | 61.7% | 19.2% | 279.1 |
| Codex | DeepSeek-V4-Flash | 31.5 | 57.5% | 15.0% | 247.3 |
| Codex | GLM-5.3-Flash | 29.0 | 52.5% | 12.5% | 242.9 |
| Codex | GPT-5.6-Sol | 28.5 | 45.0% | 12.5% | 38.9 |
| Codex | GLM-5-Turbo | 28.0 | 50.0% | 15.0% | 216.1 |
| Codex | GPT-6-Luna | 27.0 | 47.5% | 10.0% | 39.1 |
| Codex | Qwen3.8-27B | 24.5 | 45.0% | 10.0% | 199.8 |
| Codex | Kimi K2.6 | 24.5 | 45.0% | 10.0% | 583.3 |
| Claude Code | Kimi K3.1 Pro | 33.5 | 65.0% | 12.5% | 180.6 |
| Claude Code | DeepSeek-V4.1-Flash | 33.0 | 67.5% | 17.5% | 223.1 |
| Claude Code | GLM-5.3* | 32.8 | 65.0% | 15.8% | 226.6 |
| Claude Code | GLM-5.3-Flash | 30.5 | 55.0% | 17.5% | 302.5 |
| EvoScientist | GLM-5.3 | 29.5 | 55.0% | 15.0% | 255.0 |
| Open-Science | GLM-5.3 | 15.0 | 32.5% | 2.5% | 130.9 |

▲ Table 3 of the EarthDataBench paper (Base condition). * marks the mean of three runs. Tokens are the total for one pass through all 40 tasks. Rows are re-sorted by score within each harness.

### 4.1. The Same GLM-5.3 Reaches Expert Level 2.5% to 19.2% of the Time, Depending on the Harness

GLM-5.3 is the only model tested on all four harnesses. Its expert-level rate was 19.2% on Codex, 15.8% on Claude Code, 15.0% on EvoScientist and 2.5% on Open-Science, and its score ranged from 34.2 to 15.0. The paper does not explain why Open-Science scored so low. It says only that the results for the two scientific-research harnesses do not establish "a general advantage for scientific-agent harnesses." GLM-5.3-Flash went the other way between the two general harnesses, doing better on Claude Code (30.5 points, 17.5%) than on Codex (29.0 points, 12.5%).

### 4.2. DeepSeek-V4.1-Flash and Kimi K2.6 Each Spent About 600 Million Tokens

Token use and score did not move together. DeepSeek-V4.1-Flash used 603 million tokens on the 40 tasks and tied for first with the highest expert-level rate (25.0%). Kimi K2.6 used 583 million and stopped at 24.5 points. GPT-6-Luna and GPT-5.6-Sol used about 39 million each and scored 27.0 and 28.5. On Claude Code some tool-call counts could not be recorded, and the paper states that it did not treat those cells as zero cost.

The paper also partly checks whether the score gaps are noise. In the four setups run three times, the standard deviation of the score was 0.29 to 1.15 points on the 0–100 scale. The 11-point gap between the joint leaders at 35.5 and the lowest Codex setups at 24.5 is larger than that spread. Repeat runs exist for only four setups, however.

## Telling Agents the Method Lifts Science-Check Passes 8.1 Points and Cuts Expert-Level Results 2.5

The researchers posed the same tasks with two kinds of instruction. The Open condition gives the scientific goal, input data and constraints but leaves the method open. The Base condition also gives the processing method used in the original paper. The comparison was run with six models on Codex (Table 4 of the paper).

| Metric | Base − Open |
| --- | --- |
| Benchmark score | +1.4 points |
| Delivery | +1.4 pp |
| Scientific consistency | +8.1 pp |
| Expert level | −2.5 pp |

▲ Table 4 of the EarthDataBench paper. Six models on the Codex harness. pp = percentage points.

Given the method, the agents produced more outputs that made physical sense but no more that reached expert quality. The paper's reading is that "explicit procedures may reduce implementation ambiguity without ensuring expert-quality products." The abstract's conclusion points the same way: even when the method is fixed, carrying it out reliably is the main bottleneck in producing scientific data.

By task type, physical retrieval tasks, which estimate physical quantities backwards from satellite measurements, scored lower under the Base condition than the other task groups. The paper says of this difference that "this gap may reflect the difficulty of implementing complex, multi-step scientific workflows." The authors stop at "may."

Appendix B.4 reports an experiment that adds tools instead of method instructions. The researchers gave GLM-5.3 on Codex three Earth science skills from K-Dense's public Scientific Agent Skills repository and reran it under the Base condition: GeoMaster for remote sensing and GIS, GeoPandas for vector spatial analysis, and Marine Carbonate Chemistry for seawater carbonate calculations. The score barely moved, from 34.2 to 34.0. The science-check pass rate rose from 61.7% to 65.0%, but the expert-level rate fell from 19.2% to 12.5%, and token use grew by about 20%. Because the run without skills is a mean of three runs and the run with skills was done once, the paper describes the result only as a mixed change.

The AG-2 strand of our AI agent series asks which part of a score is ability and which part is an effect of how it was measured. In EarthDataBench, the instructions (Open or Base), the harness and the stage threshold all changed the numbers. The same 1,000 outputs give 59.2% or 15.0% depending on which stage is taken as the bar. Method instructions raised the S2 pass rate and lowered the S3 rate. The harness moved the same GLM-5.3's expert-level rate anywhere from 2.5% to 19.2%. The Earth science skills experiment also raised the S2 pass rate and lowered the S3 rate.

## EarthDataBench Authors Report Uneven Tasks and Possible Pretraining Exposure

In Appendix A, the authors state that task coverage is uneven across topics, input data, processing methods and product types. Their explanation is that data availability, the possibility of independent validation and manageable compute cost all constrained which tasks could be chosen. When comparing results by field, the figures for fields with fewer tasks can swing accordingly.

Counted from Table 12 in the appendix, the fields have 8 tasks for atmosphere, 6 for biosphere, 6 for land surface and 5 each for cryosphere, hydrosphere, ocean and solid Earth. With 5 to 8 tasks per field, the success or failure of a single task moves that field's pass rate by 12.5 to 20 percentage points.

The authors also list as a limit that the tasks come from published papers. The models may have seen the source papers during pretraining, and the authors write that running offline without internet cannot rule out that memory. As next steps, they propose turning the benchmark into a "living benchmark" that regularly adds tasks from new papers.

Only 4 setups were repeated three times; the other 13 were run once each. The paper does not describe the internals of Open-Science and EvoScientist in detail, so the paper alone cannot say where the score difference between those two harnesses comes from.

## Pebblous on the 44-Point Gap Between Passing the Science Checks and Expert Quality

EarthDataBench grades whether the data an agent produces can be used in research, rather than whether the agent finished the task. Delivery at 86.0%, science-check passes at 59.2% and expert level at 15.0% are the same 1,000 outputs counted at three thresholds. Pebblous reads the 44.2 percentage points between 59.2% and 15.0% as the zone where people have to review the data. Data in this zone passes the format and physical-relationship checks and looks sound, but falls outside tolerance when held against the expert product and independent observations.

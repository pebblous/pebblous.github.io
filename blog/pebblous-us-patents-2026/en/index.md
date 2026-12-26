---
title: Pebblous
subtitle: Find the gaps in a dataset, fill them on target and check the result again: five patents across the data quality cycle
date: 2026-12-24
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Pebblous

_Find the gaps in a dataset, fill them on target and check the result again: five patents across the data quality cycle_

## Executive Summary

> [!callout]
> On December 22, 2026, Pebblous was granted two more U.S. patents related to synthetic data, bringing its total number of granted U.S. patents to five. The two new patents cover a technology that diagnoses regions of low point density in a data distribution and requests data for those regions from a generative model (US 12,839,154), and a technology that validates the generated synthetic data with an evaluation model and uses it as evaluation data for a target AI model (US 12,839,060). With targeted synthesis and validation/evaluation added to the existing diagnosis (US 12,481,720), improvement design (US 11,748,447) and effect measurement (US 11,868,435) patents, the core component technologies that make up the data quality management cycle are now linked in a single bundle of rights. The scope of each right is defined by its granted claims, and this article also corrects patent number US 11,967,308, which the 2025 report listed in error.

Imagine building an AI that finds defects in products on a factory line. Suppose you have collected tens of thousands of product photos, but most of them show normal products shot in bright light. The AI may look well trained, yet it can miss fine cracks that only show up in dim light, or defects that rarely occur. Having many photos does not by itself make good training data.

Pebblous tackles this problem starting from the data. Data Clinic spreads the features of a dataset out like a map and diagnoses what there is too much of and what is missing. Data Greenhouse builds on that diagnosis and manages the follow-on work: trimming data that repeats unnecessarily, adding data for under-represented conditions, and validating the improved data again. PebbloSim connects to this process as a technology that generates the needed data in digital twin and simulation environments.

On December 22, 2026, Pebblous was granted two more U.S. patents related to synthetic data. That brings its granted U.S. patents to five. What matters is not the count but the fact that the five technologies connect to one another: look at the data, find a way to improve it, measure the effect of the improvement, create the missing data, evaluate the quality of that data and the AI's performance, and then diagnose again.

DATA GREENHOUSE · 5 US PATENTS

Five U.S. patents behind the data quality cycle

Diagnose the data, improve it, create what is missing, then evaluate again. Each card opens the granted patent PDF from the USPTO in a new tab.

[1DiagnoseWhich data  
is missing?US 12,481,720 B2Granted 2025-11-25Patent PDF ↗](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12481720)→↓

[2Plan the fixHow should  
it improve?US 11,748,447 B1Granted 2023-09-05Patent PDF ↗](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11748447)→↓

[3MeasureWhat changed  
after the fix?US 11,868,435 B1Granted 2024-01-09Patent PDF ↗](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11868435)↓↓

[4Targeted synthesisHow do we make  
the data we need?US 12,839,154 B2Granted 2026-12-22Patent PDF ↗](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12839154)←↓

[5Validate and evaluateIs the new data  
fit for use?US 12,839,060 B2Granted 2026-12-22Patent PDF ↗](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12839060)←↓

**↺ Diagnose again**Repeat quality control  
for new data and new tasks

↑↓

__Three earlier patents__Two patents granted in December 2026

## Finding where the data is clustered

Without anyone looking at photos one by one, if you represent the features of many photos as points, similar data ends up close together. The difference between dense and sparse areas of points is a clue for checking whether the data is skewed toward particular conditions.

Pebblous's US 12,481,720 protects a technology that uses, among other things, the density of data points obtained in two spaces to provide quality indicators and visual diagnostic information. It is the starting point for understanding the current state of the data.

Claim 1 is written as a computing device that does this work. It extracts features of the data from a layer of a trained model to build a point set in each of two embedding spaces, and uses a third model to obtain a density-related property of the points in each point set. From the two properties it calculates an indicator of data quality, and outputs it as diagnostic information together with an Image of Data, a visual rendering of the point sets. It was granted on November 25, 2025.

![US 12,481,720 Fig. 12: dashed circles compare the neighbour density around two points](../ko/image/US12481720-Fig12.png)
*▲ US 12,481,720 B2, Fig. 12. Original drawing comparing local density around data points · [Granted patent PDF (USPTO)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12481720)*

## Finding how the data should be improved

Once you know the data has a problem, the next step is improvement. If there is too much similar data, or one kind of data is bunched in one place, you need to see how the distribution changes when the composition of the data changes.

The first U.S. patent, US 11,748,447, protects a method that adjusts the distribution of the space the data lies in and shows an improved image that includes newly created data points. It is a technology for deciding in which direction to improve, not for blindly adding more data.

Following claim 1, it goes like this. A first model turns each data item into a point in an embedding space, and a second model moves those points onto a manifold in another space based on the similarity between them. A distribution-related property is adjusted there, and when the result is mapped back to the original space, a modified point set appears that contains points that did not exist before. A rendering of this point set is the Modified Image of Data (MIOD). It was filed on August 29, 2022, and granted on September 5, 2023.

![US 11,748,447 Fig. 17: the original distribution on the left and the adjusted one with new points on the right](../ko/image/US11748447-Fig17.png)
*▲ US 11,748,447 B1, Fig. 17. Example of adjusting the distribution of data points · [Granted patent PDF (USPTO)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11748447)*

## Comparing before and after

Having worked on the data does not let you conclude that its quality actually improved. You have to compare what changed between the data before and after.

US 11,868,435 protects a technology that compares, among other things, the distribution characteristics of the original data and the modified data. It is a core technology that lets Data Clinic diagnose the effect of an improvement.

Claim 1 involves three models. The first model turns the data into a point set, and the second adjusts the distribution to produce a modified point set. The third model obtains a distribution property from the original point set and from the modified point set, and confirms that the two values differ. The arrangement makes it possible to see, as a value, whether the improvement actually changed the distribution. It was granted on January 9, 2024.

![US 11,868,435 Fig. 28: the original Image of Data (IOD) beside the Modified Image of Data (MIOD)](../ko/image/US11868435-Fig28.png)
*▲ US 11,868,435 B1, Fig. 28. The original Image of Data (IOD) shown beside the Modified Image of Data (MIOD) · [Granted patent PDF (USPTO)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11868435)*

## Generating exactly the data that is missing

If a factory defect inspection AI lacks images taken in dim lighting or from certain angles, producing thousands more photos of normal products, which were already plentiful, may not help much. You need to create data for the conditions that are needed.

The newly granted US 12,839,154 is a technology that diagnoses the data distribution to find regions of low point density, identifies the characteristics of the data needed there, and asks a generative model to synthesize it. It is the core of the targeted synthetic data that Pebblous has been pursuing. What matters is that the diagnosis result becomes the starting point for generating data.

The key to claim 1 is the order of steps. First, a trained model extracts features of the data to build a point set, and the distribution is analyzed to mark, in diagnostic data, target regions where point density is at or below a set threshold. Next, based on the diagnostic data, the properties of the data to be generated are determined and a generation request (prompt) is composed. This request asks for data in the target region the diagnosis pointed to. Finally, the request is fed to a generative model to obtain synthetic data. It was filed as a continuation-in-part on November 16, 2023, published as US 2024/0086493 A1 on March 14, 2024, and granted on December 22, 2026.

![US 12,839,154 Fig. 68: data mapped to points, a sparse region found, and synthetic data generated from a prompt](../ko/image/US12839154-Fig68.png)
*▲ US 12,839,154 B2, Fig. 68. Original drawing of mapping data to points and generating data aimed at a sparse region · [Granted patent PDF (USPTO)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12839154)*

## Synthetic data gets checked too

The job is not done once AI has generated the data. You have to evaluate whether the new data reduces the bias of the existing data and makes the distribution more even. If it does not meet the criteria, it has to be generated again.

The other new patent, US 12,839,060, generates synthetic data from a user's natural-language request and reference data, then validates the data with a separate evaluation model. Synthetic data that passes the criteria is used to evaluate the performance of a target AI model. In other words, it is not generation by itself but a process in which generation and evaluation are linked.

In claim 1, evaluation is described at as much length as generation. The user asks in natural language for data to evaluate a target AI model and supplies reference data with the request. A preprocessing engine uses a natural language processing engine and a multimodal engine to analyze the relationship between the request and the reference data and builds a generation request, and a generative model produces synthetic data. Next, the request is converted into a query in a set format to load the target model and an evaluation model from a model repository. The evaluation model takes the synthetic data and the reference data and returns a quality result. If both a homogeneity-improvement criterion and a bias-reduction criterion are met, the synthetic data is designated as evaluation data for the target model; if either is not met, the data is adjusted or generated again. The last step is feeding the designated evaluation data to the target model to obtain a performance result.

Here, the synthetic data serves as data for evaluating the target model. This patent should not be read as a guarantee that it raises training performance. It was filed on June 17, 2024, and granted on December 22, 2026.

![US 12,839,060 Fig. 13: six-step flowchart from request to prompt, synthetic data, evaluation model result and output](../ko/image/US12839060-Fig13.png)
*▲ US 12,839,060 B2, Fig. 13. Flow from a user request and reference data to synthetic data and an evaluation-model result · [Granted patent PDF (USPTO)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12839060)*

## From filing to grant: how the five patents relate

The five patents are not five independent branches. Four belong to a family that grew out of a single application, and one was filed separately.

- The first filing is U.S. application 17/898,109, filed on August 29, 2022. It claimed priority from a Korean application filed on June 29, 2022, and was granted as US 11,748,447.
- On March 31, 2023, a continuation of this application (18/129,711) was filed and granted as US 11,868,435.
- On November 16, 2023, two applications were filed together based on 18/129,711. Continuation 18/511,617 was granted as US 12,481,720, and continuation-in-part 18/511,600 as US 12,839,154.
- US 12,839,060 was filed separately from this family on June 17, 2024 (18/745,954). It claimed priority from Korean applications filed in 2023 and 2024.

| Date | Event |
| --- | --- |
| 2022-08-29 | First U.S. filing (17/898,109) |
| 2023-03-31 | Continuation (18/129,711) |
| 2023-09-05 | US 11,748,447 B1 granted |
| 2023-11-16 | Continuation (18/511,617) and continuation-in-part (18/511,600) |
| 2024-01-09 | US 11,868,435 B1 granted |
| 2024-03-14 | Applications published as US 2024/0086494 A1 (18/511,617) and US 2024/0086493 A1 (18/511,600) |
| 2024-06-17 | Synthetic data generation and evaluation application filed (18/745,954) |
| 2024-12-26 | Application published as US 2024/0427762 A1 (18/745,954) |
| 2025-11-25 | US 12,481,720 B2 granted |
| 2026-12-22 | US 12,839,154 B2 and US 12,839,060 B2 granted |

For all five patents, the assignee is Pebblous Inc. and the inventors are Joo-Haeng Lee and Jeongwon Lee.

## What has changed since the 2025 report

On December 6, 2025, Pebblous published a [patent portfolio report](https://blog.pebblous.ai/project/DataClinic/pbls-patent-portfolio-2025/en/). At that time it held three granted U.S. patents: US 11,748,447, US 11,868,435 and US 12,481,720. Together they form the foundation for spreading data out in an embedding space to diagnose it, adjusting its distribution, and comparing the data before and after adjustment. The technology and business value of US 12,481,720 are covered in detail in a [separate analysis report](https://blog.pebblous.ai/project/DataClinic/pbls-patent-us-01/en/).

The two patents granted on December 22, 2026, add two steps on top of that. One starts from the diagnosis and generates the needed data on target; the other evaluates the generated data to decide how it will be used. If the existing three patents deal with the current state of the data and the direction of improvement, the new two extend the rights toward filling in missing data and checking the result again.

There is a correction to make. The 2025 report, and several posts that cited it, listed US 11,967,308 as the targeted synthetic data patent. That number is not a Pebblous patent; it belongs to Samsung Electronics. At the time, this Pebblous technology was at the published-application stage (US 2024/0086493 A1), and it was granted as US 12,839,154 on December 22, 2026. Correction notices have been added to the affected posts.

### The five U.S. patents within the full Korean and overseas portfolio

In the portfolio chart dated December 26, 2026, all five overseas grants are the U.S. patents covered in this article. Three are in data diagnosis and two in synthetic data. Taking applications and grants in Korea and abroad together, Pebblous's technology spans eight fields, from image processing and data visualization to AI agents and physical AI.

Of 46 Korean filings, 27 are granted and 19 are pending. Of 18 overseas filings, the 13 other than the five U.S. grants are pending, including seven PCT international applications.

[Open the full 4K chart (new tab)](../ko/image/patents-20261226.png)

![Pebblous patent portfolio chart by eight technology fields. In Korea, 19 pending and 27 granted; overseas, 13 pending and five granted U.S. patents. Labels are in Korean.](../ko/image/patents-20261226.png)
*Pebblous patents in Korea and abroad by technology field. The top half shows Korea and the bottom half other countries; light cells are pending applications and dark cells are grants. Orange dots mark the seven Korean applications and three Korean grants that acknowledge support from the 2026 AADS project. Chart labels are in Korean.*

The total of 64 counts national filings and PCT international applications by application or grant status. The same invention filed in several countries is counted once per filing, so the total can differ from the number of inventions. Provisional applications that later became regular applications are not counted twice.

## Patents, products and standards are different layers

What a patent protects is the arrangement written in each claim. The full set of a product's features is not the same as the scope of the rights.

Data Clinic uses data imaging to show density, distance and bias in feature space, and offers improvement features such as data diet and data bulk-up. Which of these arrangements falls under which claim has to be examined separately against the claim language. Data Greenhouse is an operating system that manages diagnosis, improvement decisions, execution and re-validation as a connected whole, and having agents run this chain belongs to the layer of product and strategy. PebbloSim is a technology for generating synthetic data in industrial and robot simulation. This does not mean the two new patents extend to digital twin or simulator implementations in general.

Standards and testing are another layer. In September 2026, Pebblous received accreditation from KOLAS as an accredited testing laboratory (KT1362), and the scope of accreditation is data quality testing under ISO/IEC 5259-2:2024 and ISO/IEC 25024:2015. A patent grant is a right over a technology, while testing laboratory accreditation is public recognition of testing competence. Neither means that a particular product conforms to a standard or complies with regulations. Where standards meet Pebblous technology is covered in the [ISO/IEC 5259 standardization roadmap](https://blog.pebblous.ai/project/ISO5259/iso5259-standardization-roadmap/en/).

## How these relate to the Korean patents

Some of Pebblous's granted Korean patents deal with trading synthetic data and rewarding contributions to it. Korean Patent No. 10-2969395 covers a [design for trading synthetic data through smart contracts in a virtual environment](https://blog.pebblous.ai/blog/synthetic-data-smart-contract/en/), and No. 10-2969403 covers a [procedure for evaluating the quality of synthetic data and rewarding contributors accordingly](https://blog.pebblous.ai/blog/synthetic-data-quality-contribution/en/).

The five patents in this article count only granted U.S. patents and do not double-count the Korean patents. The full picture across Korea, Japan and international (PCT) applications is outside the scope of this article.

## Data Clinic technology cited by a foreign patent

Pebblous's first U.S. patent also has a confirmed citation relationship with a patent from another industry. An energy data quality assessment patent filed by Honghua Shuzhi Energy Technology (Shenzhen) Co., Ltd. (港华数智能源科技(深圳)有限公司), an energy technology company in Shenzhen, China, describes a method for comparing energy data from power plants and similar facilities against a reference template to assign a quality grade. It was published as CN117195113A on December 8, 2023, and granted as CN117195113B on December 10, 2024. Since these are the published and granted versions of the same application, they count as one patent. Google Patents, a public patent citation database, shows that this Chinese patent cites Pebblous's US 11,748,447.

This is an example showing that data quality assessment is an important technical problem not only for manufacturing images but also in the energy sector. A patent citation does not mean actual use of Pebblous technology, a license agreement, or performance validation. No citations of the two patents granted on December 22, 2026, have been confirmed yet.

[Citation record of the Chinese published application](https://patents.google.com/patent/CN117195113A/zh) · [Granted patent](https://patents.google.com/patent/CN117195113B/zh)

## Five technologies connected into one system

The significance of these U.S. patent grants goes beyond securing synthetic data technology as such. What matters is that a rights foundation is now in place to protect the core component technologies across the whole sequence: diagnosing data, deciding how to improve it, generating the needed data, and evaluating quality and AI performance again.

From a business standpoint, there is now a basis for offering diagnosis, improvement, targeted synthesis and validation as one management loop, instead of customers buying them separately or people stitching them together by hand. How much this loop cuts costs or makes evaluation reproducible in a specific customer's work, however, is something to be shown by real-world results, not by patents.

This is also why Pebblous is building Data Greenhouse: to help AI work better by finding out what data is needed, creating that data, and continuously managing its quality.

This article covers five granted U.S. patents as of December 24, 2026. The drawings are excerpted from the granted specifications published by the U.S. Patent and Trademark Office. The scope of each patent is defined by its granted claims. The grants alone do not mean that the rights extend to data quality management methods in general or that product performance improves. The factory inspection example is an illustration to make the concepts easier to understand.

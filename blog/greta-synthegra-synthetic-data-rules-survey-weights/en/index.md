---
title: Greta Updates Synthegra to Keep Synthetic Data From Breaking the Source
subtitle: Yonsei professors
date: 2027-01-03
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Greta Updates Synthegra to Keep Synthetic Data From Breaking the Source

_Yonsei professors_

## Executive Summary

> [!callout]
> Greta (GRETA Inc.), a Korean startup founded by Yonsei University applied statistics professors Hyuntae Kim and Jongho Im, has released a new version of Synthegra, its tool for generating and evaluating synthetic data. The Segye Ilbo reported on December 16 that the new version carries relationships between columns and survey weights from the source data into the synthetic output. Synthetic data is a set of newly made records that imitate the statistical properties of an original dataset, so that analysts can work with it without being handed the personal information in the original.

> According to the report, Synthegra finds sum relationships such as "total sales equals domestic sales plus overseas sales" and conditions such as "the value is zero or greater" in the source data, then applies them during synthesis. Users can also enter rules by hand. For survey data, the tool matches both the overall weight total and the weight totals of groups such as regions to the original. Datasets with tens of millions of rows are split into parts, synthesized separately and then recombined. The example of a defect the company gives is a logical violation: an unmarried person who ends up with spouse information.

> The feature list came without performance figures. The coverage gives no measure of how far the new version reduces rule violations, no comparison with the previous version or with other tools, and no version number. What can be checked is the company's track record: a top prize at the 2024 privacy startup challenge run by the Korea Internet & Security Agency (KISA), sales of clinical trial synthetic data, and a research project for the Korea Expressway Corporation. Greta has also not explained how rules and weights that span several parts survive when the separately synthesized parts are joined back together.

## 1. Greta Adds Automatic Rule Detection and Survey Weight Matching to Synthegra

The Segye Ilbo (reporter Kim Jeong-hwan) reported that Greta released a new version of Synthegra, its synthetic data generation and evaluation tool, on December 16. The same story ran in eNewsToday and Sisun News. The wording and quotes in all three articles match, which suggests they were written from a single company press release. Greta is a faculty startup whose co-CEOs, Hyuntae Kim and Jongho Im, are professors in Yonsei University's Department of Applied Statistics, and it is based in S-Cube, Yonsei's startup incubator.

The coverage lists four new features. The table below sets out each one alongside the property of the source data it is meant to keep.

| Feature | Example in the coverage | What it is meant to keep |
| --- | --- | --- |
| Automatic detection of sum relationships | Total sales = domestic sales + overseas sales | Calculations between columns that must add up within a row |
| Automatic detection of value conditions | A given column's value is zero or greater | Exclusion of impossible values, such as negative sales |
| Survey weight matching | Overall total and group totals, such as by region, match the original | The link between sample and population set by the survey design |
| Split synthesis for large data | Tens of millions of rows split into parts, synthesized, then recombined | The ability to process very large datasets |

According to the coverage, Synthegra finds rules in the source data on its own, and users can also enter important rules directly. The tool includes an evaluation function that checks whether the synthetic data keeps the statistical properties of the original, whether it is useful for analysis and how high the risk of identifying an individual is. Co-CEO Jongho Im said that "for synthetic data to be used in real analysis, the rules of the source data and even the survey design have to stay alive," and the company said it focused this version on synthetic data that can be trusted in the field.

Synthegra first appeared in 2024. Chosun Biz reported on April 26, 2024 that Greta had launched Synthegra as a synthetic data tool with an algorithm that recognizes the structure and form of a dataset and applies it automatically during synthesis. The December release adds features to that product.

## 2. Synthegra Targets Spouses for Unmarried People and Weight Totals That Drift

The failure Greta cites in its press release is an unmarried person who is linked to spouse information. Synthetic data generators usually learn the distribution of each column and the correlations between columns, then produce new rows. If the marital status column and the spouse age column each look plausible on their own, a comparison of distributions will not reveal a problem. Only when both columns are read together in one row does a record such as "unmarried, spouse aged 45" show up.

Sum relationships break the same way. If a generator makes the domestic sales, overseas sales and total sales columns of company data each look plausible, nothing guarantees that the three values add up within a row. Sales shares calculated from such a table will not sum to 100% row by row. Without the zero-or-greater condition, negative values creep into sales or headcount. Analysts have to filter out such rows, and every row they drop reduces the value of using synthetic data in the first place.

*▲ Original Pebblous diagram: each column's distribution looks normal, but reading a row as a whole reveals the logical violation*

### 2.1. Survey Weights: How Many People One Respondent Stands For

A survey weight is a value that says how many people in the population one respondent stands for. If a survey deliberately oversamples respondents from a sparsely populated region, it gives those respondents smaller weights to correct the national estimate. Multiplying by the weights and adding up produces estimates of totals, such as the population or number of households in each region.

If the weight column is synthesized like any other column, imitating only its distribution, the overall total can drift away from the original, and the regional totals can drift further. Regional shares or totals calculated from such synthetic data then differ from the values the survey design intended. The claim that the new Synthegra matches the overall total and user-specified group totals to the original is aimed at this problem. It is a feature for synthesizing data that is distributed with weights attached, such as national statistics surveys and public opinion surveys.

The coverage does not explain how the group totals are matched. It also says nothing about how, once the totals match, weights are paired with answers inside each group, for example whether the income distribution of heavily weighted respondents stays close to the original.

### 2.2. Joining Split Synthetic Parts Back Together

According to the coverage, Synthegra splits datasets of tens of millions of rows into parts, synthesizes them and then recombines them. Splitting is a natural choice when a large table is hard to train on in one go. The difficulty arises when a rule that must hold does not fit inside a single part. If respondents from the same region are scattered across several parts, the tool has to decide how much of the regional weight total each part carries, and if that allocation is off, the regional totals in the recombined table will differ from the original. Data in which several rows only make sense together, such as the members of one household or the sites of one company, can also have those groups cut apart at the boundaries between parts.

*▲ Original Pebblous diagram: when parts are synthesized separately and recombined, weight totals that cross part boundaries can drift from the original*

Pebblous sees split synthesis as the real test of the rule-keeping features. Keeping sums and conditions intact in a small table is a different task from keeping them intact after tens of millions of rows have been split and rejoined. Greta has not said how it handles rules and weights at the recombination step.

## 3. Greta's Synthegra: What Is Confirmed and What the Company Claims

The new features are known from the company's press release, while the company's history and customers come from December 2025 articles in Hankyung Magazine and Money Today's Unicorn Factory. The table below gives the source for each item and how far it can be confirmed.

| Item | Content | How far it is confirmed |
| --- | --- | --- |
| New features | Detection of sum relationships and zero-or-greater conditions, survey weight matching, split synthesis, evaluation function | Three outlets reporting from the company press release; no demo or documentation released |
| Size of improvement | Reduction in rule violations, comparison with the previous version or other tools | No figures published |
| Version number | None | Not in the coverage |
| Award | Top prize, KISA privacy protection and use startup challenge results contest (2024) | Listed in a Hankyung Magazine company profile |
| Customers | Use by clinical institutions, a clinical trial synthetic data solution sold to Simyu, a first-phase study on synthetic mobility data for the Korea Expressway Corporation | Reported by Money Today and Hankyung Magazine; scale and results not disclosed |
| Investment | No confirmed funding round reported | Money Today carries only a co-CEO's remark that some investors have shown interest |

Money Today's Unicorn Factory reported on December 7, 2025 that clinical institutions in the medical field use Synthegra. According to the article, original clinical data must be destroyed after a set period, but once converted into synthetic data it can keep being used for later clinical trials and research and development. In the same article, a Greta co-CEO said the company had confirmed interest and willingness to invest from some investors. No amount or investor names were given.

Hankyung Magazine's December 2025 company profile listed Greta's achievements as the sale of a clinical trial synthetic data solution to Simyu, a first-phase study for the Korea Expressway Corporation on how to use synthetic mobility data, and selection for government startup support programs in 2023 and 2025. The Korea Expressway Corporation study was still under way at the time, and its results have not been published. None of these customers is recorded as having used the new rule-keeping features.

Across the industry, large companies have kept buying synthetic data firms. Money Today noted that Nvidia acquired the synthetic data startup Gretel in March 2025. Gretel is a US company unrelated to Greta despite the similar name. Greta's announcement is a product feature release, not a funding or acquisition deal, and like other announcements covered in this series it gives no figures for results.

## 4. Why Pebblous Is Watching the Synthegra Release

When synthetic data quality comes up, many tools and reports lead with how closely the distributions of the original and the synthetic copy match. Pebblous holds that a table can pass a distribution comparison and still break business rules. A spouse for an unmarried person, sales that do not add up and a negative headcount are the same kinds of defects DataClinic looks for when it diagnoses original data. Whether a table is original or synthetic, if analysts are going to use it, it should go through the same checks.

The new Synthegra is a product that promises to keep those rules at the generation stage. Pebblous recommends that organizations considering it check three things before reading the feature list.

- •**Rule violation rate**. What share of rows in the synthetic copy break sum relationships, value conditions and logical conditions (such as marital status and spouse), and what the share was in the original. If the original contains violating rows, automatic detection may learn those violations as rules too
- •**The list of detected rules**. Whether the tool shows which rules it found and which it missed, in a form a person can review. The option to enter rules by hand also assumes that automatic detection will not find every rule
- •**The seams of split synthesis**. Whether group weight totals that cross part boundaries, and the links between rows grouped by household or company, hold up when tens of millions of rows are synthesized in parts and rejoined

The three items overlap with the questions Greta's press release left without numbers. Pebblous thinks a tool that advertises rule keeping is well placed to show its results as a single number, the rule violation rate. If that number were published, Synthegra's new features could be compared with other tools on the same basis.

<!-- stat-card -->
**Editor's Note** — The new features, examples, Jongho Im's remark and company background were confirmed in the Segye Ilbo article, and matched the eNewsToday and Sisun News articles. The 2024 launch follows Chosun Biz's report, clinical use and the investment remark follow Money Today's Unicorn Factory, and the award, sale and research project follow Hankyung Magazine's company profile. The body of Greta's official website could not be opened, and neither the original press release nor product documentation could be found. All Korean quotes are Pebblous translations.

Other posts in the [synthetic data series](/series/synthetic-data/en/) are collected on the series hub. Earlier posts in the same strand include [Delightful AI Raises $12.5M Seed to Train AI on Failed Experiments](/blog/delightful-ai-seed-failed-experiments-rl-environments/en/), on a US startup that raised money with its benchmark column left blank, and [Dalpha Raises $35M to Predict How People React, With No Accuracy Figure](/blog/dalpha-social-world-model-series-a/en/), on a Korean startup's Series A. Public synthetic data in Korea is covered in [Korea's Sole Proprietor Financial Public Data Is Invented Now. Can a Credit Model Learn From It?](/blog/financial-public-data-synthetic-sole-proprietor/en/)

## References

### Coverage of the new version

- 1.Kim, J. (2026, December 16). "[그레타, 합성데이터 솔루션 'Synthegra' 새 버전 출시](https://www.segye.com/newsView/20261216511841)" [Greta releases new version of synthetic data solution Synthegra]. Segye Ilbo (in Korean).
- 2.eNewsToday. (2026, December). "[그레타, 합성데이터 생성·평가 솔루션 '신테그라' 신규 버전 출시](http://www.enewstoday.co.kr/news/articleView.html?idxno=2505089)" [Greta releases new version of synthetic data generation and evaluation solution Synthegra]. eNewsToday (in Korean).
- 3.Sisun News. (2026, December). "[그레타, 'Synthegra' 새 버전 출시... 원본 데이터 구조 반영한 합성데이터 기술 고도화](http://www.sisunnews.co.kr/news/articleView.html?idxno=251768)" [Greta releases new Synthegra, advancing synthetic data technology that reflects source data structure]. Sisun News (in Korean).

### Company background

- 4.Kim, S. (2025, December 7). "[개인정보 걱정없이 AI 학습…'3조' 합성데이터 시장 흔든다](https://www.unicornfactory.co.kr/article/2025120414585482421)" [Training AI without privacy worries: shaking up the synthetic data market]. Money Today Unicorn Factory (in Korean).
- 5.Lee, J. (2025, December 3). "[한국보건산업진흥원 2025년 창업도약패키지 선정기업 합성데이터 솔루션 개발 및 통계·데이터 컨설팅 진행하는 그레타](https://magazine.hankyung.com/job-joy/article/202512039702d)" [Greta, a 2025 startup support program company developing synthetic data solutions and offering statistics and data consulting]. Hankyung Magazine (in Korean).
- 6.Chosun Biz. (2024, April 26). "[그레타, 올인원 합성데이터 상용 솔루션 '신테그라' 선보여](https://news.nate.com/view/20240426n15714)" [Greta unveils all-in-one commercial synthetic data solution Synthegra]. Chosun Biz, via Nate News (in Korean).

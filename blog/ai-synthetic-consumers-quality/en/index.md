---
title: How Well Can AI-Generated Consumers Represent Real Consumers?
subtitle: An analysis of 450 studies on the potential and limits of AI in consumer research
date: 2026-12-24
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# How Well Can AI-Generated Consumers Represent Real Consumers?

_An analysis of 450 studies on the potential and limits of AI in consumer research_

## Executive Summary

> [!callout]
> What if, before launching a product or making an ad, you could create AI-generated consumers and ask them for their opinions instead of recruiting thousands of real ones? You give the AI details such as age, occupation, income and tastes, and have it answer from the point of view of each different consumer. It could greatly cut the time and cost of research.

> The Nuremberg Institute for Market Decisions (NIM) in Germany built one AI-generated consumer for each of 461 real consumers, matching each person's profile, and compared the two sets of survey answers. Their answers about brand choice matched about 79% of the time. But the AI said it would choose well-known brands more often than real people did, and it did not fully reproduce how opinions differ from person to person.

> Pebblous took this result as its starting point and analyzed 450 studies on using AI to reproduce people's opinions and behavior. Since 2023, the question these studies ask has shifted from "Is the average right?" to "Are the answers that differ from person to person, and how they combine, right too?" Judging the quality of AI-generated consumers takes more than checking whether the average answer is right. It also means checking how well they reproduce the differences between consumer groups and the way one person answers a whole set of questions, and whether their predictions hold and their results repeat in new situations.

> AI-generated consumers may be useful for reviewing early ad concepts or product ideas, but there is not yet enough evidence that they can fully replace real consumer research. How faithfully AI-generated consumers represent real ones is itself an important data quality problem. That is why Pebblous pays attention to research on synthetic consumers and to PebbloSurvey.

## What if AI saw the ad concept before people did?

Before putting an ad concept or a new product idea on the market, companies run consumer research. Research is expensive and slow, and response rates keep falling. That is the concern the NIM researchers set out at the start of their paper. The idea that emerged in response is **silicon sampling**, also called synthetic sampling. You give a language model demographic details, such as "You are a 45-year-old college-educated woman living in Texas," and have it answer a survey as that person. The made-up profile given to the model is a **synthetic persona**, and the virtual respondents made this way are called a **silicon sample**. When each one is built to pair with a specific real person, it is also called a **digital twin**.

The idea got its name from a 2023 paper by Argyle and colleagues in a political science journal. The researchers gave GPT-3 the demographic backgrounds of several thousand real American survey respondents and had it answer. The response distributions of many subgroups were reproduced to a considerable degree, and the researchers called this property "algorithmic fidelity." Marketing researchers then began applying the same method to consumer research.

The question this article asks is not "Does AI answer like a person?" It is how faithfully a synthetic group reproduces the **range of opinions and behavior** of a real group. Producing one person's plausible answer and reproducing a thousand different answers in the right proportions and the right combinations are problems of entirely different difficulty.

## What NIM tested, and why a high match rate is not enough

The design of the NIM study (Kaiser et al., 2026) is simple.

- **Real respondents**: 461 U.S. consumers who buy soft drinks regularly. They were recruited online, with age, gender and ethnicity quotas matched to the population.
- **Virtual respondents**: for each respondent, age, gender, education, occupation, financial situation, place of residence, ethnicity and language were fed into GPT-4o to build one digital twin.
- **Questions**: for four well-known brands (Coca-Cola, Pepsi, Sprite, 7UP) and four less-known brands (Dry, Moxie, Blue Sky, Orangina), respondents were asked whether they knew the brand, would consider buying it, and had bought it. This is the **brand funnel** (awareness → consideration → purchase). Then, for each brand selected, four liking items were asked on a 7-point scale.

The results come down to three lines.

1. **The direction was right.** The virtual respondents' answers were significantly closer to the real answers than chance, and their choices matched the real person's own answers about 79% of the time. The tendency of real people to pick well-known brands more often also came through.
2. **The level was inflated.** The virtual respondents significantly overestimated choices of well-known brands. Liking was more positive for both kinds of brand, by 1.2 points on average (on a 7-point scale).
3. **Opinions were less diverse.** Variation across respondents was significantly smaller than in reality, especially for well-known brands. The researchers wrote that language-model responses are more uniform than the natural diversity of real people.

The researchers also tested an alternative, **semantic similarity rating** (SSR). The model answers in a sentence rather than a number; embeddings then measure which reference sentence, such as "I would probably recommend it," that answer is closest to, and the result is converted into a scale score. Variation grew but remained narrower than in reality, and liking stayed high. The researchers' conclusion is cautious. Synthetic survey data today are best suited to early concept testing or low-risk uses, and not to decisions that need precise insight.

This is why the 79% figure should not be read on its own. First, within the same study, the match rate was high while the averages were inflated and opinions were less diverse than in reality. Second, on yes/no questions where most people give the same answer, simply guessing the majority answer already yields a high match rate. The paper does not report this baseline separately, so we cannot say the 79% is due to it. What is clear is that a match rate alone cannot judge the quality of a synthetic group.

Care is also needed when setting 79% beside numbers from other studies. Only one number is of the same kind. A Stanford team (Park et al., 2024, preprint) interviewed 1,052 U.S. adults for two hours each and simulated each person from the transcript. On General Social Survey (GSS) questions, agreement with each person's own answers was 60.4% when the model was given demographics only, and 72.8% when it was given both the interview and survey responses. When the same people answered again two weeks later, they agreed with their own earlier answers 79.5% of the time. Like NIM's, this is an individual-level match rate. But the questions differ (multiple-choice attitude items versus yes/no brand items), and NIM has no ceiling in the form of "person-to-person test-retest agreement." So we do not compare which of the two numbers is higher. A study that replicated 156 psychology experiments with language models reported replication rates of 73–81% (Cui et al., 2025); the range looks similar, but the unit counted is the experiment, not the person. It is not a comparable figure.

## Results and limits, as seen on the map

Open the map: [Map of synthetic respondent research](https://joohaeng-pbls.github.io/PebbloScope-Scholar/?t=synthetic-respondents). It divides 450 papers into seven research clusters. Click a dot to see which papers it cites and which papers cite it.

The map started from the 6 papers specified in the brief (the seeds) and 72 landmark papers directly connected to them. At first, we followed the papers that the landmarks **cited**, backward through Semantic Scholar, and collected 244 papers. The map built that way had only 8 papers from 2026. Not because the field had cooled. If you follow only the literature that papers cite, you cannot catch papers published after the landmarks. So we also expanded in the other direction. From OpenAlex we retrieved 2023–2026 papers that **cited** the 6 seeds or the 20 landmarks with the most citation links on the first map. Of these, we kept only those whose title and abstract contain three things together: a language model; one of simulation, persona, survey or respondent; and a word referring to people, such as human, respondent, society, consumer or voter. The map grew to 450 papers, of which 255 (57%) are from 2024–2026. Papers from 2026 alone number 114.

| Year | 2023 | 2024 | 2025 | 2026 |
| --- | --- | --- | --- | --- |
| First map (244 papers) | 78 | 33 | 18 | 8 |
| Expanded map (450 papers) | 89 | 70 | 71 | 114 |

This table should not be read as the field's growth rate. For very highly cited papers, we retrieved at most 1,000 citing papers, and more than half of the 2026 papers (59 of 114) are preprints that have not yet been peer-reviewed. The table says one thing. The first map, on which recent research appeared to be shrinking, was an artifact of how it was built.

Links are shown in two kinds. The 6,638 **direct citations** are cases where one paper actually cites another. **Relatedness** links connect two papers that share references or are cited together by other papers. Pairs whose abstracts use similar words (155 pairs) can be switched on separately on the map. Because they are not citations, they are drawn in a different color and were not used to divide the clusters. The papers fall into seven research clusters. A cluster is a group of papers that an algorithm puts together because they cite one another heavily. Stability is explained below.

| Cluster | Papers | Stability (median) | What it does |
| --- | --- | --- | --- |
| Silicon samples and LLM proxy responses: use, validation, consumer research | 116 | 0.84 | Substitutes language models for survey respondents and experiment participants, and validates the results against people |
| LLM agents and social simulation | 115 | 1.00 | Simulations in which many virtual characters talk and act with one another in a shared world |
| LLM foundations: scale, alignment, prompting, bias | 86 | 1.00 | Underlying research on performance evaluation, alignment training, prompting and stereotypes |
| Opinion representativeness, response distributions, survey measurement | 85 | 0.86 | Whose opinions the model resembles, and how well answer distributions and respondents match the population |
| Machine psychology: cognitive and personality tests | 21 | 0.78 | Applies psychological tests designed for people to language models |
| Political bias and survey research | 15 | 0.88 | The political leanings of language models, and the problems that arise when they are used in survey research |
| Subjectivity, annotator disagreement, cultural alignment | 12 | 0.92 | Treats disagreement among people as data, and measures which culture a model resembles |

The cluster boundaries are not firm. The clustering algorithm that divides the clusters (Louvain) gives different results depending on the random seed. Changing the seed from 0 to 49 and partitioning 50 times produced anywhere from 4 to 6 clusters. At first we used the result from a single preset seed, and that result turned out to be the one furthest from the consensus of the 50 runs. So instead of one run's result, we set the clusters by the consensus of 50. We counted, for every pair of papers, the share of the 50 runs in which they fell in the same cluster, and grouped papers that were clustered together more than half the time on average into one cluster. The 19 papers in small groups of fewer than 10 were attached to the nearest large cluster. Agreement between this consensus map and the individual runs (adjusted Rand index) ranges from 0.48 to 0.81, with a median of 0.73. We also gave each paper a stability score: the share of the 50 runs in which it sat with the core group of its cluster. The stability in the table is the median per cluster. Read the cluster names as labels attached to the groups the algorithm produced.

Some facts hold steady across the 50 results. Kumagae, on respondent-level evaluation, and Jang, on distributional sampling, were almost always in the same cluster (88%). NIM and Sarstedt (90%), and Sarstedt and Argyle (80%), were also almost always together. Conversely, Argyle was almost always apart from Kumagae (8%) and never once fell in the same cluster as the Generative Agents paper. NIM and Argyle (74%), and Park 2024, the interview-based simulation, and Argyle (62%), split depending on the seed.

So research that uses and validates virtual surveys (Argyle, NIM, Sarstedt) separates from research that measures answer distributions and respondents (Kumagae, Jang, Santurkar). Even so, in direct-citation density adjusted for cluster size, the link between these two clusters is the highest among the four large clusters, at 710 citations per 10,000 pairs. They are split into clusters yet cite each other most: two branches of one conversation.

The full map has too many links to read as a single picture, so each cluster is drawn on its own below. Layouts are drawn separately for each figure, so distances cannot be compared across figures.

![Figure 1. The largest cluster. The starting point of silicon sampling (Argyle), consumer research and four seed papers (NIM, Sarstedt, Argyle, Park) sit here.](../ko/images/school-1.jpg)

[../ko/images/school-1.jpg](../ko/images/school-1.jpg)

*Figure 1. The largest cluster. The starting point of silicon sampling (Argyle), consumer research and four seed papers (NIM, Sarstedt, Argyle, Park) sit here.*

![Figure 2. The agent cluster. It barely moves across 50 partitions, the most stable cluster on the map.](../ko/images/school-2.jpg)

[../ko/images/school-2.jpg](../ko/images/school-2.jpg)

*Figure 2. The agent cluster. It barely moves across 50 partitions, the most stable cluster on the map.*

![Figure 3. Language model foundations. A background cluster in which only 12% of papers date from 2024 or later.](../ko/images/school-3.jpg)

[../ko/images/school-3.jpg](../ko/images/school-3.jpg)

*Figure 3. Language model foundations. A background cluster in which only 12% of papers date from 2024 or later.*

![Figure 4. Opinion representativeness and response distributions. Kumagae and Jang sit here, and this cluster exchanges the most citations with the cluster in Figure 1.](../ko/images/school-4.jpg)

[../ko/images/school-4.jpg](../ko/images/school-4.jpg)

*Figure 4. Opinion representativeness and response distributions. Kumagae and Jang sit here, and this cluster exchanges the most citations with the cluster in Figure 1.*

![Figure 5. Machine psychology. 21 papers that give psychological tests to language models.](../ko/images/school-5.jpg)

[../ko/images/school-5.jpg](../ko/images/school-5.jpg)

*Figure 5. Machine psychology. 21 papers that give psychological tests to language models.*

![Figure 6. Political bias. 15 papers on the political leanings of language models and the problems they pose for survey research.](../ko/images/school-6.jpg)

[../ko/images/school-6.jpg](../ko/images/school-6.jpg)

*Figure 6. Political bias. 15 papers on the political leanings of language models and the problems they pose for survey research.*

![Figure 7. Subjectivity and culture. 12 papers that treat disagreement among people as data rather than noise.](../ko/images/school-7.jpg)

[../ko/images/school-7.jpg](../ko/images/school-7.jpg)

*Figure 7. Subjectivity and culture. 12 papers that treat disagreement among people as data rather than noise.*

**Here are the results.** Group averages and broad tendencies are often reproduced. Bisbee and colleagues (2024) gave ChatGPT personas and asked about feelings toward 11 social groups; the averages were close to the American National Election Studies (ANES). Predicting experimental results also works surprisingly well. A study that used GPT-4 to predict 469 effects from 70 preregistered U.S. survey experiments (Ashokkumar et al., 2026, Nature) found a strong correlation between predicted and actual effects, with accuracy on par with a pooled group of human forecasters. Some results show that giving more grounding material helps. The Park study above is one; in purchase-intent research, semantic similarity rating reached 90% of the reliability people show when they answer the same survey again, while keeping realistic response distributions (Maier et al., 2025, preprint, 57 personal-care product surveys, 9,300 responses).

**The limits come from the same places.**

- In the Bisbee study, the averages were right, but variation in responses was smaller than in the real survey, regression coefficients often differed, and the same questions asked again three months later gave significantly different results.
- In a study that asked 43 language models U.S. Census questions (Dominguez-Olmedo et al., 2023), answers were pulled by the order and labels of the options. When the order was shuffled, the answers came close to uniformly random.
- Even digital twins built from 500 or more of a person's earlier answers reached an average correlation with the real person of only 0.20 across 19 studies and 164 outcomes (Peng et al., 2026, Science Advances). The researchers identified five distortions: insufficient individuation, stereotyping, representation bias, ideological bias and hyper-rationality.
- Compared with the opinions of 60 U.S. demographic groups, the models' opinions diverged by about as much as Democrats and Republicans differ on climate change, and the gap remained even when the models were instructed to imitate a particular group (Santurkar et al., 2023).
- Outside the United States the mismatch is clearer. When a virtual sample built to match respondents in a 2017 German federal election survey was asked which party it voted for, GPT-3.5 leaned toward the Greens and the Left Party and captured only the tendencies of the "typical" voter (von der Heyde et al., 2025). A study that tested 7 language models on U.S., German and Chinese data reported that vote choice is reproduced better than public-opinion items, and English-speaking two-party democracies better than other countries (Qi et al., 2025).

What newly appears on the expanded map is that **the field has begun to audit itself**. Systematic reviews came out one after another in 2025–2026. A review of 211 papers on the demographic representativeness of language models (Sen et al., 2025, ACL Findings) pointed out that many of the studies with positive conclusions did not break their results down by demographic category, and more than a third did not even specify which population their results applied to. The researchers judged that representativeness is perceived as greater than it is. A review synthesizing 182 studies on synthetic participants (Kuric et al., 2026, preprint) concluded that the fidelity improvements reported so far are modest. A study also broke down individual-level accuracy. Much of the accuracy reported in proxy-response studies comes from matching what people answer on average for each question, the item mean, while language models largely missed the part in which people differ from one another in stable ways (Ahn, Mao & Lee, 2026, preprint). On the social-simulation side, one paper noted that fewer than half of the papers it reviewed measured the variance of behavior separately (Wu et al., ICML position paper).

Another fact the map shows is **where consumer research sits**. Papers whose titles or abstracts contain words such as consumer, marketing, brand or purchase number 19 of the 450, and 13 of them are inside the largest cluster. There is no cluster made up of consumer research alone. The number is rising a little each year (3 papers in 2023, 7 in 2026). Sarstedt and colleagues (2024) saw pilot and exploratory studies as the place where silicon samples are most useful in marketing research. Consumer questions such as the brand funnel, purchase intent and willingness to pay still lean on the social-science discussion. The degree of connection also differs. Of the 2,267 papers citing the landmarks that passed the relevance criteria, 160 were consumer-related, and at the step that cut the map down to 450 papers, they survived at a rate of 5.6%, lower than other papers (9.4%). Landmarks such as a Journal of Marketing paper on hybrid marketing research and the shopping-behavior dataset OPeRA also dropped out at this step because they had few citation links to other papers. This does not mean consumer research matters less. It means it is less woven into this literature's citation network.

The NIM paper itself is a small star at the edge of the map. It is a short piece in a practitioner journal published in April 2026, so no paper cites it yet, and it has two direct citation links on the map. It is this article's starting point, but the center of the map is the Argyle paper (214 direct citation links).

## What should a synthetic population be measured by?

Gather the yardsticks the papers on the map use, and four layers emerge. The higher the layer, the harder it is to pass.

**1. Response shares and rankings per question.** Does each question's "yes" share or mean score, or the brand ranking, match reality? This is the most common yardstick, and the first one to be passed. NIM's finding that "people pick well-known brands more often" was right at this layer.

**2. Group representativeness and diversity.** Do the distributions match subgroup by subgroup, and are answers as diverse from person to person as in reality? This is the layer where Bisbee, NIM and Peng all ran into trouble. Some research looks for the cause in how models are trained. Reinforcement learning from human feedback (RLHF), which tunes models to human preferences, reduces output diversity (Kirk et al., 2023). Models tuned to follow instructions give the same answer every time on more than half of the questions when the same persona is asked the same question (Jang et al., 2026, preprint, marked as accepted at EMNLP Findings 2026). Yet the same models described distributions accurately when asked to "describe this group's response distribution," and asking for the distribution in one go cut the error by more than half compared with collecting answers persona by persona. The standard benchmark SimBench (Hu et al., 2025) scored the best model's simulation ability at 40.80 out of 100, and reported that on questions where opinions are divided, alignment tuning actually lowers the score.

**3. How the answers within one person relate.** Real respondents do not answer each question in isolation. You cannot buy a brand you do not know, and a price-sensitive person answers that way consistently across many questions. Even when every per-question share is right, the combination of answers within one person can be wrong.

**Same averages, different people (hypothetical example)**

The tables below are a **hypothetical example** made up for illustration. They are not data from NIM or any other study.

|  | Knows brand X | Buys brand X |
| --- | --- | --- |
| **8 real respondents** | 6 (75%) | 2 (25%) |
| **8 virtual respondents** | 6 (75%) | 2 (25%) |

The per-question shares of the two groups are identical. Person by person, though, they differ.

| Answer combination | Real | Virtual |
| --- | --- | --- |
| Knows it, buys it | 2 | **0** |
| Knows it, doesn't buy it | 4 | 6 |
| Doesn't know it, doesn't buy it | 2 | 0 |
| Doesn't know it, yet buys it | 0 | **2** |

The synthetic group contains not a single actual customer of the brand (someone who knows it and buys it). Instead it contains two people who do not exist in reality (people who buy it without knowing it). An evaluation that looks only at per-question averages cannot catch this difference.

A study by Kumagae and Kaneko released in October 2026 (preprint) measures exactly this layer. The researchers treat each respondent as a single point defined by their full combination of answers, and measure the distance from each real respondent to the nearest virtual respondent. This is the **respondent coverage gap** (RCG). On two U.S. social surveys, none of the six language models covered the real respondents. In the main settings they fell behind even a simple baseline that just draws each answer independently according to the real per-question shares. Every model had a larger gap than a classical statistical model fitted to the real data (a Gaussian copula). The paper's title states the point directly: silicon samples match the answers but not the respondents.

**4. Predictive power and reproducibility.** Do conclusions drawn from a synthetic group hold in new situations, and does running the same method again give the same conclusion? The Ashokkumar study had high predictive correlation but systematically inflated effect sizes. In the Cui study, for experiments whose original result was "no effect," language models produced significant effects at rates of 68–83%. On reproducibility, Cummins (2025) took the same data and built 252 different silicon samples by changing only settings such as model, temperature and prompt. Agreement with the human data varied widely with the settings. When the Argyle study was reanalyzed under 66 settings, agreement in correlation structure between the human data and the silicon samples ranged from 0.23 to 0.84.

In sum, what NIM reported is layer 1 (direction and ranking), part of layer 2 (upward-shifted averages, too little diversity), and an individual-level match rate. Layer 3 (answer combinations) and layer 4 (prediction on new questions, reproduction under changed settings) were not addressed in this study. We read five of the consumer studies on the map and did not find one that measured layer 3.

## From virtual surveys to models of the social world

The agent cluster on the map asks a different question. Instead of setting up virtual respondents one at a time, it releases many virtual characters into a single world and lets them influence one another. Divided into three stages, it looks like this.

**Independent responses.** These are the silicon samples discussed so far. Each virtual respondent answers without knowing about the others. For imitating a survey, this structure is the right one.

**Agent interaction.** In 2023, a Stanford team's Generative Agents placed 25 virtual characters, who remember experiences, reflect on them and plan their days, in a small town. One character was given just one idea, that she wanted to throw a Valentine's Day party; over two days the invitations spread, dates were arranged, and everyone showed up on time. Then the scale grew. OASIS (2024) imitated platforms such as X and Reddit with up to one million virtual users and reproduced information spread and group polarization. But interaction creates new distortions as well. In a study that simulated opinion dynamics with language-model agents (Chuang et al., 2023), the agents readily converged on the scientifically accurate view. They failed to reproduce the resistance to consensus that real societies show on issues such as climate change. Only when confirmation bias was added through the prompt did opinions split.

**Behavior change over time.** What consumer research ultimately wants to know is not so much "Do they say they will buy?" as "How do they actually behave?" In a study tested on 31,865 real online shopping sessions (230,965 actions) (Lu et al., 2025), a prompt-only language model predicted people's next action with 11.86% accuracy. Fine-tuning on real click data raised it to 17.26%.

Recent review papers in this cluster reach the same conclusion: the central challenge for generative social simulation is validation (Larooij & Törnberg, 2025). It has also been proposed that because language-model agents tend to behave like "one average person" rather than showing people's varied behavior, claims should be narrowed to broad group-level tendencies when variance is lacking (Wu et al., ICML position paper). The structure of the map says the same thing. In direct-citation density adjusted for cluster size, the link between the agent cluster and the opinion representativeness and response distributions cluster (300 citations per 10,000 pairs) is less than half of the link between the two virtual-survey clusters (710). Between the agent cluster and the silicon sample cluster it is 369. Research that builds virtual societies and research that measures how well the answers match reality still cite each other less.

## Why Pebblous is watching this problem

**Editor's Note**

Pebblous calls itself not a data company but a data medicine company, because we believe that knowing many uncomfortable facts is a strength. The finding this map produced is uncomfortable too. Synthetic groups are good at getting the average right and poor at getting right how people differ and how their answers combine. Use virtual consumers while setting this finding aside, and you end up making decisions with a sample whose per-question averages look plausible but which contains not a single customer.

If a standard is body weight, Pebblous builds the scale. The standard decides what to measure, and we build the instrument that actually measures it. For the quality of synthetic groups there is not even a standard yet. So each paper uses a different yardstick, and even for the same 79% one has to start by asking what the number measured. The four layers above (per-question shares, group representativeness and diversity, the relations among one person's answers, predictive power and reproducibility) are candidate markings for that scale.

The first problem Pebblous took on at its founding in 2021 was precisely targeted synthetic data. DataClinic spreads data out in a high-dimensional space and finds where it is dense and where it is empty. The problem the respondent coverage gap revealed, empty spots near real respondents where no virtual respondent sits, has the same shape as this work. PebbloSurvey, which Pebblous has in mind, is a development direction that extends this diagnosis and synthesis technology to generating and validating synthetic groups. It is not yet at the stage of talking about performance. The first task is to publish a validation procedure: test a synthetic group on the four layers against a small number of real responses, find the empty spots and fill them, and measure again. Virtual consumers do not replace people. They only help us choose better questions to ask people.

## References

Seed papers (specified in the brief) — peer-review status as checked on 2026-12-23

1. Kaiser, C., Kaiser, J., Schallner, R., Manewitsch, V., & Rau, L. (2026). Leaving Insight to Digital Twins? Promise, Progress and Limits of Synthetic Respondents. _NIM Marketing Intelligence Review_, 18(1), 48–53. https://doi.org/10.2478/nimmir-2026-0008 — journal
2. Argyle, L. P., Busby, E. C., Fulda, N., Gubler, J. R., Rytting, C., & Wingate, D. (2023). Out of One, Many: Using Language Models to Simulate Human Samples. _Political Analysis_. https://doi.org/10.1017/pan.2023.2 — journal
3. Park, J. S., Zou, C. Q., Kamphorst, J., Egan, N., Shaw, A., Hill, B. M., Cai, C., & Morris, M. R. (2024). AI Simulations Grounded in Rich Self-Reports Increase Accuracy and Reduce Distortion (v1 title: Generative Agent Simulations of 1,000 People). arXiv:2411.10109 — preprint
4. Sarstedt, M., Adler, S. J., Rau, L., & Schmitt, B. (2024). Using large language models to generate silicon samples in consumer and marketing research: Challenges, opportunities, and guidelines. _Psychology & Marketing_. https://doi.org/10.1002/mar.21982 — journal
5. Kumagae, Y., & Kaneko, M. (2026). Silicon Samples Match the Answers but Not the Respondents. arXiv:2610.30900 — preprint
6. Jang, C., Lee, D., & Kim, J. (2026). Instruction-Tuned Language Models Cannot Sample from Distributions They Can Describe. arXiv:2607.25292 (marked as accepted at EMNLP Findings 2026) — preprint

Papers cited in the text

1. Bisbee, J. et al. (2024). Synthetic Replacements for Human Survey Data? The Perils of Large Language Models. _Political Analysis_. https://doi.org/10.1017/pan.2024.5
2. Ashokkumar, A. et al. (2026). Large language models can predict the results of social science experiments. _Nature_. https://doi.org/10.1038/s41586-026-10742-x
3. Maier, B. et al. (2025). LLMs Reproduce Human Purchase Intent via Semantic Similarity Elicitation of Likert Ratings. arXiv:2510.08338 — preprint
4. Dominguez-Olmedo, R., Hardt, M., & Mendler-Dünner, C. (2023). Questioning the Survey Responses of Large Language Models. NeurIPS. arXiv:2306.07951
5. Peng, T. et al. (2026). Digital twins are funhouse mirrors: Five systematic distortions. _Science Advances_. https://doi.org/10.1126/sciadv.aeh8260
6. Santurkar, S. et al. (2023). Whose Opinions Do Language Models Reflect? ICML.
7. Cui, Z. et al. (2025). A large-scale replication of scenario-based experiments in psychology and management using large language models. _Nature Computational Science_. https://doi.org/10.1038/s43588-025-00840-7
8. Kirk, R. et al. (2023). Understanding the Effects of RLHF on LLM Generalisation and Diversity. ICLR. arXiv:2310.06452
9. Hu, T. et al. (2025). SimBench: Benchmarking the Ability of Large Language Models to Simulate Human Behaviors. ICLR. arXiv:2510.17516
10. Cummins, J. (2025). The Threat of Analytic Flexibility in Using Large Language Models to Simulate Human Data. _Advances in Methods and Practices in Psychological Science_. https://doi.org/10.1177/25152459261461505
11. Park, J. S. et al. (2023). Generative Agents: Interactive Simulacra of Human Behavior. UIST. https://doi.org/10.1145/3586183.3606763
12. Yang, Z. et al. (2024). OASIS: Open Agent Social Interaction Simulations with One Million Agents. arXiv:2411.11581 — preprint
13. Chuang, Y.-S. et al. (2023). Simulating Opinion Dynamics with Networks of LLM-based Agents. NAACL-HLT. arXiv:2311.09618
14. Lu, Y. et al. (2025). Can LLM Agents Simulate Multi-Turn Human Behavior? Evidence from Real Online Customer Behavior Data. ACL 2026. https://doi.org/10.18653/v1/2026.acl-long.2034
15. Larooij, M., & Törnberg, P. (2025). Validation is the central challenge for generative social simulation: a critical review of LLMs in agent-based modeling. _Artificial Intelligence Review_. https://doi.org/10.1007/s10462-025-11412-6

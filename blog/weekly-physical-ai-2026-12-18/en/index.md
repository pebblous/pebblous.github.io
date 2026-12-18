---
title: [Weekly Data Insight] Physical Intelligence π1 Stretches Robot Task Horizon to Nearly Seven Minutes (2026 Week 51)
subtitle: π1 works ten times longer than π0.7, plus FAR-1 and six more stories
date: 2026-12-18
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [Weekly Data Insight] Physical Intelligence π1 Stretches Robot Task Horizon to Nearly Seven Minutes (2026 Week 51)

_π1 works ten times longer than π0.7, plus FAR-1 and six more stories_

## Executive Summary

> [!callout]
> US robot AI company Physical Intelligence released its robot model π1 on December 16. According to the company, π1 keeps task progress at 50% on tasks as long as 6 minutes 53 seconds, against 39 seconds for π0.7, released in April. Reuters reported the same day that the company had raised more than $1.5 billion at a $20.6 billion valuation. Amazon's FAR team unveiled FAR-1, a 62-billion-parameter model it says already runs about 500 robots, and in Midcentury's factory benchmark RoboDeploy-0 the top model, Astra 6.2, succeeded 48% of the time.

> Data releases followed. Grounded Superintelligence and BitRobot published RoboCap-10k, 10,000 hours of hand work recorded in workplaces across 11 countries, and Spirit AI released the weights of Spirit v1.8, which it says beat its predecessor after 500 hours of training. Positronic Robotics posted PhAIL results from 3,788 real-robot trials, and Sharpa Robotics and Nanyang Technological University presented Dataset as Policy, which stitches demonstration snippets together to reach an 80% real-world success rate. In Korea, Hyundai WIA integrated CarbonSix's learn-from-demonstration tool SigmaKit into its robot platform.

> All of π1's figures were measured by the company itself, and its weights are not public. The funding figures were not disclosed by the company; they come from a report citing a person familiar with the matter. The RoboCap-10k paper contains no robot training experiments, and the FAR-1 paper contains no evaluation of robot actions.

## Physical Intelligence Releases Robot Model π1 With a 6-Minute-53-Second Task Horizon

Physical Intelligence announced its robot model π1 on its [official blog](https://www.pi.website/blog/pi1) on December 16. The earlier π0 family added robot control on top of a vision-language model. π1 was pretrained from the start with robot actions as a primary data type alongside images, video and language. According to press coverage, it is a Mixture of Transformers that attaches a flow-matching expert, which generates actions, and a value expert to an 8-billion-parameter understanding backbone.

The metric the company leads with is task horizon. Task length is measured as the time a skilled person needs to finish the job by teleoperating the same robot, and the horizon is the longest task length at which the model keeps progress at 50%. Across eight homes and commercial spaces the model had never seen, with more than 300 instructions, more than 10,000 episodes and 600 hours of testing, π1 reached 6 minutes 53 seconds, π0.7 reached 39 seconds and π0.5 reached 8 seconds. The company also tested robots not used in training. π1 reached 94% task progress on the mobile robot Dexmate Vega-1P and 96% on the industrial arm FANUC CRX-30iA, where π0.7 under the same conditions reached 42% and 20%.

All figures were measured by the company and have not been externally verified. The company calls π1 an "early demonstration" and names scaling up pretraining as the next step. It has not released the weights; it provides the model to partners, and the API beta it opened in October runs on a waitlist. The tests on new robots used relatively simple manipulation tasks.

The funding news came separately. Reuters, citing a person familiar with the matter, reported that Physical Intelligence raised more than $1.5 billion at a $20.6 billion valuation in a round led by Avenir and Lux Capital, bringing its total funding above $3.5 billion ([as carried by The AI Insider](https://theaiinsider.tech/2026/12/17/physical-intelligence-unveils-%CF%801-robot-ai-model-raises-1-5b-at-20-6b-valuation)). The company has not confirmed the amounts.

## BitRobot's RoboCap-10k Releases 10,000 Hours of On-the-Job Hand Work From 11 Countries

Researchers at Grounded Superintelligence and BitRobot released RoboCap-10k on Hugging Face, a robot-learning dataset of first-person video recorded while workers in 11 countries did their actual jobs. Employees at partner companies wore a 250-gram cap-style rig with six cameras while doing their usual work. The dataset runs 10,008 hours across 1,378,462 episodes, and by hours the top four task groups are sewing and stitching (14.9%), crop harvesting and farming (10.7%), food cutting and processing (9.6%), and handcraft and assembly (9.4%).

According to the paper, hand-joint position error is 4.5 mm on a motion-capture benchmark and 9.2 mm on the company's internal test. Those errors were measured on separate test sets; all 3D labels across the 10,000 hours were estimated by a model. Text captions were generated by Gemini 3.8 Flash, and 1,000 hours (10%) were reviewed by people. The paper includes no experiment training a robot policy on the data. The data is licensed CC BY 4.0, and downloading requires submitting a request and getting approval.

For details, see [RoboCap-10k Releases 10,000 Hours of Hand Work Filmed on the Job](https://blog.pebblous.ai/blog/robocap-10k-egocentric-work-dataset/en/).

## Spirit AI Opens Spirit v1.8 Weights, Beating Its Predecessor's Error on 500 Hours of Training

Beijing robotics startup Spirit AI (千寻智能) open-sourced Spirit v1.8, a 5-billion-parameter VLA (vision-language-action) model. The company announced the research results on December 2, and according to press reports the weights and code became available for download on December 7. The code is MIT-licensed and the weights on Hugging Face are Apache-2.0.

According to the company, v1.8, pretrained on 500 hours of data, had lower action-prediction error than its predecessor v1.5, trained on 5,000 hours. The company credits data cleanup: aligning each robot's different coordinate frames and filtering out dropped frames and position drift with automated checks. In a zero-shot test of 970 attempts in 66 scenes the humanoid Moz1 had never seen, the success rate was 40.4%, above Xiaomi-Robotics-1 (16.0%) and π0.5 (12.0%).

Spirit AI measured all results on its own robots. The 500-hour versus 5,000-hour comparison is of action-prediction error, not task success rate, and the evaluation data used to measure that error has not been released.

For details, see [Spirit v1.8 Robot Model Outdoes Its Predecessor on a Tenth of the Data](https://blog.pebblous.ai/blog/spirit-v1-8-open-source-vla/en/).

## Positronic Robotics' PhAIL Real-Robot Benchmark Puts GPT-6.2 Astra First Among Autonomous Systems at 81.1%

Researchers at Positronic Robotics posted results from PhAIL, a real-robot benchmark, on arXiv on December 10. They ran 289 tasks taken from the public robot dataset DROID 3,788 times on a Franka FR3 robot arm, scoring eight robot policies, four general-purpose language models and human teleoperation on a single criterion: was the task finished within four minutes?

According to the paper, humans completed 95.6% of tasks and OpenAI's GPT-6.2 Astra, controlling the arm through an API, completed 81.1%. Four video and world-action models scored 60.6–68.3%, and four standard VLAs scored 36.6–51.7%. Comparing nine of the same policies, the Kendall τ between the public simulator ranking and the real-robot ranking was 0.42, and only 0.50 even with simulator runs raised to 10 per task.

Real-robot testing used only arms of the same model in one lab. For 43% of scoring, the result relied on the on-site operator's call without remote review. The leaderboard and test videos are public at phail.ai, and researchers can submit their own policies.

For details, see [PhAIL Real-Robot Benchmark Reorders the Simulator Leaderboard](https://blog.pebblous.ai/blog/phail-real-robot-benchmark/en/).

## Sharpa Robotics and NTU's Dataset as Policy Reaches 80% Real-Robot Success by Assembling SharpaDex Snippets

Researchers at Sharpa Robotics and Singapore's Nanyang Technological University posted the paper "Dataset as Policy" on arXiv on December 9. They took 28,993 demonstrations from SharpaDex v1.0 (about 300 hours), the robot-hand dataset Sharpa released, and cut them at the points where fingertip force is applied and released, producing 211,647 grasp, manipulate and release contact snippets. For each new task, a coding agent picks snippets and assembles them into a robot program.

In 50 trials across five real-robot tasks, the method succeeded 40 times. The robot foundation model π0.5, fine-tuned on all 59 SharpaDex tasks, never succeeded, and the same coding agent without the snippets succeeded 9 times. The dataset is licensed CC BY-NC 4.0, allowing only non-commercial use.

Each task was tried 10 times, and the paper is a preprint that has not been peer-reviewed. The paper does not give settings such as the number of training steps for the fine-tuned π0.5, so the paper alone cannot tell whether the 0% reflects the limits of that model approach or the training setup.

For details, see [Dataset as Policy Stitches Robot Hand Demo Snippets to 80% Success](https://blog.pebblous.ai/blog/dataset-as-policy-sharpadex/en/).

## Amazon Unveils FAR-1, a 62-Billion-Parameter Model Running About 500 Robots

Amazon's robotics research group FAR posted the technical report for FAR-1, a 62-billion-parameter model, on arXiv on December 3 and introduced it on the team blog on December 4. The model converts text, photos and video, depth maps, segmentation masks that outline objects, and robot actions into discrete tokens in a single vocabulary and predicts the next token. The blog says FAR-1 is running about 500 robots in live operation with Amazon Robotics, and that deployment will grow tenfold next year.

The authors reviewed six public benchmarks and separately released cleaned versions on GitHub, fixing wrong answer keys and questions with more than one valid answer. In ERQA they corrected 28 of 400 answers. Rescored on the cleaned version of ERQA, an embodied-reasoning test, FAR-1 in instant-answer mode scored 55.1, 7.1 points above the next model, Molmo2-ER (48.0).

The paper contains no quantitative evaluation of robot action prediction. The roughly 10 trillion pretraining tokens are described only by data type; dataset names and proportions, and the source of the robot action data, are not disclosed. The company did not say where the 500 robots work or what they do, and the model weights have not yet been released.

For details, see [Amazon's FAR-1 Robot Model Already Powers About 500 Robots](https://blog.pebblous.ai/blog/far-1-amazon-robotics-omni-model/en/).

## Midcentury's RoboDeploy-0 Factory Benchmark Tops Out at 48% for Astra 6.2

Robot data company Midcentury published results on December 14 from RoboDeploy-0, a benchmark that tested 20 robot AI models on five factory tasks. The tasks were chosen by deployment partners, including automakers: moving bottles on a conveyor, sorting bolts by length, picking cups from a rotating table, plugging Ethernet cables into a server, and taking parts out of a bin. Every task was run both on real robot arms and in simulation.

According to Midcentury, the top real-robot model was the general-purpose AI model Astra 6.2 at a 48% average across the five tasks, followed by Gemini 4 Neon at 36% and the world-action model Dream-1 at 28%. The six VLAs did not finish a single task, real or simulated. The eight language-model agents averaged 22% in simulation and 18.75% on real robots, a gap of 3.25 percentage points, but by task, bolt sorting ran 40 points higher in simulation and the rotating table 20 points lower.

The 3,000 trials Midcentury cited (1,000 real, 2,000 simulated) are the planned count; the company did not disclose how many trials were actually completed or the time limit for each task.

For details, see [RoboDeploy-0 Factory Robot Benchmark Tops Out at 48%](https://blog.pebblous.ai/blog/robodeploy-0-factory-robot-benchmark/en/).

## Hyundai WIA and CarbonSix Integrate the SigmaKit Demonstration-Learning Tool Into a Robot Platform at Uiwang

Hyundai WIA, the Hyundai Motor Group's auto parts and machine tool maker, and CarbonSix, a physical AI startup in San Francisco, announced a partnership on December 16. According to [Robotics 24/7](https://www.robotics247.com/article/carbonsix-integrates-sigmakit-with-hyundai-wias-robot-platform), the two companies have technically integrated CarbonSix's robot-learning platform SigmaKit with Hyundai WIA's robot platform and set up a test bed at Hyundai WIA's research facility in Uiwang, Gyeonggi Province. SigmaKit teaches robots tasks through human demonstration without writing code, and works with robots from Fanuc, Kuka and others.

The targets are jobs that conventional automation has struggled with: processes where part shape or position varies, high-mix production with frequent changeovers, and repetitive manual work that depended on workers' feel and skill. The companies plan to collect task data on the test bed, train and tune the robots, then move to production-line projects after customer demonstrations and a business review ([Manufacturing Dive](https://www.manufacturingdive.com/news/hyundai-wia-carbonsix-deploy-physical-ai-factories-south-korea-auto-parts/886029/)).

CarbonSix was founded in 2024 and raised a $40 million Series A from US and Korean venture capital firms this summer. The announcement gives no performance figures such as success rate or work speed, and no date for production-line deployment.

More articles from the physical AI series are collected on the [Physical AI series](https://blog.pebblous.ai/series/physical-ai/en/) hub.

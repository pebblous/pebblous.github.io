---
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

## Executive Summary

> [!callout]
> Four of Gartner's ten strategic technology trends for 2027 are about controlling AI agents. The center of gravity moves from adopting AI to governing it. In Gartner's own words, the conversation "shifts from adoption to governance." Analyst Gene Alvarez made the point with a story on stage. An employee drops a phone off a ferry and asks the company agent for a replacement. The agent cannot find a purchasing policy, so it invents one that lets the employee buy every new phone on the market. The lesson is that knowing the company's rules and permissions comes before raw model capability.

> The ten technologies fall into three groups: three that take AI beyond text into numbers, speech and the physical world; four that govern autonomous agents; and three that help organizations survive vendor dependence and rapid change. The most quoted figure sits under AI context platforms. Gartner predicts that by 2027, organizations that prioritize semantics in AI-ready data will improve agentic AI accuracy by up to 80% and cut costs by up to 60%. That is a conditional, upper-bound prediction, not a measured result.

> Pebblous looks at four of the ten through the lens of data quality: world models, AI context platforms, the coding agent harness together with agent identity, and SovereignTech. The common question is what to check separately when data and agents change, who verifies the change independently, and how it is logged and rolled back. A hypothetical factory inspection line shows how that works. The four views are Pebblous's own reading.

## What Gartner announced

Gartner unveiled its ten strategic technology trends for 2027 on October 20, 2026, at Gartner IT Symposium/Xpo in Orlando (October 19 to 22). Gene Alvarez, Distinguished VP Analyst, presented them on the main stage. A 31-minute video of that session went up on Gartner's YouTube channel on December 11, 2026.

Gartner frames the list as the trends most likely to bring significant disruption and opportunity to CIOs and IT leaders within five years. Its explainer argues that the past few years were about experimenting with AI and deploying agents, and that 2027 is about scaling autonomous systems safely and governing machine behavior. The video description opens with the same message: the focus shifts from AI adoption to AI governance.

Alvarez's quote in the press release names the friction directly. AI systems now generate software faster than people can review it, create unmanaged credential paths, and tie processes to single vendors. Organizations, he says, have to stop watching model capabilities from the sidelines and start designing the boundaries between the organization, people and machines.

The talk was built as a three-course tasting menu (video 00:50): appetizers on the non-textual AI frontier, mains on governing the agent platform, and dessert on durable agility. For each technology Alvarez answered three questions: what it is, why it matters, and what to watch for or do (01:37). He also stressed that the ten mature at different speeds, so each organization should match adoption timing to its own maturity (02:29 to 02:59).

## The ten trends at a glance

*Figure 1. Gartner's ten 2027 strategic technology trends in three groups. Orange outlines mark the trends Pebblous returns to below. Source: Gartner press release and explainer (Oct 20, 2026), official video chapters. Graphic: Pebblous.*

In the "enterprise example" column, "Gartner" marks an example from the press materials or the stage talk, and "Hypothetical" marks one we made up to explain the idea. Times are the video's official chapter markers. Sentences in the "plain explanation" column that say what a trend is not are our own clarifications.

| Group | Trend (video time) | Plain explanation | Enterprise example | Open question |
| --- | --- | --- | --- | --- |
| Non-textual AI frontier | Large quantitative models, LQMs (03:11) | Models built to calculate and forecast with numbers, physical quantities and time series. Sounding fluent about numbers is not the same as computing them correctly. | Gartner: autonomous forecasting in regulated industries such as finance and healthcare, with a language model as the front end and the LQM doing the math. | Does the system leave a calculation trail a person can check? |
| Non-textual AI frontier | Speech reasoning models (05:37) | Voice AI that reasons on the audio itself, tracking context and intent through a conversation, instead of transcribing first and matching text to a decision tree. | Gartner: start contact-center automation with simple, low-risk inquiries. | How are consent and retention handled for voice, which can identify a person? |
| Non-textual AI frontier | World models (08:00) | Models of space, time and causality that predict future states before an action is taken. Not every 3D generator is a world model. | Gartner: simulate a hurricane delaying a footwear shipment and decide what to do before it happens. | How do you compare simulated outcomes against what actually happened, including conditions the model missed? |
| Govern the agent platform | AI context platforms (10:22) | A layer that gives agents the business meaning, data relationships, rules and permissions they need to act in line with company goals. More than document retrieval or data cleaning. | Gartner: an agent handles a lost-phone request by company policy instead of inventing one. | How do you stitch together context layers from several vendors? |
| Govern the agent platform | AI coding agent harness (13:01) | A control system that governs agent-written code through testing, review, approval and deployment, the way the company builds software. | Gartner: stop an agent from writing code that publishes payroll data to the outside world. | How do you capture in-house practices and tribal knowledge in the harness? |
| Govern the agent platform | AI agent identity (16:08) | Badges and permissions for each agent, linking its actions to models, prompts and credentials so someone is accountable. | Gartner: decide whether another agent belongs to your company before letting it reach data or transact. | Where do unique identities and real-time controls for each agent live? |
| Govern the agent platform | Autonomous exposure remediation, AER (18:48) | AI plus automation to find, prioritize and fix security weaknesses, including testing and deploying patches. | Hypothetical: find a known weakness in an internal web service, validate the fix in a test environment, then deploy it. | How do you measure whether fixes actually worked, beyond counting how many were made? |
| Durable agility | SovereignTech (21:42) | Hardware, software, databases and AI models designed, technically and legally, so you can realistically exit a critical provider. Domestic models or on-premises hosting are only part of it. | Gartner: run a proven version one step behind the latest so you keep the option to switch vendors. | After switching vendors or models, who re-verifies that results hold? |
| Durable agility | Disposable applications (25:40) | Software built for a specific purpose and designed from day one to be retired when that purpose ends. | Gartner: an app built only to manage a merger, decommissioned once the merger closes. | When the app is gone, where do its data, permissions and records live on? |
| Durable agility | Wetware as a service (28:21) | Early-stage cloud access to living or synthetic biological systems for computation. | Gartner: pilots are possible now, but maturity is four to nine years away. | Who holds rights when donated biological material runs a company's IP? |

## AI beyond text

Gartner calls the first group the non-textual AI frontier: AI that reasons over numbers, speech and physical environments, opening new ground in forecasting, automation and simulation. On stage, Alvarez introduced them as models that calculate, hear and simulate (02:59 to 03:07).

**Large quantitative models (LQMs).** The press release defines LQMs as modular, hybrid neural network architectures built to process and analyze quantitative data, and warns that using general-purpose language models for numerical work invites accuracy and compliance risk because those models guess probabilistically. Gartner's explainer predicts that by 2030, LQMs will replace large language models in 25% of strategic forecasting and operational modeling tasks. Alvarez's comparison: asking an LLM about math is like asking an English major about calculus (04:31 to 04:49). He expects the language model to become the interface that takes the question while the LQM does the analysis, and he insisted that these systems show their work (05:05 to 05:35).

**Speech reasoning models.** Today's voice automation transcribes what a caller says and then runs that text against a decision tree (05:43 to 06:00). Speech reasoning models work on the audio itself and follow context and intent across the conversation. Gartner predicts that by 2030, more than 70% of enterprise voice interactions will be handled autonomously by these models. A November explainer puts the 2026 share below 10%, and adds that by 2028, voice AI agents deployed without the ability to detect and correct a mistake will see abandonment approach 70% as compounding errors erode trust. The stage advice was practical: start with easy, low-risk inquiries; treat voice as identifiable personal data and update privacy notices and consent; keep transcripts in regulated industries; and measure current performance before rollout so you can show the gain (07:10 to 07:48).

**World models.** Gartner describes world models as a physics-first shift that lets machines comprehend space, time and causality, so autonomous agents can simulate possible future states, predict outcomes and understand the consequences of an action before taking it. It points to investment in robotics, autonomous vehicles and spatial computing as the driver. Alvarez said world models began in physical AI and are broadening into business simulation (08:18 to 08:34). His example came from his years in fashion: shoes made in Brazil, a hurricane in the Caribbean, ships delayed, and summer sandals that miss the season. Simulating that event in advance is where world models are heading (08:34 to 09:00). He suggested piloting with a past event whose outcome you already know, and warned that compute costs will be high (09:32 to 09:56). Gartner's world models explainer expects training costs to drop tenfold within three years, which would make deployment economically viable. On the day of the announcement, Network World reported the Gartner prediction that by 2030, 40% of robotics applications will incorporate world models, compared with less than 1% in 2025.

In Gartner's definition, the core of a world model is predicting how the state changes in response to an action. That is why we treat tools that render convincing 3D scenes, and digital twins that mirror the current state of a plant, as separate from world models.

## Governing the autonomous agent platform

The second group is about governing the autonomous agent platform. Gartner's explainer argues that as digital workers write code, run tasks and make decisions, governance becomes a baseline requirement, and that autonomy at scale needs system-level control on top of model access. Alvarez described these four as system-level control planes for trustworthy autonomy (10:10 to 10:22).

**AI context platforms.** These platforms supply the contextual knowledge agents need to interpret inputs, make decisions and act in line with business objectives. In the press release, Alvarez warns that without a dedicated context layer, organizations face overprivileged agents, compliance failures, low trust and excessive token consumption. The lost-phone story from the summary comes from this segment (10:27 to 10:53). He described the context layer as a model of "how we do business" built from the company's data, processes and policies. Because many vendors will claim to offer one, he advised prioritizing interoperability so several layers can be woven together, and compared the context layer to a new employee who learns over time (12:01 to 13:01). A November explainer frames the gap these platforms are meant to close: 42% of enterprises plan to deploy AI agents by the end of 2026, yet only 22% currently capture significant value from generative AI.

The headline figure needs careful handling. Gartner first published it on May 11, 2026, alongside a talk by Distinguished VP Analyst Rita Sallam at its Data & Analytics Summit in London, and repeated it in the October trends release: by 2027, organizations that prioritize semantics in AI-ready data will increase agentic AI accuracy by up to 80% and reduce costs by up to 60%. It is a prediction, and the release gives no sample or test conditions. It is an upper bound ("up to") with a condition attached ("organizations that prioritize semantics"). And it describes an improvement of up to 80%, not an accuracy level of 80%.

Gartner's notion of context includes business rules and permissions alongside data meaning and relationships. We read it as broader than retrieval-augmented generation (RAG) or data cleaning.

**AI coding agent harness.** The press release defines the harness as a closed-loop control system that governs autonomous developer behavior across the software development lifecycle. Without one, developers end up manually verifying machine output, a "governance inversion" that wipes out the productivity gain. Alvarez's example: someone builds an agent that analyzes company payroll and sends the ten highest salaries to a newspaper. The harness should stop both the code and the data access before it happens (13:42 to 14:06). It also checks whether models are being used in the right combination and order, and it shifts developers from writing code to steering development through the harness (14:20 to 15:13). His advice: let developers build and evolve the harness, feed it the tribal knowledge of how the company works, and expect gains to start small and compound (15:18 to 15:58).

**AI agent identity.** Agents act independently and on behalf of many people, which exposes legacy systems that cannot grant just-in-time access. Gartner predicts that by 2028, 25% of enterprise security breaches will trace back to AI agent abuse caused by unmanaged machine privileges and legacy credential practices. A December explainer goes further: by 2027, an enterprise phantom agent crisis, driven by agents that organizations can no longer reliably track or govern, will force an 80% rollback of autonomous AI deployments, and through 2028 more than 50% of enterprise AI initiatives will halt because of unresolved agent identity challenges. The remedy is to replace static credentials with dynamic, policy-controlled access and to tie models, prompts and credentials to each agent's actions. Alvarez called it identity and access management for agents: a composable identity that answers, case by case, whether this agent may do this task, reach this data, or deal with another agent that may or may not be one of yours (16:25 to 16:59). Give every agent a unique identity and enforce it with real-time, context-based controls, he said (18:25 to 18:44).

**Autonomous exposure remediation (AER).** AER combines AI techniques and automation to find, prioritize and fix security vulnerabilities across the enterprise digital estate, automatically testing and deploying patches or virtual patches into production. Alvarez set it against a backdrop in which agentic tools generate code faster than people can check it (20:03 to 20:25). He urged teams to track whether remediation actually works rather than how much of it happens, and to build AER into the coding harness (20:33 to 21:13). In a December explainer, Gartner predicts that by 2030, one third of organizations will use collaborative automated exposure remediation to consistently address highly exploitable exposures within 48 hours, and notes that 62% of cybersecurity leaders expect exposure risk from new vulnerabilities to rise by 2030.

## Architecting durable agility

Gartner defines durable agility as staying flexible amid geopolitical uncertainty, infrastructure constraints and fast technology change. Alvarez framed the dessert course as a move from sovereign to disposable and organic environments (21:28 to 21:42).

**SovereignTech.** Hardware, software, databases and AI models technically and legally architected to offer realistic exit strategies from critical providers, so organizations avoid lock-in and keep operating. Gartner predicts that by 2030, more than 75% of non-U.S. organizations will adopt digital sovereignty strategies and move critical workloads to reduce geopolitical and vendor lock-in risk. Alvarez traced sovereignty concerns from data to chips to the entire stack (22:33 to 22:57), and drew a line between where data resides and whether you can bring it back into use whenever you need it (22:57 to 23:13). His practical options: software escrow; running a proven version one step behind the latest to keep exit options open; and, for smaller firms, joining sovereignty alliances (23:26 to 25:40). The definition centers on the ability to exit. Using a domestic model or installing on premises is one part of that.

**Disposable applications.** Purpose-built software designed to be retired once its business purpose is fulfilled. In the press release, Alvarez says the approach changes how software is bought, designed and budgeted, turning portfolios into dynamic systems instead of long-term legacy. On stage he suggested giving an app an expiry date the moment it is created, designing for decommissioning, and checking its business value along the way (26:08 to 26:32). Abandoned old applications, he noted, are where vulnerabilities pile up (26:40 to 26:55). His example was an app built just to run a merger (27:57 to 28:14). A November explainer predicts that by 2031, 80% of new applications will be disposable and easy to replace. Retiring an app and preserving the data, permissions and records it handled are separate design problems.

**Wetware as a service (WaaS).** An emerging model that offers cloud access to living or synthetic biological systems for computation. Gartner's starting point is that silicon alone cannot scale enterprise AI forever given its energy and environmental demands. Alvarez noted that the human brain runs on about 20 watts (28:54 to 29:11). Pilots are possible now, he said, but the technology needs four to nine years to mature, and companies should start thinking about bioethics guidelines (30:31 to 30:52). It is still early research and pilot services.

## Our reading: how 2027 compares with 2026

Everything in this section is Pebblous's interpretation.

Gartner's list for 2026, announced on October 20, 2025, was: AI supercomputing platforms, multiagent systems, domain-specific language models, AI security platforms, AI-native development platforms, confidential computing, physical AI, preemptive cybersecurity, digital provenance and geopatriation (moving data and applications out of global public clouds into sovereign, regional or in-house options because of geopolitical risk). Security and trust were already well represented, through AI security platforms, confidential computing, preemptive cybersecurity and digital provenance. Governance as a theme was already there in 2026.

What changed is the level of detail. The 2026 list leaned toward building capability: computing platforms, multiple agents, faster development, AI in the physical world. The 2027 list breaks down what it takes to keep those systems running in production: data and context, permissions, verification, and the ability to switch providers. Set side by side, several pairs line up. The pairing below is ours.

| 2026 trend | 2027 trend | What became more specific |
| --- | --- | --- |
| Domain-specific language models | AI context platforms | In 2026 Gartner called context one of the most critical differentiators for agent deployments. In 2027 that context becomes its own layer outside the model. |
| AI-native development platforms | AI coding agent harness | From building software faster to controlling the code that gets built |
| Multiagent systems | AI agent identity | From running many agents to knowing who each agent is and what it may do |
| AI security platforms, preemptive cybersecurity | Autonomous exposure remediation | From blocking threats to automating the find-and-fix loop and measuring whether it works |
| Geopatriation | SovereignTech | From where workloads sit to whether the whole stack can be swapped |
| Physical AI | World models | From machines that act in the physical world to models that predict outcomes before acting |

## A hypothetical: when the lighting changes on an inspection line

This is an illustrative scenario we made up. It is not a customer result.

Picture a parts plant that inspects metal brackets for surface scratches with cameras and AI. An agent collects inspection results, tunes the decision thresholds, and requests retraining when needed. Then the bracket supplier changes and the surface finish shifts slightly. The same month, the line gets new LED lighting. The part is the same, but the photos now look different in brightness and glare. The data distribution has moved. If the agent keeps judging by the old rules, it may flag glare as scratches or miss real ones.

The work splits into five steps.

*Figure 2. How checks, verification and logging follow a change on a hypothetical inspection line. An illustrative flow made by Pebblous, not a Gartner diagram.*

First, give the agent the meaning of the job and the data it may use: what counts as a scratch, at what size it becomes a defect, which lines and dates it may draw on, and how far its authority to request retraining extends. This is the context-and-permissions problem Gartner describes.

Second, check data quality before and after the change, on its own. Are there enough photos under the new lighting? Is the labeling standard unchanged? Are scratches on the new finish represented at all?

Third, check agent quality separately. On the same fixed test set, how did the agent's decisions change? Did it stay within its allowed tools and permissions? How did it handle failures? The reason to separate the two checks is simple: when the miss rate rises, you need to know whether the data or the agent changed before you can decide what to fix.

Fourth, have someone other than the author of the change verify it independently. An agent that grades its own work sees its mistakes through the same eyes.

Fifth, apply only changes that pass, log who changed what and when, and keep a way to roll back.

These five steps are also where Gartner's second group (context, harness, identity) and third group (re-verifying after a vendor switch) meet on a single factory floor.

## Four trends Pebblous is watching

Pebblous diagnoses and improves data quality. We picked the four trends that touch that work most directly and limited ourselves to what our public material supports.

**World models: how do you evaluate the training and validation data?** To predict how states change in response to actions, a world model needs training and validation data that capture the relationships among state, action and time, and someone has to find the conditions that are missing. Our [world model survey report](/report/world-model-survey-2026/en/) notes that the underlying survey ranks the lack of evaluation methods and benchmarks as the first open problem. That report also covers social simulation, which should be kept apart from the physics-first prediction of future states Gartner describes. Pebblous's PebbloSim is a tool for generating simulation-based synthetic data for training and validation; it has no published result validating a world model's performance.

**AI context platforms: does the data fit the business purpose?** A context layer is only as good as the data beneath it: whether that data fits the task, whether metadata and semantic relationships are correct, and whether its history is traceable. Pebblous's DataClinic and Data Greenhouse address that data quality side of a context platform.

**Coding agent harness and agent identity: did the agent produce verifiable results within its constraints?** Pebblous published AADS-DQ-Bench, a benchmark for data quality management agents. It runs 19 tasks under three conditions for 57 runs, and agents must work within per-task limits on tools, time and number of calls. An evaluator checks the submission and the execution log against completion criteria set in advance. In the [published K-EXAONE results](/blog/aads-dq-bench-k-exaone/en/), the model completed 50 of 57 runs; 13 of those 50 recovered from a tool error or a missed threshold within the same run. Results varied widely by task: a task that checks time alignment between video and robot motion passed only 15 of 60 runs across all 20 configurations tested. These numbers apply only to those configurations and that test, and they are not comparable to Gartner's predictions. Pebblous is developing Data Greenhouse, which manages the data lifecycle, and Agent Greenhouse, which manages the agent lifecycle, as separate systems that check each other. There is no published result yet. We covered the wider market for agent control layers in our [piece on Runlayer's funding](/blog/runlayer-30m-agent-control-layer/en/).

**SovereignTech: is the data still the same quality after it moves?** Being able to switch vendors or models requires the right to use and move the data, and the preservation of its formats and history. After a model swap, the same data should be checked again against the same quality criteria. Installing on premises does not satisfy those conditions by itself.

Pebblous's accredited third-party testing has a narrow, specific scope. The [Pebblous AI Test & Evaluation Center](/project/AITestCenter/en/) was accredited in September 2026 by the Korea Laboratory Accreditation Scheme (KOLAS) as a testing laboratory for data quality under ISO/IEC 5259-2 and ISO/IEC 25024 (accreditation no. KT1362). Accredited testing covers data quality tests under those two standards. It does not extend to testing agents in general or to regulatory compliance. A test report records measurement results.

## What we checked and what we did not

- Trend names, definitions and figures come from Gartner's press releases (October 20, 2026 and May 11, 2026) and its public explainer. We did not have access to Gartner's client-only research.
- The video has no human-made captions, so we checked it against YouTube's auto-generated English captions. Because those contain recognition errors, we paraphrase the talk instead of quoting it and give the timestamp for each point.
- Anecdotes from the talk that we could not trace to a primary source, and figures without a stated source, are left out.
- Every Gartner figure here is a prediction, reported with its year and condition.
- Gartner's announcement does not evaluate or recommend Pebblous. The four perspectives and the 2026 to 2027 comparison are our interpretation.

## References

- 1.Gartner (2026-10-20). Gartner Identifies the Top Strategic Technology Trends for 2027. Press release. [https://www.gartner.com/en/newsroom/press-releases/2026-10-20-gartner-identifies-the-top-strategic-technology-trends-for-2027](https://www.gartner.com/en/newsroom/press-releases/2026-10-20-gartner-identifies-the-top-strategic-technology-trends-for-2027)
- 2.Gartner (2026-10-20). Gartner Top 10 Strategic Technology Trends for 2027. Explainer. [https://www.gartner.com/en/articles/top-technology-trends-2027](https://www.gartner.com/en/articles/top-technology-trends-2027)
- 3.Gartner (2026-10-20). Gartner IT Symposium/Xpo 2026 Orlando: Day 2 Highlights. [https://www.gartner.com/en/newsroom/press-releases/2026-10-20-gartner-it-symposium-xpo-2026-orlando-day-2-highlights](https://www.gartner.com/en/newsroom/press-releases/2026-10-20-gartner-it-symposium-xpo-2026-orlando-day-2-highlights)
- 4.Gartner (2026-05-11). Gartner Says Lack of Semantics Causes Inaccurate AI Agents and Wasted Spending. Press release. [https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
- 5.Gartner (2025-10-20). Gartner Identifies the Top Strategic Technology Trends for 2026. Press release. [https://www.gartner.com/en/newsroom/press-releases/2025-10-20-gartner-identifies-the-top-strategic-technology-trends-for-2026](https://www.gartner.com/en/newsroom/press-releases/2025-10-20-gartner-identifies-the-top-strategic-technology-trends-for-2026)
- 6.Gartner (published 2026-12-11). Gartner's Top 10 Tech Trends for 2027. YouTube video, presented by Gene Alvarez. [https://www.youtube.com/watch?v=houvJcGiUFU](https://www.youtube.com/watch?v=houvJcGiUFU)
- 7.Pebblous (2026-12-14). K-EXAONE on AADS-DQ-Bench: 20 Setups Compared. [https://blog.pebblous.ai/blog/aads-dq-bench-k-exaone/en/](https://blog.pebblous.ai/blog/aads-dq-bench-k-exaone/en/)
- 8.Pebblous. AI Test & Evaluation Center: KOLAS-Accredited Data Quality Testing. [https://blog.pebblous.ai/project/AITestCenter/en/](https://blog.pebblous.ai/project/AITestCenter/en/)
- 9.Pebblous. World Models Explained 2026. [https://blog.pebblous.ai/report/world-model-survey-2026/en/](https://blog.pebblous.ai/report/world-model-survey-2026/en/)
- 10.Pebblous. Runlayer's $30M Series A: The Rise of MCP Agent Governance. [https://blog.pebblous.ai/blog/runlayer-30m-agent-control-layer/en/](https://blog.pebblous.ai/blog/runlayer-30m-agent-control-layer/en/)
- 11.Gartner (2026-11-11). Speech Reasoning Models Shift Voice From Routing to Resolution. Explainer. [https://www.gartner.com/en/articles/speech-reasoning-models-voice-resolution](https://www.gartner.com/en/articles/speech-reasoning-models-voice-resolution)
- 12.Gartner (2026-11-23). AI Context Platforms Close the Agentic AI Value Gap. Explainer. [https://www.gartner.com/en/articles/ai-context-platforms-agentic-ai-value-gap](https://www.gartner.com/en/articles/ai-context-platforms-agentic-ai-value-gap)
- 13.Gartner (2026-12-02). AI Agent Identity Launches Next Phase of Identity Security. Explainer. [https://www.gartner.com/en/articles/ai-agent-identity](https://www.gartner.com/en/articles/ai-agent-identity)
- 14.Gartner (2026-12-01). Autonomous Exposure Remediation and Cyber Risk. Explainer. [https://www.gartner.com/en/articles/autonomous-exposure-remediation](https://www.gartner.com/en/articles/autonomous-exposure-remediation)
- 15.Gartner (2026-11-16). Disposable Applications: Why Enterprise Software Is Shifting from Building to Retiring. Explainer. [https://www.gartner.com/en/articles/disposable-applications-ai](https://www.gartner.com/en/articles/disposable-applications-ai)
- 16.Gartner (n.d.). World Models Shift AI From Generation to Prediction. Explainer. [https://www.gartner.com/en/articles/world-models-ai-prediction](https://www.gartner.com/en/articles/world-models-ai-prediction)
- 17.Network World (2026-10-20). Gartner’s top tech trends for 2027 expand—and constrain—AI capabilities. News article. [https://www.networkworld.com/article/4238030/gartners-top-tech-trends-for-2027-expand-and-constrain-ai-capabilities.html](https://www.networkworld.com/article/4238030/gartners-top-tech-trends-for-2027-expand-and-constrain-ai-capabilities.html)

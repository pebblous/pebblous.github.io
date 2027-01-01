---
title: MT-HOI Hand-Contact Dataset Includes Staged Grasp Failures
subtitle: Meituan syncs video, touch gloves and mocap; contact labeled per frame
date: 2027-01-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# MT-HOI Hand-Contact Dataset Includes Staged Grasp Failures

_Meituan syncs video, touch gloves and mocap; contact labeled per frame_

## Executive Summary

> [!callout]
> Teaching a robot hand to handle objects takes data that records exactly when a human hand touches an object and when it lets go. Camera footage makes that hard, because fingers often disappear behind the very object they are holding. Researchers at Meituan, the Chinese food-delivery platform, posted MT-HOI to arXiv in December 2026: a hand-object contact dataset that attacks the problem with three kinds of sensor instead of one.

> According to the paper, the team ran head-mounted cameras, tactile gloves on both hands and infrared motion capture on a shared clock and recorded about 100 hours covering 454 tasks and 219 objects. Human annotators reviewed all three signals together and marked, for each hand-object pair, the span from first touch to release, then derived a touching or not-touching label for every frame in that span. The recordings also include deliberately staged failures, such as an object slipping out of the hand. Of the 14 existing datasets the paper compares against, MT-HOI is the only one that marks failure events.

> Some things remain unverified. The paper does not report how many annotators there were, how closely their labels agreed, how many participants took part or how many failure episodes exist. It trains no model on the data and reports no baseline results, and the dataset and code links on the project page are still empty. Pebblous reads MT-HOI as a design case for cross-checking contact ground truth with several sensors, and will be watching whether numbers showing the quality of that ground truth arrive with the release.

## 1. Meituan's MT-HOI Records Hand Contact the Camera Cannot See, With Three Sensors

The paper, "MT-HOI: Egocentric Motion-Tactile Benchmark for Hand-Object Interaction," appeared on arXiv (2612.07365) in December 2026. HOI stands for hand-object interaction. The arXiv page lists Meituan as the affiliation, and the paper's appendix lists the authors alphabetically, marking only a project leader and a corresponding author.

The abstract states the starting point. Every sensor that records hand-object interaction has a blind spot: cameras cannot see occluded regions, tactile sensors feel only the parts of the hand they cover, and motion capture picks up geometric error when markers are fitted to a hand model. The researchers reasoned that recording all three at once on the same clock would let one sensor fill in what another misses, and designed the dataset around that idea.

### 1.1. 454 Tasks Across a Kitchen, Living Room, Study and Toy Area

Participants performed tasks inside a space fitted with motion capture. The paper groups the settings into four environments: kitchen, living room, study and toy area. Actions include grasping, placing, opening, inserting and tool use. A single task can mix several actions, so the action categories overlap. In total the dataset holds about 100 hours, 43 million frames, 1,800 episodes, 454 tasks and 219 objects.

By Pebblous's arithmetic, the average episode runs about 3 minutes 20 seconds, and each task gets roughly four episodes on average. The collection favors breadth of tasks over repetitions of the same task. The paper does not say how many participants took part.

## 2. MT-HOI Sensor Setup: Four Fisheye Cameras, 783-Taxel Gloves and OptiTrack at 120 Hz

The head-mounted rig carries four wide-angle fisheye cameras: a forward-facing stereo pair and a side-facing pair. The paper gives the forward pair's resolution and rate as 1600×1296 at 30 frames per second. Each tactile glove places 783 pressure-sensing points (taxels) at 1.5 mm spacing across 15 sensing regions, recording at every point how much force lands on the fingers and palm.

Motion capture uses an OptiTrack system, whose infrared cameras track markers attached to the body. Each glove carries 23 markers: 21 are used to fit the MANO hand model and recover finger-joint poses, and 2 are auxiliary. Thirteen upper-body joints are tracked through 32 markers on a suit, and objects are tracked as rigid bodies with six degrees of freedom.

### 2.1. Motion-Capture Exposure Pulses as the Reference Clock

The three sensors run at different rates: 30 Hz for the cameras, 100 Hz for the gloves and 120 Hz for motion capture. Pairing records from the same instant means aligning their clocks. According to the paper, egocentric video and motion capture are tied together by the hardware signal the mocap cameras emit on each exposure, and paired timestamps are used to estimate the mapping between the two clocks. Glove data travels over wired USB, while the glove's clock drift is estimated and corrected periodically over Bluetooth Low Energy (BLE). A separate 10 Hz hardware signal verifies the alignment.

The authors also describe what error remains. The gloves' 100 Hz is a nominal rate, and the paper says actual output rate and residual sync error can vary; timestamp pairing cannot fully remove either a fixed offset or drift that builds up over time. The paper does not put a number, in milliseconds, on that error.

*▲ Camera 30Hz, tactile glove 100Hz (nominal), mocap 120Hz — aligned via the mocap exposure trigger, with the glove's clock offset corrected periodically over BLE | Original Pebblous diagram*

The table below summarizes MT-HOI's sensors, sync method, labels, scale and license. Besides the mismatched rates of 30, 100 and 120 Hz, it shows that the rows needed to judge label quality and sync accuracy are empty. Items the paper does not report are marked "not reported" rather than left blank.

| Item | MT-HOI |
| --- | --- |
| Egocentric cameras | 4 fisheye cameras (1 forward stereo pair, 1 side pair); forward pair 1600×1296 at 30 Hz |
| Touch | Gloves on both hands; 783 taxels per hand, 15 sensing regions, 1.5 mm spacing, 0.2–30 N/cm² range, 0.05 N/cm² resolution, nominal 100 Hz (wired USB) |
| Motion capture | OptiTrack infrared at 120 Hz; 23 markers per glove (21 for MANO fitting), 32 suit markers (13 upper-body joints), objects tracked as 6-DoF rigid bodies |
| Time sync | Video aligned to mocap exposure hardware signal; glove clock drift corrected periodically over BLE; verified with a 10 Hz hardware signal. Residual error not reported |
| Labels | Per-frame contact (touching / not touching) for each hand-object pair, hand side, object name, interaction type (grasp, press, etc.), manipulation failure events. Annotator count and agreement not reported |
| Tasks, objects, settings | 454 tasks · 219 objects · 4 settings (kitchen, living room, study, toy area) |
| Scale | About 100 hours · 43 million frames (reference stream not reported) · 1,800 episodes · participant count not reported |
| License and release | CC BY-NC-SA 4.0 shown on the arXiv paper page (no data-license statement in the paper body). Dataset and code links on the project page are empty. Collection ongoing |

The paper does not say which sensor the 43 million frames are counted from. By Pebblous's calculation, one 30 Hz camera recording for 100 hours yields about 10.8 million frames. The 43 million figure therefore likely sums frames from several cameras or uses some other basis, and anyone planning to use the data should confirm the counting basis in the release files.

## 3. MT-HOI Contact Labels Come From Annotators Reviewing Video, Touch and Mocap Together

MT-HOI's contact ground truth is not computed automatically. According to the paper, human annotators review the synchronized video, tactile readings and motion-captured hand pose side by side and mark, for each hand-object pair, the span from first touch to release. Frames inside the span are labeled touching; frames outside are not touching. Even when a finger is hidden in the video, a rise in glove pressure and a mocap hand model resting on the object's surface give the annotator grounds to call it contact.

*▲ Even when video is occluded, tactile pressure and the mocap hand model supply evidence so a human annotator can mark the contact span for each hand-object pair | Original Pebblous diagram*

Each contact span also carries left or right hand, the object's name and an interaction type such as grasp or press. Manipulation failures are marked separately from the contact labels, as semantic events.

### 3.1. Annotator Count and Agreement Not Reported

The paper gives no figures for judging label quality. It does not say how many annotators worked on the data, whether several people marked the same span, how closely their labels agreed, or which rule settled cases where the three signals disagreed. The design of reviewing three sensors together is documented, but how much more accurate the resulting labels are than video-only labels cannot yet be checked in numbers.

### 3.2. Sensor Limits the Authors Acknowledge

In their limitations section the authors also list the weaknesses of the sensors the annotators rely on. The paper calls the mocap-recovered hand pose a "motion-capture-based reference," not independently validated anatomical ground truth. Occluded markers, glove stretch, errors in fitting the hand model and the assumption of an average hand shape for everyone can all shift the result. The tactile gloves can miss very light contact or contact outside their sensing regions, and object pose drops out when object markers are occluded. Fitting the hand model over batches of frames also introduces latency.

Where all three sensors are weak at once, for example a fingertip lightly brushing an object's edge, cross-checking cannot fill the gap. The paper names independent validation of hand pose as future work.

## 4. MT-HOI's Staged Failures Stand Alone in the Paper's 14-Dataset Comparison

MT-HOI records deliberately staged manipulation failures alongside successful ones. The example the introduction gives is a grasped object slipping, and the caption of Figure 9, which collects failure examples, lists a failed grasp, an object sliding out between the fingers and an object rotating while being lifted. The paper calls these "simulated" failures. It does not report how many failure episodes there are or what share of the dataset they make up.

The paper's Table 2 splits the comparison datasets into two groups: eight without tactile sensing (GRAB, DexYCB, EPIC-KITCHENS-100, HOI4D, ARCTIC, EgoDex, HOT3D, SHOW3D) and six with it (EgoPressure, OpenTouch, EgoTactile, TouchAnything, ACE-Data-0, TouchScale). The related-work section follows the same split, treating separately the line of work that records hand-object interaction through video and 3D geometry and the line that measures contact directly with tactile sensors. According to Table 2, the only entries in the tactile group with mocap hand pose, 6-DoF object tracking and scanned object meshes are ACE-Data-0 and MT-HOI. GRAB (2020), DexYCB (2021) and ARCTIC (2023), left out of the excerpt below, are the three datasets with no hours listed in Table 2.

In Table 2 of its related-work section, the paper sets MT-HOI against 14 hand-object datasets. The table below reproduces the ones with duration data. Every comparison dataset in Table 2 has a ✗ in the failure-event column; only MT-HOI has a ✓. A dash marks a cell the paper's table leaves empty.

| Dataset (year) | Hours | Frames | Objects | Taxels | Failure events |
| --- | --- | --- | --- | --- | --- |
| EPIC-KITCHENS-100 (2022) | 100 | 20M | – | ✗ | ✗ |
| HOI4D (2022) | 22.2 | 2.4M | 800 | ✗ | ✗ |
| HOT3D (2024) | 13.9 | 3.7M | 33 | ✗ | ✗ |
| EgoDex (2026) | 829 | 90M | ~500 | ✗ | ✗ |
| SHOW3D (2026) | 20 | 4.3M | 21 | ✗ | ✗ |
| EgoPressure (2024) | 5 | 4.3M | – | – | ✗ |
| OpenTouch (2025) | 5.1 | – | 8,000 | 169 | ✗ |
| EgoTactile (2026) | 5.8 | 319K | 63 | 162 | ✗ |
| TouchAnything (2026) | 20 | 2.1M+ | ~1,000 | 256 | ✗ |
| ACE-Data-0 (2026) | 150 | 17M | 50 | – | ✗ |
| TouchScale (2026) | 500 | – | 1,500+ | 880 | ✗ |
| **MT-HOI (2026)** | **100** | **43M** | **219** | **783** | **✓** |

MT-HOI is not the largest dataset in the table. EgoDex (829 hours), TouchScale (500 hours) and ACE-Data-0 (150 hours) run longer, and TouchScale has more taxels (880). The column where Table 2 gives a ✓ to MT-HOI alone is failure events. The authors chose both the datasets and the columns for this comparison, and the other datasets' values are ones the authors transcribed from each dataset's own paper.

Table 2 also has a column the excerpt above leaves out: the source of the frame labels. According to the paper's table, most other datasets in the tactile group built their labels from the tactile signal (EgoPressure, EgoTactile, TouchAnything, TouchScale) or from mocap plus tactile signals (ACE-Data-0), while OpenTouch used GPT together with humans. In the non-tactile group, EgoDex labeled with GPT. Table 2 lists MT-HOI's label source as human. Pebblous considers this column a closer comparison for label quality than sensor count. Labels pulled straight from a sensor signal miss whatever contact that sensor cannot detect, and human labels can only be judged once inter-annotator agreement is published.

## 5. No Model Trained on MT-HOI Yet, and the Data and Code Links Are Empty

The paper names four uses: evaluating hand pose estimators against the mocap-based reference, detecting hand-object contact, learning from video and touch together to predict pressing force from video alone, and analyzing manipulation failures. All four are framed as future applications.

The paper does not report training a robot policy or any model on the data. It states that the examples in its appendix "do not constitute a quantitative assessment" of the dataset or any detector, and it gives no baseline performance figures. The name includes "Benchmark," but Pebblous reads MT-HOI at release as a collection of recordings and labels, not yet a test bed with defined tasks and scoring rules.

Release status also needs checking. As of January 1, 2027, the dataset and code links on the project page (gdwang08.github.io/mt-hoi) pointed nowhere, and the page carried no license notice. CC BY-NC-SA 4.0, which requires non-commercial use and redistribution under the same terms, appears on the arXiv paper page. The paper body contains no sentence setting a license for the dataset, so whether the same terms will apply to the data has to be checked when it ships. The paper says collection is ongoing and the dataset is growing.

## 6. Why Pebblous Is Watching

The problem MT-HOI tackles is what guarantees a label's ground truth. Judging contact from video alone means annotators disagree on occluded scenes, and that wobble flows straight into the training data. The researchers added evidence by putting three very different sensors on one clock. Pebblous sees the design as a case of handling label quality in robot data at the collection stage.

A design is not a quality figure, though. Pebblous recommends that anyone adopting a dataset like this first look in the release documentation for the annotator count, inter-annotator agreement, the rule for resolving disagreements between the three signals, and the size of the residual sync error. The paper currently reports none of the four. If per-sensor judgments (contact from glove pressure alone, contact from mocap distance alone) were published alongside how often they match the final human label, it would become possible to measure how much cross-checking actually changed the ground truth.

The second point is failure. A robot trained only on successful demonstrations has never seen the moment an object starts to slip. Pebblous recommends counting how many failure scenes your own robot data contains, and of what types. MT-HOI's failures are staged, so their distribution may differ from failures that happen on their own in the field, and the authors list adding naturally occurring failures as future work.

> [!callout]
> Other posts in the Physical AI series are collected on the [series hub](/series/physical-ai/en/). An earlier dataset post on tactile sensing is [Rosetta Touch Tactile Dataset Falls Short on New Units of the Same Sensor](/blog/rosetta-touch-tactile-dataset/en/), built by pressing three tactile sensors with a robot at matched force. Egocentric work video is covered in [EgoREACH Releases 433 Hours of Stereo Work Video for Robot Learning](/blog/egoreach-egocentric-workplace-stereo-dataset/en/), and reinforcement learning inside a world model, including failures on contact-heavy tasks, in [World Model RL Lifts a Robot's Success on Unseen Real Tasks to 70%](/blog/world-model-rl-228-real-robot-tasks/en/).

## References

- 1.Meituan. (2026). "[MT-HOI: Egocentric Motion-Tactile Benchmark for Hand-Object Interaction](https://arxiv.org/abs/2612.07365)." arXiv:2612.07365.
- 2.MT-HOI project page. (2026). "[MT-HOI](https://gdwang08.github.io/mt-hoi/)." Technical Report.

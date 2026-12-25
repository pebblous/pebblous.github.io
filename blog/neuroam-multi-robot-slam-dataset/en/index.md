---
title: NeuROAM Robot Mapping Dataset Stumps Every Method on Multi-Floor Runs
subtitle: Five robots mapped 14 floors, and team maps fused look-alike floors
date: 2026-12-26
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# NeuROAM Robot Mapping Dataset Stumps Every Method on Multi-Floor Runs

_Five robots mapped 14 floors, and team maps fused look-alike floors_

## Executive Summary

> [!callout]
> Researchers at Northeastern University have released NeuROAM, a multi-robot mapping dataset recorded by five robots of different builds exploring a campus together. Legged robots, wheeled robots and a wheeled-legged robot, all carrying the same sensor box, covered 14 floors in two buildings plus the outdoor paths between them: 3.95 hours and 12.7km of driving. The team also logged the elevator rides and real measurements of the radio links the robots used to talk to each other. The data is on Hugging Face under CC BY 4.0.

> The team tested eight SLAM methods, in which one robot estimates its own position while building a map, and two collaborative SLAM methods, in which several robots merge their maps. Four of the single-robot methods, the ones that use an IMU, were run on three full recordings that move between floors, and none of them tracked all three to the end. The two collaborative methods were handed each robot's true path, yet both still treated floors with nearly identical layouts as the same place and stitched their maps together. In Swarm-SLAM's case, 932 of the 1,692 LiDAR revisit links it found within single robots connected two different floors.

> Some limits apply. There is no record of NeuROAM being used to train a robot policy or model, and the paper describes the data as a SLAM test bed. Everything was recorded on one campus in a single session, so long-term change such as seasons or construction is absent. Only two collaborative methods were tested, and the authors note that their radio-link replay does not model latency or packet loss.

## 1. Northeastern Releases NeuROAM, 3.95 Hours From Five Robots

A team of 27 Northeastern University researchers posted the [NeuROAM paper](https://arxiv.org/abs/2612.40204) to arXiv on December 24, under the title "NeuROAM: A Dataset for Large-Scale, Heterogeneous, Multi-Robot SLAM with Real Communication Measurements." The data is on [Hugging Face](https://huggingface.co/datasets/NEUFR/NeuROAM), and the [project page](https://neufieldrobotics.github.io/NeuROAM) covers the collection hardware.

The fleet was Boston Dynamics' Spot quadruped (P0), the wheeled Scout (P1) and Hunter (P2), the wheeled-legged Go2-W (P3), and a Unitree Go2 quadruped (P4). All five carried an identical sensor box with a stereo camera, LiDAR, an inertial measurement unit (IMU), a GNSS receiver for timing, and a mesh radio. Because the robots differ in height and gait, the same corridor is recorded from different heights and with different amounts of shake.

According to the paper, the dataset holds 67 sequences totaling 3.95 hours and 12.7km. By robot, that is 9 sequences from Spot, 28 from Scout, 5 from Hunter, 7 from Go2-W and 18 from Go2. The setting is 14 floors of the ISEC and EXP buildings on Northeastern's Boston campus, plus outdoor stretches between them. The abstract and introduction count 28 elevator rides, while Section 5.1 counts 19 rides inside the full recordings of Spot, Scout and Hunter. The two figures count over different ranges.

The researchers argue that this combination is uncommon. Their related-work section says that different robots, multiple sensors, communication measurements and indoor-outdoor runs across floors and elevators are seldom recorded together. Of the datasets they compare against, the Multi-Robot Planetary dataset measured bandwidth only on open, single-level terrain, and Kimera-Multi simulated its communication limits, according to the authors.

## 2. NeuROAM Specs, Five Sensor Types Clocked to GNSS Time

Every sensor runs on time from a single GNSS receiver. The paper says the pulse-per-second (PPS) signal from a u-blox ZED-F9T receiver drives a sync board that fires both cameras together at 20Hz, and the Ouster LiDAR stamps its data with the same GNSS time. The Jetson computer on each robot is also set to GNSS time. The authors write that GNSS position quality is often poor indoors, so the receiver serves only as a time source. The specs below combine the paper, the project page and the Hugging Face data card.

| Item | Details |
| --- | --- |
| Robots | 5 · Spot (legged) · Scout (wheeled) · Hunter (wheeled) · Go2-W (wheeled-legged) · Go2 (legged) · all with the same sensor box |
| Sensors | FLIR Blackfly S stereo cameras (1224×1024 color) · Ouster LiDAR (point clouds plus reflectivity and near-infrared images) · VectorNav VN-100 IMU (with barometer) · u-blox ZED-F9T GNSS receiver · Doodle Labs mesh radio |
| Time sync | Sync board triggers both cameras from the GNSS receiver's PPS and time messages · LiDAR stamped with GNSS time · Jetson clock set to GNSS time · GNSS used only as a time source |
| Sampling rates | Cameras 20Hz · LiDAR 10Hz · IMU 200Hz (LiDAR's built-in IMU 100Hz) · GNSS 1Hz · radio link reports every 5 seconds (0.2Hz) |
| Labels | Ground-truth trajectory per robot (shared frame) · 246 human-verified revisits (143 within a robot, 103 between robots) · radio link reports (signal strength, packet loss, retransmissions, etc.) · campus reference map · sensor calibrations |
| Tasks | Two benchmarks · single-robot SLAM, 8 methods (22 sequences; the 3 full recordings only with the 4 IMU-based methods) · collaborative SLAM, 2 methods (ideal communication and replayed real links) |
| Scale | 67 sequences · 3.95 hours · 12.7km · 14 floors in 2 buildings plus outdoors · 28 elevator rides · about 568,000 camera images · about 142,000 LiDAR scans · about 1.76TB |
| Formats | ROS 2 bags (MCAP, readable without ROS) · ground-truth trajectories in TUM format · revisits as CSV · reference map as PCD · SHA256SUMS for integrity checks |
| License | Dataset CC BY 4.0 · third-party software inside the Docker images in the `benchmark/` folder keeps its own licenses |
| Models trained on it | None found · the paper and data card both describe it for evaluating SLAM and collaborative SLAM |

▲ NeuROAM specifications. | Sources: [arXiv:2612.40204](https://arxiv.org/abs/2612.40204) · [project page](https://neufieldrobotics.github.io/NeuROAM) · [Hugging Face data card](https://huggingface.co/datasets/NEUFR/NeuROAM)

The ground-truth trajectories were aligned to a separately built campus map. In a dedicated nighttime collection, the team first built a campus reference map with a 128-channel LiDAR, then registered each robot's LiDAR scans to it. Keyframes that did not line up were corrected by hand, and the paper reports median corrections of 1.0cm horizontally and 0.07 degrees in rotation. Inside elevators, where neither GPS nor LiDAR helps, height was estimated from the barometer. The researchers say the gap between the barometric estimate and the LiDAR-registered height after each ride was at most 5cm.

Each robot logged its radio links every 5 seconds, including signal strength, modulation scheme, packet loss, retransmission counts and mesh routing information. The team also ran 1-second throughput tests on a schedule tied to the shared clock. Across 366 completed tests, the median throughput was 5.4Mbit/s and the median round-trip latency 77ms. The Hugging Face repository also carries a separate folder documenting how faces were blurred.

## 3. 246 NeuROAM Revisits, Checked by Hand Against Camera and LiDAR

The longer SLAM runs, the more its position error builds up. If a robot recognizes that it has come back to a place it already passed, it can correct that error in one step. That link is called a loop closure. In collaborative SLAM, a link that recognizes a place another robot visited is what allows two maps to be merged into one. A correct link sharpens the map; a wrong one folds two unrelated places onto a single point.

NeuROAM ships ground truth for these links. According to the project page, the team flagged a revisit candidate wherever a stretch of a robot's trajectory came back within 5m of an earlier stretch. A person then confirmed each candidate by comparing the camera images and LiDAR scans from the two passes. What survived was 143 revisits within the same robot and 103 between different robots.

With these labels, you can count how many of the links an algorithm found are real revisits and how many real revisits it missed. A dataset that only provides ground-truth positions tells you the map went wrong, but finding the link that broke it takes another round of tracing. The wrong-floor link counts in Section 5 and the inter-robot revisit counts in Section 6 were tallied against these labels and the ground-truth trajectories.

## 4. Single-Robot SLAM, None of Four Methods Finishes the Full Recordings

The single-robot methods tested were the camera-based DROID-SLAM, MASt3R-SLAM, VGGT-SLAM 2.0 and ORB-SLAM3; Basalt and VINS-Fusion, which combine a camera with an IMU; and LIO-SAM and DLIOM, which use LiDAR and an IMU. Testing came in two stages. The methods first ran on 22 sequences cut per robot, and then separately on three uncut full recordings in which Spot, Scout and Hunter rode elevators between floors.

On the short sequences, several methods made it to the end. According to the paper, DROID-SLAM tracked all 22 sequences through, although its scale drifted in monocular mode. DLIOM stayed under 1m of position error on 19 of the 22, and VINS-Fusion completed 20. The authors sum up that the LiDAR-based methods were accurate and covered nearly every sequence, while the camera-based methods traded accuracy against completion.

Not all eight methods took part in the full-recording test. The team ran only the four IMU-based ones on the full recordings: Basalt, stereo-inertial ORB-SLAM3, VINS-Fusion and LIO-SAM. The paper's reason is that a method without an IMU has no information about the vertical motion of an elevator ride. DLIOM does use an IMU, but it was excluded because its loosely coupled implementation does not estimate elevator travel from inertial measurements. Completion was judged by coverage. The paper defines coverage as the share of the ground-truth path length for which a method produced position estimates, and treats any gap of more than 20 seconds between consecutive estimates as lost tracking.

The full recordings told a different story. The paper states that none of the evaluated methods completed all three full recordings. ORB-SLAM3 and Basalt did not complete any of the three. VINS-Fusion finished the Scout and Hunter recordings with position errors of 5.39m and 34.10m, but diverged on three of the four elevator rides in the Spot recording. LIO-SAM lost track at the first elevator ride in all three full recordings and diverged from there.

The paper also records where the methods broke down. On three dark, featureless basement sequences, MASt3R-SLAM and stereo ORB-SLAM3 lost track on every one. The authors conclude that camera-based SLAM is weakest when fast motion coincides with degraded visibility. The LiDAR-based methods struggled on the bridge connecting the two buildings, where long parallel walls pin down sideways motion but reveal almost nothing about how far the robot has moved along the bridge. MASt3R-SLAM produced no result on one of Go2-W's campus sequences because it ran out of GPU memory.

The authors are open about the measurement conditions as well. Basalt gives different results from run to run, so they ran it three times per sequence and report the median. ORB-SLAM3 has a known concurrency bug during map initialization, and affected runs were repeated. DROID-SLAM processed the Hunter recording in three pieces, which, the paper notes, makes it not directly comparable with results aligned in a single pass.

## 5. Collaborative SLAM Swarm-SLAM and DLIOM Multi Fold Look-Alike Floors Into One

The collaborative SLAM test used the public Swarm-SLAM and a baseline the team built by adding the PinNet place-recognition descriptor to DLIOM, called DLIOM multi. Both methods received each robot's true path as input. The setup removes position-estimation error so that only the revisit links are under test. Even so, both methods judged different floors to be the same place.

The cause lies in the buildings. According to the paper, the floor plans of EXP and ISEC repeat almost exactly from floor to floor. Corridor widths, door spacing and column positions look alike on the floors above and below, so camera images and LiDAR scans alone struggle to tell which floor the robot is on. Roboticists call this perceptual aliasing: different places looking like the same place to a sensor.

*▲ The EXP and ISEC buildings repeat nearly the same corridor width, door spacing and column layout on every floor. Even given true robot paths, Swarm-SLAM and DLIOM multi mistook different floors for the same place and built wrong links because of this repeated layout. | Pebblous original diagram (reinterpreting NeuROAM paper Fig. 7, 11)*

The wrong-floor link counts are below. All were measured under ideal communication, by checking the floor at each end of a link against the ground-truth trajectories.

On its LiDAR path, Swarm-SLAM connected different floors with 932 of the 1,692 links it found within single robots. The same method's visual place-recognition path linked the wrong floors less often, 430 of 3,643, and the paper does not explain the difference. DLIOM multi accepted far fewer links, 143 in total, but according to the paper 43 of them still connected different floors. That 143 matches the 143 same-robot revisit labels in Section 3 only by coincidence; the two are different quantities.

| Method and link type | Links found or accepted | Links across different floors | Share |
| --- | --- | --- | --- |
| Swarm-SLAM · same-robot LiDAR links | 1,692 | 932 | 55% |
| Swarm-SLAM · visual place-recognition links | 3,643 | 430 | 12% |
| DLIOM multi · same-robot links (accepted) | 143 | 43 | 30% |

▲ Shares calculated and rounded by Pebblous from the paper's counts. | Source: [arXiv:2612.40204](https://arxiv.org/abs/2612.40204), collaborative SLAM results (true robot paths, ideal communication)

The safeguard meant to filter out bad links did not stop them either. Swarm-SLAM runs GNC optimization, known for robustness to outliers, as a back end, yet according to the paper 914 of the 932 wrong-floor LiDAR links passed straight through it. The authors write that several floors collapsed into one on the resulting map. When the same kind of link keeps appearing on floor after floor, an optimizer has little reason to treat it as an outlier.

## 6. Replaying NeuROAM's Real Radio Links Cuts Inter-Robot Revisits by More Than Half

The team also ran a test that replays the recorded radio link states, so robots exchange data only at moments when they were actually connected. A direct link counted as connected if a frame had arrived in the last 5 seconds, and a multi-hop link if its route had been refreshed in the last 10 seconds.

Out of the 103 inter-robot revisits, Swarm-SLAM's LiDAR path found 30 under ideal communication and 13 with the real links replayed. DLIOM multi dropped from 58 to 20. For both methods, limiting communication cut the inter-robot revisits they found to less than half. Even with ideal communication, the two methods found only 30 and 58 of the 103.

The team map's position error went down, not up. On team maps built from inter-robot links only, Swarm-SLAM LiDAR's error fell from 4.9m to 0.89m, its visual path from 3.0m to 1.9m, and DLIOM multi from 4.2m to 3.9m. The authors do not credit better link checking for this. The paper puts it directly: "This protection comes from the limited radio range rather than from accurate loop-closure verification." Robots connect only when they are close to each other and rarely across floors, so fewer wrong cross-floor links got in to begin with.

The authors also state the limit of this replay. It reflects only whether a link existed at a given moment; latency and packet loss are not modeled.

## 7. NeuROAM Is a Test Bed for Mapping Methods, Not Policy Training

We found no case of NeuROAM being used to train a robot policy or model. In the paper, the word policy appears only for communication policies, the rules for which observations a robot sends to the others. The uses listed in Section 4.4 are communication-aware collaborative SLAM, viewpoint differences between robot platforms, and research on environments where localization degrades. The Hugging Face data card likewise centers on ground-truth trajectories, revisit labels, benchmark trajectories and Docker images for reproduction.

The authors also spell out the dataset's scope. NeuROAM was recorded on one campus in a single session and does not capture long-term change. The collaborative SLAM evaluation covered only two methods, both given true robot paths. The team says it has released the data, calibrations, ground truth, radio logs and sensor-box design so others can extend the work to other robots, sites and recording sessions.

Pebblous reads NeuROAM's results as a data problem. Buildings with look-alike floors and radios that drop out exist in almost every facility, and if those stretches are missing from training or test data, a mapping method's weak spots stay hidden until deployment. [PhAIL, the real-robot benchmark](/blog/phail-real-robot-benchmark/en/) covered earlier in this series, also found simulator rankings diverging from real-world results. Teams collecting data from robots that move between floors may want to count first how many look-alike-floor stretches and radio-dropout stretches their recordings contain, and whether the revisits in those stretches have human-verified ground truth.

<!-- stat-card -->
**Editor's Note** — Figures were checked on December 25, 2026 against the arXiv HTML version of the paper (v1), the project page and the Hugging Face data card. In the full single-robot results table (Table 3), only the entries cited here were cross-checked, and the per-method position errors are not reproduced in full. We did not download and open the data files, so per-sequence file sizes and the contents of the revisit CSV are unverified. The shares in the table were calculated by Pebblous from the paper's counts.

## References

### Academic Papers

- 1.Gupta, A., Dong, Z., Bhandare, A. et al. (2026). "[NeuROAM: A Dataset for Large-Scale, Heterogeneous, Multi-Robot SLAM with Real Communication Measurements](https://arxiv.org/abs/2612.40204)." arXiv:2612.40204, 2026-12-24.

### Official Documents and Data

- 2.Northeastern University. "[NeuROAM](https://neufieldrobotics.github.io/NeuROAM)." Project page.
- 3.NEUFR. "[NEUFR/NeuROAM](https://huggingface.co/datasets/NEUFR/NeuROAM)." Hugging Face dataset card (CC BY 4.0).
- 4.neufieldrobotics. "[neufieldrobotics/NeuROAM](https://github.com/neufieldrobotics/NeuROAM)." GitHub repository (drivers and documentation).

This article is a dataset entry (PA-1) in the [Physical AI series](/series/physical-ai/en/). The other articles in the series are collected on the series hub. Earlier dataset entries include [Unitree Releases 300 Hours of G1 Humanoid Teleoperation in UnifoLM-WBT-Dataset](/blog/unifolm-wbt-dataset-v3-unitree-g1/en/) and [EgoREACH Releases 433 Hours of Stereo Work Video for Robot Learning](/blog/egoreach-egocentric-workplace-stereo-dataset/en/).

---
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

## Executive Summary

> [!callout]
> A GPT-6.3 Astra robot took a real-world failure back into simulation and fixed it. In a demo that WooJin Park of Unity Industry posted on LinkedIn on December 21, sixteen GPT-6.3 Astra agents each planned how to pick up a plush cat and drop it into a bin inside MuJoCo simulations. Passing plans rose from 0 of 16 to 15, then 16, yet the real SO-101 arm could not grasp the toy on its first try.

> Park fed camera footage of the failure and the simulation state back to the model. The agents revised their plans, retested them in simulation, and one revised plan succeeded once on the real robot. What matters is less the success shot than the loop: a real-world failure brought back into the virtual scene, fixed there, and checked again in the real world. It is a demo self-reported by one builder. Repeated real-world success rates, time, cost, the simulation pass criteria, and code or data have not been published.

> Pebblous proposes reproducing this loop in PebbloSim by comparing a single agent, independent agents that do not share results, and collaborating agents that do, all on the same budget. The experiment has not been run.

A Santa bear and a plush cat sit on a table. The robot's job is to pick up the cat and put it in a bin without touching the bear.

Park shared the demo in an [original LinkedIn post](https://www.linkedin.com/posts/pnltoen_physicalai-robotics-digitaltwin-activity-7540746771673661440-YQ2w) with a 1 minute 27 second video on December 21, 2026. The same day, Seong-soo Kim [reshared it with a Korean summary](https://kr.linkedin.com/posts/seong-soo-kim-369a757_unity-physicalai-robotics-activity-7540765344391630848-MKpf). Park's affiliation follows Kim's description. The facts below were checked against the text of the original post. It is a self-reported demo by an individual builder, not a paper or an independent benchmark. We have not reproduced its video or images because we have not confirmed the rights to use them.

## 1. From the real world to simulation and back

The demo began with a head-worn (egocentric) camera capturing the bear from three angles. Park writes that the bear's 3D model was generated at runtime with GPT-6.3 Astra through the OpenAI API. Park registered the asset in Unity Asset Manager, loaded it into Unity, and used GPT-6.3 Astra with Unity's USD Toolkit to replicate the bear's real-world placement in the Unity scene. Reachy Mini, a small open-source robot, guided Park through the scan with a voice powered by OpenAI's GPT-Live-1.2. Using MediaPipe and Sentis for hand tracking, Park also demonstrated the task once by hand inside Unity.

How the 3D model was made deserves a closer look. OpenAI's model page lists text as GPT-6.3 Astra's only output and does not mention 3D generation. The original post does not say what format the shape was produced in or whether another generation tool was involved. It also does not say how the plush cat got into the virtual scene.

Next, sixteen GPT-6.3 Astra agents received the same task across 16 parallel MuJoCo simulations, with MuJoCo computing the physics and Unity rendering the scene. Each agent produced its own grasp plan, analyzed the outcome, and shared its findings with the others. Passing plans went from 0/16 on the initial attempt to 15/16 on the first retry and 16/16 on the second.

On the real SO-101 arm, the first attempt failed to grasp the cat. Park fed footage from Reachy Mini's camera and the simulation state back to GPT-6.3 Astra, and the same model that wrote the motion plans analyzed why the real attempt failed. The sixteen agents discussed grip, speed and coordinated XYZ movement, folded in the feedback from the real robot, and retested their revised plans in simulation. Park then ran one revised plan on the real SO-101. The robot picked up the cat and placed it in the bin without disturbing the bear. Park writes that the Unity digital twin mirrored the movement in real time.

Kim called this closed-loop Sim-to-Real: a failure found in the real world is carried back into the virtual environment, the plan is fixed there, and the fix is checked on the real task. In this demo, passing in simulation was not enough for the real robot to succeed.

*Figure 1. The reported simulation results (0/16, 15/16, 16/16) drawn separately from the real-robot results (first attempt failed, one success with a revised plan). Reconstructed by Pebblous from the original post to aid understanding.*

## 2. Were sixteen agents really smarter?

Park's stated goal was to see whether GPT-6.3 Astra, a general-purpose multimodal model, could replace a dedicated VLM (vision-language model) in a robotics pipeline and handle visual reasoning, motion planning and failure analysis. The demo shows that a general model can take scene footage and simulation state and use them to revise a motion plan. According to OpenAI's API changelog, GPT-6.3 Astra became available in the API on December 11, 2026. A video understanding tool, `video_read`, arrived the same day: the model chooses which parts of a recording to inspect, pulls frames, and can revisit a segment to sample more densely. The original post does not say how the failure footage was passed to the model. Whether a general model can replace a dedicated VLM or VLA (vision-language-action model) is too early to judge from one demo.

The 16 plans are candidates for the same virtual task. Whether they passed because the agents shared what they learned, or simply because more candidates were tried, needs a separate comparison. What counted as a pass in simulation was not disclosed. On the real robot, only one failed first attempt and one success after revision were reported. Repeated-trial success rates, time per loop, cost, and an objective analysis of the failure cause have not been published, and we found no code or data. Commenters on the original post asked where the biggest mismatch between twin and arm appeared (reconstruction, simulation or execution) and how long one loop took. As of December 26, no public answer is visible.

Making a 3D shape that looks right and reproducing real physical properties are different jobs. Three photos capture appearance. Friction, deformation and weight do not show up in a photo, so they must be measured or estimated, and the gap between what the camera sees and how the arm actually moves must also be closed before virtual results carry over to reality. The original post does not say how physical properties were set. From the public post alone, the cause of the failure cannot be pinned down.

## 3. The experiment we want to run in PebbloSim

Pebblous believes this process can be carried into a PebbloSim experiment. In a [robot data report](/report/robot-data-curation-closed-loop-gap/en/) Pebblous published earlier, offline evaluation on training data missed a difference in execution performance. The open-loop action prediction error was about 0.001 both before and after prescription data was mixed in, yet in closed-loop rollouts in simulation, the success rate fell from 73% to 43%. That was a simulation-based policy evaluation, a different experiment from the real-robot check in this demo.

The first step is to take one recorded failure apart. Line up the command sent to the robot, the simulation state at that moment, and the video frames the model actually received along with their timestamps, then find where things diverged. Next, with the same retry budget, compare giving the model only the simulation state against giving it the state plus verified video frames. This measures separately whether video actually helps failure analysis.

The task would start with a low-risk pick-and-place on a public robot arm, such as the SO-101, whose parts list and URDF models are published through LeRobot, and would be validated in simulation first. Before that, we would check whether PebbloSim's existing environments, assets and logging fit the task. Then we would compare three conditions:

- One agent plans and revises on its own
- Several agents try independently without sharing results
- Several agents share records of failures and successes as they revise

The three conditions get the same model, number of simulation runs and inference budget, and pass criteria are fixed before any run. Tests include object placements the agents have not seen, with multiple independent repeats. Each run stores video, plan, simulator state and the pass or fail verdict, and we compare success rate, retries, time, cost, human interventions and failure types. A real robot comes in only when the hardware and supervision are in place and the result can be verified separately, and then only approved plans run, under supervision, on a low-risk workbench.

*Figure 2. The flow from capture and scene building to planning, virtual verification, real-world testing, failure logging, and improvement of plans and data. A reconstruction to aid understanding, not a result run in PebbloSim.*

As these records accumulate, we learn which conditions caused failures, what data needs to be generated next, and which plans should never be reused. A robot's failure becomes the evidence for fixing the next round of data and agents.

What we want to reproduce in PebbloSim is this loop. The experiment above is a proposal and has not been run.

## References

- 1.WooJin P. (2026). OpenAI's GPT-6.3 Astra + Unity + Hugging Face's LeRobot. LinkedIn, December 21, 2026. [https://www.linkedin.com/posts/pnltoen_physicalai-robotics-digitaltwin-activity-7540746771673661440-YQ2w](https://www.linkedin.com/posts/pnltoen_physicalai-robotics-digitaltwin-activity-7540746771673661440-YQ2w)
- 2.Seong-soo Kim (2026). Reshare of WooJin Park's demo. LinkedIn, December 21, 2026. [https://kr.linkedin.com/posts/seong-soo-kim-369a757_unity-physicalai-robotics-activity-7540765344391630848-MKpf](https://kr.linkedin.com/posts/seong-soo-kim-369a757_unity-physicalai-robotics-activity-7540765344391630848-MKpf)
- 3.OpenAI. GPT-6.3 Astra model page. [https://developers.openai.com/api/docs/models/gpt-6.3-astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- 4.OpenAI. API Changelog, entries for December 11 and 18, 2026. [https://developers.openai.com/api/docs/changelog](https://developers.openai.com/api/docs/changelog)
- 5.OpenAI. Introducing GPT-6.3 Astra. [https://openai.com/index/introducing-gpt-6-3-astra/](https://openai.com/index/introducing-gpt-6-3-astra/)
- 6.Hugging Face. LeRobot SO-101 documentation. [https://huggingface.co/docs/lerobot/en/so101](https://huggingface.co/docs/lerobot/en/so101)
- 7.Hugging Face. lerobot/robot-urdfs dataset. [https://huggingface.co/datasets/lerobot/robot-urdfs](https://huggingface.co/datasets/lerobot/robot-urdfs)
- 8.Hugging Face. Reachy Mini documentation. [https://huggingface.co/docs/reachy_mini/index](https://huggingface.co/docs/reachy_mini/index)
- 9.MuJoCo. Unity Plug-in documentation. [https://mujoco.readthedocs.io/en/latest/unity.html](https://mujoco.readthedocs.io/en/latest/unity.html)
- 10.Unity (2026). Unity Industry product releases 2026. October 30, 2026. [https://unity.com/blog/unity-industry-product-releases-2026](https://unity.com/blog/unity-industry-product-releases-2026)
- 11.Pebblous (2026). Robot Data Curation & the Closed-Loop Gap. July 17, 2026. [https://blog.pebblous.ai/report/robot-data-curation-closed-loop-gap/en/](https://blog.pebblous.ai/report/robot-data-curation-closed-loop-gap/en/)

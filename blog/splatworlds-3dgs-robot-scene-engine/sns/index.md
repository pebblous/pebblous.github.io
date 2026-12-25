# SNS 홍보 글: 로봇 훈련장 SplatWorlds, 가상 환경 1,116개 발표

> 소스: blog/splatworlds-3dgs-robot-scene-engine/
> 생성일: 2026-12-26
> URL (KO): https://blog.pebblous.ai/blog/splatworlds-3dgs-robot-scene-engine/ko/
> URL (EN): https://blog.pebblous.ai/blog/splatworlds-3dgs-robot-scene-engine/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

화동사범대학 연구진이 3D 가우시안 스플래팅으로 로봇 학습용 가상 환경 1,116개를 만든 장면 엔진 SplatWorlds를 발표했다.

arXiv에 올라온 논문은 정지한 배경과 로봇이 물체를 다루는 동작을 따로 만든다. 시뮬레이터에서 성공한 동작을 한 번 저장해 두고 배경만 바꿔 다시 그린다. 실제 시연만으로 학습한 로봇 정책 π0.5의 실물 성공률은 72.2%였고, SplatWorlds 데이터를 섞자 91.1%로 올랐다.

이 결과는 과제마다 실제 시연 50건을 그대로 두고 합성 데이터를 더한 조건이다. 같은 양의 실제 시연을 더한 비교는 논문에 없다. 실제 데이터 없이 합성 데이터만으로 학습한 로봇은 병 건네기와 큐브 쌓기에서 한 번도 성공하지 못했다.

전문은 이 연구를 합성으로 채울 축과 실제 데이터로 남길 축을 실험 안에서 나눠 보여 준 사례로 짚었다. 배경은 합성으로 늘렸고 접촉 물리는 시뮬레이터의 것을 그대로 썼다.

▶ 전문: https://blog.pebblous.ai/blog/splatworlds-3dgs-robot-scene-engine/ko/
#SplatWorlds #가우시안스플래팅 #합성데이터 #로봇학습 #페블러스

---

## LinkedIn · Facebook (EN)

Researchers at East China Normal University have built 1,116 virtual environments for training robot arms with SplatWorlds, a scene engine based on 3D Gaussian splatting.

The paper, posted to arXiv with an AAAI 2027 acceptance note, separates the static background from the robot's interaction with objects. A motion that succeeds in the simulator is stored once, then re-rendered against new backgrounds without rerunning the physics. The robot policy π0.5, trained on real demonstrations alone, succeeded in 72.2% of real-robot trials. With SplatWorlds data mixed in, that rose to 91.1%.

The gain comes from adding synthetic data on top of 50 real demonstrations per task. The paper never tests adding the same amount of real data instead, so it cannot separate environment diversity from sheer data volume. Trained on synthetic data alone, the robot never succeeded at handing over a bottle or stacking cubes.

The full analysis reads the study as a split between what synthetic data can supply and what still has to come from the real world: the backgrounds were multiplied, while contact physics stayed exactly as the simulator produced it.

▶ Read: https://blog.pebblous.ai/blog/splatworlds-3dgs-robot-scene-engine/en/
#SplatWorlds #GaussianSplatting #SyntheticData #RobotLearning #Pebblous

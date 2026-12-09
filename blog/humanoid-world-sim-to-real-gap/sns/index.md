# SNS 홍보 글: 휴머노이드 시험장 Humanoid World, 실물 성공률 23%p 하락

> 소스: blog/humanoid-world-sim-to-real-gap/ko/index.html
> 생성일: 2026-12-10
> URL (KO): https://blog.pebblous.ai/blog/humanoid-world-sim-to-real-gap/ko/
> URL (EN): https://blog.pebblous.ai/blog/humanoid-world-sim-to-real-gap/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

휴머노이드 벤치마크 Humanoid World에서 학습한 정책이 Unitree G1 실물에서는 가상보다 평균 23.1%p 낮은 성공률을 냈다.

12월 7일 arXiv에 공개된 프리프린트(동료 심사 전)에 따르면, 난양공대 MARS 연구실 등 연구진은 실제 집·호텔·식당·사무실 50곳을 LiDAR 스캔과 3D 가우시안 스플래팅으로 복원해 가상 시험장을 만들었다. 가상에서만 학습한 정책 세 개를 기초 과제 세 개에 올려 과제당 50회씩 실물로 시험했다. 가상에서 순위가 낮던 정책이 실물에서 앞선 경우는 한 번도 없었다.

깎인 폭은 과제마다 달랐고, 하락은 걸으면서 물건을 나르는 과제에 몰렸다. 여러 단계를 잇는 페달 쓰레기통 과제는 가상 학습만으로도, 실물 시연 10개만으로도 세 정책 모두 실패했다. 가상에서 학습한 GR00T N1.7에 그 10개를 더해 미세 조정하자 성공률이 40%가 됐다.

전문은 가상 점수의 두 쓰임, 정책 순위 비교와 실물 성공률 예측을 따로 검증해야 한다고 짚었다. 다만 이 결과는 로봇 한 대와 과제 넷에서 나왔고, 장면과 평가 코드는 아직 공개 전이다.

▶ 전문: https://blog.pebblous.ai/blog/humanoid-world-sim-to-real-gap/ko/
#휴머노이드벤치마크 #피지컬AI #심투리얼 #로봇학습데이터 #페블러스

---

## LinkedIn · Facebook (EN)

Robot policies trained in Humanoid World, a new humanoid benchmark, scored 23.1 percentage points lower on average on a real Unitree G1 than they did in simulation.

According to a preprint posted to arXiv on December 7 and not yet peer reviewed, a team led by the MARS Lab at Nanyang Technological University rebuilt 50 real homes, hotels, restaurants and offices as virtual scenes using LiDAR scans and 3D Gaussian splatting. Three policies trained only in simulation were then run on the real robot, 50 trials per task on three basic tasks. The correlation between simulated and real success was 0.910, and no policy that ranked lower in simulation came out ahead on the real robot.

The losses concentrated in tasks that involve carrying things while walking. On a multi-step pedal bin task, all three policies failed both zero-shot and when trained on 10 real demonstrations alone. Fine-tuning the simulation-trained GR00T N1.7 on those same 10 demonstrations brought it to 40%.

The full analysis treats ranking policies and predicting real-world success as two separate uses of a simulated score, each needing its own validation. The evidence so far comes from one robot and four tasks, and the scenes and evaluation code are still marked as coming soon.

▶ Read: https://blog.pebblous.ai/blog/humanoid-world-sim-to-real-gap/en/
#HumanoidRobots #PhysicalAI #Sim2Real #RobotLearning #Pebblous

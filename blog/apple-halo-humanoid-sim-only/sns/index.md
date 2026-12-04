# SNS 홍보 글: 애플 휴머노이드 HALO, 가상 집 학습만으로 실제 방 91% 성공

> 소스: blog/apple-halo-humanoid-sim-only
> 생성일: 2026-11-30
> URL (KO): https://blog.pebblous.ai/blog/apple-halo-humanoid-sim-only/ko/
> URL (EN): https://blog.pebblous.ai/blog/apple-halo-humanoid-sim-only/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

애플 연구진의 휴머노이드 HALO가 가상 집에서 만든 자료로만 배우고, 처음 보는 실제 집에서 기술 시험의 91%를 성공했다.

11월 4일 arXiv에 공개된 프리프린트(동료 심사 전)에 따르면 연구진은 컴퓨터로 자동 생성한 가상 집에서 로봇 눈높이 영상, 지시문, 온몸 동작을 짝지은 자료를 합성해 Unitree G1을 가르쳤다. 실제 집 영상은 학습에 들어가지 않았다. 의자에 앉기, 반쯤 열린 문 옆걸음, 탁자 밑 웅크리기, 상자 밀기 등 여섯 기술을 실제 집 6곳에서 360회 시험했고, 평균은 가상 집 시험과 같게 나왔다. 기술 두세 개를 이어 붙인 과제는 70%로 떨어졌다. 실패는 앞 기술이 끝났을 때 다음 목표물이 카메라 밖에 있던 경우에 몰렸다.

논문은 원격 조종 자료가 한 시간에 적어도 사람의 한 시간을 쓴다고 적었다. HALO는 자료를 GPU 연산으로 늘렸고, 학습용 가상 집 수를 줄이자 성공률이 크게 떨어졌다. 전문은 합성 자료를 만드는 쪽의 과제를 양만큼이나 어떤 장면과 실패 상황을 넣을지 설계하는 일로 짚었다.

다만 이어 붙인 과제의 실물 시험은 집 한 곳에서 과제당 열 번씩이라, 과제끼리 성공률을 견주기에는 시행이 적다.

▶ 전문: https://blog.pebblous.ai/blog/apple-halo-humanoid-sim-only/ko/
#애플 #휴머노이드 #합성데이터 #피지컬AI #페블러스

---

## LinkedIn · Facebook (EN)

Apple researchers have trained a humanoid robot entirely on data generated in virtual homes, and it succeeded in 91% of trials in real homes it had never seen.

The system, HALO, is described in a preprint posted to arXiv on November 4 and not yet peer reviewed. The team synthesized training data for a Unitree G1 in procedurally generated homes, pairing robot's-eye video, an instruction and whole-body motion. No real-home footage went into training. Across six unseen homes and 360 trials, the robot walked to objects, sat on chairs, sidestepped through half-open doors, crouched under tables, crawled and pushed boxes, matching its average in held-out virtual homes. Tasks that chained two or three skills fell to 70%, with failures concentrated where the next target was out of the camera's view as the previous skill ended.

By the paper's account, teleoperation costs at least an hour of human time for every hour of data. HALO's data grows with GPU compute, and cutting the number of virtual training homes sharply lowered success. The full analysis reads this as a sign that deciding which scenes and failure situations go into synthetic data matters as much as volume.

The chained-task figure comes from a single real home at 10 trials per task, too few to rank the tasks against each other.

▶ Read: https://blog.pebblous.ai/blog/apple-halo-humanoid-sim-only/en/
#Apple #Humanoid #SyntheticData #PhysicalAI #Pebblous

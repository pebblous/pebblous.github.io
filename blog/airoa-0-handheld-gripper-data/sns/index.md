# SNS 홍보 글: AIRoA-0 공개, 로봇 없이 집게 시연만으로 배운 양팔 로봇

> 소스: blog/airoa-0-handheld-gripper-data/ko/index.html
> 생성일: 2026-12-01
> URL (KO): https://blog.pebblous.ai/blog/airoa-0-handheld-gripper-data/ko/
> URL (EN): https://blog.pebblous.ai/blog/airoa-0-handheld-gripper-data/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

일본 AIRoA 연구진이 로봇으로는 시연을 한 시간도 모으지 않고, 사람이 손에 든 집게로 찍은 시연 16,151시간만으로 양팔 조작 모델 A-0을 학습시켰다.

동료 심사 전인 arXiv 논문에 따르면 A-0은 학습 데이터를 찍지 않은 장소에서 Franka 양팔 로봇으로 과제 10개를 수행해 평균 성공률 78%를 냈다. 같은 시연으로 후학습한 다른 VLA 모델 4종 가운데 최고는 π0.5의 27%였다. 로봇이 빠진 단계는 데이터 수집이고, 평가에는 로봇이 쓰였다.

단서는 저자들의 자료 안에 있다. 비교 모델은 과제마다 가장 좋은 설정을 골랐고 A-0은 한 가지 학습법을 모든 과제에 썼다. 초록은 데이터셋도 공개한다고 적었지만 12월 1일 현재 프로젝트 사이트에는 "Coming soon"으로 표시돼 있고 라이선스도 정해지지 않았다. 지금 받을 수 있는 것은 사전학습 가중치와 후학습 코드다.

시연을 가장 많이 모은 이어폰 케이스 과제는 성공률 30%로 가장 낮았다. 전문은 손잡이 집게 데이터를 모을 때 시간 수와 함께 남길 항목으로 센서 사이의 시간 동기와 과제별 분포를 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/airoa-0-handheld-gripper-data/ko/
#AIRoA #로봇학습데이터 #피지컬AI #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Researchers at Japan's AI Robot Association (AIRoA) have trained a two-arm robot model without collecting any robot data, using 16,151 hours of demonstrations recorded by people holding a gripper.

The team's paper, dated November 2 on arXiv and not yet peer reviewed, reports that the model, A-0, averaged 78% success across 10 tasks on a Franka bimanual robot, tested at a site separate from where the demonstrations were filmed. The best of four other VLA models fine-tuned on the same data, π0.5, reached 27%. The robot was dropped from data collection only; evaluation still ran on hardware.

Two caveats come from the authors' own materials. The baselines used their best per-task settings, while A-0 used one recipe for every task. And although the abstract says the dataset is released, the project site lists it as "Coming soon" with no license. What can be downloaded today is the pretrained weights and the fine-tuning code.

The task with the most demonstration hours, handling an earbud case, had the lowest success rate. The full article says teams recording field work with handheld grippers should log how the sensors were synchronized, which the paper does not describe, and how the data is spread across tasks.

▶ Read: https://blog.pebblous.ai/blog/airoa-0-handheld-gripper-data/en/
#AIRoA #RobotLearning #PhysicalAI #DataQuality #Pebblous

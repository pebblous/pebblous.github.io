# SNS 홍보 글: CARLA·SUMO 합성 주행 데이터, 실제와 100% 구분

> 소스: blog/carla-sumo-synthetic-driving-data
> 생성일: 2026-12-19
> URL (KO): https://blog.pebblous.ai/blog/carla-sumo-synthetic-driving-data/ko/
> URL (EN): https://blog.pebblous.ai/blog/carla-sumo-synthetic-driving-data/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

주행 시뮬레이터 CARLA·SUMO로 만든 차량 관성 센서 데이터를 판별기가 실제 주행 기록과 한 구간도 틀리지 않고 가려냈다.

브라질 Unicamp·UFERSA 연구진이 12월 11일 arXiv에 올린 논문이다. 저자들은 두 시뮬레이터로 정상·공격 운전 기록 네 세트를 만들어 스마트폰으로 모은 실제 데이터셋 UAH-DriveSet과 견줬다. 랜덤포레스트 판별기의 F1은 네 세트 모두 1.00이었다. 실제 데이터만으로 학습한 운전 상태 분류기는 F1 0.79였는데, 합성 데이터를 섞자 CARLA 쪽은 0.66으로 내려갔고 SUMO 쪽도 기준을 넘지 못했다. 섞는 비율을 올려도, 언어 모델 Gemma 2로 주행 파라미터를 만들어도 점수는 거의 그대로였다.

시뮬레이터 데이터는 분량을 늘리기 쉬워 실제 데이터가 모자란 팀일수록 먼저 손이 간다. 다만 이 논문에는 실제 데이터를 같은 양 더한 대조 실험이 없다. 전문은 시뮬레이터 센서에 잡음과 거치 위치의 영향이 빠져 있어, 판별 결과가 운전 행동의 차이인지 센서 특성의 차이인지부터 가려야 한다고 짚었다.

센서 데이터를 시뮬레이터로 만드는 팀이라면 학습에 넣기 전에 같은 판별기 시험을 한 번 돌려 볼 만하다.

▶ 전문: https://blog.pebblous.ai/blog/carla-sumo-synthetic-driving-data/ko/
#합성데이터 #CARLA #SUMO #자율주행 #페블러스

---

## LinkedIn · Facebook (EN)

A simple discriminator told synthetic driving-sensor data from the CARLA and SUMO simulators apart from real recordings without missing a single window.

Researchers at Brazil's Unicamp and UFERSA posted the study to arXiv on December 11. They generated four sets of normal and aggressive inertial driving traces with the two simulators and compared them with UAH-DriveSet, a real dataset recorded on smartphones. A random forest trained to separate real from synthetic scored an F1 of 1.00 on every set.

The synthetic data did not help downstream either. A driving-state classifier trained only on real data reached an F1 of 0.79. Adding CARLA data pulled it down to 0.66, and SUMO data also left it below the baseline. Raising the synthetic share, or letting the language model Gemma 2 pick the driving parameters, barely moved the scores.

Simulator output is cheap to scale, so data-poor teams reach for it first. The paper, however, has no control run that adds the same amount of extra real data. The full article also notes that the simulated sensors carried no noise or mounting effects, so the clean separation may reflect sensor characteristics as much as driving behavior.

Any team generating sensor data in simulation can run the same discriminator test before that data goes into training.

▶ Read: https://blog.pebblous.ai/blog/carla-sumo-synthetic-driving-data/en/
#SyntheticData #CARLA #SUMO #AutonomousDriving #Pebblous

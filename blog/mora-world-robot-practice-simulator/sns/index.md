# SNS 홍보 글: 로봇 연습장 MoRA-World, 시연 한 번으로 성공률 세 배

> 소스: blog/mora-world-robot-practice-simulator/ko/index.html
> 생성일: 2026-12-31
> URL (KO): https://blog.pebblous.ai/blog/mora-world-robot-practice-simulator/ko/
> URL (EN): https://blog.pebblous.ai/blog/mora-world-robot-practice-simulator/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

신경 시뮬레이터 MoRA-World로 시연 한 번을 여러 배치로 늘려 학습한 로봇의 실물 평균 성공률이 18%에서 66%로 올랐다.

12월 24일 arXiv에 올라온 프리프린트는 영상 생성 모델이 로봇 동작에 따라 바뀌는 장면을 그리는 MoRA-World를 내놓았다. 함께 공개한 OMP 방식에서는 코딩 에이전트가 사람의 시연 한 번을 과제 프로그램으로 바꾸고, 물체 위치를 바꾼 배치마다 동작을 다시 짠다. 물리 엔진 검사를 두 번 통과한 동작만 실제 카메라 화면처럼 그려 학습 데이터로 쓴다. 가상 환경의 성공률은 실물 성공률과 피어슨 상관 0.980으로 맞았다.

다만 그 상관은 개별 시도가 아니라 조건 열 개의 성공률로 계산했고, 조건마다 실물 시도는 열 번 안팎이다. 출발점도 과제마다 다르다. 이동형 두 과제는 그 과제 데이터를 한 번도 보지 않은 정책과 견준 결과다.

실제 시연을 OMP 동작으로 같은 수만큼 바꾼 비교는 논문에 있지만, 실제 시연을 같은 양 더 모은 조건과의 비교는 없다.

▶ 전문: https://blog.pebblous.ai/blog/mora-world-robot-practice-simulator/ko/
#MoRAWorld #합성데이터 #로봇학습 #월드모델 #페블러스

---

## LinkedIn · Facebook (EN)

Robots trained on data multiplied from a single demonstration in MoRA-World, a neural robot simulator, raised their average real-world success rate from 18% to 66%.

The preprint, posted to arXiv on December 24, describes a simulator in which a video-generation model draws how a scene changes as the robot acts. In the accompanying OMP pipeline, a coding agent turns one human demonstration into a task program and replans the motion for each new layout of the objects. Only motions that pass a physics-engine check twice are rendered as camera footage and used for training. Success rates inside the simulator tracked real ones with a Pearson correlation of 0.980.

That correlation comes from ten conditions rather than individual trials, with roughly ten real attempts behind each one. The baselines also differ by task: on the two mobile tasks, the comparison is against a policy that had never seen data from that task.

The paper does swap real demonstrations for OMP motions one for one, and the synthetic set reached more layouts. What it does not include is a condition that simply collects the same amount of additional real data.

▶ Read: https://blog.pebblous.ai/blog/mora-world-robot-practice-simulator/en/
#MoRAWorld #SyntheticData #RobotLearning #WorldModels #Pebblous

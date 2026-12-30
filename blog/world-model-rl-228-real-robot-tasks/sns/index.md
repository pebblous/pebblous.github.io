# SNS 홍보 글: 월드 모델 강화학습, 처음 보는 로봇 작업 성공률 70%로 상승

> 소스: blog/world-model-rl-228-real-robot-tasks/ko/index.html
> 생성일: 2026-12-31
> URL (KO): https://blog.pebblous.ai/blog/world-model-rl-228-real-robot-tasks/ko/
> URL (EN): https://blog.pebblous.ai/blog/world-model-rl-228-real-robot-tasks/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

월드 모델 안에서만 강화학습한 로봇 정책이 학습에 쓰지 않은 실물 작업 228개에서 성공률을 41.58%에서 70.70%로 끌어올렸다.

12월 21일 arXiv에 올라온 바이트댄스 시드 연구진의 논문은 사람 1인칭 영상, UMI 기록, 로봇 궤적으로 월드 모델을 만들고 그 안에서 VLA 정책을 PPO로 학습시켰다. 가상 시도의 성패는 VLM이 판정해 보상을 매겼고, 강화학습 단계에는 실물 궤적을 새로 모으지 않았다. 최종 시험은 작업마다 다섯 번씩 시도해 사람이 채점했다. 연습 과제를 16개에서 1,024개로 늘리는 동안 성공률은 단계마다 올랐다.

실물 데이터를 덜 쓰는 대신 월드 모델을 만든 데이터의 폭과 VLM 채점의 정확도가 성능을 정하는 구조다. 월드 모델은 끼우기·펴기 작업에서 손목 충돌이나 덜 펴진 물체를 잘못 그렸다. VLM 판정이 사람 판정과 얼마나 맞았는지, 로봇 기종과 채점자 수는 공개 자료에서 확인되지 않는다.

다만 과제를 늘리면 월드 모델 속 연습량도 함께 늘어서, 저자들은 성공률 상승이 과제 다양성 덕인지 연습량 덕인지 가르지 못했다고 적었다.

▶ 전문: https://blog.pebblous.ai/blog/world-model-rl-228-real-robot-tasks/ko/
#월드모델 #강화학습 #피지컬AI #로봇학습 #페블러스

---

## LinkedIn · Facebook (EN)

A robot policy trained with reinforcement learning entirely inside a world model raised its success on 228 unseen real-robot tasks from 41.58% to 70.70%.

The paper by ByteDance Seed researchers, posted to arXiv on December 21, built the world model from first-person human video, UMI handheld recordings and robot trajectories, then trained a vision-language-action policy with PPO inside it. A separate vision-language model (VLM) judged each imagined attempt and issued the reward, and no new real-robot trajectories were collected for the RL stage. People scored the final test, five real attempts per task. Success climbed at every step as the practice set grew from 16 to 1,024 tasks.

With the real robot out of the training loop, performance rests on two inputs: the breadth of the data behind the world model and the accuracy of the VLM judge. The world model got insertion and straightening tasks wrong, missing wrist collisions and showing half-straightened objects as upright. The paper gives no figure for how often the judge agreed with human scorers, and it names neither the robot nor the number of scorers.

The authors flag one confound themselves: adding tasks also added practice volume, so the curve cannot separate the value of task variety from the value of more practice.

▶ Read: https://blog.pebblous.ai/blog/world-model-rl-228-real-robot-tasks/en/
#WorldModels #ReinforcementLearning #PhysicalAI #RobotLearning #Pebblous

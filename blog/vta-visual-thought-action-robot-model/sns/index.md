# SNS 홍보 글: 로봇 모델 VTA, 영상 모델의 계획으로 낯선 작업 81% 성공

> 소스: blog/vta-visual-thought-action-robot-model/ko/index.html
> 생성일: 2026-12-27
> URL (KO): https://blog.pebblous.ai/blog/vta-visual-thought-action-robot-model/ko/
> URL (EN): https://blog.pebblous.ai/blog/vta-visual-thought-action-robot-model/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

바이트댄스 시드 연구진의 로봇 모델 VTA가 처음 보는 실물 작업 5종을 작업별 미세조정 없이 평균 81% 성공했다.

12월 11일 arXiv에 공개된 논문(동료 심사 전)에 따르면 VTA는 사전학습 영상 모델이 작업 단계마다 그린 짧은 계획 영상을 쓴다. 역동역학 모델이 이 영상을 동작 기억으로 압축하고, VLA 모델이 그 기억을 읽어 로봇 팔의 움직임을 초당 15회 고친다. 목표 로봇에 맞추는 데 쓴 실물 시연은 약 20시간이다. 범용 모델 GPT-6 Astra가 로봇을 직접 조종했을 때는 84%를 냈지만 작업 하나에 약 15분이 걸렸다. VTA는 약 25초로 약 36배 빨랐다.

로봇 데이터를 얼마나 모아야 하느냐는 질문에, 대형 영상 모델 위에 얹는 적응 데이터 20시간이라는 실측 사례가 하나 나온 셈이다.

다만 Astra의 성공률은 작업당 5회 시도에서 나온 값이고, 저자들은 붓기 과제를 강화학습 뒤에도 한 번도 성공하지 못했다고 밝혔다.

▶ 전문: https://blog.pebblous.ai/blog/vta-visual-thought-action-robot-model/ko/
#VTA #로봇모델 #피지컬AI #로봇데이터 #페블러스

---

## LinkedIn · Facebook (EN)

ByteDance Seed researchers say their robot model VTA completed five real-world tasks it had never seen at an average success rate of 81%, with no per-task fine-tuning.

The preprint, first posted to arXiv on December 11 and revised on December 17, has a pretrained video generation model sketch a short plan clip for each step of a task. An inverse dynamics model compresses the clip into a compact memory, and a vision-language-action model reads it to correct the arm fifteen times a second. Adapting to the target robot took about 20 hours of real demonstrations.

GPT-6 Astra, a general-purpose model steering the robot directly, scored 84% but spent about 15 minutes per task. VTA took about 25 seconds, roughly 36 times faster.

For teams budgeting robot data collection, the paper offers one measured answer to how much target-robot data is needed when a model borrows general knowledge from a large video model.

The comparison comes with caveats. Astra's figure rests on five trials per task against twenty for VTA, and the authors report that VTA never completed a pouring task, even after reinforcement learning.

▶ Read: https://blog.pebblous.ai/blog/vta-visual-thought-action-robot-model/en/
#VTA #RobotLearning #PhysicalAI #RobotData #Pebblous

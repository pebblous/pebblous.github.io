# SNS 홍보 글: AgiBot 로봇 EgoCraft, 사람 영상 10만 시간 학습

> 소스: blog/egocraft-agibot-human-video-robot-model/ko/index.html
> 생성일: 2026-12-30
> URL (KO): https://blog.pebblous.ai/blog/egocraft-agibot-human-video-robot-model/ko/
> URL (EN): https://blog.pebblous.ai/blog/egocraft-agibot-human-video-robot-model/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

즈위안로봇(AgiBot) 연구진이 사람 시점 영상 10만 시간 이상으로 학습한 로봇 모델 EgoCraft를 공개했다.

12월 17일 arXiv에 올라온 프리프린트(동료 심사 전)와 함께 가중치와 코드가 나왔다. 연구진은 사람 영상을 손 동작 추정 오차에 따라 다섯 등급으로 나눴다. 오차가 작은 영상만 동작 라벨로 쓰고, 나머지는 잠시 뒤 화면을 맞히는 학습에만 돌렸다. 실물 로봇 과제 4개에서 이렇게 골라 쓴 모델의 평균 성공률은 50%였다. 등급을 가리지 않고 모든 동작 기록을 쓴 모델은 22%에 그쳤다.

사람 영상을 대량으로 모으는 팀에게는 영상 시간보다 라벨마다 붙은 오차 기록이 더 쓸모 있는 자산이 될 수 있다.

다만 초록이 앞세운 두 점수는 가상 주방 시뮬레이터에서 나왔고, 실물 시험은 즈위안로봇의 휴머노이드 G02 한 기종에서만 했다.

▶ 전문: https://blog.pebblous.ai/blog/egocraft-agibot-human-video-robot-model/ko/
#EgoCraft #AgiBot #피지컬AI #로봇학습데이터 #페블러스

---

## LinkedIn · Facebook (EN)

AgiBot researchers have released EgoCraft, a robot model trained on more than 100,000 hours of first-person human video, along with its weights and code.

The preprint, posted to arXiv on December 17 and not yet peer reviewed, tackles a familiar gap: wearable-camera footage of people at work is plentiful, but the hand motions inferred from it are often wrong. The team graded its video by how accurately those motions transferred to a robot. Only low-error clips were used to teach actions; the rest were kept for predicting the next few frames, a target that needs no labels. On four real-robot tasks, the filtered model averaged a 50% success rate, against 22% for a model trained on every motion record.

For teams collecting human video at scale, an error measurement attached to each label may be worth more than the raw hours.

The two headline scores in the abstract, though, come from a simulated kitchen, and every real-robot test ran on a single AgiBot humanoid, the G02.

▶ Read: https://blog.pebblous.ai/blog/egocraft-agibot-human-video-robot-model/en/
#EgoCraft #AgiBot #PhysicalAI #RobotLearning #Pebblous

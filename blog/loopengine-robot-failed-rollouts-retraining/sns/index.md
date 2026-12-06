# SNS 홍보 글: 로봇 재훈련 LoopEngine, 실패한 시도까지 학습에 활용

> 소스: blog/loopengine-robot-failed-rollouts-retraining/ko/index.html
> 생성일: 2026-12-06
> URL (KO): https://blog.pebblous.ai/blog/loopengine-robot-failed-rollouts-retraining/ko/
> URL (EN): https://blog.pebblous.ai/blog/loopengine-robot-failed-rollouts-retraining/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

칭화대·난양공대 연구진의 LoopEngine이 로봇의 성공·실패 기록만으로 양팔 로봇의 평균 과제 성공률을 70.0%에서 95.0%로 올렸다.

12월 3일 arXiv에 공개된 프리프린트(동료 심사 전)는 현장에 내보낸 로봇 정책을 그 로봇이 남긴 시도 기록으로 두 차례 다시 학습시켰다. 성공한 시도는 시연처럼 따라 배우고, 실패한 시도는 같은 과제의 다른 시도와 견줘 덜 나오게 고친다. 사람이 고쳐 준 동작도, 시도에 점수를 매기는 가치 모델도 쓰지 않는다. 재학습에 쓴 시도는 과제당 20~60회였다. 논문에 따르면 학습 때와 다른 자리에 물건을 놓은 시험에서도 성공률이 올랐고, 한 팔 로봇 Franka에서는 같은 횟수를 쓴 DAgger·Q-Planning보다 높았다.

성공이 한 번도 없던 과제는 그대로였다. Long-WAM 공유 정책의 인형 포개기는 재학습 전후 모두 0%였다. 전문은 이런 과제에 새 시연 같은 다른 데이터가 필요하다고 짚었다.

로봇을 현장에 둔 팀이 먼저 확인할 것은 실패한 시도의 기록이 성공·실패 판정, 그 시도를 낸 정책의 판본과 함께 남아 있는가다.

▶ 전문: https://blog.pebblous.ai/blog/loopengine-robot-failed-rollouts-retraining/ko/
#LoopEngine #피지컬AI #로봇학습 #현장데이터 #페블러스

---

## LinkedIn · Facebook (EN)

Researchers from Tsinghua University and Nanyang Technological University have retrained deployed robot policies on nothing more than whether each attempt succeeded or failed, lifting a two-armed robot's average task success from 70.0% to 95.0%.

The method, LoopEngine, was posted to arXiv on December 3 and has not yet been peer reviewed. Over two rounds, successful attempts are relearned as demonstrations, while failed ones are compared with other attempts at the same task and made less likely. It needs neither human corrections nor a value model to score attempts. Retraining used 20 to 60 attempts per task. According to the paper, success also improved when objects were placed differently from training, and on the single-arm Franka the method beat DAgger and Q-Planning given the same number of attempts.

Tasks with no successes stayed where they were. The Long-WAM shared policy scored 0% on doll-nesting before and after retraining, and the full analysis notes that such tasks need other data, such as fresh demonstrations.

For teams running robots on the floor, the first thing to check is whether failed attempts are being logged with a pass/fail label and the version of the policy that produced them.

▶ Read: https://blog.pebblous.ai/blog/loopengine-robot-failed-rollouts-retraining/en/
#LoopEngine #PhysicalAI #RobotLearning #Robotics #Pebblous

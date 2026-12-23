# SNS 홍보 글: SO-101 로봇 팔 자율 연습, 재시도 제한 효과는 미확인

> 소스: blog/so-101-reset-free-robot-practice
> 생성일: 2026-12-23
> URL (KO): https://blog.pebblous.ai/blog/so-101-reset-free-robot-practice/ko/
> URL (EN): https://blog.pebblous.ai/blog/so-101-reset-free-robot-practice/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

SO-101 로봇 팔이 사람 없이 혼자 연습한 실험에서, 재시도 횟수 제한은 실패에 쓴 시간을 줄이지 못했다.

독립 연구자 Vedant Telrandhe와 리머릭대 Sushil Sharma는 11월 15일 arXiv에 올린 논문에서 SO-101 한 대와 ACT 정책 둘이 서로의 결과를 되돌려 놓는 실험대를 만들었다. 시도마다 걸린 시간, 관절 이동량, 사람 개입을 기록하며 실물 로봇을 51분 돌렸다. 연속 2회 실패하면 사람을 부르는 조건은 실행 시간의 35.7%를 실패에 썼고, 큐브 위치만 보고 작업을 고르는 조건은 26.6%였다. 저자들은 이 차이가 통계적으로 유의하지 않다고 밝힌다. 사람이 쓴 시간도 대부분 재시도 규칙이 아닌, 팔이 닿지 않는 곳으로 밀려난 큐브에서 나왔다.

따로 진행한 시험에서는 시연 43개를 좁은 구역에 모아 학습한 정책이 그 구역에서 10번 모두 성공했다. 넓은 영역에 시연 51개를 흩은 이전 정책은 20번 중 8번이었다. 로봇 데이터 수집 비용을 시연 시간만으로 세면 이런 실패 기록과 시연 분포가 보이지 않는다.

다만 세션 다섯 개로 낸 값이라, 재시도 제한이 효과가 없다고 단정할 근거도 아직 아니다.

▶ 전문: https://blog.pebblous.ai/blog/so-101-reset-free-robot-practice/ko/
#SO101 #로봇학습 #LeRobot #피지컬AI #페블러스

---

## LinkedIn · Facebook (EN)

A low-cost SO-101 robot arm left to practice on its own spent no less time on failures when a retry cap was added.

In a paper posted to arXiv on November 15, independent researcher Vedant Telrandhe and Sushil Sharma of the University of Limerick paired one 3D-printed SO-101 with two ACT policies that undo each other's work. They logged time, joint travel and human involvement for every attempt across 51 minutes on the real robot. With a cap that calls a human after two consecutive failures, 35.7% of execution time went to failed attempts, compared with 26.6% under a rule that simply picks the task from where the cube sits. The authors say the gap is not statistically significant. Most of the human time came from cubes pushed beyond the arm's reach, not from the retry rule.

A separate test points to where demonstrations are gathered. A policy trained on 43 demos packed into a small zone succeeded in all 10 trials there, while an earlier policy trained on 51 demos spread widely managed 8 of 20. Counting robot data cost in demonstration hours alone hides exactly these failure logs and coverage gaps.

The evidence is thin, though: five sessions in total, and the 10-of-10 policy succeeded 28 times in 47 inside the autonomous practice loop.

▶ Read: https://blog.pebblous.ai/blog/so-101-reset-free-robot-practice/en/
#SO101 #RobotLearning #LeRobot #PhysicalAI #Pebblous

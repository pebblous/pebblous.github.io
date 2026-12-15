# SNS 홍보 글: 아마존 로봇 모델 FAR-1 공개, 로봇 500대에서 이미 가동

> 소스: blog/far-1-amazon-robotics-omni-model/ko/index.html
> 생성일: 2026-12-16
> URL (KO): https://blog.pebblous.ai/blog/far-1-amazon-robotics-omni-model/ko/
> URL (EN): https://blog.pebblous.ai/blog/far-1-amazon-robotics-omni-model/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

아마존의 로봇 연구 조직 FAR가 공개한 620억 파라미터 모델 FAR-1이 이미 실제 운영 중인 로봇 약 500대를 움직이고 있다.

아마존 FAR는 12월 4일 블로그에서 아마존 로보틱스와 함께 이 로봇들을 운영 중이며 내년에는 배치 규모를 열 배로 키우겠다고 밝혔다. 61쪽 기술 보고서에 따르면 FAR-1은 글, 사진, 깊이 지도, 분할 마스크, 로봇 동작을 모두 한 어휘의 이산 토큰으로 바꿔 다음 토큰을 예측한다.

저자들은 점수를 매기기 전에 시험지부터 고쳤다. 공개 벤치마크 6종에서 틀린 정답과 모호한 문항을 손봤고, 체화 추론 시험 ERQA에서는 정답 400개 가운데 28개를 바로잡았다. 이 정제판으로 다시 채점하자 FAR-1은 로봇 정책에 쓰이는 시각·언어 모델 여섯 개보다 여섯 시험 모두에서 높았다.

다만 논문에는 로봇 동작의 성공률을 잰 실험이 없고, 사전학습에 쓴 약 10조 토큰의 출처와 비율도 공개되지 않았다. 정제판은 깃허브에 있으니, 로봇 모델을 고르는 팀은 원판과 정제판 점수를 나란히 놓고 순위가 바뀌는지부터 볼 수 있다.

▶ 전문: https://blog.pebblous.ai/blog/far-1-amazon-robotics-omni-model/ko/
#FAR1 #아마존로보틱스 #피지컬AI #벤치마크 #페블러스

---

## LinkedIn · Facebook (EN)

Amazon's robotics research group FAR says its new 62-billion-parameter model, FAR-1, already powers about 500 robots in production.

In a December 4 blog post, the team said the robots run with Amazon Robotics and that it plans to scale the deployment tenfold next year. The 61-page technical report describes a model that turns text, images, depth maps, segmentation masks and robot actions into discrete tokens from a single vocabulary, then predicts the next one.

Before scoring the model, the authors fixed the tests. They reviewed six public benchmarks for wrong answer keys and ambiguous questions, correcting 28 of the 400 answer keys on the embodied-reasoning test ERQA alone. Re-graded on those cleaned versions, FAR-1 scored highest on all six against the vision-language models used inside current robot policies.

The report contains no experiment measuring whether robots complete tasks with FAR-1's actions, and the sources and mix of its roughly 10 trillion pretraining tokens are undisclosed. The cleaned benchmarks are on GitHub, so a team choosing a robot model can set original and cleaned scores side by side and check whether the ranking changes.

▶ Read: https://blog.pebblous.ai/blog/far-1-amazon-robotics-omni-model/en/
#FAR1 #AmazonRobotics #PhysicalAI #Benchmarks #Pebblous

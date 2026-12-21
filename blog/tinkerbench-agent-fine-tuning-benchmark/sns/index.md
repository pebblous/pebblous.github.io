# SNS 홍보 글: AI가 AI를 가르치는 시험 TinkerBench, 상위권은 데이터 준비에 집중

> 소스: blog/tinkerbench-agent-fine-tuning-benchmark/ko/index.html
> 생성일: 2026-12-22
> URL (KO): https://blog.pebblous.ai/blog/tinkerbench-agent-fine-tuning-benchmark/ko/
> URL (EN): https://blog.pebblous.ai/blog/tinkerbench-agent-fine-tuning-benchmark/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

씽킹머신즈가 12월 18일 공개한 에이전트 미세조정 시험 TinkerBench에서 GPT-6.3 Astra가 31.4점으로 1위에 올랐다.

에이전트는 과제마다 원시 데이터를 받아 오픈웨이트 베이스 모델을 고르고, 학습용 데이터와 자기 평가 세트를 만든 뒤 250달러 예산 안에서 미세조정한 모델을 낸다. 채점은 에이전트가 보지 못하는 숨은 평가 세트로 한다. 과제는 20개이고 그중 10개가 공개됐다. 앤트로픽의 Fable 5.2와 Opus 5.5가 2·3위였다. 씽킹머신즈는 점수가 높은 에이전트일수록 학습보다 데이터 구축과 평가에 시간을 더 쓰는 경향이 있었다고 밝혔다.

점수는 성능과 추론 비용을 함께 따진다. 과제 20개를 따로 채점하는 아티피셜 애널리시스는 오픈웨이트 에이전트가 낸 모델 가운데 학습 전보다 품질이 떨어진 모델의 88%가 비용이 싸다는 이유로 양의 점수를 받았다고 집계했다. 같은 모델에 두 기관이 매긴 점수는 최대 1.5점 달랐다.

미세조정을 에이전트에 맡기는 팀이라면 학습된 모델이 베이스보다 나빠졌는지를 비용 지표와 따로 확인해야 한다.

▶ 전문: https://blog.pebblous.ai/blog/tinkerbench-agent-fine-tuning-benchmark/ko/
#TinkerBench #씽킹머신즈 #AI에이전트 #미세조정 #페블러스

---

## LinkedIn · Facebook (EN)

Thinking Machines Lab's TinkerBench, released on December 18, asks AI agents to fine-tune a model starting from raw data. GPT-6.3 Astra topped its leaderboard with a score of 31.4.

For each task, the agent gets a use-case description and unprocessed data. It picks an open-weight base model, turns the data into a training set, writes its own evaluation set and trains through Tinker, the lab's fine-tuning service, on a budget of $250. The submitted model is graded on a hidden test set the agent never sees. There are twenty tasks, half of them public. Anthropic's Fable 5.2 and Opus 5.5 placed second and third. Thinking Machines says higher-scoring agents tended to spend more of their time building data and evaluating than training.

The score, Pareto lift, rewards lower inference cost as well as better performance. Artificial Analysis, which grades all twenty tasks independently, found that nearly nine in ten of the models from open-weight agents that ended up worse than their base model still earned a positive score because they were cheaper to run. The two scorers' results for the same model differ by up to one and a half points.

Teams handing fine-tuning to an agent should check whether the trained model actually beats its base on quality, separately from any cost-weighted score.

▶ Read: https://blog.pebblous.ai/blog/tinkerbench-agent-fine-tuning-benchmark/en/
#TinkerBench #ThinkingMachines #AIAgents #FineTuning #Pebblous

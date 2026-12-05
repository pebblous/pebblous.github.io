# SNS 홍보 글: 버클리 FrontierCS 2, 논문 코드 지운 AI 연구 시험

> 소스: blog/frontiercs-2-deleted-paper-code-benchmark/ko/index.html
> 생성일: 2026-12-06
> URL (KO): https://blog.pebblous.ai/blog/frontiercs-2-deleted-paper-code-benchmark/ko/
> URL (EN): https://blog.pebblous.ai/blog/frontiercs-2-deleted-paper-code-benchmark/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

UC 버클리 BAIR이 논문의 공개 코드에서 핵심 기여를 지운 뒤 AI 에이전트에게 저자보다 나은 코드를 짜게 하는 벤치마크 FrontierCS 2를 공개했다.

BAIR이 12월 2일 블로그로 소개한 논문(arXiv, 동료 심사 전)에 따르면 에이전트는 5시간 동안 저장소에서 패치를 내고, 마지막 패치 하나만 처음 보는 워크로드로 채점받는다. 모든 지표와 모든 비공개 워크로드에서 저자 코드를 앞서야 통과다. 1위 클로드 Opus 5.5의 통과율은 58%였고, 어느 에이전트도 넘지 못한 과제가 16개 나왔다. 모델별 통과 과제 수는 블로그와 논문 그림 2가 서로 다르다.

판정은 에이전트가 끝까지 보지 못하는 데이터에 달려 있다. 클로드 Opus 5.5는 KV Compaction 과제에서 사람 기준선보다 높은 점수를 냈지만, 처음 보는 기사 일부에서 정확도가 모자라 실패로 처리됐다. 연구진은 공개 과제가 다음 세대 모델의 학습 데이터에 섞일 것에 대비해 비공개 과제 100여 개를 따로 보관하고 있다.

전문은 연구 코드를 재현하는 것과 앞서는 것을 가른 것이 결국 평가 데이터의 범위였다고 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/frontiercs-2-deleted-paper-code-benchmark/ko/
#FrontierCS2 #AI에이전트 #벤치마크 #평가데이터 #페블러스

---

## LinkedIn · Facebook (EN)

UC Berkeley's BAIR lab has released FrontierCS 2, a benchmark that deletes the core contribution from papers' public code and asks AI agents to write something better than the authors did.

According to the accompanying arXiv preprint, which has yet to be peer reviewed, and a BAIR blog post on December 2, each agent gets five hours inside the repository to submit patches. Only its final patch is graded, on workloads it has never seen, and it passes only if it beats the authors' code on every metric and every held-out workload. Claude Opus 5.5 led with a 58% pass rate, and 16 tasks defeated every agent. The per-model pass counts in the blog post differ from those in the paper's Figure 2.

The verdict rests on data the agent never sees. On the KV Compaction task, Claude Opus 5.5 scored above the human baseline but fell short on accuracy for some unseen articles, so the run failed. Because public tasks can leak into the next generation's training data, the team is holding back more than 100 private tasks.

The full analysis finds that what separated reproducing research code from surpassing it was the reach of the evaluation data.

▶ Read: https://blog.pebblous.ai/blog/frontiercs-2-deleted-paper-code-benchmark/en/
#FrontierCS2 #AIAgents #Benchmarks #EvaluationData #Pebblous

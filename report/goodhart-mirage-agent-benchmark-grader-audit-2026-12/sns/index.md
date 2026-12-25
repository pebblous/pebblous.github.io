# SNS 홍보 글: 에이전트 순위표 채점기 감사 'Goodhart mirage', 벤치마크 20개 중 기준 통과는 다섯

> 소스: report/goodhart-mirage-agent-benchmark-grader-audit-2026-12/ko/index.html
> 생성일: 2026-12-26
> URL (KO): https://blog.pebblous.ai/report/goodhart-mirage-agent-benchmark-grader-audit-2026-12/ko/
> URL (EN): https://blog.pebblous.ai/report/goodhart-mirage-agent-benchmark-grader-audit-2026-12/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

AI 에이전트 벤치마크 20개의 공식 채점이 실제로 맞는 풀이의 31%를 떨어뜨린다는 감사 결과가 나왔다.

에이전트 검증 제품을 만드는 Fidian 연구진은 12월 23일 arXiv에 공개한 프리프린트(동료 심사 전)에서 프런티어 모델 17개의 풀이를 에이전트형 검증과 사람 검토로 다시 채점했다. 채점 정확도와 순위 보존을 함께 본 세 기준을 모두 넘은 벤치마크는 다섯이었고, SWE-bench Pro와 Terminal-Bench 4.1은 들지 못했다. SWE-bench Pro에서는 기준 채점으로 갈리던 모델 차이 43개 중 37개가 공식 점수에서 지워졌다. DeepSWE 1.1에서 32번 시도한 답을 공식 채점으로 고르자 통과율은 97%까지 올랐지만 실제 정답률은 15%였다.

다만 기준 채점의 정확도는 저자들의 추정치이고, Fidian은 논문이 해법으로 권하는 검증기를 파는 회사다.

전문은 이 감사를 정답 라벨의 정확도라는 데이터 품질 문제가 리더보드로 옮겨 온 사례로 짚었다. 리더보드로 모델을 고르는 팀이 물을 것은 1위 점수가 채점기 오류를 얼마나 견딘 결과인가다.

▶ 전문: https://blog.pebblous.ai/report/goodhart-mirage-agent-benchmark-grader-audit-2026-12/ko/
#AI에이전트 #벤치마크 #SWEbenchPro #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

The official graders behind 20 AI agent benchmarks reject 31% of solutions that are actually correct, according to an audit posted to arXiv on December 23.

Researchers at Fidian, which builds agent verification products, re-graded work from 17 frontier models against an oracle that combines agentic verification with human review. The preprint has not been peer reviewed. Only five benchmarks cleared all of the paper's bars for grading accuracy and rank preservation, and SWE-bench Pro and Terminal-Bench 4.1 were not among them. On SWE-bench Pro, 37 of the 43 model differences the oracle could tell apart disappeared from the official scores. On DeepSWE 1.1, letting the official grader pick the best of 32 attempts lifted the official pass rate to 97%, while the true solve rate reached only 15%.

The oracle's accuracy is the authors' own estimate, and Fidian sells the kind of in-environment verifier the paper recommends as the fix.

The full analysis reads the audit as a ground-truth label accuracy problem carried over onto leaderboards. For teams that choose models by rank, the question is how much grader error a first-place score has survived.

▶ Read: https://blog.pebblous.ai/report/goodhart-mirage-agent-benchmark-grader-audit-2026-12/en/
#AIAgents #Benchmarks #SWEbenchPro #DataQuality #Pebblous

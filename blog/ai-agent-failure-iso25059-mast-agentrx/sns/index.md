# SNS 홍보 글: AI 에이전트는 왜 실패할까? 품질 표준과 실패 진단 연구 셋

> 소스: blog/ai-agent-failure-iso25059-mast-agentrx/ko/index.html
> 생성일: 2026-12-25
> URL (KO): https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/ko/
> URL (EN): https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

UC 버클리 연구진이 다중 에이전트 시스템의 실행 기록 1,642건에서 실패 유형 14종을 찾아 세 범주로 정리했다.

arXiv에 공개된 이 분류(MAST)에서 가장 흔한 실패는 이미 끝낸 단계를 되풀이하는 것으로, 전체의 15.7%를 차지했다. 연구진은 실패의 상당수가 기반 모델의 한계보다 조직 설계와 에이전트 간 조율에서 온다고 결론 냈다. 마이크로소프트 연구진의 AgentRx는 실패한 실행 한 건에서 처음으로 회복하지 못한 단계 하나와 원인 하나를 짚고, 그 판단 근거를 감사 기록으로 남긴다. 이 논문은 EMNLP Findings 2026에 채택됐다.

2023년 6월 발간된 국제표준 ISO/IEC 25059는 사용자 통제 가능성·개입 가능성·투명성 같은 AI 시스템 품질의 공통 낱말을 정했지만, 에이전트를 직접 다루지는 않는다. 셋을 겹치면 품질을 정의하고, 실패를 분류하고, 실패한 실행 한 건을 진단하는 순서가 이어진다.

다만 AgentRx 연구진은 진단 결과를 보증처럼 믿으면 설명을 과신하게 된다고 스스로 경고한다.

▶ 전문: https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/ko/
#AI에이전트 #MAST #AgentRx #AI품질 #페블러스

---

## LinkedIn · Facebook (EN)

UC Berkeley researchers sorted 1,642 execution traces from seven multi-agent systems into 14 failure modes across three categories.

The taxonomy, called MAST and posted on arXiv, groups failures into system design issues, inter-agent misalignment and task verification. The most common single failure was step repetition, an agent redoing work it had already finished, at 15.7% of the total. The researchers conclude that failures come more from how a system is designed and how its agents coordinate than from the limits of the underlying model.

A Microsoft team works at the scale of a single run. Its AgentRx framework, accepted to EMNLP Findings 2026, finds the first step from which a failed run never recovered, assigns one root-cause category, and records its reasoning in an auditable validation log.

ISO/IEC 25059, the international quality model for AI systems published in June 2023, supplies the vocabulary: user controllability, intervenability, transparency, robustness. It does not address agents directly. Read together, the three define quality, classify failures and diagnose one run, in that order.

The AgentRx authors add a caution of their own: treating a diagnosis as a guarantee invites overconfidence in the explanation.

▶ Read: https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/en/
#AIAgents #MAST #AgentRx #AIQuality #Pebblous

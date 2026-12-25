# SNS 홍보 글: AI 에이전트는 왜 실패하는가? 관련 연구 동향과 표준

> 소스: blog/ai-agent-failure-iso25059-mast-agentrx/ko/index.html
> 생성일: 2026-12-25
> URL (KO): https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/ko/
> URL (EN): https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

AI 에이전트는 왜 실패하는가? 모델이 모자라서라기보다 일을 나누고, 넘기고, 확인하는 설계가 어긋나서다.

UC 버클리 연구진이 다중 에이전트 시스템의 실행 기록 1,642건을 분석하니, 가장 흔한 실패는 이미 끝낸 일을 또 하는 것이었다. 전체의 15.7%다. 연구진은 실패 유형 14종을 설계·조율·검증의 세 범주로 묶고(MAST), 실패가 모델의 한계보다 설계와 조율에서 더 많이 온다고 결론 냈다.

병원에 빗대면 쉽다. 국제표준 ISO/IEC 25059는 건강하다는 말이 무엇인지 정하는 기준이고, MAST는 흔한 병의 목록이다. 마이크로소프트 연구진의 AgentRx(EMNLP Findings 2026)는 실패한 실행 한 건을 진료 기록처럼 읽어 처음 회복할 수 없게 된 단계와 그 원인을 짚는 진단이다.

다만 25059는 에이전트를 직접 다루지 않는다. AgentRx 연구진도 진단을 보증처럼 믿으면 설명을 과신하게 된다고 스스로 경고한다.

진단이 처방보다 먼저다. 페블러스가 세 연구를 Agent Clinic의 진단 방법론 자리에 겹쳐 보는 까닭이다.

▶ 전문: https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/ko/
#AI에이전트 #MAST #AgentRx #AI품질 #페블러스

---

## LinkedIn · Facebook (EN)

Why do AI agents fail? Less because the model falls short than because the design for splitting up work, handing it off and checking it goes wrong.

UC Berkeley researchers analyzed 1,642 execution traces from multi-agent systems. The most common failure was an agent redoing work it had already finished, at 15.7% of the total. The team sorted 14 failure modes into three categories, design, coordination and verification (MAST), and concluded that failures come more from design and coordination than from the limits of the model.

A hospital makes it simple. ISO/IEC 25059, the international quality model for AI systems, defines what it means to be healthy. MAST is the list of common illnesses. Microsoft's AgentRx, accepted to EMNLP Findings 2026, is the diagnosis: it reads one failed run like a patient's chart and finds the first step from which it never recovered, and why.

Two cautions. ISO/IEC 25059 does not address agents directly. And the AgentRx authors warn that treating a diagnosis as a guarantee invites overconfidence in the explanation.

Diagnosis comes before prescription. That is why Pebblous lays these three works over the diagnostic method of its Agent Clinic.

▶ Read: https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/en/
#AIAgents #MAST #AgentRx #AIQuality #Pebblous

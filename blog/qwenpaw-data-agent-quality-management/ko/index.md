---
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

## Executive Summary

> [!callout]
> 알리바바 QwenPaw-Data 2.0은 기업 데이터 분석 에이전트의 품질을 관리하고 스스로 개선하게 하는 연구 사례다. 회사가 매출에서 취소 주문을 빼기로 했는데 분석 에이전트가 예전 계산법을 그대로 쓴다고 하자. 결과가 그럴듯해 보여서 오히려 잘못을 알아채기 어렵다. 이 문제는 모델을 더 큰 것으로 바꾼다고 반드시 풀리지 않는다. 회사의 업무 규칙을 알고, 그 규칙을 적용하고, 결과가 맞는지 검증하는 능력이 함께 있어야 한다.

> 알리바바 그룹과 홍콩과기대 광저우(HKUST(GZ)) 연구진은 에이전트의 성능을 모델 하나의 능력으로 보지 않는다. 에이전트가 참조하는 지식, 반복해서 쓰는 분석 절차, 실행 환경, 별도의 검토 과정을 함께 고친다. 같은 Qwen3.7-Max 모델로 잰 KramaBench 점수는 경험 재사용을 켜자 68.32점에서 76.82점으로 올랐다. 다만 이 수치가 보여 주는 것은 경험 재사용의 효과다. 논문이 그린 자기개선 고리 전체는 연구진 스스로 아직 개발 목표라고 적었다.

> 페블러스가 데이터 그린하우스에서 데이터를 진단하고 보강하고 다시 검증하듯, 에이전트도 같은 방식으로 품질을 관리할 수 있다. 이것이 에이전트 그린하우스가 지향하는 연구 방향이다. 데이터만 고친 경우, 에이전트만 고친 경우, 둘을 함께 고친 경우를 같은 조건에서 비교하는 시험은 아직 하지 않았다.

요약의 매출 정의 이야기는 문제를 설명하려고 만든 가상 상황이다. 에이전트는 데이터베이스에서 숫자를 찾아 합계를 내고 그래프를 그리는 일은 잘 해냈지만, 바뀐 정의는 따라가지 못했다. 논문의 사례(그림 4)도 비슷한 문제를 다룬다. 제품 매출을 분석하는 도중 어느 고객층과 지표를 계산에 넣을지 먼저 정해야 했고, 일부 원인은 주문 단위 근거가 없어 끝내 확정하지 못했다.

원문은 12월 13일 arXiv에 처음 올라온 기술 보고서 「QwenPaw-Data 2.0: An Agentic Data System for Reliable and Adaptive Enterprise Analytics」이고, 이 글은 12월 19일 개정판(v2)을 기준으로 했다. 저자는 27명이다. 코드는 GitHub에 Apache 2.0 라이선스로 공개돼 있고, 2.0.0판은 11월 30일에 나왔다.

## 1. 분석 에이전트는 무엇을 배워야 하나

QwenPaw-Data 2.0은 네 구성 요소가 한 과제 안에서 함께 일하고, 과제가 끝난 뒤에는 RSI(Recursive Self-Improvement)라는 개선 틀이 다음 과제를 준비하는 구조다(논문 그림 3).

DataBridge는 데이터베이스의 표와 열, 결합 관계, 회사가 쓰는 지표와 업무 규칙을 잇는 온톨로지 기반 의미 계층이다. Skill-Hub는 분석에 반복해서 쓰는 절차와 참고 자료, 스크립트를 보관한다. Host는 이들을 이용해 여러 단계의 일을 수행하고, 목표가 분명하지 않으면 사용자에게 묻고, 실행 경로를 기록한다. Self-Judge는 별도의 추론 문맥에서 요청이 충족됐는지, 결과에 근거가 있는지 검토한다. 논문은 이 검토가 공유 설정을 바꿀 권한은 없고, 기록된 증거를 따로 살펴보는 독립성이라고 설명한다.

RSI는 실행 중 드러난 문제를 다음 업무에도 쓸 수 있도록 수정 후보를 만들고, 시험과 승인을 거쳐 반영하는 방향으로 설계됐다. 논문 그림 9는 세 갈래를 그린다. 실패한 동작을 고치는 결함 수정, 성공한 분석을 재사용 자산으로 만드는 자산 진화, 현재 구조로 안 되는 일을 새 장치로 푸는 하네스 업그레이드다. 어느 갈래든 실행 기록, 수정안 관리, 평가 사례, 평가 실행, 판본 배포라는 다섯 기반 위에서 돈다. 승인된 변경만 원래 구성 요소로 돌아가고, 문제가 생기면 이전 판본으로 되돌릴 수 있다.

공개 코드에서도 이 흐름의 일부가 보인다. 스킬 수정안 API는 사용자가 수정안을 통째로 승인하거나 거절할 수도 있고, 일부 조각만 골라 승인할 수도 있게 돼 있다. 승인, 부분 승인, 거절 결과는 실행 기록에 남는다. 2.0.0판 변경 기록에도 "검토를 거친 사용자 정의 스킬 갱신"이 들어 있다.

*그림 1. QwenPaw-Data 2.0의 구성. 한 과제 안에서는 DataBridge·Skill-Hub·Host·Self-Judge가 함께 일하고, 과제가 끝나면 실행 기록이 RSI의 세 갈래로 넘어가 시험과 승인을 거친 변경만 돌아온다. 논문 그림 3과 그림 9를 바탕으로 페블러스가 다시 그렸다.*

## 2. 같은 모델에서 무엇이 점수를 올렸나

논문은 공개 벤치마크 다섯 개로 시스템을 평가했다. 이 가운데 같은 모델을 그대로 두고 경험 재사용을 켜기 전과 켠 뒤를 비교한 것은 셋이다. 벤치마크마다 점수 단위가 달라 한 줄로 합치지 않았다.

| 벤치마크 | 과제 | 모델 | 경험 재사용 전 | 경험 재사용 후 | 단위 |
| --- | --- | --- | --- | --- | --- |
| KramaBench | 104개 | Qwen3.7-Max | 68.32 | 76.82 | 점 |
| DAComp-DA(영어) | 100개 | Qwen3.7-Max | 62.38% | 63.16% | 백분율 |
| DataSpace | 공개 순위표 과제 | Qwen4-Max | 92.44% | 93.90% | 과제 정확도 |

KramaBench는 24개 출처, 파일 1,700개에서 필요한 자료를 찾아 정리하고 합치고 분석하는 과제 104개로 이뤄진다. 파일 하나를 잘못 고르면 뒤의 계산이 다 맞아도 결론이 틀린다. 여기서 8.50점이 올랐다. DAComp-DA는 분석 보고서와 시각화의 완성도를 평가 기준표로 채점하는데, 오름폭은 0.78퍼센트포인트였다. 다만 경험 재사용을 켜기 전에도 이미 비교 대상 가운데 가장 높았다.

76.82점은 KramaBench가 제시한 인간 전문가 기준점 76.75점보다 0.07점 높다. 공개 저장소의 소개 글은 이를 "인간 전문가를 넘었다"고 적었지만, 논문은 같은 결과를 두고 기준점에 가까워졌다는 뜻일 뿐 통계적으로 확인된 우위가 아니라고 썼다.

논문의 결론 절은 남은 일을 분명히 적었다. 어느 구성 요소가 얼마나 기여했는지, 의미 계층이 바뀌는 업무에 맞춰 유지되는지, 사용자별 맞춤이 지속되는지, RSI의 진단부터 검증과 배포까지 전 과정이 작동하는지는 통제된 비교와 독립적으로 검토한 평가 자산이 있어야 확인할 수 있다. 미래 연구로는 실제 분석 작업을 재현 가능한 평가 환경으로 바꾸는 일과, 과제가 이어질 때 개선 고리 전체가 어떻게 움직이는지 장기적으로 측정하는 일을 꼽았다. 자체 검토가 정답을 보장하지 않는다는 점도 연구진이 직접 밝혔다.

## 3. 데이터를 관리하듯 에이전트를 관리한다

페블러스가 데이터 그린하우스로 추구하는 데이터 품질 관리는 데이터가 특정 임무에 적합한지 진단하고, 필요하면 선별하거나 보강하고, 다시 검증하는 과정이다. 예를 들어 불량 검사용 학습데이터에 특정 조명이나 결함 유형이 부족하면 그 조건을 보강하고, 실제 탐지 성능이 어떻게 바뀌는지 확인해야 한다.

이 철학을 에이전트에 적용한 것이 에이전트 그린하우스(Agent Greenhouse)의 방향이다. 에이전트의 품질은 모델만의 성능이 아니라 특정 임무를 수행할 때 지식, 스킬, 모델, 통제가 얼마나 잘 작동하는가로 평가한다. 실행에 실패하면 원인을 진단하고, 필요한 구성 요소를 고치고, 별도 시험으로 개선 여부와 기존 능력의 유지 여부를 확인해야 한다. 승인된 판본만 배포하고 문제가 생기면 돌아갈 수 있는 절차도 중요하다.

QwenPaw-Data는 기업의 데이터를 분석하는 업무 에이전트다. 데이터 그린하우스에서 일하는 에이전트는 데이터의 품질 자체를 진단하고 개선한다. 둘의 임무가 다르다는 점이 오히려 중요하다. 에이전트 그린하우스의 대상을 데이터 품질관리 에이전트로 한정할 필요가 없기 때문이다. 제조와 연구개발 분야의 에이전트처럼 기업 데이터 분석 에이전트도 품질을 관리할 대상이 될 수 있다. QwenPaw-Data가 이미 스스로 개선하는 기능을 연구한다는 점에서 겹치는 영역도 있다. 이를 외부 품질관리 플랫폼과 이으면 어떤 가치를 더할 수 있을지는 실제 비교 시험으로 확인해야 한다.

*그림 2. 업무 에이전트의 품질 관리 고리와 두 그린하우스의 관계. 실행 증거로 지식·스킬·모델·통제를 진단해 고치고, 독립 시험과 승인을 거쳐 다시 투입한다. 페블러스가 그린 연구 방향이며, 구축하거나 효과를 확인한 결과가 아니다.*

## 4. 다음에 검증해 볼 질문

매출 정의가 바뀌거나 새로운 표가 추가됐을 때 데이터 분석 에이전트가 맞는 결과를 내는가? 누락되거나 중복된 데이터가 주어지면 문제를 알아채는가? 이전 실행에서 발견한 오류를 고쳤을 때 다른 업무가 나빠지지는 않는가?

같은 모델과 시험 과제, 같은 예산 아래에서 세 경우를 비교해 볼 수 있다. 데이터만 개선한 경우, 에이전트만 개선한 경우, 둘을 함께 개선한 경우다. 분석 정확도, 완수율, 복구율, 권한 준수, 비용과 시간을 따로 측정하고, 처음 보는 과제에서도 같은 결과가 나오는지 점검한다. 논문이 미래 연구로 꼽은 재현 가능한 평가 환경과 장기 측정도 같은 방향의 질문이다. 논문은 원래 업무 데이터를 그대로 보관하지 않고도 평가하려면 범위를 정한 스냅숏이나 합성데이터로 과제 환경을 다시 만들 수 있다고 적었다. 이때 합성데이터가 지켜야 할 것으로는 모집단 규칙, 결합 관계, 시간 제약, 통계적 특성을 들었다.

데이터 품질과 AI 성능의 관계는 페블러스가 정리한 [데이터 품질과 AI 성능의 관계: 259편의 연구 분석](/blog/data-to-performance-modeling-survey/ko/)에, 에이전트가 왜 실패하는지는 [AI 에이전트 실패 진단: ISO/IEC 25059·MAST·AgentRx 정리](/blog/ai-agent-failure-iso25059-mast-agentrx/ko/)에 있다. 데이터 품질관리 에이전트를 재는 방법은 [Muse Glimmer 1.5 성능: AADS-DQ-Bench 데이터 품질관리 결과](/blog/aads-dq-bench-muse-glimmer-1-5/ko/)에서 다뤘다.

QwenPaw-Data는 기업의 데이터 분석 업무에서 에이전트 품질을 진단하고 개선하는 연구가 구체화되고 있음을 보여 준다. 페블러스가 관심을 갖는 이유도 여기에 있다. 좋은 데이터를 만드는 과정과, 그 데이터를 다루는 에이전트의 품질을 높이는 과정은 서로 어떤 영향을 줄까? 그 관계를 측정하고 개선하는 것이 두 그린하우스의 지향점이다.

## 참고문헌

- 1.QwenPaw-Data Team (Alibaba Group, HKUST(GZ)) (2026). QwenPaw-Data 2.0: An Agentic Data System for Reliable and Adaptive Enterprise Analytics. arXiv:2612.20375v2, 2026년 12월 19일. [https://arxiv.org/abs/2612.20375](https://arxiv.org/abs/2612.20375)
- 2.QwenPaw-Data 2.0 기술 보고서 HTML판(v2). [https://arxiv.org/html/2612.20375v2](https://arxiv.org/html/2612.20375v2)
- 3.agentscope-ai. QwenPaw-Data GitHub 저장소(Apache 2.0). [https://github.com/agentscope-ai/QwenPaw-Data](https://github.com/agentscope-ai/QwenPaw-Data)
- 4.agentscope-ai. QwenPaw-Data CHANGELOG, 2.0.0판(2026년 11월 30일). [https://github.com/agentscope-ai/QwenPaw-Data/blob/main/CHANGELOG.md](https://github.com/agentscope-ai/QwenPaw-Data/blob/main/CHANGELOG.md)
- 5.agentscope-ai. 스킬 수정안 API(skill_proposals.py). [https://github.com/agentscope-ai/QwenPaw-Data/blob/main/packages/qwenpaw-data-host-core/src/qwenpaw_data/host/core/api/routers/skill_proposals.py](https://github.com/agentscope-ai/QwenPaw-Data/blob/main/packages/qwenpaw-data-host-core/src/qwenpaw_data/host/core/api/routers/skill_proposals.py)
- 6.agentscope-ai. 검토 에이전트 스킬(review-audit). [https://github.com/agentscope-ai/QwenPaw-Data/blob/main/packages/qwenpaw-data-host-core/src/qwenpaw_data/host/core/agent/review_agent/skill/review-audit/SKILL.md](https://github.com/agentscope-ai/QwenPaw-Data/blob/main/packages/qwenpaw-data-host-core/src/qwenpaw_data/host/core/agent/review_agent/skill/review-audit/SKILL.md)
- 7.페블러스 (2026). 데이터 품질과 AI 성능의 관계: 259편의 연구 분석. [https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/ko/](https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/ko/)
- 8.페블러스 (2026). AI 에이전트 실패 진단: ISO/IEC 25059·MAST·AgentRx 정리. [https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/ko/](https://blog.pebblous.ai/blog/ai-agent-failure-iso25059-mast-agentrx/ko/)
- 9.페블러스 (2026). Muse Glimmer 1.5 성능, AADS-DQ-Bench 데이터 품질관리 결과. [https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/ko/](https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/ko/)

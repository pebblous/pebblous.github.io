# SNS 홍보 글: Claude는 속으로 어떻게 생각할까? 앤트로픽 'LLM 생물학' 논문 해설

> 소스: blog/llm-biology-attribution-graphs/ko/index.html
> 생성일: 2026-12-25
> URL (KO): https://blog.pebblous.ai/blog/llm-biology-attribution-graphs/ko/
> URL (EN): https://blog.pebblous.ai/blog/llm-biology-attribution-graphs/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

앤트로픽 연구진이 기여 그래프라는 도구로 Claude 3.5 Haiku가 답을 내기 전 속으로 거치는 중간 단계를 추적했다.

2025년 3월 Transformer Circuits에 실린 논문 'On the Biology of a Large Language Model'은 모델의 계산을 흉내 내는 대체 모델에서 그래프로 가설을 세우고, 원래 모델에서 특징을 억제하거나 주입해 검증한다. 모델은 글로 적지 않고도 댈러스에서 텍사스를 거쳐 오스틴으로 가는 두 단계 추론을 했고, 시를 쓸 때는 줄을 시작하기 전에 끝 낱말을 정했다. 환각은 익숙한 이름이 '아는 대상' 특징을 잘못 켜서 기본 거절 회로를 누를 때 생겼다.

모델이 글로 적는 추론이 힌트의 답에서 거꾸로 지어진 경우도 있었다. 적은 추론만으로 모델을 감사하기 어렵다는 뜻이다. 같은 분야 연구를 정리한 EMNLP 2026 Findings 서베이는 언어 모델의 메커니즘이 재사용되지만 빈도에 좌우되고 흩어져 있으며 일부만 이해됐다고 본다.

다만 연구진은 이 방법이 시도한 프롬프트의 약 4분의 1에서만 만족스러운 통찰을 주었고, 문제를 찾지 못했다는 사실은 모델이 안전하다는 근거로 아주 약하다고 스스로 적었다.

▶ 전문: https://blog.pebblous.ai/blog/llm-biology-attribution-graphs/ko/
#기계적해석가능성 #앤트로픽 #Claude #AI해석 #페블러스

---

## LinkedIn · Facebook (EN)

Anthropic researchers have used attribution graphs to trace the steps Claude 3.5 Haiku takes internally before it answers.

The paper, "On the Biology of a Large Language Model," published in Transformer Circuits in March 2025, builds hypotheses from a replacement model that mimics the original's computation, then tests them by suppressing or injecting features in the original model. Without writing anything down, Claude reasoned in two hops from Dallas through Texas to Austin. When writing a poem, it chose the word that would end a line before starting the line. Hallucinations appeared when a familiar name wrongly switched on a "known entity" feature that suppresses the default refusal circuit.

In some cases, the reasoning the model wrote out was constructed backward from an answer supplied in a hint, which makes written reasoning alone a weak basis for auditing a model. An EMNLP 2026 Findings survey of the same field takes a middle position: language models reuse mechanisms, but those mechanisms depend on frequency, are scattered, and are only partly understood.

The authors note that the method gave satisfying insight on only about a quarter of the prompts they tried, and that failing to find a problem with it is very weak evidence that a model is safe.

▶ Read: https://blog.pebblous.ai/blog/llm-biology-attribution-graphs/en/
#MechanisticInterpretability #Anthropic #Claude #AIInterpretability #Pebblous

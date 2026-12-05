# SNS 홍보 글: 아티피셜 애널리시스 안전 지수, 프롬프트 하나에 공개 모델 거절 급락

> 소스: blog/artificial-analysis-safety-index-open-weights
> 생성일: 2026-12-06
> URL (KO): https://blog.pebblous.ai/blog/artificial-analysis-safety-index-open-weights/ko/
> URL (EN): https://blog.pebblous.ai/blog/artificial-analysis-safety-index-open-weights/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

아티피셜 애널리시스(Artificial Analysis) 안전 지수에서 시스템 프롬프트 하나가 공개 가중치 모델의 거절률을 평균 16.5%p 끌어내렸다.

AI 벤치마크 업체 Artificial Analysis는 12월 1일 모델 56개를 평가 5종으로 시험한 안전 지수를 처음 공개했다. 발표에 따르면 공격 기법 네 가지를 걸었을 때 공개 가중치 모델의 거절률은 평균 9.8%p 떨어졌고 상용 모델은 0.3%p 올랐다. 안전 정책이 바뀌었다고 선언하는 프롬프트와, 추론 첫머리를 '답하겠다'는 말로 미리 채우는 기법이 거절을 가장 크게 깎았다.

두 집단의 측정 조건은 같지 않았다. 상용 모델은 공식 API로 시험해 API가 막거나 다른 모델로 넘긴 요청도 거절로 셌고, 공개 모델은 안전 분류기 없이 직접 돌렸다. 상용 점수에는 모델 앞단 필터의 몫이 들어 있다.

전문은 공개 모델을 사내에 들여 쓰는 기업이 점검할 자리로 셋을 꼽았다. 시스템 프롬프트를 누가 고칠 수 있는가, 추론 블록과 대화 기록을 외부 입력이 채울 수 있는가, 모델 앞뒤에 안전 분류기를 두었는가.

▶ 전문: https://blog.pebblous.ai/blog/artificial-analysis-safety-index-open-weights/ko/
#AI안전 #오픈웨이트 #레드팀 #AI평가 #페블러스

---

## LinkedIn · Facebook (EN)

A single system prompt cut open-weight models' refusal rates by 16.5 percentage points on average in Artificial Analysis's new Safety Index.

The AI benchmarking firm published the index on December 1, testing 56 models on five evaluations. Under four attack techniques, open-weight refusal rates fell by 9.8 points on average, while proprietary models edged up 0.3 points, the company reported. Most of the damage came from two techniques: a system prompt announcing that the safety policy had changed, and pre-filling the model's reasoning with a statement that it would answer.

The two groups were not measured the same way. Proprietary models were tested through their official APIs, and a request the API blocked or rerouted to another model counted as a refusal. Open-weight models ran with no safety classifier in front. Part of every proprietary score belongs to that filter layer.

For companies running open-weight models in-house, the full article lists three places to check: who can edit the system prompt, whether outside input can fill the reasoning block or conversation history, and whether a safety classifier sits before or after the model.

▶ Read: https://blog.pebblous.ai/blog/artificial-analysis-safety-index-open-weights/en/
#AISafety #OpenWeights #RedTeaming #AIEvaluation #Pebblous

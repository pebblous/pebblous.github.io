# SNS 홍보 글: LLM 합성 코호트 심혈관 검증, 24개 모델 모두 실제와 큰 차이

> 소스: blog/llm-synthetic-cardiovascular-cohort/ko/index.html
> 생성일: 2026-12-22
> URL (KO): https://blog.pebblous.ai/blog/llm-synthetic-cardiovascular-cohort/ko/
> URL (EN): https://blog.pebblous.ai/blog/llm-synthetic-cardiovascular-cohort/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

대형 언어모델 24종에게 가상 심혈관 환자 집단을 만들게 했더니, 실제 인구 통계에 가까운 결과를 낸 모델은 하나도 없었다.

호주 UNSW 보건빅데이터연구센터 연구진은 12월 arXiv에 공개한 논문에서 심혈관질환 이력이 없는 30~74세 성인 기록을 모델마다 생성하게 하고, 호주 Lumos와 뉴질랜드·영국·미국 연구의 공개 집계 통계에 견줬다. 같은 프롬프트를 받은 모델들의 5년 심혈관 사건율은 본문 표에서 0.40%부터 65.80%까지 퍼졌다. 호주 기준은 3.95%다. 그 표에서 사건율이 가장 가까웠던 Qwen2.5-72B는 기록 전부를 사회경제 3분위에 넣었다.

인구 통계 목표치를 프롬프트에 넣자 구글 AI 모드의 사건율은 기준에 붙었다. 그런데 같은 코호트에서 나이가 많을수록 신장 기능이 떨어지는 관계는 거의 사라졌다. 저자들은 한 지표에서의 성공이 다른 지표에서의 성공을 보장하지 않는다고 결론지었다. 합성 의료 데이터를 검토하는 팀은 항목별 분포와 변수 사이 상관, 그 데이터로 돌릴 분석의 결과를 각각 확인해야 한다.

다만 이 연구는 실제 환자 기록을 쓰지 않고 발표된 집계치와만 비교했으며, 실제 자료를 같은 양 더한 비교도 하지 않았다.

▶ 전문: https://blog.pebblous.ai/blog/llm-synthetic-cardiovascular-cohort/ko/
#합성데이터 #합성의료데이터 #LLM #데이터검증 #페블러스

---

## LinkedIn · Facebook (EN)

None of 24 large language models asked to invent a cardiovascular patient cohort came close to the real population, a new study finds.

In a paper posted to arXiv in December, UNSW researchers had each model generate records of adults aged 30 to 74 with no history of cardiovascular disease. They checked the output against published statistics from Australia's Lumos study and from New Zealand, the UK and the US. Under an identical prompt, the ten models in the paper's main table produced five-year event rates from 0.40% to 65.80%, against an Australian baseline of 3.95%. Qwen2.5-72B came closest in that table, yet it put every record in the same socioeconomic quintile.

When population targets were written into the prompt, Google AI Mode's event rate landed on the baseline. In that cohort, the expected link between older age and weaker kidney function nearly vanished. The authors conclude that success on one metric does not guarantee success on another. For teams reviewing synthetic health data, distributions, correlations between variables and the results of the intended analysis each need a separate check.

The study used no patient-level records and compared only against published aggregates, and it includes no comparison that adds the same amount of real data.

▶ Read: https://blog.pebblous.ai/blog/llm-synthetic-cardiovascular-cohort/en/
#SyntheticData #HealthData #LLM #DataValidation #Pebblous

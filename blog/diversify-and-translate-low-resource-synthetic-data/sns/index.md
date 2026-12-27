# SNS 홍보 글: 합성데이터, 많이 만드는 것보다 잘 고르는 것이 중요하다

> 소스: blog/diversify-and-translate-low-resource-synthetic-data/ko/index.html
> 생성일: 2026-12-28 (12-28 개정: 이슈 #3937)
> URL (KO): https://blog.pebblous.ai/blog/diversify-and-translate-low-resource-synthetic-data/ko/
> URL (EN): https://blog.pebblous.ai/blog/diversify-and-translate-low-resource-synthetic-data/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

합성데이터는 많이 만드는 것보다 잘 고르는 것이 중요하다. 수칸야 푸르카야스타와 고란 글라바시가 12월 arXiv에 공개한 프리프린트(동료 심사 전) 「Diversify and Translate」의 실험 결과다.

저자들은 학습데이터가 부족한 언어에서 교사 LLM이 쓴 문장 3만 개 가운데 5천 개를 골라 작은 모델을 학습시켰다. 짧은 글을 스포츠·건강·정치 같은 일곱 주제로 나누는 시험에서, 가장 자료가 적은 언어 세 개의 점수는 무작위로 고르면 38.2, 서로 다른 문장을 고르게 고르면 54.1이었다. 같은 5천 개인데 고르는 방법만 바꿨다.

양을 늘리는 것도 답이 아니었다. 학습량을 1만 개로 늘리면 점수가 올랐지만, 2만 개로 늘리면 대부분 다시 떨어졌다.

한계도 분명하다. 음성 비서 명령의 슬롯 채우기에서는 정답 데이터 점수의 절반에도 못 미쳤고, 합성데이터에 실제 데이터를 섞거나 같은 양의 실제 데이터와 견준 비교는 없다.

▶ 전문: https://blog.pebblous.ai/blog/diversify-and-translate-low-resource-synthetic-data/ko/
#합성데이터 #데이터선별 #저자원언어 #다국어LLM #페블러스

---

## LinkedIn · Facebook (EN)

With synthetic data, selecting well matters more than generating more. That is the finding of "Diversify and Translate," a preprint Sukannya Purkayastha and Goran Glavaš posted to arXiv in December, not yet peer reviewed.

For languages with little training data, the authors had a teacher LLM write 30,000 sentences and trained a small model on 5,000 of them. On a test that sorts short texts into seven topics such as sports, health and politics, the three least-resourced languages scored 38.2 with a random pick and 54.1 with a pick chosen for diversity. Same 5,000 examples, different selection.

More was not the answer either. Growing the set to 10,000 helped, but at 20,000 scores mostly fell again.

The limits are clear. On slot filling for voice-assistant commands, synthetic data scored less than half as well as real data, and the paper never mixes synthetic with real data or compares against an equal amount of real data.

▶ Read: https://blog.pebblous.ai/blog/diversify-and-translate-low-resource-synthetic-data/en/
#SyntheticData #DataSelection #LowResourceLanguages #MultilingualNLP #Pebblous

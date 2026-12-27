# SNS 홍보 글: Diversify and Translate, 저자원 언어 합성데이터 선별 효과

> 소스: blog/diversify-and-translate-low-resource-synthetic-data/ko/index.html
> 생성일: 2026-12-28
> URL (KO): https://blog.pebblous.ai/blog/diversify-and-translate-low-resource-synthetic-data/ko/
> URL (EN): https://blog.pebblous.ai/blog/diversify-and-translate-low-resource-synthetic-data/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

대형 LLM이 만든 학습 데이터를 다양성 기준으로 골라 쓰자, 자원이 가장 적은 언어의 주제 분류 점수가 15.9%p 올랐다.

수칸야 푸르카야스타와 고란 글라바시가 12월 arXiv에 공개한 프리프린트(동료 심사 전) 「Diversify and Translate」는 이 방법을 17개 언어, 4개 과제로 시험했다. 교사 LLM이 쓴 문장을 의미가 비슷한 묶음으로 나눠 묶음마다 고르게 뽑고, 영어로 만든 예시를 기계번역해 보탰다. 위키백과 문서가 가장 적은 아홉 개 언어에서는 실제 정답 데이터로 학습한 모델의 점수에 근접했다. 반면 음성 비서 명령의 슬롯 채우기에서는 정답 데이터 점수의 절반에도 못 미쳤다.

생성한 양과 학습에 쓴 양을 모든 조건에서 같게 둔 실험이라, 점수 차이는 어떤 문장을 골랐느냐에서 나왔다. 실제 예시를 프롬프트에 넣어 생성하는 few-shot 방식은 처음 보는 분야의 시험 점수를 최대 17%p 깎았다.

다만 논문에는 합성데이터에 실제 데이터를 섞거나 같은 양의 실제 데이터를 더한 비교가 없다. 정답 데이터에 근접한 결과도 일곱 배 넘게 많은 합성데이터로 얻은 값이다.

▶ 전문: https://blog.pebblous.ai/blog/diversify-and-translate-low-resource-synthetic-data/ko/
#합성데이터 #저자원언어 #다국어LLM #데이터선별 #페블러스

---

## LinkedIn · Facebook (EN)

Choosing LLM-generated training data for diversity raised topic-classification scores by 15.9 points in the lowest-resource languages, according to a new preprint.

In "Diversify and Translate," posted to arXiv in December and not yet peer reviewed, Sukannya Purkayastha and Goran Glavaš test the method on 17 languages and four tasks. A large multilingual teacher model writes the sentences, a clustering step draws evenly from groups of similar ones, and machine-translated English examples are added. In the nine languages with the fewest Wikipedia articles, the result came close to a model trained on real labeled data. On slot filling for voice-assistant commands, it scored less than half as well as the real-data model.

The experiments hold both the amount generated and the amount used for training fixed, so the gains come from which sentences were picked. Few-shot generation, which shows the teacher real examples in the prompt, cut scores on an unseen domain by up to 17 points.

The caveat is that the paper never mixes synthetic with real data, or adds an equal amount of real data. Its closest match to the real-data model used more than seven times as much synthetic data.

▶ Read: https://blog.pebblous.ai/blog/diversify-and-translate-low-resource-synthetic-data/en/
#SyntheticData #LowResourceLanguages #MultilingualNLP #DataSelection #Pebblous

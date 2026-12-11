# SNS 홍보 글: 학습 데이터 고르는 GC-LLM, 같은 웹에서 13.5배 확보

> 소스: blog/gc-llm-generative-curation-pretraining-data/ko/index.html
> 생성일: 2026-12-12
> URL (KO): https://blog.pebblous.ai/blog/gc-llm-generative-curation-pretraining-data/ko/
> URL (EN): https://blog.pebblous.ai/blog/gc-llm-generative-curation-pretraining-data/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

스탠퍼드 연구진의 GC-LLM이 같은 웹 크롤에서 DCLM보다 13.5배 많은 학습 토큰을 남겼다.

12월 1일 arXiv에 공개된 프리프린트(동료 심사 전)에서 퍼시 리앙·최예진 등 저자들은 HTML 본문 추출과 문서 거르기를 LLM 하나에 맡겼다. 기준은 규칙과 품질 분류기 대신 자연어 명세 두 장이다. 필터 명세는 사람이 그 글을 끝까지 읽을지를 묻는다. 초록에 따르면 이 데이터로 학습한 모델의 bpb는 DCLM과 Nemotron-CC보다 최대 12.9% 낮았다. 저자들은 경량판 GC-Cascade로 Common Crawl 전체를 걸러 만든 데이터셋 Atlantic-CC도 공개했다.

학습 데이터를 거르는 팀에게는 '쓸 만한 데이터'의 기준을 사람이 읽고 고칠 수 있는 문장으로 적어 둔 사례다. 논문은 그 판정을 사람이 라벨을 단 페이지와 대조해 정확도를 쟀다. 다만 개선 폭은 초록과 본문, 결론이 서로 다른 범위를 적었고, 표준 벤치마크 정확도는 본문에 수치로 나오지 않는다.

전문은 가장 큰 모델의 최대 계산 예산에서 DCLM 데이터가 다섯 번 넘게 되풀이 학습된다는 점을 bpb 차이를 읽을 때의 단서로 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/gc-llm-generative-curation-pretraining-data/ko/
#GCLLM #사전학습데이터 #데이터큐레이션 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

A Stanford-led team's GC-LLM kept 13.5 times as many training tokens as DCLM from the same Common Crawl pool, according to a new preprint.

The paper, posted to arXiv on December 1 and not yet peer reviewed, hands both HTML extraction and document filtering to a single LLM. Instead of heuristic rules and quality classifiers, the model follows two short natural-language specs; the filter spec asks whether a person would read the page through. Models pretrained on the resulting data reached bpb up to 12.9% below DCLM and Nemotron-CC, the abstract says. Authors including Percy Liang and Yejin Choi also distilled the curator into a lightweight cascade and released Atlantic-CC, a dataset filtered from all of Common Crawl.

For teams that filter training data, the work puts the definition of usable data in plain sentences that people can read, edit and check against human labels. The paper reports its gains as three different ranges in the abstract, results and conclusion, and gives no standard benchmark accuracy figures in the body.

The full analysis flags one caveat: at the largest model's top compute budget, the smaller DCLM set is repeated more than five times in training, so part of the bpb gap may reflect less repetition rather than better documents.

▶ Read: https://blog.pebblous.ai/blog/gc-llm-generative-curation-pretraining-data/en/
#GCLLM #PretrainingData #DataCuration #DataQuality #Pebblous

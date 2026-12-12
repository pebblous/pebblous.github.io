# SNS 홍보 글: 엔비디아 Nemotron 3.5 Parse, 차트·표 읽기 학습 데이터 공개

> 소스: blog/nemotron-3-5-parse-synthetic-chart-table-data
> 생성일: 2026-12-13
> URL (KO): https://blog.pebblous.ai/blog/nemotron-3-5-parse-synthetic-chart-table-data/ko/
> URL (EN): https://blog.pebblous.ai/blog/nemotron-3-5-parse-synthetic-chart-table-data/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

엔비디아가 문서 해석 모델 Nemotron 3.5 Parse를 학습시킨 합성 데이터 약 1,889만 건과 미세조정 레시피를 공개했다.

엔비디아 연구진은 11월 26일 허깅페이스 블로그에서 차트·표·다국어 문서 페이지 데이터셋 세 개를 내놓았다. 값과 라벨을 먼저 정해 차트와 표를 그린 뒤, 모델이 그림을 보고 원래 값을 되찾게 하는 방식이다. 정답이 먼저 있으니 강화학습 단계의 채점도 사람 없이 기계가 맡았다. 엔비디아는 이 단계를 더해 자체 평가의 종합 점수가 66.24에서 71.38로 올랐다고 밝혔다.

문서 AI를 만드는 팀에게는 모자란 양식을 합성으로 채우는 공정이 학습·채점 코드까지 공개된 셈이다. 다만 차트와 표를 만든 생성기 코드는 공개 목록에 없다. 한국어 공문서처럼 엔비디아 데이터에 없는 양식이라면 생성기를 직접 짜야 한다.

수치는 모두 엔비디아가 직접 잰 값이고, 합성 데이터를 넣고 뺀 비교 실험은 공개되지 않았다.

▶ 전문: https://blog.pebblous.ai/blog/nemotron-3-5-parse-synthetic-chart-table-data/ko/
#엔비디아 #합성데이터 #문서AI #Nemotron #페블러스

---

## LinkedIn · Facebook (EN)

NVIDIA has released about 18.89 million synthetic charts, tables and document pages used to train Nemotron 3.5 Parse, its document-parsing model, along with the fine-tuning recipe.

In a Hugging Face blog post on November 26, NVIDIA researchers described how the data was made. Values and labels are fixed first, charts and tables are rendered from them, and the model learns to recover the original values from the image. Because the answer exists before the picture, a machine rather than a person scored outputs in the reinforcement-learning stage. NVIDIA says adding that GRPO stage after supervised fine-tuning lifted the overall score on its own development evaluation from 66.24 to 71.38.

For teams building document AI, the release lays out a working process, training and scoring code included, for filling in the formats a model reads poorly. The generator code that produced the charts and tables is not on the release list, however. Formats missing from NVIDIA's data, such as Korean government forms, would need a generator written from scratch.

Every figure was measured by NVIDIA itself, and no comparison of training with and without the synthetic data has been published.

▶ Read: https://blog.pebblous.ai/blog/nemotron-3-5-parse-synthetic-chart-table-data/en/
#NVIDIA #SyntheticData #DocumentAI #Nemotron #Pebblous
